---
title: "产品布局 · 分面检索页（Faceted Search Grid）"
short_name: "分面检索页"
short_en: "Faceted Search"
source: https://github.com/hey-yx/ui-specs
section: layouts
tag: "产品布局"
fetched: 2026-12-11
status: full
id: layouts-56
publisher: "UISpecs 产品布局库"
suite: "市集交易套件"
---

# 产品布局 · 分面检索页（Faceted Search Grid）

> 实测原型参考：`www.goofish.com/search`

面向**明确检索意图**的高效筛选与结果对照布局：移除首屏营销 Hero 与频道推广图，将顶部区域让位给两层结构化分面筛选条（排序下拉、区间输入、区域弹出层、多选属性标签与迷你翻页器），下方紧接等宽多列结果网格与底部分页器。

## 适用产品形态

- 电商/闲置搜索结果页、素材/模板高级检索页、房源/招聘多条件筛选列表、企业目录与资源库检索。
- **多页协同（市集交易套件）**：承接 [市集卡片流](file:///Users/mac/workspace/active/UISpecs/content/layouts/product--marketplace-feed-grid.md) 顶栏搜索提交，点击结果卡片进入 [商品详情舞台](file:///Users/mac/workspace/active/UISpecs/content/layouts/product--commerce-detail-stage.md)。
- 不适合：无条件逛街型首页发现流（改用 `Marketplace Feed Grid`）、对话式 AI 搜索（改用 `Focal Prompt`）或需要左侧树形菜单的三栏工单台（改用 `Three-Col Triage`）。

## 骨架拓扑与疏密节奏

```
[ 品牌顶栏：Logo · 居中胶囊搜索栏（带当前检索词） · 账户/订单 ]
[ 主结果白卡顶部 · 双行结构化筛选区：                          ]
[   第 1 行：排序胶囊下拉组（综合/最新/价格） + 区间输入 | 区域 + 迷你翻页 ]
[   第 2 行：横向多选属性复选框组（个人/包邮/全新/保障标签...） ]
[ 主结果区：4–6 列 1:1 封面卡片网格（与市集卡同源，严格对齐）  ]
[ 底部右对齐分页器：上一页 · 页码方块组 · 下一页 · 跳页输入    ]
```

- **疏密分配**：条件筛选区横向两层收紧（**密**），去掉一切轮播图与装饰Banner；结果区保持统一的卡片大小、留白与悬停浮起反馈（**疏**），让用户把精力集中在多条件交叉比对上。
- **渐进交互**：价格区间输入框默认紧凑占位，Hover/Focus 时平滑展开「确定」按钮；区域等复杂层级筛选收进点击弹层（Popover），避免铺满左侧边栏挤占网格列数。

## 移动端降级（< 768px）

- 顶栏搜索框流式全宽，双行筛选区简化为「排序 + 筛选抽屉按钮 + 横向快筛胶囊条」，点击「筛选」弹出全屏或半屏底部抽屉承载价格区间与区域多选；
- 结果网格收紧为 **2 列自适应**（`grid-template-columns: repeat(2, minmax(0, 1fr))`）；
- 复杂页码跳转器降级为精简「上一页 / 当前页 / 下一页」或触底自动加载。
