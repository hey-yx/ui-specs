/**
 * 指南数据（站点内唯一真源）。
 *
 * 历史：先前的 AI-USAGE.md 与 AGENTS.md 已删，改用结构化数据。
 * 步骤与提示词只在这里维护：/ai/design-points.json 的 guide 字段由
 * buildGuideMarkdown() 以 slim 模式生成（去掉与 points 重复的任务→文章表），
 * /ai/guide.md|json 用 full 模式（独立可读）；构建前校验直接读本文件的 content/ 路径。
 * 四者共享这一份。
 */

import { REFERENCE_SCREENS } from './reference-screens.ts'

/** 官方组件库：只收 React 与 Vue 两栈，其余框架的库（Web Components、原生）不进这里 */
export type MainSourceStack = {
  framework: 'react' | 'vue'
  /** npm 包名，CDN 走 esm.sh */
  pkg: string
}

export type SurfaceGrammar = {
  /** 画布与分区底色怎么铺 */
  canvas: string
  /** 顶栏做法与禁止项 */
  header: string
  /** 容器、卡片与控件边框语法 */
  container: string
  /** 本选型最易踩的模板坑 */
  avoid: string
}

export type MainSource = {
  /** 产品语境：决定这个项目该选哪个基准规范 */
  context: string
  /** 设计地图点 id：项目选型派生点用它，避免同一基准规范多语境撞 id */
  id?: string
  /** 设计地图点短名（项目选型方案用） */
  short?: string
  /** 基准规范名称 */
  source: string
  /** 官方组件库：需求开了框架时按这套引，组件不手写；服务端模板、原生与纯规范类没有 */
  stacks?: MainSourceStack[]
  /** 官方库但不分 React / Vue：服务端模板、Web Components 这类，弹窗里单列 */
  libs?: { name: string; kind: string }[]
  /** 适用场景与换用条件，弹窗里单独一块 */
  scenario?: { use: string; switchTo: string }
  /** 表面与页头语法：防止只抄 hex 色表却搭出死板灰底+白框顶栏 */
  surfaceGrammar?: SurfaceGrammar
  /** 基准规范文章：一个项目只从这些文件里取数值 */
  files: string[]
  /** 补充说明：细页、分区入口或数值可取性 */
  note?: string
  /** 移出项目选型主表，仅保留文章牵引 */
  archived?: boolean
  /** 选型分层：core（常用首选参照，优先选用） / reference（扩展与标杆参考） */
  tier?: 'core' | 'reference'
}

