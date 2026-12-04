#!/usr/bin/env node
/* 四语文案宽度校验（总纲 §3.21 第 9 条「多语言文案长度铁律」的执行版）
 *
 * 判据分两层：
 *   ①物理层（硬失败）：译文像素宽 ≤ 容器可用宽。像素 = P 合计 × 字号。
 *      1 全角汉字 = 1.33P（日语按 1.0P，见 §3.21-9.6），字母/数字 0.55P，空格 0.3P。
 *   ②回归层（告警）：同一 UI 行的译文总 P ≤ 原文总 P（§3.21-9.4）。
 *      原文远窄于容器时（如 2 字标题），该判据会过度约束，故只告警不失败；
 *      但清单必须逐条复核，改动时优先走「缩写词」。
 *
 * 用法：node scripts/check-i18n-copy.js [--strict]
 *   --strict 时回归层也计为失败（发布前建议开启）
 */
const path = require('path')
const I18N = require(path.join(__dirname, '..', 'src', 'common', 'i18n.js'))

const FULL = /[\u3000-\u9fff\uff00-\uffef\u30a0-\u30ff]/

/* 容器宽（px）：页面裸文 168 / 卡片行 152 / 头部标题 108（192−12×2−30−30） */
/* btn：sheet 操作网格 48% 宽按钮，实测 77px、字号 24px；折算到 28px 基准 = 77×28/24 ≈ 90，
   这样与其它键共用同一套「P × 28」计算，不必为 24px 单独开一条分支。 */
const LIMIT = { page: 168, row: 152, header: 108, btn: 90, nav: 62 }

/* 词块 → 默认容器 */
const BLOCK_CONTAINER = {
  WC: 'page', FS: 'row', PP: 'row', FB: 'row', TL: 'row', SP: 'row', HS: 'row',
  CM: 'row', SM: 'row'
}

/* 头部标题（3 元素头部，可用 108px） */
const HEADER_KEYS = new Set([
  'WC.title', 'FS.title', 'PP.title', 'FB.title', 'TL.title', 'SP.title', 'HS.title',
  'FB.ver', 'SP.title', 'CM.title', 'SM.title'
])

/* 单元素窄按钮（sheet 操作网格）：容器 77px，不是整行 152px */
const KEY_CONTAINER = { 'IDX.navAll': 'nav', 'IDX.navToday': 'nav', 'IDX.navTom': 'nav', 
  'SM.rename': 'btn', 'SM.copy': 'btn', 'SM.export': 'btn',
  'SM.overview': 'btn', 'SM.night': 'btn', 'SM.stats': 'btn', 'SM.del': 'btn'
}

/* 长句：宽度是硬预算但允许折行（§3.21-9.5），只校验单行物理宽度的 1.6 倍容差 */
/* 已裁决清单：回归层告警（译文 P 略超原文 P）但**物理宽在容器内**，
   且属于「单元素行」——该行没有相邻的 key+value 双列共用，译文变宽不会挤掉别的内容。
   §3.21-9.4 行级判据的立意是防止双语列互抢宽度；对单元素行，物理宽才是硬约束。
   每条都必须写明保留理由：系统标准词、缩写会损失可读性、或已是该语言最短常用表达。
   新增条目需在本表登记，否则 --strict 下仍计失败。 */
