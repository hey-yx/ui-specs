---
title: "产品类型 → 产品布局（Layout）与品牌体系（Brand）速查"
source: https://github.com/hey-yx/ui-specs
section: layouts
tag: "规范"
fetched: 2026-12-09
status: full
id: layouts-43
publisher: "UISpecs 产品布局库"
---

# 产品类型 → 产品布局（Layout）与品牌体系（Brand）速查

> 先定 **1 个 Product Layout**（管骨架拓扑与疏密），再从 `content/brands/` 全库任选 **1 个 Brand**（锁官方 Token）；两者正交搭配，不跨源混拼。

拿到产品类型先查这一篇：它给出该类产品推荐的 `product--*.md` 产品布局与参考 Brand 方向（不局限于下表举例，可自由选用全库 `brands/` 任意品牌），再去 `content/layouts/` 与 `content/brands/` 读对应原文（开箱即用 HTML/CSS 骨架预设见 `/ai/layout-presets.json`）。

| 产品形态 | 标准短称（Short） | 推荐 Product Layout | 可选 Brand 参考（全库 `brands/` 任选其一） | 骨架要点与避坑 |
| --- | --- | --- | --- | --- |
| AI 对话 / Agent 任务入口 / 垂直检索 | `居中提示台` / `Focal Prompt` | `product--single-focal-prompt` | `Claude` / `Linear` / `Cosmos` / `Ollama` | 首屏 80% 留白只托起居中输入框与少数预设，禁堆特性三栏与 KPI 卡 |
| 代码/样张/配色/音频参数生成工具 | `底坞工作台` / `Bottom Dock` | `product--bottom-dock-workbench` | `Raycast` / `Linear` / `Teenage Engineering` | 80% 给中央实时预览舞台，参数全收进底部悬浮控制坞，一屏无纵向滚动 |
| Markdown / 图表 / 代码对比 / AI 改写 | `双窗舞台` / `Split Stage` | `product--dual-pane-split-stage` | `Carbon` / `Umami` / `Supabase` / `Cursor` / `Typeless` | 左右等高独立滚动对照，辅助缩放按钮收进边角，`375px` 切分段 Tab |
| 工单分诊 / 团队权限 / 密钥台 / 多目录笔记 | `三栏分诊台` / `Three-Col Triage` | `product--three-column-triage` | `Umami`（`@umami/react-zen`）/ `Linear` / `Notion` / `Carbon` | 密在中栏单行队列、疏在右栏详情正文，栏间只用明度差或 `1px` 发丝线 |
| API 网关监控 / SaaS 指标 / 运维驾驶舱 | `精简驾驶舱` / `Cockpit` | `product--cockpit-dashboard` | `Umami` / `Carbon` / `Sentry` / `ClickHouse` | 页头内联指标带 + 主趋势舞台 + Top-5 流 + 抽屉详情；禁 4 格大粗数字盒与 `sin/cos` 假波 |
| 目录索引 / 更新日志 / 档案库 / 规范站 | `档案账本` / `Ledger Index` | `product--asymmetric-ledger-index` | `Claude` / `Rauno` / `Daylight` | 左侧高纯度等宽账本列 + 右侧大面积负空间并置，行间用 `1px dashed` 分隔 |
| 白板 / 节点编排 / 拓扑图编辑器 | `无限画布` / `Infinite Canvas` | `product--spatial-infinite-canvas` | `Family` / `Linear` / `Miro` / `Figma` | 90% 视口给可平移缩放画布，工具栏拆到四角轻量浮坞，`100dvh` 锁死页面滚动 |
| 深度技术教程 / 硬件发布 / 品牌长文 | `通栏长文` / `Band Editorial` | `product--full-bleed-band-editorial` | `Claude` / `Typeless` / `Daylight` / `Stripe` / `Wise` / `Apple` | 全宽明暗色带交替，正文严格 `38em–44em`，禁用卡片墙与模糊彩虹光斑 |
| 政务资格核验 / 公共服务 / 汇率与税费计算 | `回执表单` / `Form Receipt` | `product--single-task-form-receipt` | `cn-public` / `Wise` / `Stripe` / `Umami` | 左单任务表单 + 右物理回执单，移动端表单置顶，大数字强制 `tabular-nums` + `clamp()` |
| 客户端分发 / 独立工具下载 / 极简发布首屏 | `居中发布台` / `Release Stage` | `product--centered-release-stage` | `Telegram` / `Raycast` / `Apple` / `Linear` | `420px` 窄列居中（主图 + 标题 + 胶囊下载矩阵 + 协议脚注），次要平台渐进折叠，禁特性九宫格 |
| C2C 闲置市集 / 商品发现流 / 垂类交易广场 | `市集卡片流` / `Feed Grid` | `product--marketplace-feed-grid` | `Goofish` / `Pinterest` / `Shopify` / `Mydealz` | **市集套件①（首页流）**：胶囊搜索顶栏 + 类目频道矩阵 + 横向筛选条 + 4–6 列 1:1 卡片流 |
| 电商单品详情 / 数字资产与课程购买页 | `商品详情舞台` / `Detail Stage` | `product--commerce-detail-stage` | `Goofish` / `Apple` / `Shopify` / `Nike` | **市集套件②（详情页）**：顶部商家条 + 左 sticky 画廊 + 右价格/保障/吸底双拼行动钮 + 下方推荐 |
| 高级检索结果 / 房源招聘 / 多条件筛选列表 | `分面检索页` / `Faceted Search` | `product--faceted-search-grid` | `Goofish` / `Airbnb` / `Airtable` / `Mydealz` | **市集套件③（检索页）**：移除 Hero，顶部双行分面筛选（排序/区间/区域/多选）+ 多列网格 + 分页 |
| 个人卖家 / 独立设计师 / 创作者店铺主页 | `创作者主页` / `Profile Hub` | `product--profile-showcase-hub` | `Goofish` / `Figma` / `Framer` / `Pinterest` | **市集套件④（主页）**：顶部横幅档案卡（大头像/徽章/统计/关注）+ 粗指示 Tab + 作品/评价双模切换 |
| SaaS 多档订阅 / AI 额度套餐 / 云服务计费 | `定价对比矩阵` / `Pricing Matrix` | `product--pricing-matrix` | `Linear` / `Shopify` / `Stripe` | 页头计费周期切换 + 3–4 列等高套餐卡（主 CTA 高亮）+ 吸顶功能对比矩阵 + FAQ 手风琴 |
| 开发者文档 / API 手册 / 帮助中心 / 知识库 | `技术文档门户` / `Docs Portal` | `product--docs-portal` | `Claude` / `Umami` / `Mintlify` | 紧凑顶栏（`⌘K` 搜索）+ 左粘性目录树 + 中定宽正文与多语言代码块 + 右 `On this page` 锚点 |
| 多产品线云控制台 / API 代理后台 / 会员中心 | `云控制台` / `Cloud Console` | `product--cloud-console-workspace` | `Kuaidaili` / `IBM Carbon` / `Umami` / `Supabase` | `56px` 深色全局域顶栏（防两行折行）+ `200px` 左侧固定导航 + `#F5F7F9` 浅灰画布非对称双栏与行式配置卡 |
| AI 办公智能体 / 多轮对话 + Artifact 预览工作台 | `智能体工作台` / `Agent Workspace` | `product--agent-task-workspace` | `WorkBuddy` / `Claude` / `Linear` / `Cursor` | `260–280px↔48px` 可折叠左任务轨 + 新建居中/对话吸底双态舞台 + 按需滑出右侧产物预览抽屉 |
| 政务网厅 / 税务社保医保 / 在线公共办事大厅 | `政务办事大厅` / `Gov Service Hall` | `product--gov-service-hall` | `自然人电子税务局` / `cn-public` / `IBM Carbon` | 通栏双层政务页头 + 居中定宽舞台（3列分类办事卡 / 燕尾步骤向导 / KPI汇总 + 2列键值详情表 / 双栏个人档案） |