/** 按常用程度排序：中文产品 UI 置顶，原生应用在末位。顺序同时决定设计地图「项目选型方案」组、/ai/guide.md 对照表与 /ai/guide.json 的 main_sources。 */
export const MAIN_SOURCES: MainSource[] = [
  {
    context: "公共服务查询（部委门户 / 公共查询 / 事业单位登录）",
    id: "project-cn-public",
    tier: "core",
    scenario: {
      use: "公共服务查询：按页型选一个子档，不三档混用。中央部委与厅局门户（国家税务总局）用于要闻、政策、信息公开与服务入口；公安、信用、备案查询（山东公安印章网）用于单任务表单；事业单位与干部教育登录（中国教育干部网络学院）用于左侧影像加右侧窄表单。",
      switchTo: "通用中文业务后台换 TDesign；实时设备控台换 Carbon；商家后台换 Polaris；代码协作换 Primer；三个子档之间不跨档拼色板、字阶、圆角与动效。",
    },
    surfaceGrammar: {
      canvas: "按子档取：部委白底加浅蓝导航带、查询深藏青横幅、登录浅蓝底加白卡；一个页面只用一套",
      header: "按子档取：150px 白底页头、75px 深色横幅、无独立顶栏；不混用",
      container: "按子档取：1200px、1200px、1136×640；圆角与阴影也随子档，一个页面只一套",
      avoid: "把三个子档的色板、字阶、圆角合成一套；跨档拼值；把族行当成通用皮肤",
    },
    short: "公共服务查询",
    source: "公共服务查询（站点抽取）",
    files: [
      "content/brands/designmd--chinatax.gov.cn.md",
      "content/brands/designmd--dzyz.gat.shandong.gov.cn.md",
      "content/brands/designmd--estudy.enaea.edu.cn.md",
    ],
    note: "公共服务查询（derived）：三个子档各一张卡，按页型选一张，数值只从该卡取，不跨卡拼；三张卡均为 1440×900 Chrome computed styles，2026-12-02。上海市人民政府子档于 2026-12-03 撤下，城市形象式金色影像不作为公共服务查询样本。ICP 备案、gsxt、山东省人民政府三站因反爬或 TLS 握手失败未落卡。",
  },
  {
    context: "工程控台 / 监控运维 / 数据密集界面",
    id: "project-carbon",
    tier: "core",
    scenario: {
      use: "工程控制室、设备/硬件调试台、监控与运维台、实时执行流水线、多维复杂数据表（不限企业规模；无 React 时直接用原生 HTML/CSS 落 Carbon 48px 顶栏、分层与 0px 语法）。",
      switchTo: "中文通用多表单业务后台、轻量看板或亮暗双主题开关/密钥台换 Umami；暗色键盘任务流工作台换 Linear；开发者基础设施与文档门户换 Vercel。",
    },
    surfaceGrammar: {
      canvas: "通铺白底（#ffffff）或深色层（#161616/#262626）逐层递进（layer-01/02），0px 直角齐平分区",
      header: "48px 墨黑 #161616 UI Shell 顶栏配视图 Tab，不用白底带灰框顶栏",
      container: "1px 齐平分割带与无圆角层叠块，表格与控件保持 0px 直角",
      avoid: "圆角白卡墙、双层框套框与抽屉堆叠",
    },
    short: "工程控台与数据密集（IBM Carbon）",
    source: "Carbon（IBM）",
    stacks: [{ framework: 'react', pkg: '@carbon/react' }],
    files: ["content/color/carbondesignsystem.com--color.md", "content/type/carbondesignsystem.com--typography.md", "content/layout/carbondesignsystem.com--spacing.md", "content/motion/carbondesignsystem.com--motion.md", "content/layout/carbondesignsystem.com--2x-grid.md", "content/layout/carbondesignsystem.com--2x-grid-usage.md", "content/motion/carbondesignsystem.com--motion-choreography.md", "content/color/carbondesignsystem.com--themes.md", "content/icons/carbondesignsystem.com--iconography.md", "content/components/carbondesignsystem.com--select-usage.md", "content/components/carbondesignsystem.com--text-input-usage.md", "content/components/carbondesignsystem.com--checkbox-usage.md", "content/components/carbondesignsystem.com--radio-button-usage.md", "content/components/carbondesignsystem.com--toggle-usage.md", "content/components/carbondesignsystem.com--dropdown-usage.md", "content/components/carbondesignsystem.com--notification-usage.md", "content/components/carbondesignsystem.com--tooltip-usage.md", "content/components/carbondesignsystem.com--progress-bar-usage.md", "content/components/carbondesignsystem.com--pagination-usage.md", "content/components/carbondesignsystem.com--breadcrumb-usage.md", "content/components/carbondesignsystem.com--tag-usage.md", "content/components/carbondesignsystem.com--search-usage.md", "content/components/carbondesignsystem.com--menu-usage.md", "content/components/carbondesignsystem.com--list-usage.md", "content/components/carbondesignsystem.com--link-usage.md", "content/components/carbondesignsystem.com--accordion-usage.md", "content/components/carbondesignsystem.com--date-picker-usage.md", "content/components/carbondesignsystem.com--slider-usage.md", "content/components/carbondesignsystem.com--tile-usage.md", "content/components/carbondesignsystem.com--loading-usage.md", "content/a11y/carbondesignsystem.com--a11y-color.md", "content/a11y/carbondesignsystem.com--a11y-keyboard.md", "content/a11y/carbondesignsystem.com--a11y-overview.md", "content/components/carbondesignsystem.com--button-usage.md", "content/components/carbondesignsystem.com--data-table-usage.md", "content/components/carbondesignsystem.com--modal-usage.md", "content/components/carbondesignsystem.com--tabs-usage.md", "content/patterns/carbon--common-actions.md", "content/patterns/carbon--dialog-pattern.md", "content/patterns/carbon--disabled-states.md", "content/patterns/carbon--disclosures-pattern.md", "content/patterns/carbon--empty-states-pattern.md", "content/patterns/carbon--filtering.md", "content/patterns/carbon--fluid-styles.md", "content/patterns/carbon--forms-pattern.md", "content/patterns/carbon--global-header.md", "content/patterns/carbon--loading-pattern.md", "content/patterns/carbon--login-pattern.md", "content/patterns/carbon--notification-pattern.md", "content/patterns/carbon--overflow-content.md", "content/patterns/carbon--read-only-states-pattern.md", "content/patterns/carbon--search-pattern.md", "content/patterns/carbon--status-indicator-pattern.md", "content/patterns/carbon--text-toolbar-pattern.md", "content/dataviz/carbondesignsystem.com--data-visualization-axes-and-labels.md", "content/dataviz/carbondesignsystem.com--data-visualization-chart-anatomy.md", "content/dataviz/carbondesignsystem.com--data-visualization-color-palettes.md", "content/dataviz/carbondesignsystem.com--data-visualization-dashboards.md", "content/dataviz/carbondesignsystem.com--data-visualization-flow-charts.md", "content/dataviz/carbondesignsystem.com--data-visualization-gantt-charts.md", "content/dataviz/carbondesignsystem.com--data-visualization-legends.md", "content/dataviz/carbondesignsystem.com--data-visualization-spatial-charts.md"],
    note: "招牌语法为 48px #161616 Global Shell + 视图 Tab / Content Switcher + 0px 直角通铺分栏、1px 齐平指标带与 DataTable（忌圆角白卡墙、双层框套框与抽屉堆叠；无 React 时直接用原生 HTML/CSS 落地）；原文仅含黑白灰底色与字阶公式，语义色从 Carbon 官方 Core tokens 取，字阶按 GAP_RULES 派生并记账",
  },
  {
    context: "复刻既有站点（Hallmark 识别）",
    id: "project-hallmark-clone",
    short: "复刻站点（Hallmark 识别）",
    source: "该站抽取的 DESIGN.md",
    files: [],
    note: "先用 Hallmark 识别目标站，按 PROJECT-SELECTION.md 的流程落 content/brands/designmd--<域名>.md，再把这个文件填进本行 files；只服务这一复刻项目，不并进其他项目",
  },
  {
    context: "品牌官网 / 营销页",
    id: "project-brand",
    short: "（对照行）",
    source: "对应品牌 DESIGN.md",
    files: [],
    note: "见 brands 分区里对应品牌的 DESIGN.md",
  },
  {
    context: "中文业务中后台 / 轻量看板 / 开关与配置面板 / 极简 SaaS（Umami · 含 React 组件库）",
    id: "project-umami",
    tier: "core",
    scenario: {
      use: "中文通用业务中后台、多表单配置台、轻量流量与业务看板、Feature Flag 开关面板及现代极简 SaaS 官网；React 工程可直接安装使用官方 MIT 组件库 `@umami/react-zen`（无需从零手搓基础控件），支持原生亮/暗双主题。",
      switchTo: "重型多视图工程控台、设备调试台与高密度监控表换 Carbon；暗色键盘效率工作台换 Linear；硬件仪器与工业面板换 Teenage Engineering。",
    },
    surfaceGrammar: {
      canvas: "纯白 #ffffff 画布，暗色 #262626；1px 细边框分区分层，卡片与浮层用 #ffffff / #171717",
      header: "无重边框的极简顶栏（同底色或微透明吸顶 + 底部 1px 发丝线），左侧品牌字标 + 右侧简洁动作",
      container: "卡片 12px 圆角（站点实例实测，上游无此覆盖），控件高 36px，按钮与输入框用上游 .rounded 4px",
      avoid: "厚重灰底、大阴影与繁复的多层导航壳",
    },
    short: "轻量看板与开关台（Umami）",
    source: "Umami（Zen 开源设计体系）",
    stacks: [{ framework: 'react', pkg: '@umami/react-zen' }],
    files: [
      "content/color/zen.umami.is--colors.md",
      "content/color/zen.umami.is--themes.md",
      "content/type/zen.umami.is--fonts.md",
      "content/layout/zen.umami.is--spacing.md",
      "content/layout/zen.umami.is--breakpoints.md",
      "content/tokens/zen.umami.is--tokens.md",
      "content/brands/designmd--umami.md",
    ],
    note: "基准取 @umami/react-zen 0.255.0（commit ec284fb）的 Zen token 与官方文档；主色、Inter 字体与 14px 正文取 Umami v3.5.0 应用层 global.css；站点实例另把主色改成 #3080ff、卡片圆角改成 12px，属实例覆盖（上游主色 #2b7fff、控件 4px、浮层 8px），两层不得混用，页面按选定层取值并记账。组件库 MIT；页面版式与外壳结构不锁定原站，由 Hallmark 与 layouts 设计点自由选配",
  },
  {
    context: "AI 写作 / 长文阅读 / 知识库与人文出版平台（暖羊皮纸陶土风 · 网站参考）",
    id: "project-claude-editorial",
    tier: "core",
    scenario: {
      use: "AI 对话写作台、深度研究与知识出版、个人/团队专栏、长文编辑与需要温润人文纸感的消费级产品。",
      switchTo: "高密度工程运维换 Carbon；多表单中文业务后台与看板换 Umami；暗色键盘任务流换 Linear。",
    },
    surfaceGrammar: {
      canvas: "#faf9f5 暖羊皮纸底 + #efe9de 暖米辅面 + #181715 深炭代码块展示面，大面积留白、尽量简洁克制",
      header: "无重边框的浅暖顶栏（同 #faf9f5 底色），衬线展示标 + 紧凑动作",
      container: "优先单栏阅读流与宽裕留白（少卡片、少侧栏），深色代码展示区配 12px/16px 柔圆角，文字链/按钮用深珊瑚 #a9583e",
      avoid: "三栏密集信息堆砌、多层边框线、卡片套卡片、冷灰蓝调工业框线、生硬全屏纯白或默认蓝钮",
    },
    short: "暖纸编辑与 AI 写作（Claude · 网站参考）",
    source: "Claude（站点参考 · 暖纸陶土风）",
    files: [
      "content/brands/designmd--claude.md",
      "content/tokens/claude.com--runtime.md",
    ],
    note: "由 claude.com 品牌规范卡与 1440×900 Chrome 实测补全组成；小字按钮用深压珊瑚 #a9583e（4.95:1），暖羊皮纸 #faf9f5 配衬线标题与 120-500ms 过渡",
  },
  {
    context: "开发者基础设施 / 技术门户 / 极简几何工具站（黑白几何极简 · 网站参考）",
    id: "project-vercel-mono",
    tier: "core",
    scenario: {
      use: "云基础设施、AI/Deploy 开发者门户、API 计费与产品官网，强调极致黑白几何对比、代码与终端清晰度。",
      switchTo: "需要暖色人情味与长文阅读换 Claude；需要中文通用后台多组件换 Umami；需要暗色键盘任务流换 Linear。",
    },
    surfaceGrammar: {
      canvas: "#fafafa 柔白画布 + #ffffff 纯白卡片 + #eaeaea 1px 清晰网格线，局部用薄荷青 #50e3c2 / 紫 #7928ca / 粉 #ff0080 作图表与技术标签点缀",
      header: "64px 通透轻底顶栏 + Geist 清晰字距 + #171717 纯黑主按钮",
      container: "6px 规整控件圆角 + 8px 卡片圆角 + 1px 轻边线，依靠字号反差（64px vs 16px）立住层级",
      avoid: "大面积饱和渐变背景墙、圆胖重阴影",
    },
    short: "黑白几何技术官网（Vercel · 网站参考）",
    source: "Vercel（站点参考 · 黑白几何极简）",
    files: [
      "content/brands/designmd--vercel.md",
      "content/tokens/vercel.com--runtime.md",
    ],
    note: "由 vercel.com 品牌规范卡与 1440×900 Chrome 实测补全组成；主按钮 #171717、同板辅色薄荷青/紫/品红仅作高亮与图表分层，过渡 150ms/300ms",
  },
  {
    context: "消费级效率 / 跨区工具 / 轻量金融与计算器页（鲜柠深森林绿 · 网站参考）",
    id: "project-wise-lime",
    tier: "core",
    scenario: {
      use: "汇率/费用计算、跨境或消费级金融工具、健康/出行类高频效率页与需要强烈视觉辨识度的消费端产品。",
      switchTo: "消费级触感钱包与账单页换 Family；企业内部多表单业务后台换 Umami；长文阅读与知识库换 Claude。",
    },
    surfaceGrammar: {
      canvas: "#ffffff 纯白与 #e8ebe6 鼠尾草灰底分区，深森林绿 #163300 区块与 #e2f6d5 浅柠带交替节奏",
      header: "76px 通栏轻顶栏 + 9999px 全胶囊 CTA（#9fe870 鲜柠绿底配 #163300 深森林字，9.9:1）",
      container: "16px 大圆角计算卡与 9999px 胶囊动作条，白底正文与链接一律落深森林绿 #163300/#2f5711",
      avoid: "把高明度鲜柠绿 #9fe870 直接当白底文字色（对比度不足）",
    },
    short: "消费级计算与金融（Wise · 网站参考）",
    source: "Wise（站点参考 · 鲜柠深森林绿）",
    files: [
      "content/brands/designmd--wise.md",
      "content/tokens/wise.com--runtime.md",
    ],
    note: "由 wise.com 品牌规范卡与 1440×900 Chrome 实测补全组成；#9fe870 仅配 #163300 深绿文字，白底主字用 #0e0f0c/#454745，过渡 150-350ms",
  },
  {
    context: "暗色优先键盘工作台 / 任务流与研发工具（深空微光精度 · 网站参考）",
    id: "project-linear-dark",
    tier: "core",
    scenario: {
      use: "暗色优先的研发任务流、Issue/Roadmap 看板、命令面板驱动的桌面效率工具与高精度 SaaS 产品站。",
      switchTo: "工业监控与运维控台换 Carbon；亮暗双主题轻量统计与后台换 Umami；需要暖色纸感长文换 Claude。",
    },
    surfaceGrammar: {
      canvas: "#08090a / #010102 极暗底，靠四级微差暗表面（#0f1011 / #141517 / #191a1d）与 1px #23252a 发丝线分层",
      header: "低噪半透明暗色顶栏 + 快捷键提示（⌘K）+ 暮光紫 #5e6ad2/#828fff 聚焦点缀",
      container: "6px/8px 克制圆角暗表面块 + 1px 发丝边（交互控件轮廓 ≥ 3:1），状态绿 #27a644 仅落状态点",
      avoid: "在极暗底上堆高亮度大白卡或花哨霓虹光晕",
    },
    short: "暗色键盘工作台（Linear · 网站参考）",
    source: "Linear（站点参考 · 深空精度风）",
    files: [
      "content/brands/designmd--linear.app.md",
      "content/tokens/linear.app--runtime.md",
    ],
    note: "由 linear.app 品牌规范卡与 1440×900 Chrome 实测补全组成；极暗四阶表面、#5e6ad2/#828fff 暮光紫与 100-200ms 干脆过渡",
  },
  {
    context: "硬件仪器 / 合成器 / 物联网与工程面板目录（包豪斯工业 · 设计标杆）",
    id: "project-teenage-engineering",
    tier: "core",
    scenario: {
      use: "精密硬件仪器、音频合成器/物联网设备官网、工业工程面板与物理参数产品目录。",
      switchTo: "重型多列 B2B 监控运维台换 Carbon；暗色键盘效率工具换 Linear；温柔人文长文换 Claude。",
    },
    surfaceGrammar: {
      canvas: "#000000 / #0f0e12 纯黑顶脚托起 #d3d4d7 / #f5f5f5 工业冷灰面板，拒绝柔和渐变背景",
      header: "极简纯黑单层精密图标+等宽字标顶栏，0px 边界或极细 1px 隔栅",
      container: "1px #e5e5e5 / #b2b2b2 精密格栅配 0px 或收敛 8px 流体小圆角，微浮雕立体几何取代阴影堆叠",
      avoid: "圆润糖果大圆角卡片、彩色营销渐变或花哨玻璃特效",
    },
    short: "硬件仪器与工业面板（Teenage Engineering · 设计标杆）",
    source: "Teenage Engineering（站点抽取 · 包豪斯工业风）",
    files: [
      "content/brands/designmd--teenage.engineering.md",
    ],
    note: "基于 teenage.engineering 主页及 /products、/store 与 375×812 实测抽取；含 --te-grey-* 变量体系、1px 格栅与 150-200ms cubic-bezier(.3,0,.2,1) 过渡",
  },
  {
    context: "消费级移动 App 官网 / 数字钱包 / 轻金融与触感交互界面（Display-P3 亲和 · 设计标杆）",
    id: "project-family",
    tier: "core",
    scenario: {
      use: "C 端 iOS/移动端产品官网、个人数字钱包与日常理财、零门槛亲和力及主打细腻 Tray 抽屉分步交互的消费应用。",
      switchTo: "跨境汇率计算器与高对比金融效率页换 Wise；暗色键盘效率工作台换 Linear；硬核数据控制台换 Carbon。",
    },
    surfaceGrammar: {
      canvas: "#fbfaf9 奶油微暖底配 #f6f4ef 暖沙浅面与 #ffffff 悬浮框，深炭 #282624 / #343433 作主墨与主钮",
      header: "干净轻量导航 + 6px 导航芯片 + 9999px 胶囊动作按钮（移动端 ≥ 44px）",
      container: "6px→12px→24px→72px 多层果冻圆角容器 + 1px #e8e8e8 细边，用 P3 紫/金/绿/蓝做图形与插画辅色分层",
      avoid: "生硬直跳切屏、把浅亮蓝/绿直接当白底正文或白字按钮背景",
    },
    short: "C 端应用与触感交互（Family · 设计标杆）",
    source: "Family（站点抽取 · 奶油 P3 亲和风）",
    files: [
      "content/brands/designmd--family.co.md",
    ],
    note: "基于 family.co 主页及 /developers、/features 与 375×812 实测抽取；奶油底 #fbfaf9、果冻多层圆角与 cubic-bezier(0.19,1,0.22,1) 指数动效",
  },
  {
    context: "AI 语音/文本生产力工具官网 / 极简零阴影扁平叙事页（设计标杆）",
    id: "project-typeless",
    tier: "reference",
    scenario: {
      use: "AI 语音输入与写作工具官网、桌面端效率软件介绍页、前后对比演示页。",
      switchTo: "高密度多维监控台或工业设备控制台换 Carbon / Umami；暗色键盘流开发者 IDE 换 Linear / Vercel。",
    },
    surfaceGrammar: {
      canvas: "#ffffff 纯白画布配 #f5f5f5 柔灰容器面，仅在功能卡片顶部点缀薄荷/浅紫/暖杏/浅蓝四组低噪柔彩",
      header: "88px 纯白吸顶页头，box-shadow: none，仅靠留白与单色胶囊主按钮收口",
      container: "32px 外层大容器 / 24px 玻璃态内卡，全程零扩散阴影（box-shadow: none），靠明度差与 1px rgba(119,119,119,0.15) 细边分层",
      avoid: "给平铺卡片或页头加投影、使用高饱和彩虹渐变光斑或堆叠粗边框",
    },
    short: "极简零阴影叙事（Typeless · 设计标杆）",
    source: "Typeless（站点抽取 · 零阴影扁平柔彩风）",
    files: [
      "content/brands/designmd--typeless.md",
    ],
    note: "基于 typeless.com 1440×900 实测抽取；#ffffff/#f5f5f5 零阴影扁平分层、Prompt+Inter 字阶与双色阶主标题",
  },
]
export const GAP_RULES: GapRule[] = [
  {
    dim: '间距',
    files: ['content/layout/uisdc.com--code-for-design-of-spacing.md', 'content/layout/polaris.shopify.com--layout-tokens.md'],
    rule: '数值文章没有 spacing scale 时从回源文章整套取一种尺度（8px 基数、优设 8/16/24/32/48/64、Polaris 4px 基数），全站只用这一套；默认取 8px 基数并标 derived；禁止拿字阶步进自己组合。',
  },
  {
    dim: '动效时长与缓动',
    files: [
      'content/motion/nngroup.com--animation-duration.md',
      'content/motion/carbondesignsystem.com--motion.md',
      'content/standards/w3c--css-easing-1.md',
      'content/motion/ui-specs--motion-implementation.md',
      'content/motion/transitions.dev--10-success-check.md',
    ],
    rule: '数值文章没有动效篇时按场景档位从回源文章取时长与缓动，进场比退出稍长；prefers-reduced-motion 兜底照做。风格层已下线，时长一律按 UX 回源取（交互微动效 200-300ms 档），裁决记取值记录；批次默认取 NN/g 100/200/300 三档，缓动优先引 W3C 定值曲线，回源确无曲线才用 CSS 关键字，禁止自造 cubic-bezier。组件过渡的「怎么动」从 transitions.dev 动效点取，「动多久」按本条档位取，两笔账分开记。',
  },
  {
    dim: '圆角',
    files: [],
    rule: '库内没有通用 radius 规范（brands 篇的圆角只属该品牌）：整站统一派生档（4px / 8px 两档起步）标 derived，成套自洽，不逐处随手取。',
  },
  {
    dim: '数字字体',
    files: ['content/type/tdesign.tencent.com--fonts.md'],
    rule: '规范点名的数字字体（如 TCloud Number）零外部请求拿不到时，用 font-variant-numeric: tabular-nums 近似等距效果，标「降级」，不冒充原文值。',
  },
  {
    dim: '发丝线宽',
    files: [],
    rule: '数值文章只给分隔线颜色没给线宽时，1px 记 derived；装饰分隔色不承担控件边界，边界按非文本 3:1 另取。',
  },
  {
    dim: '色阶当文字',
    files: ['content/color/tdesign.tencent.com--color.md', 'content/type/tdesign.tencent.com--fonts.md'],
    rule: '色阶值不等于能当文字，原文自述的对比度也会错（fonts.md 自述文字对比满足 4.5，其白色 35% 档压 #181818 实测 3.23:1）；任何色值当文字前对实际底色复算，不达 4.5 的档只给禁用与装饰，文字换同族深档（只在所取数值文章的色板内加深；数值文章无色板按派生色 token 深化，不跨源借色）；数值文章语义 token 映射出的 hover / active 同样按实际底色复算，不达 AA 就同族换档并记取值记录。',
  },
  {
    dim: '图表几何参数',
    files: [],
    rule: '数值文章不给轴档数、柱宽、环半径这类几何参数：标 derived 全站统一自定，不冒充原文值；构图原则回源 Carbon 图表解剖系列（content/dataviz/）。',
  },
  {
    dim: '组件尺寸',
    files: [],
    rule: '数值文章不给输入框、表格行高等组件尺寸：标 derived 全站统一（行高与控件高度成套自定），不逐处随手取。',
  },
  {
    dim: '组件阴影与底边',
    files: [],
    rule: '数值文章只给按钮形态、没给阴影 hex 时，先查该组件的官方 CSS 取实际 box-shadow；拿不到才用 2px 当前文字色或主色压深做底边，标 derived；浅灰底只做填充，不承担控件边界。',
  },
  {
    dim: '色值',
    files: [],
    rule: '数值文章只有语义规则没给色板数值时，从该选型自己的官方 token 或组件 CSS 取整套原文值；取不到就整套派生逐条标 derived，不得改用别的体系的色板。两半混用是缺陷。',
  },
  {
    dim: '字阶',
    files: [],
    rule: '数值文章没给字号时，从该选型自己的官方 token 取一套字阶原文值；取不到就派生 3-4 档标 derived。全站只用这一套，行高同源定，不拿别的体系的字阶顶替。',
  },
  {
    dim: '正文行长',
    files: [],
    rule: '数值文章没给行长时用 max-width 封顶（英文每行 60-75 字符；中文 35-45 字，窄栏可到 20-35，同页只用一种），值标 derived；长行是可读性问题不是风格问题。',
  },
  {
    dim: '首屏占比',
    files: [],
    rule: 'hero 高度控制在一屏 85% 上下，让下一节露头；超长首屏会让人以为页面到头。标 derived。',
  },
  {
    dim: '弹层遮罩',
    files: [],
    rule: '遮罩全站一档（rgba(0,0,0,0.45) 上下），弹层内不再叠第二层遮罩；标 derived 成套自定。',
  },
  {
    dim: '触控目标与焦点环',
    files: ['content/a11y/w3c--wcag-2.2.md'],
    rule: '数值文章没给目标尺寸时：桌面端紧贴选中选型原生控件高度（32-44px，按选中行组件原文；原文没给按 32px 派生，不强拉 44px 大块胶囊），任意可点目标高度 >= 24px（满足 WCAG 2.2 SC 2.5.8）；移动端（< 768px 或 coarse 指针）通过媒体查询抬高至 >= 44px；焦点环用 2px 实线加 2px 偏移高对比样式；标 derived。',
  },
  {
    dim: '金额排版',
    files: [],
    rule: '数值文章没给金额排版时：两位小数、千分位分隔、负号在币种符号前、金额用 tabular-nums（数字字体缺字时按「数字字体」条降级），全站一套；标 derived。',
  },
  {
    dim: 'raised（浮层与次级表面）',
    files: [],
    rule: '数值文章没有浮层色时从选中行色板内同族淡化一档（比 sheet 浅或深半档，保住层次），对比不达标再修；不从其他体系借色，标 derived。',
  },
  {
    dim: 'danger / success（信号色）',
    files: [],
    rule: '数值文章没给信号色时整站各取一档：danger 与 success 的文字或图标对白底 ≥ 4.5:1（不达标在同族加深），只用于状态与报错，不当装饰色，标 derived。',
  },
]

