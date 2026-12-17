---
title: "实测案例 · WorkBuddy Manager 账号池与反代网关控制台（含完整动效）"
source: https://github.com/ithtelab/workbuddy-manager
section: cases
tag: "实测案例"
fetched: 2026-12-16
status: full
id: cases-workbuddy-manager
publisher: "UISpecs 实测案例库"
---

# 实测案例 · WorkBuddy Manager 账号池与反代网关控制台

> 在线可交互 Demo：[打开 WorkBuddy Manager 动效实测页](/cases/project-workbuddy-manager/index.html)  
> 选型组合：**Layout `product--cockpit-dashboard` × Brand `designmd--workbuddy-manager` × Motion `ui-specs--motion-implementation`**

本案例以开源项目 `ithtelab/workbuddy-manager` 为原型，使用 UISpecs 单源 Token 与 33 条组件过渡配方构建单文件零依赖控制台，重点验证 **LDC 柔灰无边框胶囊卡、macOS 磁吸浮动 Dock 与高频微交互** 在桌面端与移动端的落地效果。

---

## 一、真机效果实测

### 桌面端 `1280×800`
![WorkBuddy Manager 桌面端 1280×800 实测截图](/img/cases/workbuddy-manager-1280.png)

### 移动端 `375×812`
![WorkBuddy Manager 移动端 375×812 实测截图](/img/cases/workbuddy-manager-375.png)

---

## 二、核心设计与动效拆解

| 模块 | 采用规范与参数 | 交互与动效实现 |
|---|---|---|
| **顶栏工具条与分段器** | 按「入口 `⌘K` → 状态（语言 / 池切换 / 暗色）」排布 | 滑块采用 `250ms cubic-bezier(0.22, 1, 0.36, 1)` 平滑位移，切换池子或时间窗同步触发数字滚动 |
| **KPI 统计区（`StatCard`）** | `rounded-[20px]`、`#F4F4F5` 柔灰无边框底色、右上 `24×24px` 圆徽章 | `350ms` 上浮入场 + `55ms` 步长交错；数字通过 `requestAnimationFrame` 做 `easeOut` 滚动并锁定 `tabular-nums` |
| **14 天趋势舞台** | 非对称 `1.85fr : 1fr` 布局 + 真实工作日峰谷数据 | 切换指标时 SVG 路径以 `stroke-dashoffset`（`650ms`）描边展开，悬停显示吸附十字线与数值浮窗 |
| **底部 `FloatingDock`** | 按功能域分组分隔线（总览 / 资源 / 网关 / 控制） | 桌面端鼠标滑过按距离实时磁吸放大（最高 `1.38×`）；长按 `500ms`（位移 `< 8px`）可自由拖动，点图钉一键复位；`< 768px` 收拢为右下角分组弹出菜单 |
| **账号表与详情抽屉** | `wb-first-left` 首列左对齐、其余列居中 + `16px` 抗锯齿图标 | 点击「探测」图标旋转 `550ms` 后切换为翡翠绿打勾并弹出 Toast；点击行项从右侧滑出详情抽屉（`400ms` 进 / `350ms` 出） |
