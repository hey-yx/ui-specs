---
title: "Linear · Token · 官网实测动效与阶梯表面补全"
source: https://linear.app/
section: tokens
tag: "Token"
fetched: 2026-12-03
status: partial
id: tokens-14
publisher: "Linear · 实测补全"
known: partial
---

# Linear · Token · 官网实测动效与阶梯表面补全

> 来源：[https://linear.app/](https://linear.app/)

---

## 实测概览（1440×900 Chrome computed styles，2026-12-03）

- 画布与主墨：`#08090a` / `#010102` 极暗画布 + `#f7f8f8` 主字（正文 `16px`，`h1` `64px`），四级暗色表面阶梯（`#0f1011` / `#141517` / `#191a1d` / `#23252a` 发丝边），暮光紫 `#5e6ad2` / `#828fff` 主色 + 状态绿 `#27a644`。
- 亮暗对比纪律：`#5e6ad2` 在 `#08090a` 暗底上配白字或提亮至 `#828fff` 作暗底文字链接（7.1:1）；辅色分隔用 `1px` 低对比发丝线 `#23252a`（非文本界面轮廓可加亮至 `#3e414a` 达 3:1）。

## 实测过渡时长与缓动（Chrome computed transitions）

| 元素/场景 | 实测时长 | 缓动曲线 |
| --- | --- | --- |
| 顶栏、按钮与快捷键链接 | `100ms`（`0.1s`） | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| 图标悬停反馈 | `150ms`（`0.15s`） | `ease` |
| 命令面板与卡片焦点 | `160ms`（`0.16s`） | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| 列表与下拉菜单展开 | `200ms`（`0.2s`） | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| 图表路径与面板揭示 | `700ms`（`0.7s`） | `cubic-bezier(0.32, 0.72, 0, 1)` |
| 状态脉冲圆点循环（实测） | `1600ms` / `2800ms`（`1.6s` / `2.8s`） | CSS keyframe animation |
| 减动效兜底 | `0.01ms` | `prefers-reduced-motion: reduce` |
| 间距基准 | `4px` / `8px` / `16px` / `24px` / `32px` | 与 `designmd--linear.app.md` 一致 |

---

## 工作台应用层实测（1280×800 登录态，2026-12-09）

> 实测来源：`https://linear.app`（Inbox 双栏视图与 Issues 列表视图，Light Theme）。

- **整体骨架拓扑（无全屏全局顶栏）**：
  - **全高左侧边栏（`nav`）**：`244px` 宽（`--sidebar-width: 244px`），浅色主题 `--bg-sidebar-color: lch(94.44% 0.5 282 / 1)`（`#efeff0`；暗色 `--bg-sidebar-dark: #09090a`）。自身无右边框，水平内边距 `12px`，导航项高 `28px`、纵向间隔 `1px`。
  - **内嵌圆角主卡片容器（`main` / `#appBorders`）**：`margin: 8px 8px 36px 244px`，`border-radius: 12px`，`border: 1px solid var(--bg-border-color)`（高分屏 `@media (min-resolution: 192dpi)` 下为 `0.5px`；浅色 `#e2e2e2`，暗色 `#212224`）。
    - **Inbox 视图**：`main` 内左右双栏 split-pane（左列表 `399.5px`，带 `44px` 顶栏 + 右详情 `627px`）。
    - **Issues 视图**：默认无常驻右侧栏（`Open details` 开关收起），顶部双层顶栏总高 `87.5px`（第一层 `44px` 面包屑/新建 + 第二层 `43.5px` 视图标签/筛选）。
  - **底部 Agent 工具条**：右下角高 `28px`（`--agent-toolbar-height: 28px`），左下角 `?` 帮助按钮 `25×24px`。
- **列表密度与字体**：
  - Issues 分组头高 `38px`；Issues 列表行高 `44px`（上下内边距 `4px`，左内边距 `16px`，**行间无分割线**）；Inbox 列表行高 `55px`。
  - 字体栈：`Inter Variable, Arial, Helvetica, sans-serif` + 等宽 `Berkeley Mono`；基础 UI 字号 `12px–13px`（`0.75rem` / `13px`）。
- **工作台表面与圆角变量**：`--bg-base-color-light: #f9f9fa`（暗色 `#121213`）、`--content-color-light: #b0b5c0`（暗色 `#6b6f76`）、`--content-highlight-color-light: #23252a`（暗色 `#fff`）、`--control-border-radius: 4px`、`--border-radius: 8px`、`--scrollbar-width: 11px`。