export type MobilePattern = {
  component: string
  rule: string
  avoid: string
}

/** 移动端（< 768px）高频组件降级配方：禁止现场临时发明奇异组件或粗暴删列 */
export const MOBILE_PATTERNS: MobilePattern[] = [
  {
    component: '多列数据表（Table）',
    rule: '二选一：① 改为结构化单列卡片列表（保留主标识、状态、核心 2-3 字段与操作按钮）；② 保留横向滚动容器 + 首列粘性 + 明确最小列宽。',
    avoid: '直接 display:none 隐藏关键列，或硬挤导致文字竖排换行。',
  },
  {
    component: '侧栏分组导航（Sidebar / Group Nav）',
    rule: '收为顶部分段胶囊 / 下划线水平滚动 Tab（自然对齐、支持横向滑即可），或收为单个原生 <select> / 抽屉菜单。',
    avoid: '临时手搓带 mask-image 渐隐 + 圆形浮动箭头按钮的奇异滚动条。',
  },
  {
    component: '图表与趋势舞台（Chart / SVG Stage）',
    rule: '图表容器必须设置 width: 100%; min-width: 0，SVG 使用 viewBox 自适应宽度；X 轴时间刻度自动抽稀至 3–4 个，时间窗切换钮与右侧数值不得被裁切。',
    avoid: '固定像素宽度撑破 375px 视口，或用 sin/cos 生成规律假波浪。',
  },
  {
    component: '顶栏与多操作区（Header Actions）',
    rule: '主操作保留，次级操作超过 2 个时统一收进单一「更多」按钮或抽屉；无需顶栏的公开单页直接以页面标题起手。',
    avoid: '白底加 1px 灰边空荡顶栏，或把 4-5 个链接硬塞成多行折行。',
  },
  {
    component: '查询/表单 + 结果预览双栏',
    rule: '单列垂直流，主输入与主结果优先在首屏可见，使用说明/辅助提示折进 <details> 或结果区下方；主提交按钮全宽 min-height: 44px。',
    avoid: '把说明文字堆在输入框上面把核心输入挤出首屏。',
  },
  {
    component: '移动端首屏预算与工具栏收拢（< 768px 铁律）',
    rule: '设备/上下文切换收成单行紧凑下拉或摘要条，次级筛选与辅助操作收进同级下拉或折叠区；保证 375×812 首屏 ≥ 50% 面积留给核心内容（日志/列表/结果），控件对齐不折成孤立单钮。',
    avoid: '把桌面端全部筛选胶囊、元信息与操作按钮直接 flex-wrap 摊在主内容上方，把主舞台挤到屏幕底部。',
  },
]

