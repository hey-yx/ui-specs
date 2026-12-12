# `content/layouts/` 统一规范与纯洁度基线

> 适用范围：`content/layouts/product--*.md`（共 14 篇）。与 [brand-spec-baseline.md](file:///Users/mac/workspace/active/UISpecs/brand-spec-baseline.md) 形成正交互补：**Layout 只管骨架拓扑、疏密节奏与响应式降级；Brand 只管色板、字体、圆角、阴影与微动效**。

## 1. 最小必填结构（5 维）

每篇 `product--*.md` 文档必须严格包含以下 5 个维度：

| 序号 | 维度 | 规范要求 |
| --- | --- | --- |
| 1 | **Frontmatter 元数据** | 必填 `title`、`short_name`、`short_en`、`source`、`section: layouts`、`tag: "产品布局"`、`fetched`、`status: full`、`id`、`publisher`；若属于多页协同套件，补充 `suite`（如 `"市集交易套件"`） |
| 2 | **定位与原型** | `> 实测原型参考：...` + 一句话概括布局核心拓扑与闭环动作 |
| 3 | **适用产品形态** | 明确「适用场景」「明确不适用场景（并指明替代 Layout）」以及「多页协同（若属于套件则列出上下游页面 Layout）」 |
| 4 | **骨架拓扑与疏密节奏** | ASCII 骨架拓扑图 + 疏/密分配原则 + 渐进披露/扩列规则 |
| 5 | **移动端降级（`< 768px`）** | 断行/折叠/列数收缩规则，触控热区保持 `>= 44px` |

## 2. 纯洁度红线（禁止混入具体视觉样式值）

为避免 Layout 与 Brand 冲突，所有 `content/layouts/product--*.md` 与 `site/src/data/layout-presets.ts` 必须遵守：
- **严禁写入具体品牌色值**（如 `#FFE60F`、`#FF4F24`、`#3B3B3B` 等 Hex/RGB）；预设 CSS 只能使用语义变量（`var(--canvas)`、`var(--sheet)`、`var(--ink)`、`var(--muted)`、`var(--line)`、`var(--accent)`、`var(--on-accent)`）。
- **严禁写入品牌级具体视觉尺寸**（如 `72px 顶栏`、`108px 头像`、`border-radius: 16px`、具体字号或字体名）。
- **允许的数值仅限三类结构约束**：
  1. 视口与断点（`1280×800`、`375×812`、`< 768px`）；
  2. 比例、列数与阅读行宽（如 `4–6 列`、`1:1` 封面比例、`38em–44em` 行宽、`65% : 35%` 分栏）；
  3. 通用可用性底线（触控高度 `>= 44px`、`1px` 极细分隔线或 `overflow-x: clip`）。
