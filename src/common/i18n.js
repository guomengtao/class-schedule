/* EV课程表 四语言词表（简体中文 / 繁體中文 / English / 日本語）
   结构与 evbox 保持一致：DICT 以语言为顶层，页面按块取词（getT(lang).st）。

   两个必须先知道的约束：
   1. Vela 按页面目录分别打包，模块实例在页面之间不保证共享。
      语言偏好一律从 storage（cs_locale）读，不要只信内存缓存。
   2. 落盘偏好 'auto' 表示跟随系统；系统语言识别不了时兜底简体中文
      （用户以中文为主，兜底 en 更糟）。

   宽度上限（2026-12-02 实机实测）：192px 胶囊屏可用宽约 168px，行内标签与右侧
   开关/箭头同行，故行文案 ≤ 9 个半角字符 / ≤ 4 个全角字符（原记 10/6 是估算，
   实测 'Theme Color' 折行、'More Homes' 被截成 'omes'，已按 9/4 收敛）。
   分组标题不受 28px 行标签约束，可放宽到 6 全角；仍超长时宁可改词不要压字号。
*/

const DICT = {
  'zh-CN': {
    st: {
      title: '设置',
      grpPerson: '个人', grpSchedule: '课表', grpTool: '工具', grpData: '数据', grpAbout: '关于',
      nickname: '我的昵称', unset: '未设置', theme: '主题配色',
      lang: '语言', langAuto: '跟随系统',
      homeSettings: '首页设置', moreHome: '更多首页', weekend: '周末',
      watchFace: '表盘样式', tools: '常用工具', phoneRemote: '手机遥控',
      backup: '备份恢复', reset: '重置数据',
      premium: '高级版本', feedback: '意见反馈', donate: '打赏支持', welcome: '欢迎页面',
      exitApp: '退出应用', exitConfirm: '再点确认',
      unlockTitle: '解锁功能', unlockDesc: '永久解锁', unlockBtn: '立即解锁', cancel: '取消',
      done: '完成',
      nickEdit: '编辑昵称', nickHint: '输入昵称',
      exitToast: '请用系统手势退出应用',
      th_blue: '深空蓝', th_green: '翡翠绿', th_red: '珊瑚红', th_dark: '暗夜黑', th_gray: '深空灰',
      th_purple: '暗紫魅影', th_light: '晨光白', th_warm: '暖阳米', th_forest: '墨绿护眼', th_amber: '琥珀金'
    }
  },
  'zh-TW': {
    st: {
      title: '設定',
      grpPerson: '個人', grpSchedule: '課表', grpTool: '工具', grpData: '資料', grpAbout: '關於',
      nickname: '我的暱稱', unset: '未設定', theme: '主題配色',
      lang: '語言', langAuto: '跟隨系統',
      homeSettings: '首頁設定', moreHome: '更多首頁', weekend: '週末',
      watchFace: '錶盤樣式', tools: '常用工具', phoneRemote: '手機遙控',
      backup: '備份還原', reset: '重設資料',
      premium: '高級版本', feedback: '意見回饋', donate: '打賞支持', welcome: '歡迎頁面',
      exitApp: '退出應用', exitConfirm: '再點確認',
      unlockTitle: '解鎖功能', unlockDesc: '永久解鎖', unlockBtn: '立即解鎖', cancel: '取消',
      done: '完成',
      nickEdit: '編輯暱稱', nickHint: '輸入暱稱',
      exitToast: '請用系統手勢退出應用',
      th_blue: '深空藍', th_green: '翡翠綠', th_red: '珊瑚紅', th_dark: '暗夜黑', th_gray: '深空灰',
      th_purple: '暗紫魅影', th_light: '晨光白', th_warm: '暖陽米', th_forest: '墨綠護眼', th_amber: '琥珀金'
    }
  },
  en: {
    st: {
      title: 'Settings',
      grpPerson: 'Profile', grpSchedule: 'Schedule', grpTool: 'Tools', grpData: 'Data', grpAbout: 'About',
      nickname: 'Nickname', unset: 'Not set', theme: 'Theme',
      lang: 'Language', langAuto: 'System',
      homeSettings: 'Home', moreHome: 'More', weekend: 'Weekend',
      watchFace: 'Faces', tools: 'Toolbox', phoneRemote: 'Remote',
      backup: 'Backup', reset: 'Reset',
      premium: 'Premium', feedback: 'Feedback', donate: 'Donate', welcome: 'Welcome Page',
      exitApp: 'Exit', exitConfirm: 'Again',
      unlockTitle: 'Unlock', unlockDesc: 'Lifetime unlock', unlockBtn: 'Unlock Now', cancel: 'Cancel',
      done: 'Done',
      nickEdit: 'Edit Nickname', nickHint: 'Enter nickname',
      exitToast: 'Use system gesture to exit',
      th_blue: 'Blue', th_green: 'Emerald', th_red: 'Coral', th_dark: 'Night', th_gray: 'Gray',
      th_purple: 'Purple', th_light: 'Dawn', th_warm: 'Warm', th_forest: 'Forest', th_amber: 'Amber'
    }
  },
  'ja-JP': {
    st: {
      title: '設定',
      grpPerson: 'プロフィール', grpSchedule: '時間割', grpTool: 'ツール', grpData: 'データ', grpAbout: 'このアプリ',
      nickname: '名前', unset: '未設定', theme: 'テーマ',
      lang: '言語', langAuto: '自動',
      homeSettings: 'ホーム', moreHome: '別ホーム', weekend: '週末',
      watchFace: '文字盤', tools: 'ツール集', phoneRemote: 'スマホ',
      backup: '保存復元', reset: '初期化',
      premium: '有料版', feedback: 'ご意見', donate: '支援', welcome: 'ようこそ',
      exitApp: '終了', exitConfirm: '確認',
      unlockTitle: '解除', unlockDesc: '永久解除', unlockBtn: '解除する', cancel: 'やめる',
      done: '完了',
      nickEdit: '名前編集', nickHint: '名前を入力',
      exitToast: 'システム操作で終了',
      th_blue: 'ブルー', th_green: 'エメラルド', th_red: 'コーラル', th_dark: 'ナイト', th_gray: 'グレー',
      th_purple: 'パープル', th_light: 'ドーン', th_warm: 'ウォーム', th_forest: 'フォレスト', th_amber: 'アンバー'
    }
  }
}