/** 方法层必读：出稿前必读这两篇，先定主辅与层级；布局、动效方法随点带出，点带 method 的先读方法篇 */
export const METHOD_REQUIRED = [
  { id: 'howto-ui-color-framework', name: '界面配色框架', why: '定主辅与面积：主色深浅变体怎么推、要不要加第二色相' },
  { id: 'howto-visual-hierarchy', name: '视觉层级', why: '定三档层级：字号最多 3 档，最大的元素不超过 2 个' },
  { id: 'howto-ui-polish', name: '界面美化细则', why: '间距分组、字重只留两档、左对齐、行高与对比的硬规则，落 CSS 前逐条对照' },
  { id: 'flow-layout-basics', name: '版式全流程', why: '从版面到数值的走法：先定栅格与间距档，再排内容，不从组件开始拼' },
]

/** 必选规则：tasks 命中即挂到点上；跨场景类别（如动效）用 pointPrefix 按 id 前缀命中 */
export type RequiredRule = {
  key: string
  label: string
  title: string
  tasks: string[]
  desc: string
  stage: 'build' | 'review'
  pointPrefix?: string
}

export const REQUIRED_RULES: RequiredRule[] = [
  { key: 'a11y', label: '无障碍', title: '无障碍', tasks: ['s16'], desc: '覆盖焦点、键盘、对比度', stage: 'build' },
  { key: 'review', label: '评审', title: '评审底线', tasks: ['s17'], desc: '按评审清单与逐页走查验收', stage: 'review' },
]

