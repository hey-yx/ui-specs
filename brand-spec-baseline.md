# `content/brands/` 最小必填章节基线与缺口审计

> 适用范围：`content/brands/designmd--*.md`（共 89 篇）。兼容目前库内三种标题体系（标准英文 `Overview`、编号英文 `1. Visual Theme...`、中文实测 `概览`），按语义维度校验完整性。

## 1. 最小必填章节基线（7+1 维）

每篇品牌文档须至少覆盖以下 **7 项核心必填维度**（含 `+1` 推荐/准必填响应式维度）：

| 序号 | 语义维度 | 允许的 H2 标题写法（不区分大小写） | 最低内容要求 |
| --- | --- | --- | --- |
| 1 | **定位与气质** | `Overview` / `1. Visual Theme & Atmosphere` / `概览` | 品牌定位、视觉基调、核心场景 |
| 2 | **色板与对比度** | `Colors` / `2. Color Palette & Roles` / `色板...` | 画布/表面/文字/主强调/语义色确切 Hex 或 CSS 变量 |
| 3 | **字体与字阶** | `Typography` / `3. Typography Rules` / `字阶...` | 字体栈、字号阶梯、字重、行高与字距 |
| 4 | **布局与间距** | `Layout` / `5. Layout Principles` / `间距与圆角` / `布局、间距...` | 容器最大宽度、栅格/间距基准、基础圆角 |
| 5 | **组件语言** | `Components` / `4. Component Stylings` / `组件语言` / `组件与键盘...` | 按钮、输入框、卡片/表格、导航/状态标签样式约定 |
| 6 | **物理质感与动效** | `Elevation & Depth` / `Shapes` / `6. Depth & Elevation` / `动效...` | 阴影/边框层级、圆角体系或动效曲线/时长 |
| 7 | **禁忌与适用边界** | `Do's and Don'ts` / `7. Do's and Don'ts` / `边界` / `适用边界` | 明确不可做的反模式、不适用场景 |
| +1 | **响应式降级**（推荐必填） | `Responsive Behavior` / `8. Responsive Behavior` / `响应式行为` | 断点（如 `< 768px`）与移动端布局/字号收缩规则 |

## 2. 全库缺口审计结果（89 篇）

- **8 项全部达标**：**89 / 89（零缺口）**
  - 已完成补齐：`designmd--airbnb.md`（补充 `Do's and Don'ts`）、`designmd--family.co.md` 与 `designmd--typeless.md`（补充 `组件语言` 与 `响应式行为`）、4 篇中文实测站（补充 `响应式行为`）以及 22 篇 `VoltAgent` 品牌文档（将各自 `Layout` 内的 `Breakpoints` 数据升格为独立 `Responsive Behavior` 章节）。
