---
title: "Claude · Token · 官网实测动效与对比度补全"
source: https://claude.com/
section: tokens
tag: "Token"
fetched: 2026-12-03
status: partial
id: tokens-10
publisher: "Claude · 实测补全"
known: partial
---

# Claude · Token · 官网实测动效与对比度补全

> 来源：[https://claude.com/](https://claude.com/)

---

## 实测概览（1440×900 Chrome computed styles，2026-12-03）

- 画布与主墨：`#faf9f5` 暖羊皮纸底 + `#141413` 暖墨，默认正文字号 `15px`，首屏主标题 `56px`（与 `content/brands/designmd--claude.md` 互补）。
- 珊瑚主色与按钮对比度：品牌卡原色 `#cc785c` 压白字对比度偏低，小号按钮/文字用深压变体 `#a9583e`（配 `#ffffff` 达 4.95:1）或以 `#141413` 暖黑实心按钮配 `#faf9f5` 白字，大块珊瑚卡片配深墨 `#141413` 字（6.8:1）。
- 同板辅色：`#efe9de` 暖米卡片底、`#181715` 深炭代码展示区、`#e8e2d5` 分割线。

## 实测过渡时长与缓动（Chrome computed transitions）

| 元素/场景 | 实测时长 | 缓动曲线 |
| --- | --- | --- |
| 折叠列表与微交互 | `120ms`（`0.12s`） | `ease` |
| 链接与正文导航悬停 | `200ms`（`0.2s`） | `ease` / `ease-in-out` |
| 轻容器边框与色阶过渡 | `220ms`（`0.22s`） | `ease` |
| 锚点与次级按钮状态 | `250ms`（`0.25s`） | `ease` |
| 标签页与徽标展开 | `300ms`（`0.3s`） | `cubic-bezier(0.165, 0.84, 0.44, 1)` |
| 面板与区域显示切换 | `400ms`（`0.4s`） | `ease-in` |
| 主 CTA 按钮与卡片重排 | `500ms`（`0.5s`） | `cubic-bezier(0.19, 1, 0.22, 1)` |
| 图标描边与视觉演示 | `750ms`（`0.75s`） | `cubic-bezier(0.19, 1, 0.22, 1)` |
| 间距补档（4px 基数） | `4px` / `8px` / `16px` / `24px` / `32px` | 与品牌卡栅格一致 |