/** 场景必选：命中就要走完的点层，不靠 AI 自己挑；对不上的场景直接跳过 */
/** 必读点：场景命中就全读，由本库判定，AI 不许自己减。points 里的 id 必须能在设计地图找到，check-map 会校验 */
export const REQUIRED_SCENARIOS: { id: string; when: string; why: string; points: string[] }[] = [
  { id: 's2', when: '所有项目', why: '骨架、栅格、信息架构与留白决定主画布克制与数值落地', points: ['flow-layout-basics', 'howto-visual-hierarchy', 'howto-ui-polish', 'patterns-progressive-disclosure'] },
  { id: 's3', when: '所有项目', why: '色字距动效的取值口径、色板原文与组件过渡微动效，缺一项就会出现裸值或生硬跳变', points: ['flow-values', 'type-hierarchy-recipe', 'layout-spacing-values', 'motion-duration', 'motion-semantics', 'motion-implementation'] },
  { id: 's16', when: '有界面就要验', why: '对比度、焦点与键盘是可访问性底线，高于任何风格', points: ['flow-a11y', 'a11y-wcag-checklist', 'a11y-contrast-threshold'] },
  { id: 's4', when: '有文案', why: '语气与微文案决定空态、报错、按钮说不说得清', points: ['flow-copywriting', 'markdown-cn-copywriting'] },
  { id: 's17', when: '所有项目', why: '评审底线是交付前最后一道逐条走查', points: ['flow-review', 'patterns-review-checklist'] },
  { id: 's8', when: '有状态变化的功能', why: '空态、加载、错误、成功与组件过渡反馈要逐态造出来看', points: ['flow-states', 'patterns-feedback-criteria', 'motion-implementation', 'motion-disclosure', 'motion-inplace'] },
  { id: 's9', when: '有表单或提交', why: '校验时机、报错文案与错误恢复不能临场编', points: ['flow-form', 'components-form', 'a11y-form-structure'] },
  { id: 's5', when: '用了组件库或自建控件', why: '控件形态与组件库默认样式要按点对齐，不许留默认皮肤', points: ['flow-components', 'components-button-hierarchy'] },
  { id: 's7', when: '多页面或多分区', why: '导航层级与当前位置决定用户找不找得到', points: ['flow-navigation', 'patterns-global-nav'] },
  { id: 's12', when: '后台、列表或数据面板', why: '表格密度、筛选与批量操作来自数据面板场景', points: ['flow-backoffice', 'layouts-dashboard-density'] },
  { id: 's11', when: '营销页或落地页', why: '首屏主张、转化路径与信任结构来自落地页场景', points: ['flow-landing', 'layouts-page-selection-chain'] },
  { id: 's10', when: '有图表或指标', why: '图表选型与坐标轴口径不能用默认配置糊过去', points: ['flow-dataviz', 'dataviz-panel-density'] },
  { id: 's6', when: '有图标', why: '图标尺寸、描边与语义对齐同一套图标原文，不用混搭图标集', points: ['flow-icons', 'icons-unity'] },
]

/** 点命中的必选规则：场景规则按 tasks 命中；带 pointPrefix 的按 id 前缀命中 */
export function requiredRulesFor(point: { id: string; tasks: string[] }): RequiredRule[] {
  return REQUIRED_RULES.filter((r) =>
    r.pointPrefix ? point.id.startsWith(r.pointPrefix) : point.tasks.some((t) => r.tasks.includes(t)),
  )
}

/** 用法：/ai/guide.md|json 与 /ai/design-points.json 带上 */
export type UsageStep = {
  n: number
  title: string
  /** 唯一提示词真源：AI_PROMPT、guide.json 与首页展示统一使用此字段 */
  prompt: string
  desc: string
  /** 每步的判断依据 */
  gate: string
  branch?: { title: string; desc: string }[]
}

/**
 * 暂时屏蔽项目选型方案：guide.md 与 AI 包（design-points.json）里不出现选型表、来源契约和选型点，
 * 数值文章改由设计场景的设计点带。恢复时改回 true；选型表从 MAIN_SOURCES 重建，6 步与 USAGE 文案是提示词设计，不随开关回滚。
 * MAIN_SOURCES 与站点设计地图不受影响，guide.json 的 main_sources 留给站点与 check-map 用。
 */
export const SHOW_PROJECT_SELECTION = true

