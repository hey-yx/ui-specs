---
title: "Vercel · Token · 官网实测动效与表面补全"
source: https://vercel.com/
section: tokens
tag: "Token"
fetched: 2026-12-03
status: partial
id: tokens-11
publisher: "Vercel · 实测补全"
known: partial
---

# Vercel · Token · 官网实测动效与表面补全

> 来源：[https://vercel.com/](https://vercel.com/)

---

## 实测概览（1440×900 Chrome computed styles，2026-12-03）

- 画布与主墨：`#fafafa` 柔白画布 / `#ffffff` 卡片 + `#171717` 主墨，默认正文字号 `16px` / 行高 `24px`，主标题 `64px` / `400`，顶栏高 `64px`，控件圆角 `6px`。
- 同板辅色分层（来源 `content/brands/designmd--vercel.md`）：纯黑 CTA `#171717`（配白字 17.9:1）之外，技术高亮与图表可选薄荷青 `#50e3c2`、紫罗兰 `#7928ca`、品红 `#ff0080` 与链接蓝 `#0070f3` / `#0072f5`（浅底配深字）。

## 实测过渡时长与缓动（Chrome computed transitions）

| 元素/场景 | 实测时长 | 缓动曲线 |
| --- | --- | --- |
| 按钮、链接与摘要展开 | `150ms`（`0.15s`） | `cubic-bezier(0.4, 0, 0.2, 1)` |
| 轻表面悬停切换 | `150ms`（`0.15s`） | `cubic-bezier(0.4, 0, 0.2, 1)` |
| 容器与卡片入场揭示 | `200ms`（`0.2s`） | `cubic-bezier(0, 0, 0.2, 1)` |
| 顶栏吸顶与折叠面板 | `300ms`（`0.3s`） | `cubic-bezier(0.4, 0, 0.2, 1)` |
| 文字与徽标退场 | `300ms`（`0.3s`） | `cubic-bezier(0, 0, 0.2, 1)` |
| 标签渐变与状态切换 | `500ms`（`0.5s`） | `cubic-bezier(0, 0, 0.2, 1)` |
| 装饰线与图形过渡 | `700ms`（`0.7s`） | `linear` |
| 减动效兜底 | `0.01ms` | `prefers-reduced-motion: reduce` |
| 间距与圆角摘要 | `4px` / `8px` / `16px` / `24px` / `32px`；控件 `6px`、卡片 `8px` | 对应 `designmd--vercel.md` |

---

## 控制台工作台实测（1280×800 登录态，2026-12-09）

> 实测来源：`https://vercel.com`（Team Overview / Project 详情页 / Team Settings，Light Theme）。

- **整体骨架拓扑（已演进为侧边栏架构，无旧版双层横向 Tab 栏）**：
  - **固定左侧边栏（`.dash-sidebar`）**：`256px` 宽（`--sidebar-width: 256px`），背景 `--ds-background-200`（`#FAFAFA`），`1px` 右边框 `--ds-gray-400`（`#EBEBEB`）；顶区 `92px`（Scope 切换器 + `Find [F]`），导航项高 `36px`、`rounded-md`。进入 Project 详情页或 Team Settings 时，左侧边栏直接原地向下钻取，不在主区叠加第二层内嵌侧边栏。
  - **单层粘性顶栏（`sticky top-0`）**：`56px` 高（`--navbar-height: 56px`），3 列 Grid 居中面包屑，背景 `#FAFAFA`，下边框 `1px solid #EBEBEB`，左槽 `pl-4`（`16px`）。
  - **主内容区两档容器宽度**：CSS Grid 居中轨道（`--geist-page-margin: 24px`）：
    - **Standard 档（Overview / Project 详情）**：`--dashboard-layout-width-standard: 1620px`（`1280` 视口下内容宽 `961px`）。Overview 为双栏（左 Usage/Alerts `404px` + 右 Projects `533px`，间距 `24px`）；Project 详情下方为 3 列等宽卡片（`gap: 16px`）。
    - **Compact 档（Team Settings）**：`--dashboard-layout-width-compact: 914px`，单列居中 Fieldset 卡片（`.material-base`），圆角 `6px`，描边 `--ds-shadow-border`（`0 0 0 1px #00000014, 0 0 0 1px var(--ds-background-200)`），内边距 `20px`，底栏 `<footer>` 高 `56px`、背景 `#FAFAFA`、`border-t border-gray-400`。
- **字体与字号层级**：`GeistSans` + `Geist Mono`；`.text-heading-20` `20px/26px (600, -0.4px)`、`.text-heading-16` `16px/24px (600, -0.32px)`、`.text-heading-14` `14px/20px (600, -0.28px)`、`.text-button-14/12` `500`、`.text-copy-14/13` `14/20px` & `13/18px (400)`、`.text-label-14/13/12` `400`。
- **核心 `--ds-*` 表面与交互 Token**：`--ds-background-100: #FFFFFF`、`--ds-background-200: #FAFAFA`、`--ds-gray-400: hsl(0,0%,92%)`、`--ds-gray-900: hsl(0,0%,30%)`、`--ds-gray-1000: hsl(0,0%,9%)`、`--ds-gray-alpha-400: #00000014`（描边）、`--ds-gray-alpha-500: #00000036`（Hover 描边）、`--ds-blue-700: hsl(212, 100%, 48%)`（焦点色）。
