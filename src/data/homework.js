/**
 * 作业本数据层（Ev作业本，2026-12-09）
 *
 * 与 countdown.js 的关系：刻意不复用它的存储键，也不共用它的 item 结构。
 * 理由：作业与倒数日在语义上不同 —— 倒数日「过了就是过了」（daysLeft 为负即已结束），
 * 作业「过了还欠着」（逾期是待办状态，不是历史记录）。塞进同一份数据会在
 * 「已结束」与「未完成」两个语义上打架，且清空倒数日不该连带清空作业。
 * 复用的只有模式：单键 JSON 落盘、按 id 定位、load/save 回调式接口。
 *
 * 存储：homework.v1 = { version: 1, items: [item] }
 * item = { id, title, subject, due, done, doneAt, createdAt }
 *   due 恒为公历 YYYY-MM-DD，精确到天。
 *
 * 不做「时间（HH:mm）」与「优先级」：手环一屏三段已是上限，
 * 作业 DDL 的决策信息是「哪天交」，精确到天足够，多两个字段只增加录入成本。
 */

var storage = require("@system.storage")

var KEY = "homework.v1"
var seq = 0
var WEEK_CN = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"]

function dlog(e) {
  try {
    console.log("[homework] " + (e && e.message ? e.message : String(e)))
  } catch (err) {}
}

function pad2(n) {
  return n < 10 ? "0" + n : "" + n
}

// id 用时间戳 + 进程内自增：Vela 无 crypto，Math.random 在同一毫秒连续调用
// 可能重复，自增序列更可靠
function newId() {
  seq = (seq + 1) % 1296
  return "hw_" + Date.now().toString(36) + seq.toString(36)
}

// ---- 日期 ----

function todayStart() {
  var d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
}

function parseDateStr(s) {
  if (!s || typeof s !== "string") return null
  var p = s.split("-")
  if (p.length !== 3) return null
  var y = parseInt(p[0], 10)
  var m = parseInt(p[1], 10)
  var d = parseInt(p[2], 10)
  if (!(y > 1900 && y < 2200) || !(m >= 1 && m <= 12) || !(d >= 1 && d <= 31)) return null
  return { y: y, m: m, d: d }
}

function dateToStr(y, m, d) {
  return y + "-" + pad2(m) + "-" + pad2(d)
}

function msOf(str) {
  var o = parseDateStr(str)
  if (!o) return NaN
  return new Date(o.y, o.m - 1, o.d).getTime()
}

// 距截止日的天数差：0 = 今天，负数 = 已逾期
function daysLeft(str) {
  var ms = msOf(str)
  if (isNaN(ms)) return 0
  return Math.round((ms - todayStart()) / 86400000)
}

function weekdayOf(str) {
  var o = parseDateStr(str)
  if (!o) return ""
  return WEEK_CN[new Date(o.y, o.m - 1, o.d).getDay()] || ""
}

function dayOffsetStr(n) {
  var d = new Date(todayStart() + n * 86400000)
  return dateToStr(d.getFullYear(), d.getMonth() + 1, d.getDate())
}

// 今天或之后最近的目标星期（0=周日…6=周六）
function nearWeekdayStr(target) {
  var d = new Date(todayStart())
  var delta = (target - d.getDay() + 7) % 7
  return dayOffsetStr(delta)
}

// 严格的下一个该星期（今天若是周一则返回 7 天后）
function nextWeekdayStr(target) {
  var d = new Date(todayStart())
  var delta = (target - d.getDay() + 7) % 7
  if (delta === 0) delta = 7
  return dayOffsetStr(delta)
}

// ---- 条目 ----

function emptyObject() {
  return { version: 1, items: [] }
}

function cleanTitle(s) {
  return String(s == null ? "" : s).replace(/^\s+|\s+$/g, "")
}

function normalizeItem(it) {
  if (!it || typeof it !== "object") return null
  var due = parseDateStr(it.due) ? it.due : ""
  var title = cleanTitle(it.title)
  if (!title) return null
  var done = !!it.done
  return {
    id: it.id ? String(it.id) : newId(),
    title: title,
    subject: cleanTitle(it.subject),
    due: due,
    done: done,
    doneAt: done ? (Number(it.doneAt) || 0) : 0,
    createdAt: Number(it.createdAt) || Date.now()
  }
}

// overdue 逾期 / today 今天 / soon 三天内 / normal / done
function statusOf(it) {
  if (it.done) return "done"
  var d = daysLeft(it.due)
  if (d < 0) return "overdue"
  if (d === 0) return "today"
  if (d <= 3) return "soon"
  return "normal"
}

// 列表右侧唯一信息位，必须一眼判断急不急
function remainTextOf(it) {
  if (it.done) return "已完成"
  var d = daysLeft(it.due)
  if (d < 0) return "逾期" + (-d) + "天"
  if (d === 0) return "今天"
  if (d === 1) return "明天"
  if (d === 2) return "后天"
  return d + "天"
}

function dueDisplayOf(it) {
  var o = parseDateStr(it.due)
  if (!o) return "未设日期"
  return pad2(o.m) + "-" + pad2(o.d) + " " + weekdayOf(it.due)
}

function findIndexById(items, id) {
  if (!items || !items.length) return -1
  var target = String(id)
  for (var i = 0; i < items.length; i++) {
    if (String(items[i].id) === target) return i
  }
  return -1
}

function upsert(items, item) {
  var list = (items || []).slice()
  var idx = findIndexById(list, item && item.id)
  if (idx >= 0) list[idx] = item
  else list.push(item)
  return list
}