export const USAGE_STEPS: UsageStep[] = [
  {
    n: 1,
    title: "定 Product Layout × Brand",
    prompt: "若可联网，先拉 `https://hey-yx.com/ui-specs/ai/routing.json`、`https://hey-yx.com/ui-specs/ai/brands.json` 与 `https://hey-yx.com/ui-specs/ai/reference-screens.json`。**用户只需给大白话需求（哪怕只有一句话），以下设计规格全部由 AI 自动补全，不反问用户**：① 自动写清产品、用户、主任务（没给的硬事实标 `[待确认]`，同时自动编出 8–12 条能互相对账的真实业务样本数据，禁用「示例1/测试A」）；② **先按产品核心动作选 1 个 Product Layout**（只管骨架拓扑与疏密节奏，不写死色值，见 `/md/layouts/product--*.md`）：AI 入口/检索 → `product--single-focal-prompt`；实时参数/样张生成工具 → `product--bottom-dock-workbench`；代码/图表/AI 对比编辑 → `product--dual-pane-split-stage`；工单/缺陷/笔记/权限台 → `product--three-column-triage`；目录/更新日志/档案站 → `product--asymmetric-ledger-index`；白板/节点画布 → `product--spatial-infinite-canvas`；长文教程/硬件发布 → `product--full-bleed-band-editorial`；政务查询/汇率计算 → `product--single-task-form-receipt`；数据看板/监控驾驶舱 → `product--cockpit-dashboard`；客户端分发/独立工具下载 → `product--centered-release-stage`；③ **再结合 `/ai/brands.json` 的 `layout_affinity` 与 `/md/layouts/product-picker.md` 速查表，从全库 `content/brands/` 任选 1 套 Brand 锁定单源 Token**（不限制在少数几个首选，全库 80+ 品牌设计语言均可按产品气质直接选用；有官方组件库如 `Umami` / `Carbon` 直接选用，无官方组件库的 React + Tailwind 工程统一搭配 `shadcn/ui` 原语底座 + 该 Brand Token；下方仅列常见场景首选参考）：\n中文业务中后台、多表单配置台、轻量看板、极简 SaaS → `project-umami`（React 工程直接选用 `@umami/react-zen`）\n政务门户、公共服务查询、事业单位登录 → `project-cn-public`（族内三子档按页型三选一：部委门户 `chinatax` / 公安查询 `dzyz` / 单位登录 `estudy`，不跨档混用）\n工程控台、监控运维、高密度数据与设备调试 → `project-carbon`\n暗色优先的键盘工作台、任务流工具 → `project-linear-dark`\nAI 写作、长文阅读、知识库、出版 → `project-claude-editorial`（页面尽量简洁克制，优先单栏与宽裕留白）\n开发者基础设施、黑白几何技术官网 → `project-vercel-mono`\n跨境汇款、消费级计算与亮绿金融页 → `project-wise-lime`\n消费级移动 App 官网、圆润果冻触感钱包与账单 → `project-family`\n硬件仪器、合成器、工业面板目录 → `project-teenage-engineering`\n④ **AI 自动拍板 1 个产品专属实体视觉锚**（如：分诊/运维配真实日志流与 SLA 进度带，账单/工具配实时计算/样张舞台，看板配真实折线/柱图，阅读配刊头与批注，政务查询配证书样张与回执单），绝不交出只有纯表格/纯表单的素页面。联网拉 `https://hey-yx.com/ui-specs/md/<path>` 读选中 Layout 与 Brand 核心 token 原文。",
    desc: "拉包；自动补全规格；按 10 套 Product Layout 定骨架疏密 + 从全库 Brand 单源锁 Token；React 中文后台优先用 @umami/react-zen。",
    gate: "包拿到手；三句齐全；Product Layout 与 Brand 已定并已读核心原文；场景已点名。",
  },
  {
    n: 2,
    title: "定方向与选点",
    prompt: "按 `routing.json` 的 `method_required` 与命中场景，拉取 `https://hey-yx.com/ui-specs/ai/points/<id>.json` 核对 `checks`，并**真正去读原文学做法、不只是抄色值**：① 读选中 Brand 对应品牌卡（`/md/brands/designmd--*.md`）与 `tokens/` 原文，学它的表面景深、材质层次与色彩语义，同时读选中 `Product Layout` 卡（`/md/layouts/product--*.md`）确认疏密分配；② 读命中设计点下的通用原文（`/md/patterns/*`、`/md/components/*`、`/md/dataviz/*`、`/md/a11y/*`）以及**动效动画指导**（`/md/motion/ui-specs--motion-implementation.md`、`/md/motion/nngroup.com--animation-duration.md` 与 `transitions.dev--*` 系列），把渐进披露、疏密节奏、组件过渡微动效、四态交互与无障碍做法真正用进页面，同时把 hex/px/ms 数值严格锁定在第 1 步选定的 Brand（离线时按本提示词内置规则执行）。",
    desc: "按 `method_required` 与 `required_scenarios` 全拉命中点并核对 `checks`；通用文章（含动效指导）的结构与状态照收，数值只认选中 Brand。",
    gate: "命中点全部拉取并核对 `checks`；数值主源锁定在唯一 Brand。",
  },
  {
    n: 3,
    title: "定内容契约与视觉方向",
    prompt: "按第 1 步选定的 `Product Layout` 与主任务确定首屏结构与内容密度，不跨布局混搭；1280×800 首屏把核心工作区完整露完。**反 AI 模板与去廉价感铁律（违者回炉）**：① **严禁通用 SaaS 粘性顶栏壳（Header Trap）**：后台/工作台禁止套用「48–56px 顶部粘性导航（Logo + 3–5 个按功能命名的平铺 Tab 如 概览/接口/测试台/密钥 + 状态/主题切换）+ 下方单列拼盘」，必须严格按选中 `Product Layout` 落外壳（如左侧常驻队列/导航 + 右侧主工作区），视图按**用户动作/对象流**命名；② 禁用顶部横排 3–4 格独立圆角 KPI 统计卡，且**禁止把趋势图/事件流/漏斗/来源硬压缩进 1280×800 首屏 2×2 网格**（主舞台舒展留白，次要拆解放下方自然延伸或进抽屉）；③ 禁用满屏浅底彩色胶囊标签（全屏非按钮胶囊 ≤ 6 个）；④ **严禁边框线嵌套与卡片套卡片**：不要外框套中框套内框、不要给列表和每行都加生硬 `1px` 灰框，独立浮层/面板改用**半透明描边环（`0 0 0 1px rgba(...)`）+ 多层定向柔影**，结构分层优先用**背景明度差（三阶表面景深）+ 留白 + 单侧极淡发丝线**；⑤ **禁止 AI 模糊彩虹光斑与拟物贴纸道具**：不要在标题背后垫彩虹光斑；现代金融/工具禁止硬画假印章、假条形码、锯齿纸边贴纸；主按钮加克制内高光与柔影；⑥ **禁止过度堆砌文本，讲究疏密关系与排印重心**：大号标题（`>= 36px`）收紧字距（`-0.02em` ~ `-0.03em`）与紧凑行高（`1.05`–`1.15`）；⑦ **警示/消息块左侧竖线禁圆角**：必须保持直角（`border-radius: 0`）；⑧ **禁止汉字单字头像与密集列表像素头像阵列**：列表人物直接用纯文本姓名 + 状态圆点 + 角色文字，Identicon 仅用于账号切换器；⑨ **禁止退化成素线框**：必须做出三阶表面景深与真实产品视觉锚。",
    desc: "按 Product Layout 定结构与疏密，严守反 AI 模板、去边框、无圆角竖线、无汉字头像与质感铁律。",
    gate: "布局结构与主任务对齐；首屏核心区完整露全；无边框嵌套与素线框退化。",
  },
  {
    n: 4,
    title: "取值与落稿",
    prompt: "按固定顺序落稿：① `:root` 九个变量（canvas/sheet/raised/text/muted/line/accent/on-accent/radius），值只从第 1 步选中行取，同色板辅色与对比度修正只在选中行色板内同族派生，不跨源；② 骨架 header/main/footer，宽度与间距档对齐选型；③ 区块按第 3 步的内容契约与视觉方向写，页型件一个不少，信息疏密有致；④ 控件尺寸与圆角统一（桌面 32–44px，移动 ≥ 44px），**严禁多层四边边框线嵌套**（靠三阶底色明度差、半透明描边环+多层柔影与留白分层，主按钮带克制内高光；左侧带竖线的提示块禁圆角）；⑤ 状态与组件过渡动效：补齐默认/悬停/聚焦/选中/禁用/空/加载/错误四态，悬停与选中态要有清晰的表面色调变化；**按第 2 步动效指导为 Tab 切换、面板展开、弹层、数字/状态变化加入克制顺滑的微动效（150–260ms，只动 `transform`/`opacity`，不阻碍正常操作，支持 `prefers-reduced-motion: reduce`）**。人物头像与 Logo 用几何 SVG 算法生成，不用汉字单字。样式底线：`html` 与 `body` 都写 `overflow-x: clip`，色值与 font-family 全部走 `:root` 变量不写裸值，数字列用 `tabular-nums` 右对齐，动态大数字用 `clamp()` 自适应防止溢出容器，标题、标签、结果、表格里的金额与币种来自同一组当前状态。",
    desc: "九个变量、骨架、区块、控件、状态与组件微动效按顺序落稿；数值全部走 `:root` token，讲究疏密关系。",
    gate: "没有裸色值；区块与第 3 步内容契约一致；状态与组件过渡动效齐全。",
  },
  {
    n: 5,
    title: "验收",
    prompt: "**浏览器看图与四项硬门禁（缺一项禁止交付）**：① **五档视口实测**：在 `1440×900`、`1280×800`、`768×1024`、`375×812`、`320×568` 下均满足 `scrollWidth <= innerWidth`、无文字裁切、无侧栏内部滚动截断控件；`375×812` 首屏主内容 ≥ 50%（至少露出 4–6 行主队列/主表），`1280×800` 完整露全核心工作区；正文对比度 ≥ 4.5:1，桌面可点目标 ≥ 24px，移动 ≥ 44px；② **全状态实测**：在 DOM 中实际切换验证 `disabled`（禁用态）、`empty`（空态）与 `error`（错误态）的视觉一致性；③ **外壳自检**：确认未偷懒退回「52px 粘性顶栏 + 平铺功能 Tab」通用 SaaS 壳；④ **反 AI 味终检**：无顶部 3–4 格 KPI 卡、无首屏 2×2 硬塞、无多层边框嵌套、无圆角竖线提示块、无拟物贴纸、无汉字单字头像及密集列表像素头像阵列。**若第一眼像「白底/黑底 + 细线框」或通用后台模板，必须自己减信息、改骨架后再交付**。",
    desc: "五档视口实测（1440/1280/768/375/320）、禁用/空/错误态实测、外壳自检与反AI味终检。",
    gate: "五档视口无溢出；禁用/空/错误态实测一致；未套用通用顶栏壳。",
  },
  {
    n: 6,
    title: "键盘实操、减法评审与定稿",
    prompt: "用 `Tab` 与 `Enter` 逐一实操主流程与全部交互控件（记录实测项，不可跳过）；对着 `1280×800` 实景图完成第二轮「去掉 Logo 与主色仍认得出产品」的减法评审（删掉废话副标题与无动机装饰）。四项硬门禁全部过关后交付可运行代码，附极简实测清单：Layout × Brand、外壳形态、五档视口实测值、禁用/空/错误态与键盘实操记录、减法删改点；没实测严禁写「通过」。",
    desc: "Tab/Enter 实操全部控件 + 第二轮去 Logo 减法评审 + 输出四项硬门禁实测清单。",
    gate: "Tab/Enter 走通全部控件；完成第二轮减法评审；实测清单完整无缺项。",
  },
]

