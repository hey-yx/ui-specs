---
title: "UISpecs · Drawer & Bottom Sheet 抽屉与移动端底垫"
source: https://github.com/hey-yx/ui-specs
section: components
tag: "规范"
fetched: 2026-12-10
status: full
id: components-ui-specs--drawer-bottom-sheet
publisher: "UISpecs 组件库"
---

# UISpecs · Drawer & Bottom Sheet 抽屉与移动端底垫

> 适用场景：表格行详情编辑、复杂筛选器、多字段设置面板、移动端快捷选择与上下文操作单（Action Sheet）。

---

## 1. 桌面端 Drawer vs 移动端 Bottom Sheet 切换契约

- **桌面端（`>= 768px`）**：优先从**右侧滑入**（Right Drawer），用于详情查看、日志流、筛选器或辅助编辑，允许用户一边参照左侧主列表/画布一边修改；左侧抽屉仅用于主导航菜单。
- **移动端（`< 768px`）**：同一组件自动降级为从**底部滑入的 Bottom Sheet**（顶部居中放置 `36×4px` 拖拽把手，上方 `16px` 圆角），单手拇指热区更友好，避免窄屏侧滑抽屉把内容压成极窄一条。

---

## 2. 尺寸档位与内部滚动（Sizing & Scrolling）

| 档位 | 桌面端宽度 | 典型用途 |
| --- | --- | --- |
| **Compact** | `360px–420px` | 筛选条件、快捷设置、通知中心 |
| **Standard** | `480px–560px` | 列表项详情、标准创建/编辑表单 |
| **Wide** | `640px–760px`（上限 `<= 70vw`） | 代码 Diff、JSON/日志检查器、多段配置 |

- **头部与底部固定**：`Header`（标题 + 关闭 `×`）与 `Footer`（取消/保存操作栏）固定在抽屉上下两端；**仅中间 `Body` 区域 `overflow-y: auto`**，并保留 `16px–24px` 左右内边距。
- **移动端高度**：Bottom Sheet 最大高度 `<= 88dvh`，内容不足时自适应内容高度，顶部留出至少 `12dvh` 遮罩以提示用户可点击或下滑关闭。

---

## 3. 手势、关闭防丢与层级（Gestures & Safety）

- **下滑关闭**：移动端 Bottom Sheet 在 `Body` 滚动条处于顶部（`scrollTop === 0`）时，允许向下拖拽超过 `30%` 高度或快速轻扫关闭；拖拽过程中禁止误触发内部列表滚动。
- **未保存保护**：若抽屉内表单已被修改（Dirty State），点击遮罩或按 `Esc` 时应拦截并弹出轻量确认（「放弃未保存的更改？」），防止误触丢失长表单。
- **层级**：抽屉贴靠视口边缘，与底层画布之间用 `1px` 分割线 + 柔和单侧阴影区分；若开启阻塞态则配半透明遮罩并锁定底层 `body` 滚动。

---

## 4. 无障碍与反模式（A11y & Anti-Patterns）

- **焦点管理**：与模态 Dialog 一致——标 `role="dialog"` + `aria-modal="true"` + `aria-labelledby`，打开时聚焦抽屉标题或首个安全控件，关闭时将焦点归还触发行（如表格中的「详情」按钮，**非常关键**，否则键盘用户会迷失在表头）。
- **反模式清单**：
  - 禁止在抽屉内部再向右滑出第二个抽屉（多层抽屉嵌套应在同一个抽屉内用面包屑/返回箭头切换视图）。
  - 禁止把关键保存按钮放在需要滚动到底部才能看到的 `Body` 末尾，应固定在 `Footer`。
