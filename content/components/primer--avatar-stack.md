---
title: "GitHub Primer · Component · Avatar stack"
source: https://raw.githubusercontent.com/primer/design/main/content/components/avatar-stack.mdx
section: components
tag: "规范"
fetched: 2026-11-14
status: full
id: comp-primer-avatar-stack
publisher: "GitHub Primer"
---

# GitHub Primer · Component · Avatar stack

> 来源：https://primer.style/components/avatar-stack

![A diagram of three avatars stacked next to each other.](https://user-images.githubusercontent.com/586552/203208345-b110f45e-f7e5-4fab-b972-f5d31e809f22.png)

## Usage

Stacked avatars can be used to show multiple collaborators or participants when there is limited space available. When you hover over the stack, the avatars will reveal themselves.

### Best practices

- Use AvatarStack when space is limited
- Don’t use AvatarStack if there is adequate space to show 4 avatars or less.

## Anatomy

Avatar stack displays a minimum of 2 avatars and a maximum of 4 avatars.
Only the 20px avatar size is currently used in the avatar stack.

## Options

### Alignment

The default avatar stack is left-aligned. You can right-align the component for layouts that are better suited for it.

## Accessibility

### Known accessibility issues (GitHub staff only)

## Related components

- [Avatar](https://primer.style/components/avatar)
- [Avatar pair](https://primer.style/components/avatar-pair)

---

## 通用组件设计规范（Stacking · Overflow · A11y）

### 1. 堆叠密度与上限控制（Stacking & Caps）

- **可见上限**：默认最多直接渲染 **3–5 个**头像；超出时在最右侧渲染一个等尺寸数字计数胶囊（如 `+8`），避免无限横向拉长破坏表格或卡片布局。
- **负间距重叠**：相邻头像重叠量控制在直径的 **25%–35%**（例如 `24px` 头像用 `margin-left: -6px` 至 `-8px`），每个头像带有 `2px` 与底面同色的隔离环（`box-shadow: 0 0 0 2px var(--sheet)`）。
- **z-index 顺序**：默认从左到右递增或递减保持全站一致；悬停/键盘聚焦单个头像时可微幅展开间距（`margin-left: 2px`）并临时提升 `z-index`（`150ms ease-out`）。

### 2. 溢出查看与交互（Overflow Disclosure）

- 当存在 `+N` 溢出胶囊时，点击或悬停 `+N` 应通过 `Popover` 或轻量列表展示全部参与者姓名与角色，禁止截断后无处可查。
- 列表中如超过 10 人，Popover 内支持纵向滚动（最大高度 `240px`）。

### 3. 无障碍与反模式（A11y & Anti-Patterns）

- 若 `AvatarStack` 仅用于展示协作者数量，外层用 `role="group"` + `aria-label="共 5 位协作者：张三、李四等"`；若每项可点击跳转到个人主页，应作为独立 `<a>` 列表渲染并用键盘 `Tab` 逐个可达。
- 禁止在移动端表格窄列里堆叠超过 3 个头像导致挤压主标题换行。
