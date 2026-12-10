---
title: "Polaris · Form layout 表单布局"
source: https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/components/layout-and-structure/form-layout.mdx
section: components
tag: "规范"
fetched: 2026-10-20
status: full
id: components-3
publisher: "Shopify Polaris"
---

# Polaris · Form layout 表单布局

> 来源：[https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/components/layout-and-structure/form-layout.mdx](https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/components/layout-and-structure/form-layout.mdx)

---

Use form layout to arrange fields within a form using standard spacing. By default it stacks fields vertically but also supports horizontal groups of fields.

## Best practices

Forms should:

- Be considerate of merchants’ time and privacy by only asking for information that’s required
- Group related tasks under section titles to provide more context and make the interface easier to scan
- Follow a logical, predictable order—for example, always ask for first name first, and last name second on forms

---

## Content guidelines

### Form section title

Form section titles should follow the content guidelines for [headings and subheadings](https://polaris.shopify.com/content/actionable-language#headings-and-subheadings).

### Field label

A label is a short description of a field. Labels are not help text, and they shouldn’t be used to provide instruction, but they should be meaningful and clearly indicate what is expected. Labels should be:

- Placed above or beside the form field
- Short and succinct (1–3 words)
- Written in sentence case (the first word capitalized, the rest lowercase)

#### Do

- Email address

#### Don’t

- What is your email address?

#### Do

- Phone number

#### Don’t

- My phone number is:

### Help text

Help text provides extra guidance to people filling out a form field. This text is easy for people to ignore, so merchants should not need to depend on it to fill out a form. As with all forms, help text should be succinct and easy to read.

---

## Related components

- To arrange the largest sections of a page, [use the layout component](https://polaris.shopify.com/components/layout-and-structure/layout)

---

## 通用表单布局与工程规范（Grid · States · A11y）

### 1. 排布模型与间距节奏（Layout & Rhythm）

- **默认单列优先**：表单主阅读动线采用自上而下的**单列垂直堆叠**（`max-width: 560px–640px`），扫描速度与填报完成率显著高于多列错落表单；字段间距 `16px–20px`，分组（`FormGroup`）间距 `28px–32px`。
- **何时允许水平成组（Condensed / Inline Group）**：仅在语义天然成对且总宽可控的字段使用同行并排（最多 `2–3` 列，列间距 `12px–16px`），例如：
  - `名（First name）` + `姓（Last name）`
  - `国家/地区` + `省/州` + `邮编`
  - `日期范围`（开始日期 — 结束日期）或 `货币 + 金额`
- **响应式降级（`< 768px`）**：所有水平成组自动折叠为 `1fr` 单列堆叠；标签统一置于输入框上方（`Top-aligned`），避免窄屏下左侧标签被挤压换行。

### 2. 标签、提示与校验四态（Label · Help · Error）

| 元素 | 位置与排版规范 | 无障碍关联 |
| --- | --- | --- |
| **Field Label** | 紧贴控件上方（距输入框 `6px`），字重 `500`，禁止只用 `placeholder` 代替 Label | `<label for="...">` 严格绑定控件 `id` |
| **必填/选填标记** | 若多数必填，仅在少数选填项标 `(可选)`；若多数选填，仅在必填项标 `*`（并 `aria-required="true"`） | 禁止仅靠红色星号颜色区分，需有文字或语义属性 |
| **Help Text** | 置于控件下方 `4px–6px`，弱化字色且对比度 `>= 4.5:1` | 通过 `aria-describedby` 关联 |
| **Inline Error** | 校验失败时**紧贴出错字段下方**渲染红色图标 + 明确修正建议（如「请输入有效的 11 位手机号」），输入框边框切为错误色 | 设置 `aria-invalid="true"`，错误信息容器加入 `aria-describedby`（顺序在 Help Text 之前） |

### 3. 校验时机与提交控制（Validation Timing）

- **失焦校验 + 实时消错**：首次输入时不打断用户（`onBlur` 校验），一旦出现错误则在用户修改过程中实时清除错误提示（`onChange` 消错），避免挫败感。
- **提交汇总（Error Summary）**：表单较长时，点击提交若存在多个错误，在表单顶部渲染可点击锚点的错误汇总条，并自动将焦点移至汇总条或第一个出错输入框。
- **操作栏位置**：单页表单操作按钮**左对齐**贴合表单左缘（主按钮在左，取消/重置在右）；弹窗/抽屉内表单操作栏按弹层规范对齐。

### 4. 反模式清单（Anti-Patterns）

- 禁止将不相关字段为了「填满横向空间」强行拼成三列或四列网格。
- 禁止用顶部弹出 Toast 代替字段下方的行内错误提示（Toast 消失后用户不知道错在哪一格）。
