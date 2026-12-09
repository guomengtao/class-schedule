# 作业本

> 路由：`pages/homework-list` ｜ 源码：`src/pages/homework-list/homework-list.ux`（约 380 行）

## 1. 页面职责

列出全部作业条目，回答一个问题：**今天还剩几件、哪几件已经欠着了**。

- 数据来源：`src/data/homework.js` 的 `load()`，存储键 `homework.v1`
- 入口：工具页第一行（`pages/tools` → `openHomeworkList`）
- 出口：点卡片或底部按钮进 `pages/homework-edit`；页头返回键回工具页
- 不做的事：不在本页勾选完成、不做筛选与搜索、不做批量删除。勾选在编辑页（见 `homework-edit.md` §3）

## 2. 界面结构

四段纵向排列，`flex-direction: column` 全局显式声明：

| 段 | 高度 | 内容 |
|---|---|---|
| header | 60px | 返回键 40px 圆形底 + 标题「作业本」居中（标题同可点返回） |
| summary | 24px | `待办 N 条` 或 `待办 N 条 · 逾期 M 条` 或 `全部完成` |
| scroll | flex:1 | 分组线 + 卡片列表；空态时显示两行文案 |
| 底部按钮 | 44px | `+ 添加作业` 胶囊，页面左右 padding 12px |

卡片 `hw-card` 高 66px，左右 padding 10px，内含三块：

- 左：标题（1 行）+ 元信息行（科目、`12-15 周二`）
- 右：剩余天数，固定宽 54px 右对齐

分组线由 `decorate()` 计算 `showGroup` 得出，不是模板里的条件判断：

```
groupKey 变化 → showGroup = true → 渲染一条 16px 短线 + 标签
```

`groupKey` 只有两个值：`open` / `done`。因此分组线在整页最多出现两次。

## 3. 核心方法

| 方法 | 职责 |
|---|---|
| `onInit()` | 先读主题（`store.getTheme`），再 `loadList()`。主题必须最前，配色全部由 `isLight` 派生 |
| `onShow()` | 重读列表。编辑页新增/编辑/切换完成态都在那边落盘，返回必须重新加载 |
| `loadList()` | `homework.load` → `sortForDisplay` → `decorate` → 赋值 `list` → `buildSummary` |
| `buildSummary(items)` | 统计未完成数、逾期数（`daysLeft < 0`），拼摘要行 |
| `decorate(items)` | 逐条附展示字段：`showGroup` / `groupLabel` / `dueDisplay` / `remainText` / 四色 |
| `openForm(id)` | 写 `hw_edit_id` 到 storage，成功失败都跳转（回调双挂，避免存储异常卡死） |
| `startAdd()` | `openForm("")` |
| `goBack()` | `router.back()` |
| `onDestroy()` | 置 `theme = null` |

## 4. 数据字段

页面自身状态：

| 字段 | 类型 | 说明 |
|---|---|---|
| `theme` | object | 来自 `store.getTheme`，含 bg/card/accent/text/textMuted/borderLight 等 |
| `isLight` | bool | 主题为 `light` 或 `warm` 时为真，决定逾期卡片的淡底色值与图标目录 |
| `iconTheme` | string | `light` / `dark`，仅用于返回键图标路径 |
| `list` | array | 排序并装饰后的条目数组 |
| `summaryText` | string | 摘要行文案 |

`list` 每项在数据层字段之外临时附加：`groupKey` `showGroup` `groupLabel` `dueDisplay` `remainText` `remainColor` `titleColor` `metaColor` `cardBg` `cardBorder`。这些**不落盘**，每次 `decorate` 重算。

数据层（`homework.js`）字段与语义见 `docs/pages/core/homework-edit.md` §4，两页共用同一模型。

## 5. 注意事项（坑）

**5.1 `scroll` 必须显式 `flex-direction: column`。**
Vela 的 div 默认排列方向是 row。漏声明时 `scroll` 的三个直接子元素（列表容器、空态、底部按钮）被横向排在一条线上，按钮被推到视口右侧之外，真机表现为屏幕右上角一个**孤立的圆角色块**。
2026-12-09 手环 9 模拟器实证，修复见 commit `f77cc86`。

**5.2 空态高度承担按钮定位。**
`.empty-box` 高度 300px，作用不是留白而是把「添加」按钮压到屏幕底部。改成 `flex: 1` 在 `scroll` 内部不生效；改成 120px 会让按钮浮在屏幕中上部。

**5.3 逾期置顶不靠额外加权。**
`sortForDisplay` 先按 `done` 分组，再按 `due` 升序。逾期条目 `daysLeft` 最小，天然排在最前。曾考虑给逾期条目加权，实测多余——只会让排序函数多一条易错分支。

**5.4 `storage.get` 的判据放在「值是否为空」。**
键不存在时 Vela 可能回调 `success("")` 而非 `fail()`，不能靠回调分支区分「没有数据」与「读取失败」。此结论沿用 `countdown.js` 的踩坑记录。

**5.5 省略号是 ev-six 明令禁止项，本页当前违规。** 见 §6 第 8 项。

## 6. ev-six 合规核查（2026-12-09）

对照 `docs/手环页面开工手册-20261023.md` 九条红线与 14 条提交前自检，逐条核对当前代码：

| # | 检查项 | 结论 | 实测/依据 |
|---|---|---|---|
| 2 | `font-size` 只允许 44/30/28/24 | ❌ **违规** | 本页用了 18 / 15 / 13 / 12 / 11px 五档，全部落在禁用的 12~23px 区间与 15/18px 非标档 |
| 3 | 行高比 1.36~1.42 | ❌ 未设置 | 样式表未声明 `line-height`，取默认值 |
| 4 | 无 `·` `/` `\|` `-` 作分隔 | ❌ **违规** | 摘要行 `待办 5 条 · 逾期 2 条` 使用了间隔号 |
| 8 | 无折行、无 `...` / `…` | ❌ **违规** | `.hw-title`、`.summary-text`、`.header-title` 均写了 `text-overflow: ellipsis` |
| 9 | 卡片左右 padding ≤ 8px | ❌ **违规** | `.hw-card` 为 `padding: 0 10px` |
| 10 | 单屏 ≤ 442px | ✅ 通过 | header 60 + summary 24 + 三条卡片 222 + 按钮 52 = 358px，未超 |
| 14 | 条件渲染用 `display` 绑定，不用 `if` | ❌ **违规** | 通篇 `if="{{ ... }}"`：空态、分组线、科目标签、`summary` 均如此 |
| 1 / 5 / 6 / 7 / 11 / 12 / 13 | 其余红线 | ✅ 通过 | 无行内箭头、无圆形徽标、可点性靠底色、无 toast |

**改造清单（未执行，待排期）**

1. 字号收敛到四档：标题 28px、摘要与元信息 24px、移除 11/12/13/15px。28px 在 152px 卡片内只放得下 4 汉字，**标题需限制 4 字以内或改一行一意的短标题**，这是最大改造量。
2. 摘要行去掉 `·`，改为「待办 5 条 逾期 2 条」或分两行。
3. 删除全部 `text-overflow: ellipsis`，配合第 1 项控制字数而非截断。
4. `.hw-card` padding 改 `0 8px`。
5. `if` 全部改为 `display` 绑定，方法名避开 `fail` / `success`。
6. 补 `line-height`。

**结论：本页 14 条自检中 5 条违规，不具备 ev-six 交付资格。** 已通过模拟器验证渲染正常（`screenshots/作业本-列表-修复后-20261209.png`），但「渲染正常」与「合规」是两件事，不可互相替代。
