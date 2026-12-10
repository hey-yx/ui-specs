---
title: "Fluent 2 · Component · Button 按钮"
source: https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/stories/src/Button/ButtonBestPractices.md
section: components
tag: "规范"
fetched: 2026-11-08
status: full
id: components-fluent-2--button
publisher: "Microsoft"
---

# Fluent 2 · Component · Button 按钮

> 来源：[https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/stories/src/Button/ButtonBestPractices.md](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/stories/src/Button/ButtonBestPractices.md)

## Best practices

### Layout

- For dialog boxes and panels, where people are moving through a sequence of screens, right-align buttons with the
  container.
- For single-page forms and focused tasks, left-align buttons with the container.
- Always place the primary button on the left, the secondary button just to the right of it.
- Show only one primary button that inherits theme color at rest state. If there are more than two buttons with
  equal priority, all buttons should have neutral backgrounds.
- Don't use a button to navigate to another place; use a link instead. The exception is in a wizard where "Back" and
  "Next" buttons may be used.
- Don't place the default focus on a button that destroys data. Instead, place the default focus on the button that
  performs the "safe act" and retains the content (such as "Save") or cancels the action (such as "Cancel").
- When overriding layout styles, ensure buttons are always at least 24px by 24px to meet [WCAG target size requirements](https://w3c.github.io/wcag/understanding/target-size-minimum.html). This is already covered by our default styles for all buttons but SplitButton for all size variants if no style customizations are used.
- Only use a small SplitButton if the user has specifically chosen a compact layout, or if there is an equally efficient alternative method to perform the same action.

### Content

- Use sentence-style capitalization—only capitalize the first word. For more info, see
  [Capitalization](https://docs.microsoft.com/en-us/style-guide/capitalization) in the Microsoft Writing Style Guide.
- Make sure it's clear what will happen when people interact with the button. Be concise; usually a single verb
  is best. Include a noun if there is any room for interpretation about what the verb means.
  For example, "Delete folder" or "Create account".

---

## 通用组件设计规范（Anatomy · States · A11y）

### 1. 解剖结构与变体层级（Anatomy & Hierarchy）

- **单屏主按钮配额**：一个工作区视口内仅保留 **1 个** `primary` 实心主按钮，承担唯一核心推进动作；其余并列操作降级为 `secondary`（描边/浅底）、`subtle`（透明底仅文字/图标）或 `transparent`（行内微操作）。
- **图标与标签组合**：
  - `Leading icon + Label`：常规操作（如 `+ 新建`、`↓ 导出`），图标与文字间距 `6px–8px`，图标尺寸与 `font-size` 齐平（通常 `16px`）。
  - `Icon-only`：仅在空间受限的工具栏/表头使用，**必须**提供 `aria-label` 与 `Tooltip` 说明，且不可承载破坏性主操作。
- **SplitButton / ToggleButton**：需要区分「主动作」与「附加选项」时使用 SplitButton（主触发区与下拉箭头间保留 `1px` 分隔线）；需要表达持久开关态（如加粗、静音）时使用 `aria-pressed` 切换按钮。

### 2. 交互四态与防连击（States & Loading）

| 状态 | 视觉与行为规范 | 工程约束 |
| --- | --- | --- |
| **Default** | 明确区分主/次/幽灵层级，文字单行不换行（`white-space: nowrap`） | 最小触控尺寸：桌面 `>= 24×24px`（推荐 `32px–36px` 高），移动端 `< 768px` `>= 44×44px` |
| **Hover / Active** | 明度微调（如 ±6%–10%）或按压微缩 `scale(0.98)`（`100ms–150ms`） | 不可在 Hover 时改变按钮宽高或导致邻近元素抖动 |
| **Focus-visible** | 仅键盘导航时显示 `2px` 实线外框（`outline-offset: 2px`） | 对比度 `>= 3:1`，不可被 `overflow: hidden` 裁切 |
| **Disabled / Loading** | 异步提交期间切换为 Loading 并锁定宽度（防止 spinner 出现时按钮抖动），保留文字或替换为 `加载中...` | 破坏性按钮（删除/重置）默认不设为 `autoFocus`；防重复提交优先锁定交互而非直接置灰丢失焦点 |

### 3. 键盘与 ARIA 契约

- 语义元素优先使用原生 `<button type="button">`（表单提交用 `type="submit"`），禁止用 `<div>` / `<span>` 模拟点击。
- **键盘响应**：`Enter` 与 `Space` 均可激活（原生 `<button>` 自动支持；若模拟链接跳转请改用 `<a href>`）。
- **状态同步**：加载中设置 `aria-busy="true"`；切换按钮设置 `aria-pressed="true|false"`；带弹出菜单的按钮设置 `aria-haspopup="menu"` 与 `aria-expanded`。

### 4. 反模式清单（Anti-Patterns）

- 禁止同一对话框/工具栏出现两个以上高饱和实心按钮争抢视线。
- 禁止用纯模糊词（"确定"、"好"、"提交"）作为破坏性或关键决策按钮文案，应使用「动词 + 对象」（如「删除文件夹」「保存并发布」）。