/** 兼容导出别名：统一走 USAGE_STEPS（6 步唯一流程真源） */
export const DEV_STEPS: { n: number; title: string; prompt: string }[] = USAGE_STEPS

/** 信息类型：不同信息给 AI 的导向不同，按分区归五类（进 /ai/design-points.json 的 usage） */
export type InfoType = 'values' | 'patterns' | 'layouts' | 'styles' | 'cases'
export const TYPE_BY_DOMAIN: Record<string, InfoType> = {
  type: 'values',
  color: 'values',
  motion: 'values',
  layout: 'values',
  icons: 'values',
  tokens: 'values',
  standards: 'values',
  dataviz: 'values',
  howto: 'values',
  bento: 'values',
  markdown: 'values',
  principles: 'values',
  patterns: 'patterns',
  components: 'patterns',
  a11y: 'patterns',
  layouts: 'layouts',
  brands: 'styles',
  cases: 'cases',
}

/** 公开 AI 提示词（唯一 6 步流程真源）：首页「复制提示词」与 guide.json 统一使用这份 */
export const PROMPT_VERSION = '0.14'

export const AI_PROMPT = [
  `【提示词版本 ${PROMPT_VERSION}】若可联网，执行前核对 https://hey-yx.com/ui-specs/ai/guide.json 的 prompt_version。`,
  '【零依赖说明】本提示词可直接在任意环境独立运行，不依赖本地 UISpecs 仓库或本地技能文件；若能联网，按第 1、2 步拉取 https://hey-yx.com/ui-specs/ai/... 与 /md/... 原文；若无法联网，直接严格按本提示词内置的 Product Layout × Brand 口径、反 AI 模板铁律与反线框质感要求执行。',
  '按下面 6 步走，流程不跳步：Product Layout 定骨架与疏密，Brand 定唯一官方 Token，数值走 `:root` token，验收看真机截图。优先适配当前项目技术栈（React 中文后台优先 `@umami/react-zen`），无工程时产出零外部请求单文件 HTML。',
  '底线（五条）：1. Product Layout（9 类产品布局定骨架与疏密）× Brand（从全库 `content/brands/` 单源锁定 1 套品牌体系，含 9 套常用优选参照）两步定型，严禁只抄 Brand 颜色圆角却套用「52px 粘性顶栏 + 4 个平铺功能 Tab」通用 SaaS 壳；2. 公开用户端与内部管理台拆面独立落 CSS，不互串覆盖；3. 讲究设计师思维（单主角聚焦与 40%–60% 留白，禁止首屏 2×2 硬塞）与三阶表面景深，禁止多层边框嵌套、AI 模糊彩虹光斑、拟物贴纸道具（假印章/条形码）、圆角警示竖线、汉字单字头像及密集列表像素头像阵列；4. `< 768px` 按 `mobile_patterns` 降级，375 首屏露出 4–6 行主队列；5. 必须对着真实浏览器截图与 Tab/Enter 键盘实操做一轮减法评审，去掉 logo 与主色仍认得出产品。',
  ...USAGE_STEPS.map((s) => `${s.n}. ${s.title}：${s.prompt}`),
].join('\n\n')

/** 兼容导出别名：与 AI_PROMPT 保持同一份提示词真源 */
export const AUDIT_PROMPT = AI_PROMPT

/** 维护规则：从旧 AGENTS.md 收敛成的短条目；页面不再展示，机器可读版在 /ai/guide.json 的 maintenance 字段 */
export const MAINTENANCE_RULES: { title: string; items: string[] }[] = [
  {
    title: '收文',
    items: [
      '只收全文，导读卡与半截正文不收；抓不到正文的页面直接跳过',
      '官方同源 Markdown 优先，能拿仓库原文就不爬渲染页',
      'AI 已会的通用设计法则、语法速查、纯趋势叙述文不收',
    ],
  },
  {
    title: '入库',
    items: [
      '路径 content/<分区>/<域名>--<slug>.md，分区名即目录名',
      'frontmatter 必填 id、title、source、section、tag、fetched、status、publisher；id 写入后不改',
      '加完条目在任务路由里补一行，路径写真实文件名；构建会校验引用',
    ],
  },
  {
    title: '分区与标签',
    items: [
      '分区顺序与标题在 site/src/data/sections.ts；学习路径分区（howto、bento）的顺序即阅读顺序',
      '规范分区排序：国际官方 → 工程类 → 国内 → 中文社区实战',
      '标签从词表选，不造新词：规范、品牌规范、研究、实战、课程、工程、案例库、语法标准、写作规范、阅读排版',
    ],
  },
  {
    title: '校验',
    items: [
      '新收或删改文章后跑 python3 scripts/check-source-coverage.py 查覆盖与全库引用坏链',
      '改过设计地图跑 python3 scripts/check-map.py 核对场景、点与文章三者一致',
      '改过 skills/ 跑 python3 scripts/check-skills.py，构建后跑 python3 scripts/check-dist-links.py site/dist --base /ui-specs',
    ],
  },
  {
    title: '站点',
    items: [
      '全部前端文件在 site/，改 site/src/ 不改 site/dist/（构建产物）',
      '零描边：层级靠字重、间距、底色与灰阶，不引入边框线',
      '信号色面积 < 5%，亮暗两态同步改，色值只走 token 区',
      '交付前 1280 / 768 / 375 / 320 四档无横向溢出，⌘K 面板流程真跑',
    ],
  },
]