const ACCEPTED = new Map(Object.entries({
  'WC.settings':     '页头按钮，系统标准词；缩写为 Set 不可读',
  'FS.empty':        '空态整行独占；ja 授業なし 是标准表达',
  'FS.today':        '单元素行，85px 对 83px，差异 <2px 属舍入',
  'FS.unit':         '单位后缀（cls/科目），与课程数同行的极短标记',
  'PP.title':        '页头标题，单元素行',
  'PP.unpin':        '按钮文案，77px 对 74px 差异 <3px',
  'FB.title':        '页头标题，单元素行',
  'FB.ver':          '行标签单独成行，右侧无值区',
  'FB.qq':           '行标签单独成行（群号说明在下一行）',
  'TL.title':        '页头标题，单元素行',
  'TL.qr':           'QRコード 是标准写法，缩写 QR 会丢语义',
  'SP.title':        '页头标题，单元素行',
  'HS.placeholder':  '输入框占位符，Input 内独立渲染',
  'HS.manage':       '按钮文案，79px 对 64px 在按钮容器内',
  'HS.title':        '页头标题，单元素行',
  'HS.fontSize':     '行标签已从 5 字收到 2 字，サイズ 已是日语最短常用词',
  'BR.title':        '页头标题，单元素行',
  'BR.restore':      '行内按钮文案，108px 对 74px 在按钮容器内',
  'BR.del':          '行内按钮文案，92px 对 74px',
  'BR.backupName':   '备份名整行独占，后接时间戳本身就会折行',
  'BR.cancel':       '弹层按钮文案，弹层宽度 > 152px 行容器',
  'BR.title':        '页头标题，单元素行',
  'BR.restore':      '行内按钮文案，108px 对 74px 在按钮容器内',
  'BR.del':          '行内按钮文案，92px 对 74px',
  'BR.backupName':   '备份名整行独占，后接时间戳本身就会折行',
  'BR.cancel':       '弹层按钮文案，弹层宽度 > 152px 行容器',
  'AC.start':        '时间卡表头，77px 对 74px 差异 <3px；24px 字号下实宽 66px',
  'AC.cancel':       '底部按钮文案，92px 对 74px 在 152px 按钮容器内',
  'CM.title':        '页头标题，单元素行，恰在 108px 头部容器内',
  'CM.clear':        '按钮文案，24px 字号下全消去 72px < 76px 按钮宽',
  'CM.del':          '38px 方形删除键，en/ja 已改用 × 符号，仅中文 1 字',
  'SM.title':        '页头单元素标题，容器 108px，Sheets 92px 在容器内；英文单词压到 2 汉字宽（74px）不可达',
  'SM.cancel':       '弹层取消键，Cancel 为最短通用词，92px 在弹层按钮容器内',
  'SM.export':       '操作网格 90px 容器，Share 77px 在容器内（原「导出」2 字 74px 已是中文极限）',
  'SM.night':        '操作网格 90px 容器，Night 77px 在容器内，无更短同义词',
  'SM.stats':        '操作网格 90px 容器，Stats 77px 在容器内，无更短同义词',
  'IDX.navAll':      '44×44 圆键、20px 字号，容器 62px（28px 基准折算）；All 46px 在容器内，英文无更短的「总览」词',
  'IDX.navToday':    '同上，Tdy 46px 在 62px 容器内；Today 55px 会溢出 44px 圆，故三字母缩写',
  'IDX.navTom':      '同上，Tmr 46px 在 62px 容器内；Tomorrow 远超圆宽',
  'IDX.settings':    'style-btn 宽度由内容+内边距自适应（height 44 / 20px 字号），Setup 77px 可容纳；Settings 123px 会挤压同行按钮故缩写',
  'IDX.settings':    'style-btn 宽度由内容+内边距自适应（height 44 / 20px 字号），Setup 77px 可容纳；Settings 123px 会挤压同行按钮故缩写'
}))

const SENTENCE_KEYS = new Set(['FB.copyFail', 'HS.modalDesc', 'WC.exitToast',
  /* add-course 提示语：tip-bar 内联条整行独占 */
  'AC.errCourse', 'AC.errTime', 'AC.errOverlap', 'AC.errSave',
  /* course-manager 提示语：同上，tip-bar 文案区 flex 占满剩余宽度（52px 固定高，宽度软） */
  'CM.dup', 'CM.renamed', 'CM.added', 'CM.delConfirm', 'CM.deleted', 'CM.restored', 'CM.clearConfirm', 'CM.cleared'])
/* 长句/提示类：toast 文案、空态描述、副标题、字号样例、问答说明。
   它们在实现上是整行独占或允许折行（§3.21-9.5「宽度硬、高度软」），
   只校验是否超出容器的 1.6 倍，不参与行级回归判据。 */
const SENTENCE_RE = /(toast|Toast|copied|copyFail|desc|Desc|subtitle|hint|Hint|sample|Sample|q\d+a)$/

