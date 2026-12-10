---
title: "Wise · Token · 官网实测动效与辅色补全"
source: https://wise.com/
section: tokens
tag: "Token"
fetched: 2026-12-03
status: partial
id: tokens-13
publisher: "Wise · 实测补全"
known: partial
---

# Wise · Token · 官网实测动效与辅色补全

> 来源：[https://wise.com/](https://wise.com/)

---

## 实测概览（1440×900 Chrome computed styles，2026-12-03）

- 画布与主色：`#ffffff` 纯白 / `#e8ebe6` 鼠尾草灰底 + 深森林绿 `#163300`（按钮底与重锚点）+ 鲜柠绿 `#9fe870`（亮面重点与深森林底文字），正文 `18px` / `26px` 行高（墨色 `#454745`），`h2` `34px`，顶栏高 `76px`，胶囊圆角 `9999px`。
- 对比度纪律：`#9fe870` 鲜柠绿不能直接做白底文字，白底文字与图标用 `#163300`（14.4:1）或 `#2f5711`（8.1:1）；`#9fe870` 用于深森林底 `#163300` 上的按钮/徽章或作为主按钮背景配 `#163300` 深字（9.9:1），浅底层用 `#e2f6d5`。

## 实测过渡时长与缓动（Chrome computed transitions）

| 元素/场景 | 实测时长 | 缓动曲线 |
| --- | --- | --- |
| 列表微反馈 | `100ms`（`0.1s`） | `ease` |
| 胶囊按钮与标签交互 | `150ms`（`0.15s`） | `ease-in-out` |
| 面板内容切换 | `200ms`（`0.2s`） | `ease` |
| 汇率表单与弹层显隐 | `300ms`（`0.3s`） | `ease` |
| `button` 标志性胶囊状态展开 | `350ms`（`0.35s`） | `cubic-bezier(0.8, 0.05, 0.2, 0.95)` |
| `a` / `svg path` 图标跟随过渡 | `350ms`（`0.35s`） | `cubic-bezier(0.8, 0.05, 0.2, 0.95)` |
| 抽屉与大卡片位移 | `400ms`（`0.4s`） | `cubic-bezier(0.3, 0, 0.1, 1)` |
| 减动效兜底 | `0.01ms` | `prefers-reduced-motion: reduce` |
| 间距基准 | `4px` / `8px` / `16px` / `24px` / `32px` | 与 `designmd--wise.md` 一致 |