/** 按设计场景推导该读哪几篇：设计地图数据里每个设计点都挂着场景与文章
 *
 * mode：full（默认，/ai/guide.md|json 独立导出，带任务→文章表）；
 * slim（/ai/design-points.json 的 guide 字段，任务→文章可由 points 与 points_by_task 推出，不重复列）。
 */
export function buildGuideMarkdown(
  tasks: Record<string, { name: string; short: string }>,
  points: { name: string; tasks: string[]; articles: string[] }[],
  opts: { mode?: 'full' | 'slim' } = {},
): string {
  const mode = opts.mode ?? 'full'
  const lines: string[] = []
  lines.push('# 指南：怎么用本库')
  lines.push('')
  lines.push(`提示词版本 ${PROMPT_VERSION}（与 /ai/guide.json 的 prompt_version 同源）。`)
  lines.push('')
  lines.push('先按语境选一行项目选型，数值只从这一行的原文取，一个值不跨来源拼；可访问性底线高于任何风格。')
  lines.push('')
  lines.push('## 分工')
  lines.push('Product Layout × 全库 Brand 正交定型、全库文章通用、Skill 按需协同：先按产品核心动作从 9 套 `Product Layout`（`/ai/layout-presets.json`）定骨架拓扑与疏密节奏，再从全库 `content/brands/` 任选 1 套 Brand 锁定唯一官方 Token（带官方组件库或运行时 Token 的优选参照见下方 `main_sources`；无官方组件库的 React + Tailwind 工程统一搭配 `shadcn/ui` 原语底座，见 `content/patterns/ui-specs--shadcn-tailwind-architecture.md`）。**全库文章通用**：模式、组件交互、图表解剖、无障碍、布局与动效编排等通用文章适用于全部选型，只将 hex/px/ms 数值锁定在选中 Brand；交互主色单源取，同时鼓励从同色板取非主色相做辅色分层（分区底带、信息图形、数据图谱、状态标签），不因怕错而保守退缩。**Skill 按需协同**：`uispecs` 自动补全规格并串起全流程，`anti-ai-slop` 守住反模板与双视口约束，`hallmark` / `ui-ux-design` / `interfaces` / `impeccable` 分别负责构图、四态与 ARIA、对齐减法与视觉底线。')
  lines.push('')
  lines.push('## 一次生成多个站怎么挑版式与配色')
  lines.push('一次生成多个站时，自动补全产品、用户、主任务与 8–12 条可互相对账的业务数据，在 `Product Layout × 全库 Brand` 下按产品动作错开布局与色相（暖纸陶土/紫橙/森林绿/鲜柠绿/猩红/奶油黄橙/黑白几何/深空暗色/石墨灰/蓝），禁止整批全落蓝系与同一骨架。强调色与辅色只在该站选中 Brand 的色彩原文里取；单站生成同样先定 Layout 再锁 Brand 落稿。')
  lines.push('')
  lines.push('## 场景必选')
  lines.push('按项目实际功能判：表里的场景对得上就走完对应设计点，对不上就跳过，不硬凑；命中但本期决定不做，写一句理由。标「所有项目」的三行（S2、S3、S17）是所有项目都要过的底子。')
  lines.push('')
  lines.push('必读点由本库判定，场景命中就全读，执行方不自选点；篇目由每个点的 articles 带出。下表是必读点，对应 `tasks.required_points`；`tasks.related_points` 与 `points_by_task` 是同场景的全部相关点，用来扩读，不替代必读点。')
  lines.push('')
  lines.push('| 设计场景 | 什么时候必选 | 必读点 | 为什么 |')
  lines.push('| --- | --- | --- | --- |')
  for (const r of REQUIRED_SCENARIOS) {
    const pts = r.points.map((x) => `\`${x}\``).join(' ')
    lines.push(`| ${r.id.toUpperCase()} ${tasks[r.id]?.name ?? ''} | ${r.when} | ${pts} | ${r.why} |`)
  }
  lines.push('')
  lines.push(`## ${USAGE_STEPS.length} 步`)
  for (const s of USAGE_STEPS) lines.push(`${s.n}. ${s.title}：${s.desc}判断依据：${s.gate}`)
  lines.push('')
  lines.push('## 参考首屏')
  lines.push('照抄件位与密度，配色与数值从主源原文取。')
  lines.push('')
  for (const r of REFERENCE_SCREENS) {
    lines.push(`### 参考 ${r.id} · ${r.role}`)
    lines.push(r.take)
    lines.push('')
    lines.push('```html')
    lines.push(r.code)
    lines.push('```')
    lines.push('')
  }
  if (SHOW_PROJECT_SELECTION) {
    lines.push('## Brand 品牌指引（官方 Token 单源）')
    lines.push('一个项目只从全库 `content/brands/` 单源锁定 1 套 Brand（下表列出带官方组件库或运行时 Token 的优选参照），搭配 1 个 Product Layout 骨架。选中 Brand 是数值的唯一源头：间距、字阶、色板、圆角、线型只从它的基准规范文章取。')
    lines.push('')
    lines.push('| 产品语境 | 基准规范 | 框架 / 组件库 | 数值文章 |')
    lines.push('| --- | --- | --- | --- |')
    for (const m of MAIN_SOURCES.filter((x) => !x.archived && x.files.length > 0)) {
      const files = m.files.length ? `${m.files.length} 篇（见该行 \`project-*\` 点的 articles）` : m.note || '见 brands 分区'
      const stacks = m.stacks?.map((s) => `${s.framework === 'react' ? 'React' : 'Vue'} 用 ${s.pkg}`).join('、') || '无'
      lines.push(`| ${m.context} | ${m.source} | ${stacks} | ${files} |`)
    }
    lines.push('')
    lines.push('选中行的全部文章在 `points` 里 `kind` 为 `source` 的点的 `articles`；框架开了才引该行组件库，组件不手写默认皮肤。')
    lines.push('')
  }
  lines.push('## 数值文章缺口与派生')
  lines.push('数值文章没覆盖的维度禁止现场各自派生：先按下表回源取次源，回不到才走兜底档并标 `derived`。')
  lines.push('')
  lines.push('| 缺口维度 | 回源文章 | 处理与兜底 |')
  lines.push('| --- | --- | --- |')
  for (const g of GAP_RULES) {
    const files = g.files.map((f) => `\`${f}\``).join(' ') || '（库无对应原文）'
    lines.push(`| ${g.dim} | ${files} | ${g.rule} |`)
  }
  lines.push('')
  lines.push('## 移动端组件降级（< 768px）')
  lines.push('禁止在移动端临时手搓奇异滚动条或粗暴隐藏表格关键列，按以下配方统一降级：')
  lines.push('')
  lines.push('| 组件 | < 768px 怎么收 | 禁止项 |')
  lines.push('| --- | --- | --- |')
  for (const mp of MOBILE_PATTERNS) {
    lines.push(`| ${mp.component} | ${mp.rule} | ${mp.avoid} |`)
  }
  lines.push('')
  lines.push('## 方法层必读')
  lines.push('')
  lines.push(`出稿前必读这 ${METHOD_REQUIRED.length} 个方法点，先定主辅与层级；布局、动效方法随点带出，点带 method 的先读方法篇。`)
  lines.push('')
  for (const m of METHOD_REQUIRED) lines.push(`- ${m.name}（${m.id}）：${m.why}`)
  lines.push('')
  if (mode === 'slim') {
    lines.push('设计场景 → 该读哪几篇不在此重复：按 points[].tasks 或 points_by_task 反查 points[].articles。')
    lines.push('')
    return lines.join('\n')
  }
  lines.push('## 设计场景 → 该读哪几篇')
  for (const [id, t] of Object.entries(tasks)) {
    if (!SHOW_PROJECT_SELECTION && id === 's1') continue
    const arts = new Set<string>()
    for (const p of points) {
      if (!p.tasks.includes(id)) continue
      for (const a of p.articles) arts.add(a)
    }
    lines.push('')
    lines.push(`### ${id.toUpperCase()} ${t.name}`)
    lines.push(t.short)
    for (const a of arts) lines.push(`- content/${a}`)
  }
  lines.push('')
  return lines.join('\n')
}
