---
title: "Umami Zen · Token · Zen tokens 值快照"
source: https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/packages/react-zen/src/styles/theme.css
section: tokens
tag: "Token"
fetched: 2026-12-02
status: partial
id: tokens-7
publisher: "Umami Zen"
known: partial
---

# Umami Zen · Token · Zen tokens 值快照

> 来源：[https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/packages/react-zen/src/styles/theme.css](https://raw.githubusercontent.com/umami-software/zen/ec284fbfca698cd8e92db78316684e460c6d58ed/packages/react-zen/src/styles/theme.css)

---

## 版本与记账口径

- 组件库：`@umami/react-zen@0.255.0`，npm 包 `gitHead` 为 `ec284fbfca698cd8e92db78316684e460c6d58ed`，本文所有行号对应该 commit。
- 应用：Umami `v3.5.0`，`package.json` 声明依赖 `@umami/react-zen: ^0.255.0`；应用层覆盖见 `src/app/global.css`（[https://raw.githubusercontent.com/umami-software/umami/v3.5.0/src/app/global.css](https://raw.githubusercontent.com/umami-software/umami/v3.5.0/src/app/global.css)）。
- Zen master 已切到另一套 shadcn token 命名，不能拿 master 当 0.255.0 的取值来源。
- 下表 hex 由 `theme.css` 的 oklch 值按 sRGB 转出，标 derived；`var()` 别名已按同一文件展开。原文值是 oklch，写 CSS 时可以直接用原文。
- Umami 站点实例把主色改成 `#3080ff`，该值不在上游仓库里，属于实例覆盖，不作为体系基准值。

## 中性色板（--zen-palette-50..950）

| Token | 原文值 | hex（derived） | 文件:行号 |
| --- | --- | --- | --- |
| `--zen-palette-50` | `oklch(0.985 0 0)` | `#fafafa` | theme.css:148 |
| `--zen-palette-100` | `oklch(0.97 0 0)` | `#f5f5f5` | theme.css:149 |
| `--zen-palette-200` | `oklch(0.922 0 0)` | `#e5e5e5` | theme.css:150 |
| `--zen-palette-300` | `oklch(0.87 0 0)` | `#d4d4d4` | theme.css:151 |
| `--zen-palette-400` | `oklch(0.708 0 0)` | `#a1a1a1` | theme.css:152 |
| `--zen-palette-500` | `oklch(0.556 0 0)` | `#737373` | theme.css:153 |
| `--zen-palette-600` | `oklch(0.439 0 0)` | `#525252` | theme.css:154 |
| `--zen-palette-700` | `oklch(0.371 0 0)` | `#404040` | theme.css:155 |
| `--zen-palette-800` | `oklch(0.269 0 0)` | `#262626` | theme.css:156 |
| `--zen-palette-900` | `oklch(0.205 0 0)` | `#171717` | theme.css:157 |
| `--zen-palette-950` | `oklch(0.145 0 0)` | `#0a0a0a` | theme.css:158 |

## 语义 token（Light / Dark）

| 角色 | Token | Light | Dark | 行号（Light / Dark） |
| --- | --- | --- | --- | --- |
| canvas / raised | `--zen-surface-raised` | `#fafafa` | `#262626` | 39 / 175 |
| 卡片 / 浮层 | `--zen-surface` | `#ffffff` | `#171717` | 38 / 174 |
| overlay | `--zen-surface-overlay` | `#ffffff` | `#171717` | 41 / 177 |
| sunken | `--zen-surface-sunken` | `#f5f5f5` | `#262626` | 40 / 176 |
| inverted | `--zen-surface-inverted` | `#171717` | `#f5f5f5` | 42 / 178 |
| disabled | `--zen-surface-disabled` | `#fafafa` | `#262626` | 43 / 179 |
| 主文字 | `--zen-fg` | `#171717` | `#f5f5f5` | 46 / 182 |
| 次要文字 | `--zen-fg-muted` | `#737373` | `#a1a1a1` | 47 / 183 |
| 禁用文字 | `--zen-fg-disabled` | `#a1a1a1` | `#737373` | 48 / 184 |
| 默认边框 | `--zen-border` | `#d4d4d4` | `#404040` | 51 / 187 |
| 弱边框 | `--zen-border-muted` | `#e5e5e5` | `#303030` | 52 / 188 |
| 强边框 | `--zen-border-strong` | `#a1a1a1` | `#525252` | 53 / 189 |
| 交互底 | `--zen-interactive-bg` | `#f5f5f5` | `#262626` | 56 / 192 |
| 交互 hover | `--zen-interactive-bg-hover` | `#e5e5e5` | `#404040` | 57 / 193 |
| 交互 pressed | `--zen-interactive-bg-pressed` | `#d4d4d4` | `#525252` | 58 / 194 |
| 焦点环 | `--zen-focus-ring` | `#a1a1a1` | `#737373` | 61 / 197 |
| 主色（组件库默认） | `--zen-primary` | `#171717` | `#f5f5f5` | 34 / 170 |
| 主色文字（组件库默认） | `--zen-primary-fg` | `#ffffff` | `#171717` | 35 / 171 |

暗色下 `--zen-primary` 默认是 `--zen-palette-100`，`--zen-primary-fg` 是 `--zen-palette-900`；Umami 应用层在 global.css 把亮暗两态都覆盖成品牌蓝，所以实际应用里主色不随主题反转。

## 状态色

| 状态 | 基准 | 浅底 | 深字 | Light 行号 |
| --- | --- | --- | --- | --- |
| Info | `--zen-status-info` #2b7fff | `--zen-status-info-bg` #eff6ff | `--zen-status-info-fg` #1c398e | 65 |
| Success | `--zen-status-success` #00c950 | `--zen-status-success-bg` #f0fdf4 | `--zen-status-success-fg` #0d542b | 69 |
| Warning | `--zen-status-warning` #f0b100 | `--zen-status-warning-bg` #fefce8 | `--zen-status-warning-fg` #733e0a | 73 |
| Error | `--zen-status-error` #fb2c36 | `--zen-status-error-bg` #fef2f2 | `--zen-status-error-fg` #82181a | 77 |

暗色只改底色与文字：`--zen-status-*-bg` 改成基准色 20% 透明度，`--zen-status-*-fg` 改成同族 100 阶（theme.css 暗色段）。

## 圆角、内边距、间距与阴影

| Token | 值 | 含义 | 文件:行号 |
| --- | --- | --- | --- |
| `--zen-radius` | `0.375rem` | 控件与卡片圆角，注释写 6px | theme.css:6 |
| `--zen-padding-x` | `0.75rem` | 紧凑容器水平内边距 | theme.css:8 |
| `--zen-padding-y` | `0.5rem` | 紧凑容器垂直内边距 | theme.css:9 |
| `--zen-gap` | `0.75rem` | 网格与控件组间距 | theme.css:10 |
| `--zen-shadow` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` | 默认阴影，等同 Tailwind shadow-md | theme.css:7 |

阴影档位与字号档位来自 Tailwind 默认主题：`shadow-sm 0 1px 2px rgb(0 0 0 / 0.05)`、`shadow-md` 即上表 `--zen-shadow`、`shadow-lg 0 10px 15px -3px rgb(0 0 0 / 0.1)`、`shadow-xl 0 20px 25px -5px rgb(0 0 0 / 0.1)`；字号 12/14/16/18/20/24/30/36/48/60/72/96/128px 见 `content/type/zen.umami.is--fonts.md`。

## 动效

| 场景 | 时长 | 缓动 | 出处 |
| --- | --- | --- | --- |
| 手风琴 / 折叠面板展开 | 300ms | ease-out | `dist` 中 `transition-all duration-300 ease-out` |
| 浮层进场 | 200ms | ease-out | `dist` 中 overlay 过渡类 |
| 浮层退场 | 150ms | ease | `data-[ending-style]:duration-150` |
| 加载指示 | 1.2s / 1.6s 循环 | linear / ease-in-out | `styles.css` 的 spinner 与 dots keyframes |

组件库没有统一的动效 token，上面是实际类名的分布；页面按场景取档时仍走 `GAP_RULES` 的动效条，交互微动效 200 到 300ms 与这里一致。`prefers-reduced-motion` 由使用方兜底。

## 应用层覆盖（Umami v3.5.0）

| 项目 | 值 | 文件:行号 |
| --- | --- | --- |
| 品牌主色 | `--zen-primary: oklch(62.3% 0.214 259.815);`（oklch 62.3% 0.214 259.815，derived #2b7fff） | global.css:10 |
| 主色文字 | `oklch(98.5% 0 0)`，derived #fafafa | global.css:11 |
| 正文字体 | `var(--font-inter)`，回退 sans-serif | global.css:1 |
| 正文尺寸 | `font-size: 0.875rem;`（14px） | global.css:29 |

应用层把主色在 light/dark 都锁成品牌蓝，覆盖了组件库暗色下近白的主色。