function getT(lang) {
  return DICT[lang] || DICT['zh-CN']
}

/* 语言标签归一。繁体必须先判：zh-TW / zh-Hant / zh_HK 收成 'zh-TW'，
   其余 zh-* 收成简体。顺序颠倒会让所有中文都落到简体。 */
function norm(tag) {
  const s = String(tag || '').toLowerCase().replace(/_/g, '-')
  if (s.indexOf('zh-tw') === 0 || s.indexOf('zh-hant') === 0 ||
      s.indexOf('zh-hk') === 0 || s.indexOf('zh-mo') === 0) return 'zh-TW'
  if (s.indexOf('zh') === 0) return 'zh-CN'
  if (s.indexOf('ja') === 0) return 'ja-JP'
  if (s.indexOf('en') === 0) return 'en'
  return ''
}

/* 偏好 → 语言。auto 跟随系统，系统语言不认识时兜底简体中文。 */
function langFromPref(pref, sysLang) {
  const p = String(pref || 'auto')
  if (p !== 'auto') {
    const n = norm(p)
    if (n) return n
  }
  return norm(sysLang) || 'zh-CN'
}

/* 读系统语言。configuration 未声明或运行时不实现时一律吞异常走兜底 ——
   语言探测失败绝不能影响页面渲染。 */
function resolveLang(pref) {
  let sysLang = ''
  try {
    const c = require('@system.configuration')
    const loc = c.getLocale()
    if (loc && loc.language) sysLang = String(loc.language)
  } catch (e) {}
  return langFromPref(pref, sysLang)
}

function forPref(pref) {
  return getT(resolveLang(pref))
}

let MEM_PREF = null
function setPref(pref) { MEM_PREF = pref }
function getPref() { return MEM_PREF }

/* 写落盘语言偏好（应用内语言切换用）。storage.set 失败时仍更新内存，
   保证当前页立刻切语言，只是下次冷启动回到旧值 —— 不阻断交互。 */
function writePref(pref, cb) {
  const clean = String(pref || 'auto') === 'auto' ? 'auto' : (norm(pref) || 'auto')
  MEM_PREF = clean
  const done = function (ok) { if (typeof cb === 'function') cb(ok, clean) }
  try {
    const storage = require('@system.storage')
    storage.set({
      key: 'cs_locale',
      value: clean,
      success: function () { done(true) },
      fail: function () { done(false) }
    })
  } catch (e) { done(false) }
}

/* 读落盘的语言偏好。各页 onShow 都调一次，不依赖内存缓存：
   Vela 分目录打包，模块实例跨页不共享（evbox 实测过首页切语言后返回仍是旧语言）。 */
function readPref(cb) {
  const done = function (raw) {
    const s = String(raw || 'auto')
    const clean = s === 'auto' ? 'auto' : (norm(s) || 'auto')
    MEM_PREF = clean
    if (typeof cb === 'function') cb(clean)
  }
  try {
    const storage = require('@system.storage')
    storage.get({
      key: 'cs_locale',
      success: function (v) { done(v) },
      fail: function () { done('auto') }
    })
  } catch (e) {
    done(MEM_PREF || 'auto')
  }
}

/* 语言偏好循环顺序：Auto → 简体 → 繁體 → English → 日本語 → Auto */
const LOCALES = ['auto', 'zh-CN', 'zh-TW', 'en', 'ja-JP']

/* 欢迎页（pages/welcome）文案块。单独成块而不是塞进 st：
   该页只有 6 条、语义与设置页无交集，混在一起会让 st 越滚越大，
   也便于以后按页面拆词表时整块搬走。 */
const WC = {
  'zh-CN': {
    appName: 'Ev课程表', subtitle: '你的随身课程助手',
    enter: '进入首页', settings: '设置', exit: '退出',
    exitToast: '请用系统手势退出应用'
  },
  'zh-TW': {
    appName: 'Ev課程表', subtitle: '你的隨身課程助手',
    enter: '進入首頁', settings: '設定', exit: '退出',
    exitToast: '請用系統手勢退出應用'
  },
  en: {
    appName: 'EvClass', subtitle: 'Class Assistant',
    enter: 'Enter Home', settings: 'Settings', exit: 'Exit',
    exitToast: 'Use system gesture to exit'
  },
  'ja-JP': {
    appName: 'Ev時間割', subtitle: '時間割アシスタント',
    enter: 'ホームへ', settings: '設定', exit: '終了',
    exitToast: 'システム操作で終了'
  }
}

