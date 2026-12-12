---
title: "闲鱼 Goofish · 品牌设计语言"
source: https://www.goofish.com
section: brands
tag: "品牌规范"
fetched: 2026-12-11
status: full
id: brands-97
publisher: "闲鱼官网实测（www.goofish.com）"
---

# 闲鱼 Goofish · 品牌设计语言（DESIGN.md）

> 来源：[https://www.goofish.com](https://www.goofish.com)（同源样式：`main.css`、`p_layout.css`、`p_index.css` 及页面计算样式实测）

## 概览（Overview）

闲鱼（Goofish）是一套以**高饱和品牌明黄 `#FFE60F`、冷调浅灰画布 `#F5F7F9`、高圆角大白卡容器与醒目交易价格红橙 `#FF4F24`** 为核心辨识度的消费级 C2C 市集与好物发现品牌语言：用极简明快的亮黄顶栏与搜索行动钮抓牢第一眼注意力，主体则退回纯白与浅灰的柔和承托，让用户焦点集中在 1:1 商品实拍封面、两行标题、突出价格与卖家信用胶囊上。

> **搭配边界**：本卡锁定**闲鱼色板、表面层级、字体与价格数字阶梯、大圆角体系（`16px–40px`）、边框膨胀悬停质感、详情页双拼行动钮与搜索/评价微组件**；页面骨架由 Product Layout（首页推荐 `product--marketplace-feed-grid`、搜索推荐 `product--faceted-search-grid`、详情推荐 `product--commerce-detail-stage`、主页推荐 `product--profile-showcase-hub`）决定，不强制锁定官网固定像素宽度或桌面端不重排策略。

**核心特征：**
- **亮黄锚点 + 浅灰低噪画布**：顶栏通栏铺设标志性明黄 `#FFE60F`，搭配 `2px solid #1F1F1F` 深炭描边胶囊搜索框形成高对比识别；下方页面底色退为冷浅灰 `#F5F7F9`，大区块以 `20px` 圆角纯白面板悬浮承托。
- **交易信息强层级**：商品卡采用 `1:1`（`240×240px`）封面图，价格使用专用数字字体 `xianyubeta` 与 `#FF4F24` 红橙高亮，`¥` 符号缩至 `14px` 上浮对齐 `24px` 整数/小数金额；卖家信用标签以 `#FFF4EB` 浅暖橙底配 `#FF7900` 文字形成低干扰信任背书。
- **高圆角果冻感与糖果频道色**：全站普遍采用 `16px / 20px / 40px` 大圆角，Hero 频道卡大胆使用黄 `#FFE60F`、薄荷绿 `#86FB9E`、天青 `#85EFFF`、粉紫 `#FFC0E5` 四色糖果底色区分垂直类目。
- **无重阴影的“边框膨胀”悬停反馈**：商品卡片默认 `6px solid transparent` 透明边框占位且无阴影，Hover 时边框平滑转为 `#FFFFFF` 并叠加轻柔投影（`0 4px 14px rgba(0,0,0,0.1)`），避免布局抖动的同时给出饱满的实体卡片浮起感。

---

## 色板（Colors）

### 品牌与交互主色
| 语义角色 | Token / 源码值 | 色值（Hex / RGBA） | 用途 |
|---|---|---|---|
| 品牌主黄 | `--header-bg-color` / `--search-button-bg` | `#FFE60F` | 顶栏背景、搜索按钮底色、选中筛选 Tab、底部引导按钮 |
| 按钮/Tab 悬停黄 | `--search-button-hover` / `.filter-tab:hover` | `#FFE92C` | 搜索按钮与筛选胶囊悬停态 |
| 反馈/次级浅黄 | `.feedback:hover` / `.qrBtn:hover` | `#FFEF68` | 弹窗与反馈按钮悬停高亮 |
| 分类文字悬停橙 | `.cate-item-container a:hover` | `#F58300` | 左侧分类列表及二级浮层链接悬停文字色 |

### 表面、文字与中性边框
| 语义角色 | Token / 源码值 | 色值（Hex / RGBA） | 用途 |
|---|---|---|---|
| 页面画布 | `body` | `#F5F7F9` | 全局页面底色（冷调浅灰） |
| 主内容白卡 | `main` / `.feeds-main` / `.sidebar-container` | `#FFFFFF` | 首屏容器、商品流主面板、商品卡 Hover 框、悬浮工具栏 |
| 浅灰功能块 | `.cate-card-container` | `#F6F6F6` | 左侧分类导航面板底色 |
| 未选中 Tab 底 | `.filter-tab` | `#F7F7F7` | 商品流顶部未选中胶囊筛选条 |
| 占位灰底 | `.mid-card-container` / `.right-card-item` | `#EAEAEA` | 轮播与推广卡默认占位底 |
| 主文字/强描边 | `--header-font-color` / `.main-title` / `--search-input-border-color` | `#1F1F1F` | 商品标题、搜索框 `2px` 描边、类目主文字 |
| 次要文字 | `.cate-item-sub-item-cate3 a` / `::placeholder` | `#666666` | 弹出二级/三级类目、搜索占位提示、弹窗副标题 |
| 辅助信息文字 | `.seller-text` / `.cpv` / `.origin-price` | `#999999` | 卖家昵称、想要人数、CPV 参数、划线原价、页脚文本 |
| 悬浮栏分隔线 | `.sidebar-item-divider` | `#E8E8E8` | 右侧悬浮栏内部分割线（宽 `34px`） |
| 参数竖向分隔线 | `.cpv-line` | `rgba(0, 0, 0, 0.16)` | 卡片内商品成色/参数之间细线 |
| 页脚深色背景 | `.footer-wrap` | `#333333` | 页面底部深炭色页脚区 |

### 交易语义与糖果频道色
| 语义角色 | 源码位置 | 色值 | 用途 |
|---|---|---|---|
| 卡片交易主价格 | `.price-wrap`（`.sign` / `.number` / `.decimal`） | `#FF4F24` | 商品卡片核心售价高亮 |
| 频道价格 / 服务强调 | `.right-card-main-number` / `.service` | `#FF4400` | Hero 推广卡内缩略图售价、服务保障文案 |
| 卖家信用胶囊 | 内联样式（信用极好 / 粉丝好评过百） | 底 `#FFF4EB` / 字 `#FF7900` | 商品卡底部卖家信用背书徽章 |
| 评价身份与状态胶囊 | `.rateItem` / `.topItem` / 认证标签 | 买家 `#FFF2EB`/`#FF4F24` · 卖家 `#ECF9FF`/`#0DAEFF` · 置顶 `#059AFF`/`#FFFFFF` · 持证 `#FF9E10`/`#FFFFFF` | 评价列表身份区分、商品置顶角标、商家认证徽章 |
| 详情页次主按钮 / 链接 | `.buy` / `.desc` 展开 / 担保交易 | 买钮 `#3B3B3B` · 展开 `#4F7CAF` · 担保 `#027AFF` | 「立即购买」深炭主钮、正文展开、担保标识 |
| 频道糖果四色 | `.right-card-item` 内联底色 | `#FFE60F` / `#86FB9E` / `#85EFFF` / `#FFC0E5` | 首屏 2×2 频道卡（衣橱捡漏 / 二次元 / 手机数码 / 省钱卡券） |

---

## 排版与字阶（Typography）

### 字体栈
- **系统无衬线字体栈（`body`）**：`system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji, BlinkMacSystemFont, Helvetica Neue, Arial, PingFang SC, PingFang TC, PingFang HK, Microsoft Yahei, Microsoft JhengHei`（公告栏等局部使用 `PingFang SC`）。
- **价格专用字体**：通过 `@font-face` 加载 `xianyubeta`（OTF），专用于商品价格的 `¥` 符号、整数与小数部分，增强数字辨识度与品牌记忆。
- **数字对齐**：源码未显式覆盖 `font-variant-numeric`（默认 `normal`）；在 UISpecs 工程落地时，建议为价格与对比数字补充 `font-variant-numeric: tabular-nums`。

### 字阶与字重
| 角色 | 大小 | 字重 | 行高 | 用途与截断 |
|---|---|---|---|---|
| 商品整数 / 小数价格 | `24px` | 专用字形（`xianyubeta`） | `24px` | 卡片主售价，与 `¥` 基线对齐 |
| 价格中文单位 | `20px`（`.chinese`）/ `15px`（`.magnitude`） | `800` / `500` | `1.2` | 「万」「元」等大额价格单位 |
| 货币符号 `¥` | `14px` | 专用字形 | `15px` | 相对基线上移 `top: -1px` |
| 商品标题（`.main-title`） | `16px` | `500` | `24px` | 固定 `48px` 高，2 行截断（`-webkit-line-clamp: 2`） |
| 筛选胶囊 Tab（`.filter-tab`） | `16px` | `400`（选中 `600`） | `18px` | 分类筛选条切换标签 |
| 搜索输入 / 左侧类目 | `14px` | `400`（类目 `500`） | `14px`–`16px` | 搜索关键词、一级类目导航 |
| 原价 / 想要人数 / CPV | `14px`（内联 `14.4px`） | `400` | `1.2`（`16px`） | 辅助交易属性、划线原价 |
| 卖家昵称（`.seller-text`） | `14px` | `400` | `14px` | 固定 `15px` 高，单行截断 |
| 信用标签胶囊 | `13.2px` | `400` | `1.2` | 「卖家信用极好」等微胶囊 |
| 顶栏热搜 / 按钮 / 悬浮栏 | `12px` | `400`（按钮 `500`） | `16px`–`20px` | 顶栏导航、搜索按钮、热搜词、右侧悬浮项 |

---

## 布局、间距与圆角（Layout, Spacing & Radius）

- **三档定宽断点容器（`.content-container` / `.header-main`）**：
  - `≤ 1440px`：主容器宽 **`1040px`**，商品流 **4 列**，搜索框宽 `504px`（隐藏中置轮播卡）。
  - `1441px–1679px`：主容器宽 **`1296px`**，商品流 **5 列**，搜索框宽 `752px`（显现中置轮播卡）。
  - `≥ 1680px`：主容器宽 **`1552px`**，商品流 **6 列**，搜索框宽 `1008px`。
- **间距节律**：
  - 区块纵向外间距统一 `16px`（顶栏下方、公告栏下方、Hero 下方）。
  - Hero 内部横向 `column-gap: 16px`，推广卡纵向 `row-gap: 14px`。
  - 商品卡片流（Flex 换行）间距 `column-gap: 4px; row-gap: 4px`，单卡内容 `240×400px` + `6px` 透明边框占位 = `252×412px`。
- **圆角阶梯**：
  - 信用微胶囊：`9.6px`（高度 `19.2px`）
  - 推广卡内部商品图 / 白底区：`12px` / `14px`
  - 卡片封面图 / 类目面板 / 推广卡：`16px`
  - 主白卡容器 / 商品卡 / 筛选 Tab：`20px`
  - 搜索框 / 右侧悬浮工具栏 / 搜索钮：`40px` / `50px`（全胶囊）

---

## 组件语言（Components）

1. **胶囊搜索框（`.search-input` + `.search-icon`）**：
   - 高 `40px`，`2px solid #1F1F1F` 边框，全圆角 `40px`，右侧内嵌 `66×32px` 的 `#FFE60F` 胶囊搜索按钮（`top: 4px; right: 4px`）；下方紧贴 `16px` 高单行热搜词条。
2. **商品流卡片（`.feeds-item-wrap`）**：
   - 上部为 `240×240px` 1:1 圆角封面（`border-radius: 16px; object-fit: cover`）。
   - 下部 `padding: 8px 8px 0` 依次排布：两行标题（`48px`）→ 服务/CPV 属性行（`16px–32px`）→ `¥` + 大号红橙售价 + 想要人数/划线原价（`24px`）→ 卖家头像 + 昵称 + 信用暖橙胶囊（`48px`）。
3. **首屏 2×2 频道推广卡（`.right-card-item`）**：
   - 高 `160px`，高饱和糖果纯色背景，左侧标题、副标题与 `160×160px` 3D 装饰图，右侧嵌入半透明白卡（`border-radius: 14px`）并排陈列 2 个 `90×90px` 精选商品缩略图与 `#FF4400` 价格。
4. **右侧悬浮工具坞（`.sidebar-container`）**：
   - `position: fixed; right: 0`（`≥1680px` 为 `8px`），垂直居中，宽 `66px`，`border-radius: 40px`，`box-shadow: 0 6px 12px rgba(0,0,0,0.08)`；内含「发闲置 / 消息 / APP / 反馈 / 客服」及滚动后展开的「回顶部」，项间用 `34px` 宽 `#E8E8E8` 细线分隔。
5. **详情页画廊与双拼行动钮（`.item-main-window` / `.buttons`）**：
   - 左侧缩略图（`76×76px` / 宽屏 `110×110px`，`border-radius: 16px`）选中态采用外 `2px solid #000000` + 内 `3px solid #FFFFFF` 双环高亮；主图轮播区 `border-radius: 16px`，`background: #F6F6F6`，切换箭头为 `56×56px` 圆形白钮。
   - 右侧行动条吸底悬浮（`.sticky` 时白底 `border-radius: 16px; box-shadow: 0 6px 18px rgba(0,0,0,.08)`）：「聊一聊」（`178×50px`，左半胶囊 `177px 0 0 177px`，`#FFE60F` 底 / `#1F1F1F` 字）与「立即购买」（`178×50px`，右半胶囊 `0 177px 177px 0`，`#3B3B3B` 底 / `#FFFFFF` 字）无缝拼接，右侧隔 `16px` 放置独立「收藏」圆角胶囊（`#F6F6F6` 底）。注：PC 网页版详情页无公开买家评论区，沟通直达私聊。
6. **搜索分面筛选与分页器（`.search-filter-*` / `.search-pagination-*`）**：
   - 排序胶囊（`height: 40px; border-radius: 30px`）激活/Hover 态底色 `#F2F2F2`；价格区间框 Hover 时宽度由 `200px` 展开至 `256px` 露出 `#FFE60F`「确定」按钮；多选框 `18×18px`（`border-radius: 4px`），选中填充 `#FFE60F` 配 `#1F1F1F` 勾号。
   - 分页页码 `32×32px` 方块（`border-radius: 4px`），激活页填充 `#FFE60F`。
7. **卖家主页 Tab 亮条与评价卡片（`.ul--L8vZxWLC` / `.rateItem`）**：
   - 主 Tab 选中文字 `18px / font-weight: 800`，下方配 `8px` 高 `#FFE60F` 横向高亮条（非 1px 细线）；评价卡片宽 `750px`，底边 `1px solid rgba(0,0,0,.04)`，区分买家（`#FFF2EB`/`#FF4F24`）与卖家（`#ECF9FF`/`#0DAEFF`）身份微标签。

---

## 物理质感与动效（Elevation & Motion）

| 交互场景 | 时长与缓动 | 视觉变化 |
|---|---|---|
| 商品卡片 Hover | `border .2s, box-shadow .3s` | 边框 `transparent → 6px solid #FFFFFF`，投影 `none → 0 4px 14px rgba(0,0,0,0.1)`，`z-index: 1 → 2` |
| 筛选胶囊 Tab 切换 | `background-color .15s` | `#F7F7F7 → #FFE92C`（Hover）→ `#FFE60F`（选中并切为 `font-weight: 600`） |
| 推广卡 Hover | `box-shadow .5s`；前景图 `all .5s ease-in-out` | 卡片现 `0 8px 10px rgba(0,0,0,0.08)`，前景 3D 装饰微位移并放大 `scale(1.25)` |
| 悬浮工具栏「回顶部」 | `height .2s` | 滚动离开顶部后高度由 `0` 平滑展开至 `72px` |
| 左侧类目导航 Hover | `color .1s` | 文字由 `#1F1F1F` 切为 `#F58300`，右侧弹出 `492px` 最高二级类目浮层 |
| 搜索按钮 / 热搜 / 页脚链接 | `all .2s` / `color .2s` | 搜索按钮 Hover `#FFE92C`，热搜词微弱文字阴影，页脚链接 `#999999 → #FFE60F` |

---

## 适用边界与禁忌（Do's and Don'ts）

- **适用场景**：C2C 闲置交易、二手市集、垂类好物发现流、社区集市、素材/模板交易广场等以「视觉浏览 + 价格对比 + 轻量信任背书」为核心的产品。
- **不适用场景**：高密度企业后台、代码/运维监控控制台、长篇深度阅读出版物、严肃政务或财务对账单。
- **核心禁忌**：
  - 禁止将 `#FFE60F` 品牌黄大面积铺满内容卡片背景（仅限顶栏、行动按钮、选中态与特定糖果频道卡），否则造成视觉过载。
  - 禁止让价格文字与标题/卖家昵称使用同等字号与中性色，必须维持 `¥` 缩小上浮与整数高亮的层次。
  - 禁止卡片内再嵌套多层描边方框；默认态保持无边框无阴影，仅靠 `1:1` 封面圆角与卡片间微弱间隙呼吸。

---

## 响应式行为（Responsive Behavior）

- **官网实测现状**：`www.goofish.com` 桌面端仅实现了 `≤1440px`（4 列）、`1441px–1679px`（5 列）、`≥1680px`（6 列）三档扩列断点；在 `375×812` 窄屏下无响应式重排（线上依靠 `<meta name="viewport" content="width=1280, initial-scale=0.3">` 整体缩放，若强行在 `375px` 容器渲染会导致 `1040px` 最小宽度横向溢出）。
- **UISpecs 工程落地契约（`< 768px`）**：
  - 放弃定宽 `252px` 卡片硬撑，改为 **`grid-template-columns: repeat(2, minmax(0, 1fr))`** 双列流式网格（`gap: 8px`），封面保持 `aspect-ratio: 1 / 1` 居中裁切；
  - 顶栏 Logo 与右侧入口收紧，搜索框流式占满可用宽度；左侧分类列表与 2×2 推广卡收拢为横向滑动胶囊/精简双卡；
  - 隐藏桌面端右侧 `66px` 悬浮工具栏，核心「发闲置」「消息」动作收拢至移动端底部安全区操作条或顶栏精简入口。
