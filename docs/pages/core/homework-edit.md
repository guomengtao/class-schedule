# 作业本编辑

> 路由：`pages/homework-edit` ｜ 源码：`src/pages/homework-edit/homework-edit.ux`（约 615 行）

## 1. 页面职责

新建或编辑一条作业，并承担三件不属于「提交表单」的操作：**切换完成态、删除条目、快速改截止日**。

- 进入方式：`pages/homework-list` 写 `hw_edit_id` 到 storage 后跳转；空串 = 新建
- 退出：保存或删除后 `router.back()`；页头返回键直接回退（不保存）
- 输入来源：标题与科目走 `pages/chinese-input` 接力，本页不内建键盘

**本页不可作为启动入口。** 2026-12-09 实测：把 guest manifest 的 `router.entry` 指到本页，应用启动即退，帧缓冲全黑（`00 00 00 FF`）。原因见 §5.3。

## 2. 界面结构

三段纵向：header 56px / scroll（flex:1）/ footer 92px。

**footer 必须独立于 scroll。** 表单内容（标题 44 + 科目 44 + 日期显示 44 + 三行 chips 114 + 完成按钮 44 + 错误行 18 + 间距）合计超过 490px 屏高，若保存键随内容滚动，用户填完最后一项时看不到它。

scroll 内容顺序：

| 段 | 控件 | 说明 |
|---|---|---|
| 内容 | `input-row` 44px | 点击进中文输入页，空态显示占位文案 |
| 科目 | `input-row` 44px | 可选，标签写明「可留空」 |
| 截止 | `due-row` 44px | 左 `12-15 周二`，右剩余文字（四色） |
| 快捷 | chips 三行 | 今天 / 明天 / 周五 ｜ 下周一 / +7天 / +30天 ｜ -1天 / +1天 |
| 完成态 | `done-btn` 44px | 仅编辑已有条目时出现 |

footer：保存 44px 胶囊 + 删除 34px 胶囊（仅编辑态）。

快捷 chip 分三行而非一行：一行放 3 个 chip 时每个仅 52px，放不下「下周一」四字（28px 汉字约 1.33 倍宽，四字 ≈ 149px）。

## 3. 核心方法

| 方法 | 职责 |
|---|---|
| `onInit()` | 读主题 → `bootstrap()` |
| `onShow()` | `drainInputs()`，回填从输入页带回的标题与科目 |
| `bootstrap()` | 读 `hw_edit_id`，有值 `loadItem` 否则 `startNew` |
| `loadItem(id)` | 按 id 定位；条目已被删除时退回新建态，不报错页 |
| `pushInputPage(...)` | 写 5 个 `chinese_input_*` 键后跳转，`return_key` 每次不同 |
| `drainInputs()` | 读两个回填键、写回字段、立即删除键值防串值 |
| `refreshDue()` | 由 `due` 派生 `dueDisplay` / `remainText` / `remainColor` |
| `setToday` / `setTomorrow` / `setFriday` / `setNextMonday` / `shiftDue(n)` | 日期快捷操作，语义见 §3.1 |
| `toggleDone()` | **即时落盘**切换完成态，不等保存键 |
| `doSave()` | 校验 → `load` → 就地更新或 push → `save` → 清 `hw_edit_id` → 返回 |
| `doDelete()` | 5 秒二次确认后过滤删除 |

### 3.1 日期语义（两个函数不可混用）

| chip | 调用 | 语义 |
|---|---|---|
| 今天 | `dayOffsetStr(0)` | 今天 |
| 明天 | `dayOffsetStr(1)` | 明天 |
| 周五 | `nearWeekdayStr(5)` | **今天或之后最近**的周五。周三记作业时得到两天后那个周五 |
| 下周一 | `nextWeekdayStr(1)` | **严格下一周**的周一。今天就是周一时返回 7 天后，不返回今天 |
| +7天 / +30天 / ±1天 | `shiftDue(n)` | 在当前 `due` 上加减，不改时分 |

这两个函数在 `homework.js` 里分开实现，不能合并：合并后「今天恰好是周五」时点「周五」会跳到下周，与用户预期相反。

### 3.2 即时落盘 vs 延迟提交

本页有两套写盘时机，边界必须清楚：

- **完成态、删除** → 即时落盘。用户勾完往往直接返回，挂在保存键上会静默丢失。
- **标题、科目、日期** → 随保存键提交。

由此产生一条硬约束：`doSave()` **不得覆盖 `done` 字段**。若整条对象替换，用户在保存前切换的完成态会被回退。当前实现只更新 `title` / `subject` / `due` 三个字段。

## 4. 数据字段

存储键 `homework.v1 = { version: 1, items: [] }`，两页共用。