function getWC(lang) {
  return WC[lang] || WC['zh-CN']
}

/* 完整课表（pages/full-schedule）词块。
   d1..d7 对应 WEEK_ORDER（星期一..星期日），页面按索引取，不按中文键查，
   这样数据层的中文日期常量保持不动。 */
const FS = {
  'zh-CN': {
    title: '完整课表', loading: '加载中', empty: '无课', today: '今天 ', unit: '门',
    d1: '周一', d2: '周二', d3: '周三', d4: '周四', d5: '周五', d6: '周六', d7: '周日'
  },
  'zh-TW': {
    title: '完整課表', loading: '載入中', empty: '無課', today: '今天 ', unit: '門',
    d1: '週一', d2: '週二', d3: '週三', d4: '週四', d5: '週五', d6: '週六', d7: '週日'
  },
  en: {
    title: 'Schedule', loading: 'Loading', empty: 'No class', today: 'Today ', unit: 'cls',
    d1: 'Mon', d2: 'Tue', d3: 'Wed', d4: 'Thu', d5: 'Fri', d6: 'Sat', d7: 'Sun'
  },
  'ja-JP': {
    title: '時間割', loading: '読込中', empty: '授業なし', today: '今日 ', unit: '科目',
    d1: '月', d2: '火', d3: '水', d4: '木', d5: '金', d6: '土', d7: '日'
  }
}

function getFS(lang) {
  return FS[lang] || FS['zh-CN']
}

/* 已钉页面（pages/pinned-pages）词块。
   pageName 是写入 pin 数据的页面名（pinHelper.pinPage 的第一个参数），
   会被首页/已钉列表原样展示，因此按钉住时的语言落库；切语言后既有记录
   保留原语言名，属预期行为（改数据键会破坏已存记录）。 */
const PP = {
  'zh-CN': {
    title: '已钉', emptyTitle: '暂无已钉页面',
    emptyDesc: '打开任意页面，将其钉到首页可快速访问。',
    unpin: '取消', pinSelf: '钉本页到首页', unpinSelf: '取消钉本页',
    pageName: '已钉页面'
  },
  'zh-TW': {
    title: '已釘', emptyTitle: '暫無已釘頁面',
    emptyDesc: '開啟任意頁面，將其釘到首頁可快速存取。',
    unpin: '取消', pinSelf: '釘本頁到首頁', unpinSelf: '取消釘本頁',
    pageName: '已釘頁面'
  },
  en: {
    title: 'Pinned', emptyTitle: 'No pinned pages',
    emptyDesc: 'Open a page, then pin it to Home.',
    unpin: 'Unpin', pinSelf: 'Pin page', unpinSelf: 'Unpin page',
    pageName: 'Pinned'
  },
  'ja-JP': {
    title: 'ピン', emptyTitle: 'ピン留めなし',
    emptyDesc: '開いたページをホームに留める',
    unpin: '解除', pinSelf: 'ピン留め', unpinSelf: 'ピンを外す',
    pageName: 'ピン留め'
  }
}

function getPP(lang) {
  return PP[lang] || PP['zh-CN']
}

/* 反馈页（pages/feedback）词块。
   14 条：页头/版本/两组分区标题/QQ 群说明/复制按钮/常见问题三条问答/两条 toast。
   宽度按胶囊屏实测口径控：行标签 ≤4 全角或 ≤9 半角，分区标题可放宽到 6 全角。
   ja 的「バージョン」5 全角会顶到行尾，故用单字「版」；en 用 Version（7 半角）。
   copyFail 是拼接前缀，后面还会拼 URL，故自带尾随空格/冒号。 */
const FB = {
  'zh-CN': {
    title: '反馈', ver: '版本', scan: '扫码反馈', qq: 'QQ 群', qqDesc: '群号在网页',
    copy: '复制链接', faq: '常见问题',
    q1: '课程不显示', q1a: '查周课表勾选',
    q2: '备份与恢复', q2a: '设置里可备份',
    q3: '主题怎么换', q3a: '设置里换主题',
    copied: '网址已复制，请在手机打开', copyFail: '请手动记下 '
  },
  'zh-TW': {
    title: '回饋', ver: '版本', scan: '掃碼回饋', qq: 'QQ 群', qqDesc: '群號在網頁',
    copy: '複製連結', faq: '常見問題',
    q1: '課程不顯示', q1a: '查週課表勾選',
    q2: '備份與還原', q2a: '設定裡可備份',
    q3: '主題怎麼換', q3a: '設定裡換主題',
    copied: '網址已複製，請在手機開啟', copyFail: '請手動記下 '
  },
  en: {
    title: 'Tell Us', ver: 'Version', scan: 'Scan', qq: 'QQ Group', qqDesc: 'ID on web',
    copy: 'Copy Link', faq: 'FAQ',
    q1: 'No Courses', q1a: 'Check week view',
    q2: 'Backup', q2a: 'In Settings',
    q3: 'Change Theme', q3a: 'In Settings',
    copied: 'URL copied, open on phone', copyFail: 'Note this URL: '
  },
  'ja-JP': {
    title: 'ご意見', ver: '版', scan: 'QRで送信', qq: 'QQグループ', qqDesc: '群番号はweb',
    copy: 'コピー', faq: 'FAQ',
    q1: '授業が出ない', q1a: '週表示を確認',
    q2: '保存と復元', q2a: '設定で可能',
    q3: 'テーマ変更', q3a: '設定で変更',
    copied: 'URLをコピーしました', copyFail: 'URLを控えて: '
  }
}

