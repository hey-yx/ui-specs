---
title: "Fluent 2 · Component · Menu 菜单"
source: https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-menu/stories/src/Menu/MenuBestPractices.md
section: components
tag: "规范"
fetched: 2026-11-08
status: full
id: components-fluent-2--menu
publisher: "Microsoft"
---

# Fluent 2 · Component · Menu 菜单

> 来源：[https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-menu/stories/src/Menu/MenuBestPractices.md](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-menu/stories/src/Menu/MenuBestPractices.md)

## Best practices

### Do

- Use `MenuTrigger` as the first child of `Menu`.
- Use `MenuList` as the only child of `MenuPopover`.
- Create nested menus as separate components.
- Use the `hasIcons` prop for alignment if only some menu items have icons.
- Use the `hasCheckmarks` prop for alignment if only some menu items are selectable.
- Use `MenuItemLink` if the menu item should navigate to a new page
- Use `positioning={{ autoSize: true }}` if the Menu could potentially be clipped by the top of the page when forced to render above the trigger, or render past the bottom of the page when forced to render below the trigger (these can happen at high zoom or on small devices). Optionally: use `autoSize: true` for all Menus to force them to stay within the viewport and have their own scrollbars if there is overflow.

### Don't

- Don't render focusable or clickable items inside menu items.
- Don't use more than 2 levels of nested menus.
- Don't use verbose secondary content for menuitems.
- Don't mix checkboxes and radio items without `MenuGroup`.

---

## 通用组件设计规范（Anatomy · States · A11y）

### 1. 解剖结构与对齐规则（Anatomy & Alignment）

- **标准构成**：`MenuTrigger`（触发器）→ `MenuPopover`（定位浮层，自带 `4px–8px` 内边距与边界防裁切）→ `MenuList`（菜单项容器）→ `MenuItem` / `MenuGroup` / `MenuDivider`。
- **列对齐纪律**：同一组 `MenuList` 中只要有任意一项含前置图标或勾选标记（Check/Radio），其余无图标项必须保留等宽占位缩进（即 `hasIcons` / `hasCheckmarks`），保证所有项的文字左缘严格对齐在同一条垂线上。
- **分组与危险操作**：相关动作按职责用 `MenuGroup` + `MenuDivider` 分组（每组建议 `<= 6` 项）；「删除/移除」等破坏性动作独立置于最末组，使用语义危险色并留出分隔线。
- **嵌套深度上限**：最多 **2 级**（主菜单 → 一级子菜单）；超过 2 级应改用 `Command Palette`（`⌘K`）、树形导航或分段选择面板。

### 2. 交互状态与视口防裁切（States & Positioning）

| 状态 | 规范 |
| --- | --- |
| **Hover / Keyboard Active** | 整行浅底高亮（行高 `32px–36px`，左右内边距 `10px–12px`），快捷键提示（如 `⌘C`）右对齐且用弱化色 |
| **Checked / Selected** | 单选（`menuitemradio`）与多选（`menuitemcheckbox`）在左侧固定槽位展示 `✓` 或实心圆点，单选/多选不可混在同一 `MenuGroup` |
| **Overflow / Flip** | 接近视口上下/左右边缘时自动翻转方向（Flip）并限制最大高度（如 `min(360px, 60dvh)`）启用内部滚动 |
| **移动端（`< 768px`）** | 行高增至 `>= 44px`；项数超过 5 项的上下文菜单可降级为底部 Action Sheet |

### 3. 键盘与 ARIA 契约（WAI-ARIA Menu Pattern）

- **触发器**：标 `aria-haspopup="menu"`、`aria-expanded="true|false"`；按 `Enter` / `Space` / `↓` 打开并聚焦首项，`↑` 打开并聚焦末项。
- **菜单容器**：`MenuList` 标 `role="menu"`，选项分别用 `role="menuitem"`、`role="menuitemcheckbox"`（带 `aria-checked`）、`role="menuitemradio"`（带 `aria-checked`）。
- **方向键游走（Roving Tabindex）**：打开后用 `↑` / `↓` 在菜单项间循环移动焦点（跳过 `disabled` 项或保持 `aria-disabled="true"` 可读），`→` 展开子菜单，`←` 收起子菜单，`Esc` 关闭菜单并将焦点归还触发器。
- **链接型菜单项**：跳转到新页面时使用 `<a role="menuitem">`（`MenuItemLink`），支持中键/Ctrl+Click 新标签页打开。

### 4. 反模式清单（Anti-Patterns）

- 禁止把 Menu 当作静态侧边导航栏（站点导航请用 `<nav>` + `<a>`）。
- 禁止在单个 `MenuItem` 内塞入可单独点击的小按钮、输入框或两行以上长说明（行内微操作请改用 `Popover`）。
