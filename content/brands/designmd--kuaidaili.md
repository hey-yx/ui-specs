---
title: "快代理 Kuaidaili · Style · 科技蓝云控制台、冷灰白分层与暗金旗舰对比"
source: https://www.kuaidaili.cn/
section: brands
tag: "品牌规范"
fetched: 2026-12-12
status: full
id: brands-98
publisher: "快代理 · 站点抽取"
---

# 快代理 Kuaidaili · Style · 科技蓝云控制台、冷灰白分层与暗金旗舰对比

> 来源：[https://www.kuaidaili.cn/](https://www.kuaidaili.cn/)（1280×800 / 1440×900 官网首页、下单配置 `/cart2/`、帮助与文档 `/helpcenter/` `/doc/*`、免费代理 `/free/`、会员中心 `/uc/*` 及有订单态私密代理控制台 `/uc/dps/?orderid=*` 实测抽取）

---

## 概览

快代理（kuaidaili.cn）是典型 B2B 云服务与开发者代理基础设施的双端设计范本：全站以 **亮色科技蓝（`#2878FF` / `#1677FF`）与冷灰白画布（`#F5F7F9` / `#FFFFFF`）** 建立专业、可信的工程基调，控制台采用深炭蓝顶栏（`#262F3E`）+ 白色侧栏 + 浅灰画布的经典三段分层，配合 `4px` 克制圆角与 Ant Design 级规整表格；同时在旗舰产品线（隧道代理 Pro）中引入 **暗黑（`#12141D`）+ 香槟金（`#EBD8AE`）** 局部主题，与标准产品线形成清晰的高阶视觉区隔。

## 色板（官网 V3 与控制台 UC 实测）

| 角色 | 值 | 来源变量/用途 | 对比度备注 |
| --- | --- | --- | --- |
| 品牌主色蓝 | `#2878FF` | `--color-primary` / `--text-color-blue`、主 CTA 按钮、导航激活态 | 压 `#FFFFFF` 4.1:1（大字/按钮白字） |
| 信息标准蓝 | `#1677FF` | AntD 标准蓝、海外静态产品色、链接与焦点态 | Hover `#4096ff` / Active `#0958d9` |
| 控制台深色顶栏 | `#262F3E` | `--color-bg-uc` 控制台全局顶栏底色（下拉 `#151822`） | 配 `#C1C6C8` 8.4:1 |
| 旗舰暗黑底色 | `#12141D` | `--bg-color-black` 隧道代理 Pro 卡片、底部深色转化横幅 | 配 `#FFFFFF` 18.4:1 |
| 旗舰香槟金 | `#EBD8AE` | 隧道代理 Pro 标题、按钮、标签与线条插画点缀 | 压 `#12141D` 12.6:1 |
| 控制台浅灰画布 | `#F5F7F9` | `--color-bg-uc-container` 主内容区底色（官网 `#F6F7F9` / `#F5F8FD`） | 托起 `#FFFFFF` 卡片 |
| 纯白卡片表面 | `#FFFFFF` | `--bg-color-white` 控制台区块（`.uc-block`）、产品卡片、页头页脚 | 配 `#12141D` 18.4:1 |
| 主墨黑标题 | `#12141D` | `--color_0` / `--text-color-black`（次高 `#1D1D1F`） | 压 `#FFFFFF` 18.4:1 |
| 次级正文灰 | `#6B6D70` | `--color_1` / `--text-color-blackgray`（`#4E4E4E`）描述正文 | 压 `#FFFFFF` 5.2:1 |
| 辅助说明灰 | `#9CA6B9` | `--color_2` / `--text-color-gray`（`#8B8D8F`）时间戳与次要标签 | 仅作辅助说明，小字正文收至 `#6B6D70` |
| 暗底顶栏文字 | `#C1C6C8` | `--color-text-uc-header` 控制台顶栏默认文字 | 压 `#262F3E` 8.4:1 |
| 边框与分割线 | `#F0F0F0` / `#DFE5ED` | 表格外框/行线、`#D9D9D9` 默认按钮描边、`rgba(184,196,205,0.5)` 竖线 | 轻量结构分层 |
| 产品线专属语义色 | `#00BCE0` / `#7A73FF` / `#EAB350` / `#FF962A` | 隧道青 / 私密紫 / 独享黄 / 海外动态橙（Tag 徽章与图标） | 仅用于产品线标识 |
| 语义状态与强调 | `#04B578` / `#FAAD14` / `#FF4D4F` / `#FF7C58` | 成功绿（底 `#F6FFED`）/ 警告黄（底 `#FFFBE6`）/ 危险红（底 `#FFF2F0`）/ 充值橙红 | 状态点、风险提示条与高频行动钮 |
| 下单价格与选中底 | `#FF5858` / `rgba(40,120,255,0.1)` | `--color-price` 实付款红字 / `--color-bg-option-selected` 规格选中浅蓝底 | 结账页金额强调、规格与支付方式选中态 |
| 文档与帮助中心 | `#2D9CDB` / `#1EA8E2` / `#1F2329` / `#EDF1F6` | `--color-theme_1` / `--color-a_hl` / `--color_2` 文档墨黑 / 帮助中心浅冰蓝底 | 技术文档锚点高亮、可折叠代码块标题与搜索 Hero |
| 数据图表与蒙层引导 | `#2C77DF` / `#EEEEEE` / `#666666` / `#367BF5` | ECharts SVG 折线主色 / 网格线 / 轴标签 / 新手引导高亮框（遮罩 `rgba(11,20,36,0.70)`） | 监控折线图、安全分析环形图、引导气泡（文字 `#202A3A`） |

## 字阶与排版

- **官网营销字体栈**：`'Source Han Sans CN', 'PingFang SC', 'Microsoft YaHei UI', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif`
- **关键数据字体**：`'DIN'`（配合 `font-variant-numeric: tabular-nums` 用于 Hero 统计大数字与性能指标）
- **控制台 UI 字体栈**：`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif`
- **文档系统字体栈**：`'Roboto', 'Helvetica Neue', Helvetica, Arial, sans-serif`（图标搭配 `Material Icons` + `iconfont`）
- **代码与密钥字体**：`'Roboto Mono', 'Courier New', Courier, monospace`（API Secret、白名单 IP、CLI 与 SDK 示例）
- **字号层级**：
  - 官网统计大数字：`54px`（`DIN`，`line-height: 34px`） / `36px`（`font-weight: 700`）
  - 官网 Hero 主标题：`48px` / 行高 `64px`，字重 `700`
  - 控制台核心余额/计数（`.value`）：`24px`，字重 `500`，`tabular-nums`
  - 官网副标题 / 控制台区块标题（`.uc-block__title`）：`20px`，字重 `500`（左侧常配 `3px–4px` `#2878FF` 竖线标识）
  - 侧栏模块标题：`16px`，字重 `500`
  - 通用正文、按钮与表单：`14px`（`--font-size-14`），行高 `1.5`
  - 小号按钮与卡片描述：`13px`
  - 标签、角标与表格辅助信息：`12px`

## 布局、间距、圆角与阴影

- **双端布局骨架**：
  - **官网营销端**：`50px` 促销条 + `68px` 顶部导航（居中内容宽 `1200px`）+ Hero（左文右图 + `140px` 高毛玻璃数据条 `backdrop-filter: blur(2px)`）+ 非对称 Bento 产品矩阵 + 2×2 AI 服务矩阵 + 横排应用场景 Tab。
  - **会员中心控制台**：`56px` 深色全局顶栏（`#262F3E`）+ `200px` 白色固定左侧导航（单行 `48px` 高，`padding: 0 24px`）+ `#F5F7F9` 浅灰主画布（卡片间距 `gap: 16px`，标准内边距 `24px`，紧凑版 `16px 24px`）。
- **圆角层级（偏硬朗工程感）**：
  - `2px`：小号按钮（`.size-s`）、内嵌合约/信息条
  - `4px`：控制台功能块（`.uc-block`）、标准按钮（`.uc-btn`）、表格顶角（`.uc-table`）
  - `5px–6px`：控制台卡片（`.uc-card`）、大号按钮（`.size-l`）、内容卡片
  - `8px`–`12px`：官网 Bento 产品卡片（`.pro-box`）、下单页特权卡与帮助中心次级卡
  - `16px`–`20px`：帮助中心分类大卡片与居中大号搜索容器
  - `999px` / `50%` / `100px 100px 100px 0`：状态胶囊标签（`.uc-tag`）、未读消息红点、下单页时长折扣气泡角标
- **阴影与边框纪律**：
  - 控制台常驻区块**不使用重投影**，主要靠 `#F5F7F9` 画布与 `#FFFFFF` 卡片的明度差以及 `1px solid #F0F0F0` 细边框建立层级；仅在悬浮层/抽屉使用柔和多层阴影（`0 6px 16px 0 rgba(0,0,0,.08), 0 3px 6px -4px rgba(0,0,0,.12)`）。
  - 输入框聚焦光环：`0 0 0 2px rgba(5, 145, 255, 0.1)`。
  - 官网产品卡片使用极浅冷灰投影（`0 2px 6px 0 rgba(12,22,38,0.04)`），高亮悬浮卡片使用 `0 6px 18px 0 rgba(44,71,146,.12)`。

## 动效（样式表实测与工程兜底）

| 组件/场景 | 实测/推荐时长 | 缓动曲线 |
| --- | --- | --- |
| 按钮、链接与导航项悬停色变 | `150ms`–`200ms` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| 侧栏折叠与下拉菜单展开 | `200ms`–`250ms` | `cubic-bezier(0.2, 0, 0, 1)` |
| 卡片悬浮轻抬与边框高亮 | `200ms` | `ease` |
| 减动效兜底（原站补充，落稿必带） | `0.01ms`（derived） | `prefers-reduced-motion: reduce` 下关闭过渡与轮播自动切换 |

## 组件语言

- **按钮矩阵（`.uc-btn`）**：常规 `padding: 6px 14px; border-radius: 4px; font-size: 14px`；大号 `8px 16px`（`6px` 圆角）；小号 `2px 10px`（`2px` 圆角，`13px`）。含实心主蓝（`#2878FF`）、充值强调橙（`#FF7C58`）、描边反转（`.btn-r`）、默认线框（`#D9D9D9`）与禁用态（`#A3AEB1`）。
- **控制台区块（`.uc-block`）**：纯白底 + `4px` 圆角 + `24px` 内边距，标题左侧 `3px` 蓝色竖线，右上角 `.uc-block__rt-area` 固定放置“查看全部/管理”链接。
- **数据表格（`.uc-table`）**：`1px solid #F0F0F0` 外框，`#FAFAFA` 表头底色，`font-weight: 600`，`12px` 单元格内边距，支持多选 Checkbox 与顶部批量操作条。
- **胶囊标签与安全指示**：`.uc-tag`（`padding: 2px 8px; border-radius: 999px; font-size: 12px`）；认证态使用淡蓝底 `#E6F4FF` 配 `#1677FF`；安全等级使用 3 格信号条；API 风险提示采用红底 `#FFF2F0` 配 `#FFCCC7` 细边框。
- **下单配置与费用组件**：`/cart2/` 采用极简暗色结账顶栏 + 双栏配置（左栏规格网格配 `100px 100px 100px 0` 折扣气泡角标与浅金特权卡，右栏费用明细侧边卡配红色促销券与 `#FF5858` 实付款）；`/uc/recharge/` 与 `/uc/invoice/` 采用 3 等分居中余额 KPI、金额胶囊单选组与虚线边框占位添加卡（`+ 添加发票抬头`）。
- **文档与代码块（`/doc/*`）**：浅灰底代码块（`#F8F8F8`）配淡天蓝可折叠标题栏与右上角复制图标；绿色左边框 Callout 提示框（`开发提示`）。
- **订单控制台与代码样例工作台（`/uc/dps/?orderid=*`）**：
  - **密钥与白名单行内徽章**：`monospace` 等宽字体、`rgba(40,120,255,0.10)` 浅蓝底 + `#2878FF` 文字 + `4px` 圆角，配显隐/复制/编辑图标。
  - **一体化代码样例框**：`1px solid rgba(5,5,5,0.1)` 边框 + `6px` 圆角，左侧 `135px` 语言手风琴树（选中 `#E6F4FF`），右侧 `50px` 版本切换条 + CodeMirror `.cm-s-idea` 浅灰底（`#F5F5F5`）只读编辑器。
  - **数据可视化（ECharts SVG）**：`#2C77DF` 折线与实心圆点（`3px`）配 `#EEEEEE` 网格线与 `#666666` 轴标签；Hover 触发垂直虚线准星与白色圆角 Tooltip（`.chart-tooltip`）。
  - **生成结果抽屉与新手引导**：右侧滑出抽屉展示 3 等分浅灰 KPI 卡 + 可复制 API 链接框；引导蒙层采用 `rgba(11,20,36,0.70)` 遮罩 + `2px solid #367BF5` 高亮框。

## 响应式行为（< 768px）

- **顶栏与侧栏收拢**：控制台 `56px` 深色顶栏隐藏过密的横向产品域链接，收进汉堡菜单抽屉；`200px` 左侧边栏折叠为抽屉或顶部可横滑二级短签，防止顶栏两行折行。
- **非对称双栏折叠**：`/uc/overview/` 左右双栏与 Master-Detail 列表折叠为单列堆叠，宽表格包裹 `overflow-x: auto` 横向滚动容器。
- **官网 Bento 与数据条**：Hero 6 项统计指标折叠为 2×3 网格，Bento 多列产品卡片折叠为单列，保证 `375px` 视口零横向溢出。

## 适用边界

- **最适合网站**：云服务与 API 基础设施控制台、开发者代理/网关后台、B2B 企业会员中心与计费系统、科技产品矩阵官网（控制台搭配 `product--cloud-console-workspace`，计费页搭配 `product--pricing-matrix`）。
- **不适合网站**：人文长文阅读出版（换 `Claude`）、C2C 生活市集（换 `Goofish`）、极简无阴影白纸叙事（换 `Typeless`）。
