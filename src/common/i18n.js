/* EV课程表 四语言词表（简体中文 / 繁體中文 / English / 日本語）
   结构与 evbox 保持一致：DICT 以语言为顶层，页面按块取词（getT(lang).st）。

   两个必须先知道的约束：
   1. Vela 按页面目录分别打包，模块实例在页面之间不保证共享。
      语言偏好一律从 storage（cs_locale）读，不要只信内存缓存。
   2. 落盘偏好 'auto' 表示跟随系统；系统语言识别不了时兜底简体中文
      （用户以中文为主，兜底 en 更糟）。

   宽度上限：192px 胶囊屏可用宽约 168px，行内标签与右侧开关/箭头同行，
   故所有行文案 ≤ 10 个半角字符 / ≤ 6 个全角字符。
*/

const DICT = {
  'zh-CN': {
    st: {
      title: '设置',
      grpPerson: '个人', grpSchedule: '课表', grpTool: '工具', grpData: '数据', grpAbout: '关于',
      nickname: '我的昵称', unset: '未设置', theme: '主题配色',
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
      nickname: 'Nickname', unset: 'Not set', theme: 'Theme Color',
      homeSettings: 'Home Setup', moreHome: 'More Homes', weekend: 'Weekend',
      watchFace: 'Watch Faces', tools: 'Tools', phoneRemote: 'Phone Remote',
      backup: 'Backup', reset: 'Reset Data',
      premium: 'Premium', feedback: 'Feedback', donate: 'Donate', welcome: 'Welcome Page',
      exitApp: 'Exit App', exitConfirm: 'Tap Again',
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
      nickname: 'ニックネーム', unset: '未設定', theme: 'テーマ配色',
      homeSettings: 'ホーム設定', moreHome: 'ホーム追加', weekend: '週末',
      watchFace: '文字盤', tools: 'ツール', phoneRemote: 'スマホ操作',
      backup: 'バックアップ', reset: 'データ初期化',
      premium: 'プレミアム', feedback: 'ご意見', donate: '支援', welcome: 'ようこそ画面',
      exitApp: 'アプリ終了', exitConfirm: 'もう一度',
      unlockTitle: 'ロック解除', unlockDesc: '永久解除', unlockBtn: '今すぐ解除', cancel: 'キャンセル',
      done: '完了',
      nickEdit: '名前を編集', nickHint: '名前を入力',
      exitToast: 'システム操作で終了してください',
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

module.exports = {
  DICT: DICT,
  LOCALES: LOCALES,
  getT: getT,
  norm: norm,
  langFromPref: langFromPref,
  resolveLang: resolveLang,
  forPref: forPref,
  setPref: setPref,
  getPref: getPref,
  readPref: readPref
}