function getFB(lang) {
  return FB[lang] || FB['zh-CN']
}

/* 常用工具页（pages/tools）词块。
   只有 7 条：页头 + 6 个行标签。该页行标签有硬约束——
   卡片内可用 152px，28px 汉字约 1.33×字号，4 字=149px 贴边、5 字必被裁最后一字
   （2026-10-23 真机实测）。故 ja 一律收到 2–4 全角：カウントダウン→残り日数、
   デバイス情報→端末、データ統計→統計、振動テスト→振動調整。 */
const TL = {
  'zh-CN': { title: '工具', homework: '作业本', countdown: '倒数日', vibration: '震动调试', qr: '二维码',
             workday: '工作日', stats: '数据统计', device: '设备信息' },
  'zh-TW': { title: '工具', homework: '作業本', countdown: '倒數日', vibration: '震動調試', qr: '二維碼',
             workday: '工作日', stats: '數據統計', device: '裝置資訊' },
  en:      { title: 'Tools', homework: 'Homework', countdown: 'Timer', vibration: 'Vibrate', qr: 'QR Code',
             workday: 'Week', stats: 'Stats', device: 'Device' },
  'ja-JP': { title: 'ツール', homework: '宿題', countdown: '残り日数', vibration: '振動調整', qr: 'QRコード',
             workday: '平日', stats: '統計', device: '端末' }
}

function getTL(lang) {
  return TL[lang] || TL['zh-CN']
}

/* 「更多首页」目录页（pages/schedule-panel）。页头 1 条 + 9 个栏目名。
   栏目名以「路径末段」为键，data.js 完全不动（它只被本页引用，但改名会让
   path/name 两套语义纠缠，按路径取词风险更低）。
   约束同前：行标签 ≤4 全角 / ≤9 半角（容器 152px）。ja 一律压到 2–4 全角，
   en 最长 'Remaining' / 'Countdown' / 'Full List' 均为 9 半角，贴上限。 */
const SP = {
  'zh-CN': { title: '栏目',
    'schedule-panel-progress': '当前进度', 'schedule-panel-remaining': '剩余课程',
    'schedule-panel-subject-color': '科目色卡', 'schedule-panel-countdown': '倒计时',
    'countdown-panel': '倒数日', 'schedule-panel-dual-mode': '智能切换',
    'schedule-panel-colorful': '多彩课表', 'schedule-panel-simple': '简易课表',
    'full-schedule': '完整课表' },
  'zh-TW': { title: '欄目',
    'schedule-panel-progress': '當前進度', 'schedule-panel-remaining': '剩餘課程',
    'schedule-panel-subject-color': '科目色卡', 'schedule-panel-countdown': '倒數',
    'countdown-panel': '倒數日', 'schedule-panel-dual-mode': '智慧切換',
    'schedule-panel-colorful': '多彩課表', 'schedule-panel-simple': '簡易課表',
    'full-schedule': '完整課表' },
  en: { title: 'Panels',
    'schedule-panel-progress': 'Progress', 'schedule-panel-remaining': 'Remaining',
    'schedule-panel-subject-color': 'Colors', 'schedule-panel-countdown': 'Timer',
    'countdown-panel': 'Events', 'schedule-panel-dual-mode': 'Auto',
    'schedule-panel-colorful': 'Colors', 'schedule-panel-simple': 'Simple',
    'full-schedule': 'Full List' },
  'ja-JP': { title: '項目',
    'schedule-panel-progress': '進捗', 'schedule-panel-remaining': '残り授業',
    'schedule-panel-subject-color': '科目色', 'schedule-panel-countdown': 'カウント',
    'countdown-panel': '記念日', 'schedule-panel-dual-mode': '自動',
    'schedule-panel-colorful': 'カラー', 'schedule-panel-simple': 'シンプル',
    'full-schedule': '全科目' }
}

function getSP(lang) {
  return SP[lang] || SP['zh-CN']
}

/* 首页设置页（pages/homepage-settings）。19 条静态文案，无 toast。
   该页有两类宽度场景：
   ① 行标签（快速添加/课程提醒/自定义/课程字号/钉首页/管理钉首页）走 4 全角 / 9 半角；
   ② 弹窗标题、描述、权益列表不受行标签约束，但仍压短避免折行难看。 */