| 字段 | 类型 | 约束 |
|---|---|---|
| `id` | string | `hw_` + 时间戳 36 进制 + 进程内自增。不用 `Math.random`：Vela 同毫秒连续调用可能重复 |
| `title` | string | 必填，`normalizeItem` 时去首尾空白，空标题条目读入时被丢弃 |
| `subject` | string | 可选，自由文本，**当前不关联课程表科目** |
| `due` | string | 必填，公历 `YYYY-MM-DD`，精确到天 |
| `done` | bool | 完成态 |
| `doneAt` | number | 标记完成的时间戳，0 = 未完成；已完成区按此倒序 |
| `createdAt` | number | 创建时间戳，同 DDL 时按此升序稳定排序 |

**刻意不设 `time`（HH:mm）与 `priority`。** 手环一屏三段已是上限，作业的决策信息是「哪天交」；多两个字段只增加录入成本，不影响判断。

**刻意不与 `countdownDays.v2` 合表。** 倒数日「过了就是历史」，作业「过了仍然欠着」——同一份数据里两种语义会打架，且清空倒数日不应连带清空作业。

页面自身状态：`editId` `title` `subject` `due` `done` `dueDisplay` `remainText` `remainColor` `canSave` `errMsg` `delConfirm` `delTimer` `maxLen`（20）。

## 5. 注意事项（坑）

**5.1 Vela 不支持伪类选择器。**
`.chip:last-child { margin-right: 0 }` 会让构建直接失败：

```
Selector type unsupport PseudoClassSelector, name: last-child
ERROR: build error, Error: loader error: UxLoader
```

代价是末位 chip 多出 6px 右边距，`flex: 1` 平分后仅轻微不等宽，可接受。同类不可用的还有后代选择器（`countdown-edit` 里也有告警）。

**5.2 两个输入框必须用独立回填键。**
`hw_title_result` / `hw_subject_result`，不复用 `countdown-edit` 的 `NAME_RESULT_KEY`。同一屏两个输入入口共用一个键会串值——标题被科目覆盖，且不报错。

**5.3 表单页不可作启动入口。**
`onInit` 需等 `store.getTheme` 回调后读 `hw_edit_id` 才能决定新建还是编辑。作为 entry 直启时该链路未就绪，表现为启动即退。验证编辑页必须从列表页点击进入。

**5.4 模拟器显示未激活时 `tap` 无效。**
`vela tap -x 96 -y 344` 返回成功但画面不变（截图采样值相同），`nsh` 也没有 `input` 命令可发 keyevent 唤醒。此时应先用 `vela` 侧手段确认显示已激活，再点击。

**5.5 `if` 与 `display` 的差异。** `if` 会真实插入/移除节点，`display` 只切换可见性。ev-six 要求后者，本页当前全部用 `if`（见 §6）。

## 6. ev-six 合规核查（2026-12-09）

| # | 检查项 | 结论 | 实测/依据 |
|---|---|---|---|
| 2 | 字号只允许 44/30/28/24 | ❌ **违规** | 用了 17 / 16 / 15 / 14 / 13 / 12 / 11px 七档 |
| 3 | 行高比 1.36~1.42 | ❌ 未设置 | 无 `line-height` 声明 |
| 4 | 无 `·` 等分隔符 | ✅ 通过 | 未使用 |
| 8 | 无折行、无省略号 | ❌ **违规** | `.input-text` 写了 `text-overflow: ellipsis` |
| 9 | 卡片 padding ≤ 8px | ❌ **违规** | `.input-row`、`.due-row` 为 `padding: 0 10px` |
| 10 | 单屏 ≤ 442px，超了走 1.5 屏 + 滚动提示 | ⚠️ 部分 | 本页内容约 640px，已用 scroll 承载，但**缺滚动提示** |
| 13 | 页内无 `prompt.showToast` | ✅ 通过 | 错误提示走内联 `err-text` |
| 14 | 条件渲染用 `display`，不用 `if` | ❌ **违规** | 完成态按钮、删除键、占位文案、错误行均为 `if` |
| 1 / 5 / 6 / 7 / 11 / 12 | 其余红线 | ✅ 通过 | 无行内箭头、无徽标、可点性靠底色 |

**改造清单（未执行，待排期）**

1. 字号收敛四档：输入正文 28px、标签 24px，去掉 11~17px。
2. 删除 `text-overflow: ellipsis`。
3. `input-row` / `due-row` padding 改 8px。
4. `if` 改 `display` 绑定。
5. 补滚动提示（内容超 442px 时提示可滚动）。
6. 补 `line-height`。

**结论：本页 14 条自检中 4 条违规、1 条部分达标，不具备 ev-six 交付资格。** 页面渲染尚未在模拟器验证（§5.3、§5.4 两条交互限制未打通），因此改动前应先打通验证通道，避免盲改。