// 未完成在前（DDL 升序，无日期垫底），已完成在后（最近完成的在上）。
// 逾期条目 daysLeft 最小，天然落在最前面，不需要额外加权。
function sortForDisplay(items) {
  items.sort(function(a, b) {
    if (!!a.done !== !!b.done) return a.done ? 1 : -1
    if (a.done) {
      var da = Number(a.doneAt) || 0
      var db = Number(b.doneAt) || 0
      if (da !== db) return db - da
      return (b.due || "").localeCompare(a.due || "")
    }
    var ma = msOf(a.due)
    var mb = msOf(b.due)
    var ea = isNaN(ma)
    var eb = isNaN(mb)
    if (ea !== eb) return ea ? 1 : -1
    if (!ea && ma !== mb) return ma - mb
    return (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0)
  })
}

function load(cb) {
  storage.get({
    key: KEY,
    success: function(data) {
      var items = []
      // key 不存在时 Vela 可能回调 success("") 而非 fail()，
      // 判据放在「值是否为空」上（同 countdown.js 踩坑结论）
      if (data) {
        try {
          var obj = JSON.parse(data)
          var raw = obj && Array.isArray(obj.items) ? obj.items : []
          for (var i = 0; i < raw.length; i++) {
            var it = normalizeItem(raw[i])
            if (it) items.push(it)
          }
        } catch (e) {
          dlog(e)
          items = []
        }
      }
      cb({ version: 1, items: items })
    },
    fail: function() {
      cb({ version: 1, items: [] })
    }
  })
}

function save(items, cb) {
  var obj = emptyObject()
  obj.items = items || []
  storage.set({
    key: KEY,
    value: JSON.stringify(obj),
    success: function() {
      if (cb) cb()
    },
    fail: function() {
      if (cb) cb()
    }
  })
}

// ---- 首次安装示例数据（2026-12-10） ----
// 标记键刻意独立于 homework.v1：用户可能把示例条目全删掉，而「删空」不等于
// 「没安装过」—— 没有标记键，每次进列表页都会把 demo 补回来，删都删不掉。
// 写入顺序先标记后数据：中途失败时宁可少一份示例，也不要重复补。
var SEED_KEY = "homework.seeded.v1"

// 示例覆盖三种典型状态：今天且已完成 / 明天 / 本周五 / 下周一，
// 这样列表页一进来就能看到四档配色与「待完成 / 已完成」两个分组，
// 而不是只看到一片同色的假数据。日期用相对计算，装多久都不会变成「超99天」。
//
// 标题硬约束：≤6 字。列表卡片可用宽约 168px、字号 28，单行只容得下 6 字；
// 7 字起会被省略号截断，而 ev-six 明令禁止省略号。原「数学卷子第三单元」8 字
// 曾让首屏出现「数学卷子第…」，故压成「数学第三单元」——信息不丢、长度合规。
function buildDemo() {
  var now = Date.now()
  return [
    { id: newId(), title: "物理实验报告", subject: "物理", due: dayOffsetStr(0),
      done: true, doneAt: now, createdAt: now - 7200000 },
    { id: newId(), title: "数学第三单元", subject: "数学", due: dayOffsetStr(1),
      done: false, doneAt: 0, createdAt: now - 5400000 },
    { id: newId(), title: "英语单词背诵", subject: "英语", due: nearWeekdayStr(5),
      done: false, doneAt: 0, createdAt: now - 3600000 },
    { id: newId(), title: "语文作文一篇", subject: "语文", due: nextWeekdayStr(1),
      done: false, doneAt: 0, createdAt: now - 1800000 }
  ]
}

// 只在列表页 onInit 调。callback 保证恰好被调用一次（最长等 600ms）：
// Vela 在键不存在时可能既不 success 也不 fail（countdown.js、hw_edit_id 两次实证），
// 不能把「读标记键」当作异步链的唯一入口。
function seedDemo(cb) {
  var finished = false
  var started = false

  function finish() {
    if (finished) return
    finished = true
    if (cb) cb()
  }

  function start() {
    // finished 必须一起判：标记键读取成功（已有 seeded）后会先 finish，
    // 此时 600ms 兜底仍会到点触发，若不拦就会在「用户删空作业」时又补一次 demo
    if (started || finished) return
    started = true
    load(function(res) {
      var items = (res && res.items) ? res.items : []
      if (items.length > 0) {
        finish()
        return
      }
      var demo = buildDemo()
      storage.set({ key: SEED_KEY, value: "1", success: function() {}, fail: function() {} })
      save(demo, finish)
    })
  }

  storage.get({
    key: SEED_KEY,
    success: function(v) {
      if (v) finish()
      else start()
    },
    fail: function() {
      start()
    }
  })
  setTimeout(start, 600)
}

module.exports = {
  KEY: KEY,
  WEEK_CN: WEEK_CN,
  newId: newId,
  pad2: pad2,
  dateToStr: dateToStr,
  parseDateStr: parseDateStr,
  daysLeft: daysLeft,
  weekdayOf: weekdayOf,
  dayOffsetStr: dayOffsetStr,
  nearWeekdayStr: nearWeekdayStr,
  nextWeekdayStr: nextWeekdayStr,
  statusOf: statusOf,
  remainTextOf: remainTextOf,
  dueDisplayOf: dueDisplayOf,
  findIndexById: findIndexById,
  upsert: upsert,
  sortForDisplay: sortForDisplay,
  normalizeItem: normalizeItem,
  load: load,
  save: save,
  SEED_KEY: SEED_KEY,
  buildDemo: buildDemo,
  seedDemo: seedDemo
}