const HS = {
  'zh-CN': { title: '首页', quickAdd: '快速添加', statusBar: '课程提醒', custom: '自定义',
    placeholder: '输入...', fontSize: '字号', fontSample: '数学 08:00',
    scopeHint: '仅影响首页课程卡片', pinned: '钉首页', managePinned: '管理钉首页',
    manage: '管理', modalTitle: '解锁高级版',
    modalDesc: '一次性解锁，永久使用全部高级功能',
    b1: '多课表管理', b2: '数据备份与恢复', b3: '首页自定义', b4: '多套主题',
    unlock: '立即解锁', back: '返回' },
  'zh-TW': { title: '首頁', quickAdd: '快速新增', statusBar: '課程提醒', custom: '自訂',
    placeholder: '輸入...', fontSize: '字號', fontSample: '數學 08:00',
    scopeHint: '僅影響首頁課程卡片', pinned: '釘首頁', managePinned: '管理釘首頁',
    manage: '管理', modalTitle: '解鎖高級版',
    modalDesc: '一次性解鎖，永久使用全部高級功能',
    b1: '多課表管理', b2: '資料備份還原', b3: '首頁自訂', b4: '多套主題',
    unlock: '立即解鎖', back: '返回' },
  en: { title: 'Home', quickAdd: 'Quick Add', statusBar: 'Remind', custom: 'Custom',
    placeholder: 'Enter...', fontSize: 'Size', fontSample: 'Math 08:00',
    scopeHint: 'Home only', pinned: 'Pin', managePinned: 'Pin List',
    manage: 'Manage', modalTitle: 'Unlock Pro',
    modalDesc: 'One-time unlock, all features forever',
    b1: 'Schedules', b2: 'Backup & restore', b3: 'Home widgets', b4: 'All themes',
    unlock: 'Unlock Now', back: 'Back' },
  'ja-JP': { title: 'ホーム', quickAdd: 'クイック', statusBar: '通知', custom: 'カスタム',
    placeholder: '入力...', fontSize: 'サイズ', fontSample: '数学 08:00',
    scopeHint: 'ホームのみ', pinned: 'ピン留め', managePinned: 'ピン管理',
    manage: '管理', modalTitle: '有料版を解除',
    modalDesc: '一度の購入で全機能を永久に使えます',
    b1: '複数時間割', b2: '保存と復元', b3: 'ホーム編集', b4: '全テーマ',
    unlock: '解除する', back: '戻る' }
}

function getHS(lang) {
  return HS[lang] || HS['zh-CN']
}

/* 备份恢复页（pages/backup-restore）。静态 10 条 + 动态拼接 20 余条。
   动态串一律写成占位符模板（{c} 课程数 / {s} 课表数 / {t} 时间或总数 / {i} 进度 /
   {p} 百分比 / {n} 套数 / {f} 失败数 / {ok} 成功数 / {name} 备份名），
   页面里用 tpl() 替换——Vela 模板不支持函数调用，只能在脚本侧拼。
   meta 行原文「18门课程 · 5张课表」本身就是 24px × 8 字，早超卡片 152px 会折行，
   属既有形态（高度软），译文只要不长于原文即可。 */
const BR = {
  'zh-CN': { title: '备份', addNew: '添加新备份', existing: '已有备份', empty: '暂无备份',
    restore: '恢复', del: '删除',
    meta: '{c}门课程 · {s}张课表', rot: '含晚课 {n} 套',
    upgradeTitle: '解锁备份', upgradeDesc: '备份与恢复是高级版功能',
    benefits: ['多份备份', '一键恢复', '防丢失', '永久使用'],
    keepFree: '继续标准版', unlock: '立即解锁',
    backing: '正在备份…', progress: '{i}/{t} 项 · {p}%', backupName: '备份 {t}',
    backupOk: '备份成功', backupOkSub: '{t} · {c} 门课程 / {s} 张课表',
    restoring: '正在恢复…',
    restorePartial: '恢复完成，但 {f} 项写入失败',
    restorePartialSub: '成功 {ok}/{t} 项，建议再恢复一次',
    restoreOk: '恢复成功', restoreOkSub: '已写入 {t} 项 · {time}',
    done: '完成', cancel: '取消',
    confirmDel: '确认删除', confirmDelDesc: '{name}？删除后不可恢复',
    confirmRes: '确认恢复', confirmResDesc: '{name}？当前课表将被覆盖',
    deleted: '备份已删除', invalid: '备份数据无效', emptyData: '备份数据为空' },
  'zh-TW': { title: '備份', addNew: '新增備份', existing: '已有備份', empty: '暫無備份',
    restore: '還原', del: '刪除',
    meta: '{c}門課程 · {s}張課表', rot: '含晚課 {n} 套',
    upgradeTitle: '解鎖備份', upgradeDesc: '備份與還原是進階版功能',
    benefits: ['多份備份', '一鍵還原', '防遺失', '永久使用'],
    keepFree: '繼續標準版', unlock: '立即解鎖',
    backing: '正在備份…', progress: '{i}/{t} 項 · {p}%', backupName: '備份 {t}',
    backupOk: '備份成功', backupOkSub: '{t} · {c} 門課程 / {s} 張課表',
    restoring: '正在還原…',
    restorePartial: '還原完成，但 {f} 項寫入失敗',
    restorePartialSub: '成功 {ok}/{t} 項，建議再還原一次',
    restoreOk: '還原成功', restoreOkSub: '已寫入 {t} 項 · {time}',
    done: '完成', cancel: '取消',
    confirmDel: '確認刪除', confirmDelDesc: '{name}？刪除後無法復原',
    confirmRes: '確認還原', confirmResDesc: '{name}？目前課表將被覆蓋',
    deleted: '備份已刪除', invalid: '備份資料無效', emptyData: '備份資料為空' },
  en: { title: 'Backup', addNew: 'New Backup', existing: 'Saved', empty: 'No backups',
    restore: 'Restore', del: 'Delete',
    meta: '{c} courses · {s} lists', rot: '+{n} evening',
    upgradeTitle: 'Unlock', upgradeDesc: 'Backup needs Pro',
    benefits: ['Multi backups', 'One-tap restore', 'No data loss', 'Lifetime'],
    keepFree: 'Keep Free', unlock: 'Unlock',
    backing: 'Saving...', progress: '{i}/{t} · {p}%', backupName: 'Backup {t}',
    backupOk: 'Saved', backupOkSub: '{t} · {c} courses / {s} lists',
    restoring: 'Restoring',
    restorePartial: 'Done, but {f} items failed',
    restorePartialSub: '{ok}/{t} OK, try restore again',
    restoreOk: 'Restored', restoreOkSub: '{t} items · {time}',
    done: 'Done', cancel: 'Cancel',
    confirmDel: 'Delete?', confirmDelDesc: '{name}? Cannot be undone',
    confirmRes: 'Restore?', confirmResDesc: '{name}? Overwrites current',
    deleted: 'Deleted', invalid: 'Invalid backup', emptyData: 'Backup is empty' },
  'ja-JP': { title: '保存', addNew: '新規作成', existing: '保存済み', empty: '未保存',
    restore: '復元', del: '削除',
    meta: '{c}科目 · {s}時間割', rot: '夜間 {n} 件',
    upgradeTitle: '保存解除', upgradeDesc: 'バックアップは有料機能',
    benefits: ['複数保存', '一括復元', '消失防止', '永久利用'],
    keepFree: '無料版のまま', unlock: '解除する',
    backing: '保存中…', progress: '{i}/{t} · {p}%', backupName: '保存 {t}',
    backupOk: '保存完了', backupOkSub: '{t} · {c}科目 / {s}時間割',
    restoring: '復元中…',
    restorePartial: '完了、{f} 件失敗',
    restorePartialSub: '{ok}/{t} 成功、再度お試しを',
    restoreOk: '復元完了', restoreOkSub: '{t} 件 · {time}',
    done: '完了', cancel: 'キャンセル',
    confirmDel: '削除の確認', confirmDelDesc: '{name}？元に戻せません',
    confirmRes: '復元の確認', confirmResDesc: '{name}？現在の時間割を上書き',
    deleted: '削除しました', invalid: 'データが無効', emptyData: 'データが空です' }
}

