---
name: uispecs
description: 在任意项目里为「还没有 UI」的产品生成网页、应用界面、后台看板、工具工作台或单文件 HTML 原型时使用（无论用户是否点名 UISpecs）：自动补全设计规格、定 Product Layout × 全库 Brand 锁定单源设计系统、协同 anti-ai-slop / hallmark / ui-ux-design / impeccable / interfaces 落稿并真机看图打磨。
---

# UISpecs · 外部项目生成入口

> 只做四步：补全规格 → 定 Product Layout × Brand 拿 Token → 技能协同落稿 → 真机看图打磨。不写任何考评台账文档。

## 1. 自动补全规格（用户只说大白话时由 AI 自己补齐）
1. 读目标项目 `README` / `package.json` / 路由与数据模型。
2. 若用户只给了一句需求，**不要反问**，AI 自动补全：
   - 8–12 条能互相对账的真实业务样本数据（禁用“示例1/测试A”）；
   - 1 个产品专属实体视觉锚（如终端日志流、实时曲线图、物理票据/印章、实时样张舞台）。

## 2. 定 Product Layout（骨架与疏密）× Brand（全库品牌单源锁定 Token）
- **第一步：按产品动作定 1 个 Layout**（见 `content/layouts/product--*.md` 与 `/ai/layout-presets.json`，只管骨架与疏密，不写死色值）：
  - AI 入口/检索 → `product--single-focal-prompt`（单主角居中 + 大留白）
  - 实时参数/样张生成工具 → `product--bottom-dock-workbench`（中央舞台 + 底部悬浮坞）
  - 代码/图表/AI 对比编辑 → `product--dual-pane-split-stage`（左右双窗对照）
  - 工单/缺陷/笔记/权限台 → `product--three-column-triage`（三栏主从分诊）
  - 目录/更新日志/档案站 → `product--asymmetric-ledger-index`（非对称账本索引）
  - 白板/节点画布 → `product--spatial-infinite-canvas`（全屏自由画布 + 边角浮坞）
  - 长文教程/硬件发布 → `product--full-bleed-band-editorial`（通栏色带叙事）
  - 政务查询/汇率计算 → `product--single-task-form-receipt`（单任务表单 + 物理回执）
  - 数据看板/监控驾驶舱 → `product--cockpit-dashboard`（内联指标带 + 主趋势舞台 + Top-5 实况流）
- **第二步：从 `content/brands/` 全库任选 1 个 Brand（单源锁定，不跨源混用）**：
  - 全库 `content/brands/designmd--*.md`（如 `Linear`、`Claude`、`Stripe`、`Notion`、`Raycast`、`Supabase`、`Airbnb`、`Umami`、`Carbon`、`Wise`、`Family`、`Teenage Engineering`、`Daylight` 等）均可按产品气质直接选用，不再限制在少数几个固定选型；
  - 若选中带官方 React/Vue 组件库的体系（`Umami` 用 `@umami/react-zen`，`Carbon` 用 `@carbon/react`），直接引官方库；若无官方组件库且使用 React + Tailwind，统一搭配 `shadcn/ui` 原语底座 + 该 Brand 的 Token（见 `content/patterns/ui-specs--shadcn-tailwind-architecture.md`）。
  - 常见首选速查：中文中后台 → `Umami` / 工程控台 → `Carbon` / 暗色研发流 → `Linear` / 阅读知识库 → `Claude` / 政务查询 → `cn-public`（三子档不混用）。

- **有本地 `$U`（`~/workspace/active/UISpecs`）时**：直接读 `content/brands/designmd--*.md`、`content/tokens/` 与 `content/PROJECT-SELECTION.md` 中选定行的数值，并**真正去读**命中场景对应的 `content/patterns/`、`content/layouts/`、`content/components/` 与 `content/motion/`（`ui-specs--motion-implementation.md`、`transitions.dev--*`）。**动笔写代码前必须完成 3 项提取打卡**：① 锁定 Brand 原文主色与表面色阶（允许蓝/非蓝，按选中 Brand 原文执行）；② 明确至少 2 个定制表单/交互组件做法（见下节）；③ 点名至少 3 个将落地的具名动效配方（如 `icon-swap`、`success-check`、`error-state-shake`、`page-side-by-side`）。
- **无本地仓库时**：可联网则拉 `https://hey-yx.com/ui-specs/ai/routing.json` 与 `/md/brands/designmd--*.md`、`/md/<path>` 原文阅读；离线直接按选中体系的色彩、字阶与表面语法执行。

## 3. 技能协同落稿（不只是 token，要骨架、质感与交互全到位）
- **主次边界（解决规则冲突）**：外部项目生成以本文件 + `anti-ai-slop` + `content/` 原文为准，**跳过 `hallmark` 的 `Ask once` 反问流程与外部 `sloplint` 脚本依赖**，只借用其构图节奏与减法原则；参照 `ui-ux-design` 补齐默认/悬停/聚焦/选中/禁用/空/加载/错误态与键盘导航；参照 `impeccable`（`craft-floor`）做视觉减法。
- **骨架、反模板与去廉价感（必读 `anti-ai-slop`）**：
  - **严禁通用 SaaS 粘性顶栏壳（Header Trap）**：后台/工作台禁止套用「`48–56px` 顶栏（Logo + 3–5 个平铺功能 Tab 如概览/接口/测试/密钥 + 状态/主题切换）+ 下方单列拼盘」，必须按选中 `Product Layout` 落外壳（如左侧常驻队列/导航 + 右侧主工作区），视图按**用户动作/对象流**命名。
  - **禁止 2×2 四象限硬塞与拟物贴纸**：看板首屏只立 1 个舒展主趋势舞台，次要拆解放首屏下方自然延伸或进抽屉；现代金融/工具禁止硬画假印章、假条形码、锯齿纸边；密集列表禁用汉字单字头像或一排像素机器人头像（直接用纯文本姓名 + 状态圆点 + 角色文字）。
  - **表面与边框纪律**：禁用顶部 3–4 格独立 KPI 卡、禁用满屏浅底彩色胶囊（≤ 6 个）、**严禁边框线嵌套**、**禁止圆角警示竖线**、**禁止 AI 模糊彩虹光斑**；**克制圆角疲劳**：遵循所选 Brand 的圆角与控件尺度，避免大圆角多层嵌套造成的视觉疲劳；多字段关联输入优先采用分隔线分组以减少框线噪音，支付/渠道选择器应呈现清晰的选中状态反馈与品牌辨识度（避免生硬的粗荧光边框）。靠**三阶表面景深**、**半透明描边环 + 多层柔影**、按钮微高光与大标题负字距拉开真实质感。
