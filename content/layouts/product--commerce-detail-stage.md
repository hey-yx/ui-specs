---
title: "产品布局 · 商品详情舞台（Commerce Detail Stage）"
short_name: "商品详情舞台"
short_en: "Detail Stage"
source: https://github.com/hey-yx/ui-specs
section: layouts
tag: "产品布局"
fetched: 2026-12-11
status: full
id: layouts-55
publisher: "UISpecs 产品布局库"
suite: "市集交易套件"
---

# 产品布局 · 商品详情舞台（Commerce Detail Stage）

> 实测原型参考：`www.goofish.com/item`

将单品交易或数字资产的**视觉验真**与**交易决策**拆成左右双栏舞台：顶部收窄的紧凑搜索顶栏与商家信息条，下方左侧为粘性（`sticky`）缩略图+主图画廊，右侧为价格、保障背书、可折叠正文、吸底双拼主行动钮与结构化参数，底部自然承接关联推荐商品流。

## 适用产品形态

- 电商单品详情页、C2C 闲置物品详情页、数字模板/插件/课程购买页、房源/票务详情页。
- **多页协同（市集交易套件）**：承接 [市集卡片流](file:///Users/mac/workspace/active/UISpecs/content/layouts/product--marketplace-feed-grid.md) 与 [分面检索页](file:///Users/mac/workspace/active/UISpecs/content/layouts/product--faceted-search-grid.md) 的卡片点击，并通过卖家信息条链接至 [创作者主页](file:///Users/mac/workspace/active/UISpecs/content/layouts/product--profile-showcase-hub.md)。
- 不适合：需要双向实时编辑对比的工具（改用 `Split Stage`）、多指标监控驾驶舱（改用 `Cockpit`）或纯长文阅读（改用 `Band Editorial`）。

## 骨架拓扑与疏密节奏

```
[ 紧凑顶栏：Logo · 纯搜索框（无热搜词） · 账户/订单 ]
[ 顶部卖家/商家档案条：头像 + 认证徽章 + 成交统计 | 店铺入口 ]
[ 核心双栏舞台（左右 45% : 55%）：                           ]
[   左栏（sticky）：竖排缩略图列 + 大画幅主图轮播（含担保/举报角标） ]
[   右栏：突出售价 + 浏览/想要统计                             ]
[         保障服务灰底浅卡                                     ]
[         商品正文描述（超长默认折叠 + 展开）                  ]
[         吸底主行动按钮条（双拼「聊一聊/购买」+ 收藏）        ]
[         双列结构化规格参数键值对                             ]
[ 底部延展区：「为你推荐」4–6 列关联商品卡片流                 ]
```

- **疏密分配**：左侧画廊占足视觉重心且随滚动 `sticky` 锁定（**疏**），右侧把价格、服务承诺、行动按钮与参数按决策优先级纵向收敛（**密**）；底部关联推荐只在主交易区下方延展，不打断首屏购买决策。
- **吸底行动保障**：右侧行动按钮条在长描述滚动时触发 `sticky` 悬浮（白底微阴影浮层），确保用户随时一键触达核心转化动作。

## 移动端降级（< 768px）

- 取消左右双栏，改为**单列纵向流**：主图轮播全宽置顶（缩略图改为底部圆点指示或横向小图条），紧接价格、标题与卖家档案条；
- 核心行动按钮（「聊一聊 / 立即购买 / 收藏」）固定吸附于底部安全区（`position: sticky; bottom: 0`）；
- 底部关联推荐网格由 4 列降级为 **2 列自适应**。