function getBR(lang) {
  return BR[lang] || BR['zh-CN']
}

/* 占位符替换：Vela 模板不能调函数，动态串只能在脚本侧拼。
   用 split/join 而非 replaceAll，兼容 quark 的 JS 子集。 */
function tpl(str, obj) {
  var out = String(str)
  for (var k in obj) {
    out = out.split('{' + k + '}').join(String(obj[k]))
  }
  return out
}

/* 添加课程页（add-course）。days 按 0=周日..6=周六，模板按 dayIndex 取；
   daysFull 用于保存后的星期描述。日语星期为 月火水木金土日，与中文无字符对应，
   必须整词取值，不能做单字映射。宽度按 §3.21-9 预缩：en 请选课程→No course、
   时间重叠→Conflict、保存失败→Not saved、输入位置→Room no.；ja 場所を入力→場所入力、
   科目を選んで→科目選択、時間を設定→時間設定、時間が重複→時間重複。 */
const AC = {
  'zh-CN': { title: '添加', pickCourse: '选课程', weekday: '星期', timeSection: '上课时间',
    start: '开始', end: '结束', hourUnit: '时', minUnit: '分',
    location: '上课位置', locPlaceholder: '输入位置', cancel: '取消',
    save: '添加', saveConfirm: '确认',
    errCourse: '请选课程', errTime: '请设时间', errOverlap: '时间重叠', errSave: '保存失败',
    inputTitle: '输入位置', inputPlaceholder: '点击输入位置, 例如: 301教室',
    days: ['日', '一', '二', '三', '四', '五', '六'],
    daysFull: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'] },
  'zh-TW': { title: '新增', pickCourse: '選課程', weekday: '星期', timeSection: '上課時間',
    start: '開始', end: '結束', hourUnit: '時', minUnit: '分',
    location: '上課位置', locPlaceholder: '輸入位置', cancel: '取消',
    save: '新增', saveConfirm: '確認',
    errCourse: '請選課程', errTime: '請設時間', errOverlap: '時間重疊', errSave: '儲存失敗',
    inputTitle: '輸入位置', inputPlaceholder: '點擊輸入位置, 例如: 301教室',
    days: ['日', '一', '二', '三', '四', '五', '六'],
    daysFull: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'] },
  en: { title: 'Add', pickCourse: 'Course', weekday: 'Day', timeSection: 'Time',
    start: 'Start', end: 'End', hourUnit: 'h', minUnit: 'm',
    location: 'Room', locPlaceholder: 'Room no.', cancel: 'Cancel',
    save: 'Add', saveConfirm: 'OK',
    errCourse: 'No course', errTime: 'Set time', errOverlap: 'Conflict', errSave: 'Not saved',
    inputTitle: 'Room', inputPlaceholder: 'Room, e.g. 301',
    days: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    daysFull: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
  'ja-JP': { title: '追加', pickCourse: '科目', weekday: '曜日', timeSection: '時間',
    start: '開始', end: '終了', hourUnit: '時', minUnit: '分',
    location: '場所', locPlaceholder: '場所入力', cancel: '戻る',
    save: '追加', saveConfirm: '確認',
    errCourse: '科目選択', errTime: '時間設定', errOverlap: '時間重複', errSave: '保存失敗',
    inputTitle: '場所', inputPlaceholder: '場所 例:301教室',
    days: ['日', '月', '火', '水', '木', '金', '土'],
    daysFull: ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'] }
}

function getAC(lang) {
  return AC[lang] || AC['zh-CN']
}

/* 课程管理页（course-manager）。del 是每行的单字删除键，宽度只有 1 字，
   英文用 Del（0.55×3≈1.65P）已是最短可用词；empty 与两条「再点一次」提示
   按 §3.21-9 预缩：en 清空全部确认→Tap again all，ja 全消去/消去済み。 */
const CM = {
  'zh-CN': { title: '课程', clear: '清空', add: '+ 添加', del: '删', undo: '撤销',
    empty: '暂无课程，点上方添加',
    dup: '名称已存在', renamed: '已改名', added: '已添加',
    delConfirm: '再点一次删除', deleted: '已删除', restored: '已恢复',
    clearConfirm: '再点清空全部', cleared: '已清空' },
  'zh-TW': { title: '課程', clear: '清空', add: '+ 新增', del: '刪', undo: '復原',
    empty: '暫無課程，點上方新增',
    dup: '名稱已存在', renamed: '已改名', added: '已新增',
    delConfirm: '再點一次刪除', deleted: '已刪除', restored: '已復原',
    clearConfirm: '再點清空全部', cleared: '已清空' },
  en: { title: 'Courses', clear: 'Clear', add: '+ Add', del: '×', undo: 'Undo',
    empty: 'No courses, tap +',
    dup: 'Name exists', renamed: 'Renamed', added: 'Added',
    delConfirm: 'Tap again', deleted: 'Deleted', restored: 'Restored',
    clearConfirm: 'Tap again all', cleared: 'Cleared' },
  'ja-JP': { title: '科目', clear: '全消去', add: '+ 追加', del: '×', undo: '戻す',
    empty: '科目なし、+で追加',
    dup: '同名あり', renamed: '変更済み', added: '追加済み',
    delConfirm: 'もう一度で削除', deleted: '削除済み', restored: '復元済み',
    clearConfirm: 'もう一度で消去', cleared: '消去済み' }
}

function getCM(lang) {
  return CM[lang] || CM['zh-CN']
}

/* 课表管理页（schedule-manager）。窄按钮按 24px 字号预缩：sheet 内 48% 宽按钮约 77px，
   「重命名」ja 必须收成「改名」、「总览」en 收成 All、「删除」ja 收成「消去」，
   否则 2 个全角字 96px 或 8 个字母 106px 都会溢出。 */
const SM = {
  'zh-CN': { title: '课表', save: '保存', cancel: '取消',
    empty: '暂无课程表，点击下方按钮创建', addSheet: '+ 新增课程表', pin: '固定到首页',
    switchTo: '切换到该课表', current: '当前课程表', holiday: '假期提醒',
    rename: '重命名', copy: '复制', export: '导出', overview: '总览', night: '晚课', stats: '统计', del: '删除',
    unlockTitle: '解锁高级版', unlockSub: '新增课表', unlockReq: '需要高级版',
    b1: '多课表管理', b2: '备份与恢复', b3: '首页自定义', b4: '多套主题', unlockBtn: '立即解锁',
    namePlaceholder: '输入新名称',
    switched: '已切换到 {name}', renameTitle: '重命名课表', renamed: '已重命名',
    copySuffix: ' (副本)', copySuffixN: ' (副本{n})',
    errSrcEmpty: '源课表为空', errSrcNoCourse: '源课表无课程',
    copyFail: '复制部分失败', copied: '课程表已复制',
    deleted: '已删除 {name}', added: '已添加 {name}',
    defaultName: '课程表', pinName: '课程表管理' },
  'zh-TW': { title: '課表', save: '儲存', cancel: '取消',
    empty: '暫無課程表，點下方按鈕建立', addSheet: '+ 新增課程表', pin: '固定到首頁',
    switchTo: '切換到此課表', current: '目前課程表', holiday: '假期提醒',
    rename: '改名', copy: '複製', export: '匯出', overview: '總覽', night: '晚課', stats: '統計', del: '刪除',
    unlockTitle: '解鎖高級版', unlockSub: '新增課表', unlockReq: '需要高級版',
    b1: '多課表管理', b2: '備份與還原', b3: '首頁自訂', b4: '多套主題', unlockBtn: '立即解鎖',
    namePlaceholder: '輸入新名稱',
    switched: '已切換到 {name}', renameTitle: '改名課表', renamed: '已改名',
    copySuffix: ' (副本)', copySuffixN: ' (副本{n})',
    errSrcEmpty: '來源為空', errSrcNoCourse: '來源無課程',
    copyFail: '複製部分失敗', copied: '課程表已複製',
    deleted: '已刪除 {name}', added: '已新增 {name}',
    defaultName: '課程表', pinName: '課程表管理' },
  en: { title: 'Sheets', save: 'Save', cancel: 'Cancel',
    empty: 'No sheets yet, tap + below', addSheet: '+ New sheet', pin: 'Pin to home',
    switchTo: 'Switch to this', current: 'Current', holiday: 'Holidays',
    rename: 'Rename', copy: 'Copy', export: 'Share', overview: 'All', night: 'Night', stats: 'Stats', del: 'Del',
    unlockTitle: 'Premium', unlockSub: 'New sheet', unlockReq: 'Pro required',
    b1: 'Multi-sheet', b2: 'Backup', b3: 'Home custom', b4: 'Themes', unlockBtn: 'Unlock now',
    namePlaceholder: 'New name',
    switched: 'Now {name}', renameTitle: 'Rename sheet', renamed: 'Renamed',
    copySuffix: ' (copy)', copySuffixN: ' (copy {n})',
    errSrcEmpty: 'Src empty', errSrcNoCourse: 'Src no courses',
    copyFail: 'Copy incomplete', copied: 'Sheet copied',
    deleted: 'Deleted {name}', added: 'Added {name}',
    defaultName: 'Sheet', pinName: 'Sheets' },
  'ja-JP': { title: '課表', save: '保存', cancel: '戻る',
    empty: '課表なし、+で作成', addSheet: '+ 課表追加', pin: 'ホームに固定',
    switchTo: 'この課表へ', current: '表示中', holiday: '休暇通知',
    rename: '改名', copy: '複製', export: '出力', overview: '全体', night: '夜間', stats: '統計', del: '消去',
    unlockTitle: 'プレミアム', unlockSub: '課表追加', unlockReq: '有料版が必要',
    b1: '複数課表', b2: 'バックアップ', b3: 'ホーム編集', b4: 'テーマ', unlockBtn: '今すぐ解除',
    namePlaceholder: '新しい名前',
    switched: '{name} に切替', renameTitle: '課表名変更', renamed: '変更完了',
    copySuffix: ' (複製)', copySuffixN: ' (複製{n})',
    errSrcEmpty: '元課表が空', errSrcNoCourse: '科目なし',
    copyFail: '一部コピー失敗', copied: '課表をコピー',
    deleted: '{name} を削除', added: '{name} を追加',
    defaultName: '課表', pinName: '課表管理' }
}

function getSM(lang) {
  return SM[lang] || SM['zh-CN']
}

/* 首页 index：navX 三键位于 44×44 圆内（字号 20px），
   en Today 55px / ja 今日 53px 均超 44px，故取 All·Tdy·Tmr 与 全·今·明 */
var IDX = {
  'zh-CN': { today: '已是今天', navAll: '总', navToday: '今', navTom: '明',
    loadFail: '数据加载失败', retry: '点击重试', noClass: '今天没有课',
    quickAdd: '快速添加', full: '今天课程已排满', emptyAdd: '暂无课程，点击添加',
    addCourse: '添加课程', settings: '设置', manage: '管理',
    makeupPre: '调休 · 按', makeupPost: '课表', makeupSuffix: ' 调休',
    defaultSheet: '课程表',
    daysFull: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'] },
  'zh-TW': { today: '已是今天', navAll: '總', navToday: '今', navTom: '明',
    loadFail: '資料載入失敗', retry: '點擊重試', noClass: '今天沒有課',
    quickAdd: '快速新增', full: '今天課程已排滿', emptyAdd: '暫無課程，點擊新增',
    addCourse: '新增課程', settings: '設定', manage: '管理',
    makeupPre: '調休 · 按', makeupPost: '課表', makeupSuffix: ' 調休',
    defaultSheet: '課程表',
    daysFull: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'] },
  en: { today: 'Today', navAll: 'All', navToday: 'Tdy', navTom: 'Tmr',
    loadFail: 'Load failed', retry: 'Retry', noClass: 'No class',
    quickAdd: 'Quick add', full: 'Day is full', emptyAdd: 'No courses, tap +',
    addCourse: 'Add course', settings: 'Setup', manage: 'Edit',
    makeupPre: 'Off · ', makeupPost: ' day', makeupSuffix: ' off',
    defaultSheet: 'Sheet',
    daysFull: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
  'ja-JP': { today: '今日です', navAll: '全', navToday: '今', navTom: '明',
    loadFail: '読込失敗', retry: '再試行', noClass: '本日は休み',
    quickAdd: '簡単追加', full: '予定満杯', emptyAdd: '+ で追加',
    addCourse: '科目追加', settings: '設定', manage: '編集',
    makeupPre: '振替 · ', makeupPost: ' 課表', makeupSuffix: ' 振替',
    defaultSheet: '課表',
    daysFull: ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'] }
}

function getIDX(lang) {
  return IDX[lang] || IDX['zh-CN']
}

module.exports = {
  CM: CM,
  getCM: getCM,
  SM: SM,
  getSM: getSM,
  IDX: IDX,
  getIDX: getIDX,
  AC: AC,
  getAC: getAC,
  DICT: DICT,
  WC: WC,
  getWC: getWC,
  FS: FS,
  getFS: getFS,
  PP: PP,
  getPP: getPP,
  FB: FB,
  getFB: getFB,
  TL: TL,
  getTL: getTL,
  SP: SP,
  getSP: getSP,
  HS: HS,
  getHS: getHS,
  BR: BR,
  getBR: getBR,
  tpl: tpl,
  LOCALES: LOCALES,
  getT: getT,
  norm: norm,
  langFromPref: langFromPref,
  resolveLang: resolveLang,
  forPref: forPref,
  setPref: setPref,
  getPref: getPref,
  readPref: readPref,
  writePref: writePref
}
