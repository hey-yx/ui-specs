---
title: "GitHub Primer · Component · Form control"
source: https://raw.githubusercontent.com/primer/design/main/content/components/form-control.mdx
section: components
tag: "规范"
fetched: 2026-11-14
status: full
id: comp-primer-form-control
publisher: "GitHub Primer"
---

# GitHub Primer · Component · Form control

> 来源：https://primer.style/components/form-control

## Usage

Use form controls when requiring data input from the user. For example, creating a new repo configuring settings, and logging in.

This component is a helper component to keep layouts consistent and ensure the correct ARIA attributes are set. You can find some of Primer's form components listed in the [Related links](#related-links) section.

## Anatomy

![diagrams labeling the anatomy of a text field and a checkbox field](https://user-images.githubusercontent.com/2313998/171692166-43d45c4b-509a-4f68-9e8b-1577658b493e.png)

Form controls allow users to provide data. At a minimum, they include an input and label. They may also include a caption and required field indicator.

To learn more about anatomy, input methods, forms structure, validation, and more, please refer to our [Forms guidance](https://primer.style/ui-patterns/forms/overview).

## Accessibility

### Required Fields

When using symbols -e.g., an asterisk (*)- to indicate particular fields are required within a form, consider adding a "Required fields are marked with an asterisk (\*)" message at the top of the form for extra clarity.

When marking a control as required, opt to mark the form control as required instead of the input contained within it. The form control will ensure that the required state is passed down to the input element.

        {`

    Form Input Label

    `}
    Set the required field in the form control

    {`

    Form Input Label

    `}
    Don’t set the required field on the underlying input

### Known accessibility issues (GitHub staff only)

## Related links

- [Forms](https://primer.style/ui-patterns/forms/overview)
- [Checkbox](https://primer.style/components/checkbox)
- [Checkbox group](https://primer.style/components/checkbox-group)
- [Radio](https://primer.style/components/radio)
- [Radio group](https://primer.style/components/radio-group)
- [Text input](https://primer.style/components/text-input)
- [Textarea](https://primer.style/components/textarea)
- [Select](https://primer.style/components/select)

---

## 通用组件设计规范（Anatomy · Binding · A11y）

### 1. 解剖结构（5-Slot Anatomy）

```
[ Label 标签 ]  [ * 必填标记 / (可选) ]
[ Leading / Control 控件槽位：Input / Select / Textarea ]
[ Caption 静态说明文字（可选） ]
[ Validation 错误/成功校验提示（条件出现） ]
```

- **垂直间距纪律**：`Label → Control` 为 `6px`（紧密绑定归属关系）；`Control → Caption / Validation` 为 `4px–6px`；相邻两个 `FormControl` 之间距 `16px–20px`（严格遵循格式塔接近性原则，组内距显著小于组间距）。
- **宽度策略**：控件宽度应**暗示预期输入长度**（如邮编/验证码用窄框 `120px–160px`，邮箱/标题用 `320px–480px` 或 `100%` 表单列宽），避免所有字段无脑拉满 `100%`。

### 2. 状态与动态绑定（States & Binding）

- **唯一 ID 绑定**：`FormControl` 自动生成唯一 `id`，确保 `<label htmlFor={id}>` 与控件 `id` 一一对应。
- **描述链路拼接（`aria-describedby`）**：同时存在 `Validation` 与 `Caption` 时，控件的 `aria-describedby` 按「校验信息 ID + 说明文字 ID」顺序拼接，让屏幕阅读器优先播报错因再播报常规提示。
- **校验视觉反馈**：
  - `error`：控件边框切为错误色（对比度 `>= 3:1`），校验文案前缀带错误图标（不单靠颜色区分）。
  - `success`：仅在异步唯一性检查（如用户名可用、优惠码有效）时使用，常规必填通过无需满屏打绿勾。

### 3. 响应式与反模式（Responsive & Anti-Patterns）

- `< 768px` 下禁用左右并排的 `Horizontal Label`（左标签右控件），统一回落为 `Top-aligned` 垂直堆叠，控件高度 `>= 44px` 且输入字号 `>= 16px`（防止 iOS Safari 聚焦自动放大页面）。
- 禁止把本该作为 `Caption` 的格式要求（如「至少 8 位含数字」）塞进 `placeholder`——用户一输入就会消失。
