---
title: "Teenage Engineering · Style · 精密硬件与包豪斯工业美学"
source: https://teenage.engineering/
section: brands
tag: "品牌规范"
fetched: 2026-12-03
status: full
id: brands-89
publisher: "Teenage Engineering · 站点抽取"
---

# Teenage Engineering · Style · 精密硬件与包豪斯工业美学

> 来源：[https://teenage.engineering/](https://teenage.engineering/)（含 `/products`、`/store` 子页与 `375×812` 实测）

---

## 概览

Teenage Engineering（teenage.engineering）以包豪斯功能主义与精密合成器硬件面板闻名：整站用纯黑 `#000000` / `#0f0e12` 顶部与页脚托起冷工业灰 `#d3d4d7` / `#f5f5f5` 栅格面板，依靠极细分隔线、等宽/工程字体与微浮雕立体几何取代传统营销渐变与花哨投影，每一格都像实体工业设备的规格铭牌。

## 色板（1440×900 Chrome + CDP CSS 变量实测）

| 角色 | 值 | 来源变量/用途 | 对比度备注 |
| --- | --- | --- | --- |
| 纯黑主底 | `#000000` | 首页主画布、导航栏、页脚底色 | 配 `#f5f5f5` 19.3:1 |
| 深炭黑 | `#0f0e12` | `--te-black`，深色区块与交互高对比墨色 | 配 `#f5f5f5` 17.8:1 |
| 工业冷灰底 | `#d3d4d7` | 首页浮雕网格面板底色 | 配 `#000000` 14.3:1 |
| 产品灰白底 | `#f5f5f5` | `--te-white` / `--product-background-color`（`/products` 子页底色） | 配 `#000000` 19.3:1 |
| 纯白底 | `#ffffff` | `/store` 商城子页与表单输入底 | 配 `#000000` 21.0:1 |
| 浅灰分隔线 | `#e5e5e5` | `--te-grey-100`，面板与输入框边框 | — |
| 中浅灰 | `#cccccc` | `--te-grey-200`，次级分隔 | — |
| 禁用灰 | `#b2b2b2` | `--te-grey-300`，`--grid-divider-color` 与禁用字段字 | — |
| 工程灰标 | `#7f7f7f` | `--te-grey-700`，占位提示符 | 装饰/占位用途 |
| 次要深灰文字 | `#4d4d4d` | `--te-grey-900`，工业灰面板上的说明文字 | 压 `#d3d4d7` 5.82:1 / 压 `#f5f5f5` 7.7:1 |
| 中度灰（微调） | `#595959` | `--te-grey-600` 原值 `#767676` 在 `#f5f5f5` 下 4.19:1，小字建议深压至 `#595959`（derived） | 压 `#f5f5f5` 6.4:1 |

## 字阶与排版

- 字体栈（CDP `@font-face`）：`te-20, te-40, Unicode, franxurter, TechnoType, sans-serif`（零外链环境下可用系统等宽配几何无衬线降级，标 derived）
- 子页主标题（`/store`）：`32px`
- 正文与说明：`16px` / 行高 `24px`（`1.5`）
- 紧凑标注与目录序号：`14px` / `12px`

## 布局、间距、圆角与阴影

- 间距系统：基于 `--client-width` 流体缩放（`--space-xs: calc(.0102041 * var(--client-width))`，`--space-sm: calc(.0204082 * var(--client-width))`），桌面端等比落在 `8px` / `16px` / `20px` / `32px` 档位
- 控件边框与圆角：`1px` 细线（`--field-border-color: #e5e5e5`），极收敛圆角 `8.67px`（`calc(.0204082 * var(--client-width))`）或 `0px` 直角网格单元
- 页脚（Footer）：高度 `96px`，底色 `#000000`，文字 `#e5e5e5`，上下内边距 `33px`
- 投影：`#00000080 0px 4px 16px`（仅作浮层提示 `--message-box-shadow`，网格单元靠 `1px` 线与浮雕光影区分）
- 子页与移动端验证：`/products` 采用 `#f5f5f5` 浅底陈列、`/store` 采用 `#ffffff` 商城白底；`375×812` 下零横向溢出（`scrollWidth: 375`）。

## 动效（Chrome + CDP 实测）

| 组件/场景 | 实测时长 | 缓动/说明 |
| --- | --- | --- |
| 图标与格栅高亮切换 | `150ms`（`0.15s`） | `cubic-bezier(.3, 0, .2, 1)` |
| 卡片按压与产品图状态 | `200ms`（`0.2s`） | `cubic-bezier(.3, 0, .2, 1)` |
| 浮层与弹窗揭示（derived 对齐同曲线） | `300ms`（`0.3s`） | `cubic-bezier(.3, 0, .2, 1)` |
| 列表渐显与加载条（实测 CSS keyframes） | `1000ms`（`1 秒`）/ `2000ms`（`2 秒`） | `@keyframes bulge` / `_load_hiku9_1` |
| 跑马灯与装饰循环周期（实测 CSS） | `5000ms`（`5 秒`）/ `7000ms`（`7 秒`）/ `15000ms`（`15 秒`） | `@keyframes _mrq-scroll_1k63w_1` |
| 减动效兜底 | `0.01ms` | `(prefers-reduced-motion: reduce)` 实测已声明 |

## 组件与键盘焦点规则

- 键盘聚焦态（CDP 实测）：图片链接显式保留可见阴影框作为焦点反馈，非图片控件统一使用 `2px` 实线反差外框（深底用 `#f5f5f5`，浅底用 `#000000`）。
- 表单字段：桌面端输入/选择框高 `32px–36px`（原站原生 `<select>` `22px` 需在应用端抬高至 `>= 24px` / 移动端 `>= 44px`），`1px solid #e5e5e5` 边线。

## 响应式行为（< 768px）

- **实测视口**：`375×812` 下零横向溢出（`scrollWidth: 375`）。
- **控件与格栅收缩**：桌面端 `32px–36px` 输入/选择框（原站原生 `<select>` `22px`）在 `< 768px` 抬高至 `>= 44px`；产品目录格栅与硬件参数矩阵折叠为单列或双列紧致排列，保留 `1px solid #e5e5e5` 工业网格分隔线。

## 适用边界

- **最适合网站**：硬件仪器/音频合成器官网、物联网与机器人参数工作台、工程实验工具面板、极客工业风产品目录与技术发布会。
- **不适合网站**：消费级大众电商商城（换 `Nothing`）、B2B 多列复杂监控告警大表（换 `Carbon`）、温柔人文长文阅读（换 `Claude` / `Daylight`）。
