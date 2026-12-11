---
title: "Telegram · 品牌设计语言"
source: https://desktop.telegram.org
section: brands
tag: "品牌规范"
fetched: 2026-12-11
status: full
id: brands-96
publisher: "Telegram 官方站点实测（desktop.telegram.org / telegram.org）"
---

# Telegram · 品牌设计语言（DESIGN.md）

> 来源：[https://desktop.telegram.org](https://desktop.telegram.org)（同源样式：`telegram.css`、`telegram-theme.css`、`main-theme.js`）

## 概览（Overview）

Telegram 是一套**极简原生工具感、高辨识度天蓝主色、夜间石板蓝（Night Blue）深色体系与物理级微动效驱动**的即时通讯与跨平台应用品牌语言：浅色模式采用纯白画布 `#ffffff` 托举克制灰阶与 `1px` 发丝线；深色模式拒绝纯黑，采用标志性的石板海军蓝 `#17212b` / `#232e3c`，并以高饱和天蓝 `#0088cc`（暗色 `#3390ec` / `#5eb0f3`）作为唯一交互主色。

> **搭配边界**：本卡锁定**色板、双主题表面层级、原生字阶、胶囊/底线控件质感与 Telegram 招牌动效参数**；页面骨架由 Product Layout 决定，不强制锁定官网的 Bootstrap 顶栏或单页下载布局。

**核心特征：**
- **双主题原生对等（Light + Night Blue）**：通过 `html[data-theme="light" | "dark"]` 切换；浅色为纯白 `#ffffff` + `#0088cc`，暗色为石板海军蓝画布 `#17212b` + 浮层 `#232e3c` + `#3390ec`，语义对比清晰且不刺眼。
- **零装饰线与 3px 激活指示条**：顶栏去掉阴影，仅保留 `1px solid #e8e8e8`（暗色 `rgba(255,255,255,0.08)`）底边；导航激活/悬停态在底部亮起 `3px` 高、圆角 `2px 2px 0 0` 的品牌蓝横条。
- **原生系统字体栈**：彻底放弃自定义 WebFont 加载延迟，正文字体与等宽字体全部绑定 OS 原生字体（`--native-font` / `--native-mono-font`），正文基准 `15px / 1.6`。
- **招牌物理动效与 View Transitions**：主题切换采用全屏径向 `clip-path` 擦除（`EASE_OUT_QUINT`）+ RLottie 矢量图标帧过渡；功能卡片采用矢量 TGS 动画（`tgsticker`）；设备预览支持悬停无缝切换演示视频。

---

## 色板（Colors）

### 品牌与交互主色
| 语义角色 | Token / 源码值 | Light | Dark | 用途 |
|---|---|---|---|---|
| 品牌主色 | `--bullet-color` / `--d-accent` | `#0088cc` | `#3390ec` | 导航链接、核心链接、活跃指示、项目符号 |
| 主钮背景 | `.td_download_btn` / `--accent-btn-color` | `#1d98dc` / `#2481cc` | `#1c93e3` | 主下载/行动胶囊按钮背景 |
| 主钮悬停 | `.td_download_btn:hover` / `--accent-color-hover` | `#0e8ed4` / `#1a8ad5` | `#3390ec` | 主行动按钮悬停态 |
| 亮蓝强调 | `--d-accent-bright` | `#179cde` | `#5eb0f3` | 暗色模式下的导航激活底条、链接文字、分页按钮 |
| 柔蓝底 | `--d-accent-soft` | `rgba(0, 136, 204, 0.08)` | `color-mix(in srgb, #3390ec 16%, transparent)` | 胶囊按钮悬停浅底、次要高亮背景 |

### 表面、文字与边框（Light / Dark）
| 语义角色 | Token / 源码值 | Light | Dark | 用途 |
|---|---|---|---|---|
| 页面画布 | `--body-bg` / `--d-bg` | `#ffffff` | `#17212b` | 页面底层画布（Night Blue） |
| 卡片 / 浮层表面 | `--box-bg` / `--d-surface` | `#ffffff` | `#232e3c` | 卡片、弹窗、次级表面 |
| 毛玻璃表面 | `--box-bg-blured` | `rgba(255, 255, 255, .84)` | `rgba(34, 34, 34, .84)` | 半透明浮层 |
| 主文字（标题） | `--text-color` / `--d-text` | `#383a3b` / `#000000` | `#e9edf1` / `#ffffff` | H1/H2 标题与强调正文 |
| 次要文字（正文/说明） | `--second-text-color` / `--d-text-muted` | `#67696a` / `#7d7f81` | `#828d99` | 副标题、说明文案、协议脚注 |
| 导航默认文字 | `.nav` | `#a2a2a2` | `#828d99` | 未激活的顶栏辅助文字 |
| 边框 / 分割线 | `--d-border` / `.navbar-inner` | `#e8e8e8` / `rgba(0, 0, 0, 0.14)` | `rgba(255, 255, 255, 0.08)` | 顶栏底边、分页胶囊描边、列表分隔线 |

---

## 排版与字阶（Typography）

### 字体栈
- **正文与界面无衬线（`--native-font`）**：`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
- **等宽字体（`--native-mono-font`）**：`ui-monospace, "SFMono-Regular", "SF Mono", Consolas, "Liberation Mono", Menlo, monospace`
- **字距规则**：全局锁定 `letter-spacing: 0`（仅大号页面标题 `.td_content_title` 使用 `-1px` 收紧）。

### 字阶与字重
| 角色 | 大小 | 字重 | 行高 | 用途 |
|---|---|---|---|---|
| 页面主标题（`.td_content_title`） | `28px`（移动端 `22px`） | `400` | `1.25` | 产品主标题，居中对齐，`letter-spacing: -1px` |
| 产品副标题（`#td_about_tdesktop`） | `17px`（移动端 `14px–16px`） | `300` | `148%` | 一句话价值主张，柔和灰 `#67696a` |
| 文档与正文（`--doc-font-size`） | `15px` | `400` | `1.6`（`--doc-line-height`） | 标准阅读正文、说明列表 |
| 顶栏导航（`.tl_page_head`） | `15px` | `500` | `1.4` | 顶栏链接与语言切换 |
| 辅助与协议脚注（`.td_about_license`） | `14px` | `400` | `1.5` | 次要下载入口、开源协议、版本链接 |
| 侧栏目录（`--side-nav-font-size`） | `13px` | `400` / `500` | `1.5` | 右侧 `ON THE PAGE` 目录导航（宽 `240px`） |

---

## 形状与控件质感（Shapes & Controls）

1. **大胶囊主行动钮（`.td_download_btn`）**：
   - `border-radius: 30px`（全圆角胶囊），`min-width: 266px`，`padding: 10px 14px`，`font-size: 15px`，`line-height: 2`。
   - 纯色扁平填充 `#1d98dc`（无渐变、无厚重外阴影），悬停平滑切为 `#0e8ed4`。
2. **轻量描边胶囊次钮（`.tl_main_download_more_btn` / `.pager li > a`）**：
   - `border-radius: 999px`，`padding: 6px 16px` ~ `10px 22px`，`1px solid rgba(0, 0, 0, 0.14)`（暗色 `--d-border`），透明底 + 品牌蓝文字。
   - 悬停时填充 `8%` 透明度的品牌蓝底（暗色 `--d-accent-soft`）+ `40%` 透明度蓝描边。
3. **顶栏激活底条（`.navbar-tg .nav > li > a:after`）**：
   - 高度 `3px`，圆角 `2px 2px 0 0`，品牌蓝填充，悬停或激活时通过 `scaleX(1) scaleY(1)` 展开。
4. **文档左侧锚点导轨（`.dev_side_nav_rail`）**：
   - 使用连续 SVG `mask-image` 绘制的 `2px` 细轨（含嵌套层级的斜角折线），灰底轨 + 品牌蓝活动滑块随滚动位置平滑同步。

---

## 动画与用户交互（Motion & Interaction）

Telegram 官网的动画遵循**「克制微反馈 + 关键时刻的物理级惊喜」**，核心可复用的 4 套交互机制如下：

### 1. 径向扩散深浅色切换（View Transitions + WAAPI）
- **效果**：点击右上角日/月切换按钮时，页面不是整屏闪变，而是以切换按钮中心 `(cx, cy)` 为圆心，用 `clipPath` 径向擦除整张旧主题快照：
  - **切往暗色（`dark`）**：`800ms`（`WIPE_DARK_MS = 800`），在旧快照上从中心 `0.01px` 扩开一个 `evenodd` 圆孔直至覆盖全屏对角线（`maxR`），把亮色层“抽干”露出底层暗色；
  - **切往亮色（`light`）**：`500ms`（`WIPE_LIGHT_MS = 500`），旧暗色快照从覆盖全屏的 `circle(rpct% at px% py%)` 向按钮中心收缩至 `circle(0%)`。
- **招牌缓动函数**：`cubic-bezier(0.23, 1, 0.32, 1)`（源码注释明确标注为 `Telegram EASE_OUT_QUINT`），起手极快、收尾丝滑且不拖沓。
- **按钮图标同步形变**：按钮本身拥有独立 `view-transition-name: theme-toggle`，旧图标旋转 `-90deg` 缩小至 `0.5` 淡出，新图标从 `+90deg`、`scale(0.5)` 旋入（`500ms cubic-bezier(0.16, 1, 0.3, 1)`）；内部还支持加载 RLottie `.tgs`（`sun_outline.tgs`）在 `<canvas>` 上按当前主题色逐帧重着色播放。
- **无障碍降级**：若用户开启 `prefers-reduced-motion: reduce` 或浏览器不支持 `startViewTransition`，直接瞬切主题与静止帧，不阻塞操作。

### 2. 矢量微动画贴纸（RLottie / TGS）
- 在特性说明卡片（如“Why Telegram?”九宫格）中，使用 WebAssembly RLottie 驱动的轻量化矢量动画（`.dev_page_tgsticker`）代替笨重的 GIF 或视频，保证高分屏锐利度与主题色彩适配。

### 3. 悬停实时演示预览（Hover Video / Demo Swap）
- 移动端/桌面端入口卡片支持 `onmouseover` 触发内联静音 `<video>` 演示（如 `t_main_Android_demo.mp4`），配合 `opacity .2s ease-in-out, transform .2s ease-in-out` 平滑替换静态设备图，移出即暂停复位。

### 4. 标准微交互时长阶梯
| 交互场景 | 时长 | 缓动函数 | 适用组件 |
|---|---|---|---|
| 按钮悬停 / 边框 / 背景色过渡 | `150ms – 200ms` | `ease` / `ease-in-out` | 主下载钮、分页胶囊、主题按钮透明度（`0.7 → 1`） |
| 图标入场 / 弹层显隐 | `150ms – 200ms` | `ease-in-out` | `opacity` + `transform` 组合过渡 |
| 主题图标旋转形变 | `500ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `theme-toggle` 图标切换 |
| 整页径向主题擦除（亮 → 暗 / 暗 → 亮） | `800ms` / `500ms` | `cubic-bezier(0.23, 1, 0.32, 1)` | `::view-transition-old(root)` `clip-path` |
| 品牌 Logo 帧动画（`t-logo-play`） | `500ms` | `steps(30)` | 纸飞机 Logo 序列帧反馈 |