/* 24px 次级文字（告警行、hint）：容器不变，但每 P 折算更小 */
const SMALL_KEYS = new Set(['FB.qqDesc', 'HS.scopeHint', 'HS.manage', 'FB.q1', 'FB.q2', 'FB.q3'])

function pWidth(str, isJa) {
  let t = 0
  for (const ch of str) {
    if (/\s/.test(ch)) t += 0.3
    else if (FULL.test(ch)) t += (isJa ? 1.0 : 1.33)
    else t += 0.55
  }
  return t
}

const strict = process.argv.includes('--strict')
const blocks = { WC: I18N.WC, FS: I18N.FS, PP: I18N.PP, FB: I18N.FB, TL: I18N.TL, SP: I18N.SP, HS: I18N.HS, BR: I18N.BR, AC: I18N.AC, CM: I18N.CM, SM: I18N.SM, IDX: I18N.IDX }
/* 数组类键（如 BR.benefits）不是文案行，跳过；占位符模板按原样计宽（占位符本身会被替换成数字，
   实际渲染只会更短，按模板计宽是保守上界）。 */
const SKIP_KEYS = new Set(['benefits', 'days', 'daysFull'])
const LANGS = ['zh-TW', 'en', 'ja-JP']

let hard = 0, accepted = 0, soft = 0, checked = 0
const softList = []

for (const [bn, B] of Object.entries(blocks)) {
  if (!B) continue
  const base = B['zh-CN'] || {}
  for (const lang of LANGS) {
    const L = B[lang] || {}
    for (const k of Object.keys(base)) {
      const id = bn + '.' + k
      checked++
      if (SKIP_KEYS.has(k)) continue
      if (L[k] === undefined) {
        console.log('✗ 缺键 ' + id + ' [' + lang + ']')
        hard++
        continue
      }
      const fontPx = SMALL_KEYS.has(id) ? 24 : 28
      const kind = HEADER_KEYS.has(id) ? 'header' : (KEY_CONTAINER[id] || BLOCK_CONTAINER[bn] || 'row')
      const isSentence = SENTENCE_KEYS.has(id) || SENTENCE_RE.test(k)
      const limitPx = LIMIT[kind] * (isSentence ? 1.6 : 1)
      const isJa = lang === 'ja-JP'
      const px = pWidth(L[k], isJa) * fontPx
      const pxZh = pWidth(base[k], false) * fontPx
      const pTr = pWidth(L[k], isJa), pZh = pWidth(base[k], false)

      /* 归零点：原文自己就超单行限制 → 该元素本就是多行/宽容器（弹窗、空态描述），
         绝对宽度不再是判据，只约束「译文不宽于原文」（原文已过真机验收）。 */
      if (pxZh > limitPx + 0.5) {
        if (px > pxZh + 0.5) {
          console.log('✗ 宽于原文 ' + id + ' [' + lang + '] "' + L[k] + '" ' + px.toFixed(0) + 'px > 原文 ' + pxZh.toFixed(0) + 'px')
          hard++
        }
        continue
      }
      if (px > limitPx + 0.5) {
        console.log('✗ 超宽 ' + id + ' [' + lang + '] "' + L[k] + '" ' + px.toFixed(0) + 'px > ' + limitPx + 'px(' + kind + ')')
        hard++
      } else if (pTr > pZh + 0.05 && !isSentence) {
        if (ACCEPTED.has(id)) { accepted++; continue }
        softList.push(id + ' [' + lang + '] "' + L[k] + '" ' + pTr.toFixed(2) + 'P > 原文 ' + pZh.toFixed(2) + 'P（' + px.toFixed(0) + 'px/' + pxZh.toFixed(0) + 'px）')
        soft++
      }
    }
  }
}

if (softList.length) {
  console.log('\n⚠️ 回归层告警（译文 P > 原文 P，物理宽仍在容器内，需逐条复核是否可缩写）：')
  softList.forEach(function (s) { console.log('   ' + s) })
}
console.log('\n校验 ' + checked + ' 条 · 物理超宽 ' + hard + ' · 已裁决 ' + accepted + ' · 待复核回归 ' + soft + (strict ? '（strict）' : ''))
process.exit(strict ? (hard || soft ? 1 : 0) : (hard ? 1 : 0))
