---
title: "产品布局 · 市集卡片流（Marketplace Feed Grid）"
short_name: "市集卡片流"
short_en: "Feed Grid"
source: https://github.com/hey-yx/ui-specs
section: layouts
tag: "产品布局"
fetched: 2026-12-11
status: full
id: layouts-54
publisher: "UISpecs 产品布局库"
suite: "市集交易套件"
---

# 产品布局 · 市集卡片流（Marketplace Feed Grid）

> 实测原型参考：`www.goofish.com`

以**高权重检索顶栏 + 首屏类目频道矩阵 + 横向胶囊筛选条 + 多列 1:1 封面商品卡片流 + 右侧轻量悬浮工具坞**构成消费级市集骨架，让用户在同一视口内顺滑完成“搜索直达 / 类目导购 / 瀑布逛街 / 一键发布”的闭环。

## 适用产品形态

- C2C 二手闲置市集、垂类好物发现社区、本地生活/团购商品流、素材/模板/插件交易广场。
- **多页协同（市集交易套件）**：常作为首页/发现广场，与 [分面检索页](file:///Users/mac/workspace/active/UISpecs/content/layouts/product--faceted-search-grid.md)、[商品详情舞台](file:///Users/mac/workspace/active/UISpecs/content/layouts/product--commerce-detail-stage.md)、[创作者主页](file:///Users/mac/workspace/active/UISpecs/content/layouts/product--profile-showcase-hub.md) 共享同一套 Brand（如 `Goofish` / `Shopify`）构成完整多页应用。
- 不适合：高密度运维监控与图表驾驶舱（改用 `Cockpit`）、纯输入型 AI 对话入口（改用 `Focal Prompt`）、长篇技术叙事（改用 `Band Editorial`）。

## 骨架拓扑与疏密节奏

```
[ 品牌顶栏：Logo · 居中高权重胶囊搜索栏（含热搜词） · 账户/订单入口 ]
                      (区块呼吸间距 · 可选细条公告)
[ 首屏导购白卡：左 类目索引列表（悬停浮层） | 右 2×2 频道推广卡矩阵 ]
[ 主体商品流白卡：顶部横向胶囊筛选条（猜你喜欢 / 垂类标签...）        ]
[   4–6 列 1:1 封面商品卡片网格：封面 + 2行标题 + 价格/属性 + 卖家背书 ]
                                         (右侧固定轻量悬浮工具坞：发布/消息/回顶)
```

- **疏密分配**：主画布保留浅色低噪背景与大区块圆角白卡间距（**疏**），信息密度集中在每张商品卡内（`1:1` 实拍图 + 两行截断标题 + 强对比价格 + 单行卖家信用，**密**）；严禁在卡片上叠加过载角标、购买按钮或长段描述。
- **渐进扩列**：桌面端随视口宽度从 **4 列 → 5 列 → 6 列** 自然扩列（或使用 `auto-fill` 响应式网格），保证单卡视觉比例恒定而不拉长变形；次级子分类通过类目索引悬停浮层按需展开，不挤占首屏面积。

## 移动端降级（< 768px）

- 顶栏收紧为紧凑单行或双行（Logo/入口与流式全宽搜索框），热搜词条改为横向可滑或折叠；
- 左侧类目索引与 2×2 频道矩阵收拢为横向滑动频道条，避免占用过多首屏纵向高度；
- 核心商品网格强制收紧为 **2 列自适应**（`grid-template-columns: repeat(2, minmax(0, 1fr))`），封面保持 `1:1` 比例，隐藏桌面右侧悬浮工具坞（核心「发布 / 我的」动作移至底部或顶栏）。