- **Brand 按场景适配，且全链路同源**：Brand 规范多提取自官网落地页，只取其**色板、表面温度与字体气质**；控件尺度、圆角密度与信息节奏必须服从当前产品的实际动作与使用频率（高频工具紧致高效，展示页面舒展留白），不生搬硬套营销页尺寸；且页面、弹层与衍生输出（导出图、海报、回执）必须使用同一套表面材质与层级语法，避免前后割裂（导出图/收款码禁止灰底套投影白卡、顶部装饰彩条及二维码外再套框，直接纯白满版突出主体）。
- **构图、交互与微动效**：参照 `hallmark` 定主视觉节奏；参照 `ui-ux-design` 补齐默认/悬停/聚焦/选中/禁用/空/加载/错误态、键盘导航与 ARIA；**原生表单控件禁止裸奔浏览器默认样式**（`<select>` 自定义 SVG 箭头与 `appearance: none`、`<input type="checkbox">` 自定义 `16×16px` `4px` 圆角勾选框、`<input type="file">` 改为可点击虚线上传区、只读复制框内嵌图标按钮）。**若选中的 Brand 卡未自带独立 Motion 章节（如多数 VoltAgent 来源品牌），必须强制联动 `content/motion/ui-specs--motion-implementation.md`（及对应平台规范如 `developer.apple.com--motion.md`）补齐动效**，禁止只加一个全局 `fade-in` 或交出无动效的静态页面：
  - 浮层（Modal / Popover / Toast）必须具备**对称入场与退场**（进 `200–250ms`、出 `150ms`，禁止直接 `display: none` 硬切）；
  - 复制动作使用 `icon-swap`（`200ms` 图标切为打勾）、成功提交/授权完成使用 `success-check`（`550ms` SVG 勾线动画）、报错使用 `error-state-shake`（`6px` 短脉冲水平抖动）、视图切换使用 `page-side-by-side`（`200ms` `8px` 微位移）。
- **质感打磨**：参照 `impeccable`（`craft-floor`）与 `interfaces` 做视觉减法与细节打磨，确保数字列 `tabular-nums` 右对齐、实体视觉锚有真实质感。
  - **表格交互、就地配置与状态减法**：表头已明确语义的开关列（如「状态 / 启用」）只放纯开关控件（配 `aria-label` 与 `title`），**禁止在开关旁再加「启用/停用」文字标签**；支持点击直接复制的链接/ID 单元格须提供 `cursor: pointer`、悬停高亮与内嵌复制图标反馈，并**严禁在右侧操作列再重复放置「复制链接」等冗余按钮**；后台多标签页与设置子分组须同步写入 URL Hash 与 `localStorage`，刷新后保持在当前视图。视图内工具栏的显隐/列配置等本地偏好必须就地放在工具栏角落的图标弹出菜单中即时勾选生效，**禁止塞进全局「系统设置」页**；行内筛选复选框禁止外包实线按钮盒；全文件清理未定义旧 CSS 变量并统一使用自定义确认弹窗替代原生 `confirm()` / `prompt()`。

## 4. 四项硬门禁验收（缺一项禁止交付）
交付前必须用无头浏览器实测以下 4 项（若未安装 `playwright`，可直接用 Node 内置 `WebSocket` + 本机 Chrome/Chromium CDP 驱动截屏与断言，**禁止以缺少 Playwright 为由跳过真机看图**），并在最终汇报中列出实测结果（未实测严禁写“通过”）：
1. **外壳与结构核对**：自证页面外壳严格来自第 1 步选定的 `Product Layout`（工作台为左栏队列/导航 + 右侧工作区），未偷懒套用“52px 顶栏 + 平铺功能 Tab”通用壳。
2. **全状态真实切换校验**：在 DOM/交互中实际触发并检查过 `disabled`（禁用态）、`empty`（空态）与 `error`（错误态）的视觉一致性与对比度。
3. **五档视口零溢出与首屏数据优先实测**：在 **`1440×900`、`1280×800`、`768×1024`、`375×812`、`320×568`** 五档下实测 `scrollWidth <= innerWidth`；`1280×800` 截取实景图、`375×812` 首屏至少露出 **4–6 行主队列/主表**且无控件截断（统计带须单行横滑、次级筛选默认收进「筛选」折叠按钮，**严禁半屏都是统计与筛选配置看不到数据**）；**严禁在 `375×812` 下让列表标题被 `ellipsis` 挤成半截字或标题与右侧按钮互相挤压**，长标题必须允许自然换行或独立占行。
4. **键盘实操与第二轮减法评审**：用 `Tab` 与 `Enter` 逐一走通核心交互控件；对着 `1280×800` 实景图做一轮“遮住 Logo 和主色仍认得出产品”的减法评审，删掉冗余装饰与废话副标题后再交付。
