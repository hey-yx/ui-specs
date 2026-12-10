---
title: "GitHub Primer · Component · Checkbox"
source: https://raw.githubusercontent.com/primer/design/main/content/components/checkbox.mdx
section: components
tag: "规范"
fetched: 2026-11-14
status: full
id: comp-primer-checkbox
publisher: "GitHub Primer"
---

# GitHub Primer · Component · Checkbox

> 来源：https://primer.style/components/checkbox

## Usage

Use checkboxes to allow users to select multiple items from a list of individual items, or to mark one individual item as selected.

### States

Checkboxes have static dimensions and three different states: rest (default), focus, and disabled.

![An image showing checkboxes with three different states, rest, focus, and disabled.](https://user-images.githubusercontent.com/586552/204882576-5b698ce7-c471-4f4e-9f33-c861842f5743.png)

### Selected states

Checkboxes are capable of showing two forms of selection: checked (left) or indeterminate (right).

![An image showing checkboxes selected as checked and indeterminate](https://user-images.githubusercontent.com/586552/204883614-01743d25-1f7d-4261-b59d-8dd7ceaf29d3.png)
The indeterminate state is colored in some browsers (e.g. Safari) and grey in others (e.g. Chrome).

### Best practices

- An individual checkbox should not have its own validation message or style. Instead, show a validation message on the [checkbox group](https://primer.style/components/checkbox-group). For more information, see the Validation Message section in the Forms documentation.
- While there are certain use cases where an individual checkbox may be required, the most common use case is to require a selection from a [checkbox group](https://primer.style/components/checkbox-group). In this case, an individual checkbox button should not be marked as required, but the checkbox group should be marked as required instead. For more information, see the Required field indicator in the Forms documentation.

## Accessibility

### Known accessibility issues (GitHub staff only)

## Related links

- Forms
- [Form control](https://primer.style/components/form-control)
- [Checkbox group](https://primer.style/components/checkbox-group)
- [Radio](https://primer.style/components/radio)
- [Radio group](https://primer.style/components/radio-group)

---

## 通用组件设计规范（States · Hit Target · A11y）

### 1. 核心状态机（5 States）

| 状态 | 视觉表现 | 语义属性 |
| --- | --- | --- |
| **Unchecked** | 空心方框（`16×16px`，`4px` 圆角），`1px–1.5px` 中性边框，对比度 `>= 3:1` | `checked={false}` |
| **Checked** | 主题强调色实心填充 + 高对比度白色 `✓` 图标 | `checked={true}` |
| **Indeterminate（半选）** | 主题强调色填充 + 居中水平短横线 `—`，仅用于全选父节点下部分子项被选中的树/表格表头 | `el.indeterminate = true` + `aria-checked="mixed"` |
| **Disabled** | 降透明度或浅灰填充 + `cursor: not-allowed`，保留当前选中与否的轮廓区分 | `disabled` |
| **Invalid（校验错误）** | 边框切为语义错误色，下方关联行内错误提示 | `aria-invalid="true"` + `aria-describedby` |

### 2. 热区尺寸与文案对齐（Hit Target & Alignment）

- **热区要求**：视觉方框虽为 `16×16px`，但可点击热区（`<label>` 包裹复选框 + 文字）桌面端高度至少 `24px–32px`，移动端 `< 768px` 至少 `44px`；点击文字标签必须能切换勾选。
- **多行文本对齐**：当选项标签折行时，复选框应与**第一行文字的垂直中心**对齐（`align-self: flex-start; margin-top: 2px–3px`），不可垂直居中漂浮在多行文本中间。
- **辅助说明（Caption）**：可在标签下方缩进对齐（与标签文字左缘对齐，而非压在复选框正下方）提供一行补充说明。

### 3. 键盘与 ARIA 契约

- 原生使用 `<input type="checkbox">`；自定义实现时须标 `role="checkbox"` 与 `aria-checked="true|false|mixed"`。
- **键盘交互**：`Tab` 移入/移出；`Space` 切换勾选状态（注意：**`Enter` 不应切换独立复选框**，而是交由外层表单提交或保持无动作）。
- 多项成组时外层包裹 `<fieldset>` + `<legend>`（或 `role="group"` + `aria-labelledby`）。

### 4. 反模式清单（Anti-Patterns）

- 禁止在「点击即刻生效」的独立设置开关上误用 Checkbox（即时生效且无需提交按钮的开关请用 `Switch`；Checkbox 用于选择项目或随表单一并提交）。
- 禁止把复选框和单选框混在同一个未分区的视觉列表里。
