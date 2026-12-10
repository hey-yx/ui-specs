---
title: "GitHub Primer · Component · Radio"
source: https://raw.githubusercontent.com/primer/design/main/content/components/radio.mdx
section: components
tag: "规范"
fetched: 2026-11-14
status: full
id: comp-primer-radio
publisher: "GitHub Primer"
---

# GitHub Primer · Component · Radio

> 来源：https://primer.style/components/radio

## Usage

Use a radio button in a [radio group](https://primer.style/components/radio-group) to allow users to select one option from a short list of options.

See the [radio group guidelines](https://primer.style/components/radio-group) for more information about usage.

### States

Radio buttons have static dimensions and three different states when checked or unchecked: rest (default), focus, and disabled.

![](https://user-images.githubusercontent.com/2313998/224133514-c583baf4-6dfc-444d-8714-dfc88cc00ff9.png)

### Best practices

- A radio button may not be used on its own: it _must_ be rendered in a group of related radio buttons using a [radio group](https://primer.style/components/radio-group).
- Radio buttons cannot be unchecked, so only use radio buttons when a selection is required
- An individual radio should not have its own validation message or style. Instead, show a validation message on the [radio group](https://primer.style/components/radio-group). For more information, see the Validation Message section in the Forms documentation.
- An individual radio button cannot be marked as required. Instead, make a selection required using the [radio group](https://primer.style/components/radio-group). For more information, see the Required field indicator in the Forms documentation.

## Accessibility

### Known accessibility issues (GitHub staff only)

## Related links

- Forms
- [Form control](https://primer.style/components/form-control)
- [Checkbox](https://primer.style/components/checkbox)
- [Radio group](https://primer.style/components/radio-group)

---

## 通用组件设计规范（Selection · Keyboard · A11y）

### 1. 选型边界与默认态（When to Use & Defaults）

- **适用场景**：互斥单选（N 选 1），且选项数量较少（通常 **2–5 项**）需要全部平铺对照时使用；超过 6–7 项应改用 `Select` 下拉框或可搜索 `Combobox`。
- **必须有默认选中或明确空态**：单选组一旦选中某项后用户无法通过再次点击取消为「全不选」；因此若允许不选，须显式提供「无 / 暂不选择」选项，或预设一个最安全、最常用的默认项。
- **几何规格**：外圆 `16×16px`（`border-radius: 9999px`），选中态内圆实心圆点 `6px–8px`（或厚环边框），边框与背景对比度 `>= 3:1`。

### 2. 卡片式单选（Radio Card / Choice Card）

- 当每个选项带有较长说明、价格或图标（如「套餐选择」「部署区域」）时，可将整张卡片作为 `<label>` 热区（`12px–16px` 内边距、`8px` 圆角、`1px` 边框），选中时卡片边框加粗至 `1.5px–2px` 并切换为强调色，同时仍保留左上/右上角标准单选圆圈作为可识别的互斥语义锚点。

### 3. 键盘与 ARIA 契约（WAI-ARIA Radio Group）

- **组语义**：所有互斥 `<input type="radio">` 共享同一个 `name`，外层包裹 `<fieldset>` + `<legend>`（或 `role="radiogroup"` + `aria-labelledby`）。
- **方向键导航（浏览器原生 / Roving Tabindex）**：
  - `Tab` 将焦点移入当前选中的单选框（若均未选则移入第一项），再次按 `Tab` 直接跳出整个单选组。
  - 组内使用 `↑` / `←` 选中并聚焦上一项，`↓` / `→` 选中并聚焦下一项（循环）。
  - `Space` 选中当前聚焦项。

### 4. 反模式清单（Anti-Patterns）

- 禁止使用独立无标签的单个 `Radio`（单选按钮永远只能成组出现，单项开关请用 `Checkbox` 或 `Switch`）。
- 禁止在单选选项点击切换时直接触发页面跳转或不可逆提交（应等待用户确认提交，或仅用于局部视图切换）。
