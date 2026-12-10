# 项目选型规范

项目选型把「做什么产品」映射到「读哪套官方原文」。基准规范是这个项目唯一的数值来源，别的来源只提供原则、反例和气质。

## 三条硬规则

1. 一个项目一个基准规范：颜色、字号、间距、动效的数值不跨源拼。若项目同时包含「公开用户端 / 移动端查询页」与「内部管理台」等多面应用，两面按各自端形态独立选型或独立画布与 CSS 入口（共享品牌色与字阶，但禁止后台 CSS 覆盖前台或互串边框色）。
2. 只认官方原文：hex、px、ms 优先从选中 Brand 的 `content/brands/`、`content/tokens/` 或官方原文取。文章没有数值但有官方组件库的，用同版本官方 token 快照，快照要写变量名、值、来源文件与版本。
3. **同色板辅色分层与合理搭配（不保守退缩）**：交互主强调色单源记账（优先按选中 Brand 原文与产品语义取主色，如 `Umami` 电光蓝 `#3080ff`、`Pajamas` 紫橙、`Supabase` 森林绿、`Polaris` 石墨灰等，不无故魔改），同时允许且鼓励从**同一选中选型的官方色板**取非主色相及其浅底档（`subtle`）做分区底带、信息型 SVG 图形、数据可视化与语义标签。守住对比度与去噪底线，但禁止因为怕错就退化成“白底灰边 + 唯一一个小蓝钮”的保守空壳。
4. 缺口回源：基准规范没覆盖的维度按 guide 的「数值文章缺口与派生」取次源，回不到走兜底档，例外记取值记录。
5. 表面语法与移动端降级：画布、顶栏、容器边界按 `guide.ts` 中选中选型的 `surfaceGrammar` 落地（禁止整页铺满 `#f3f3f3` 死灰底 + 白底带 1px 灰框顶栏）；`< 768px` 移动端按 `MOBILE_PATTERNS` 统一降级，禁止临时手搓奇异滚动条或粗暴隐藏表格关键列。

## 基准规范资格

四条全过才能进表：

- 官方原文，不是二手总结或教程转述
- 数值在正文里，或来自同版本官方 token 快照（快照见下）；不是图片或组件占位符。代码仓里的 token 文件本身不进表
- 覆盖色彩、字体、间距、动效、组件里至少三类
- 每篇一个来源地址，能按行号记账

不满足的进候选池，不进基准规范表。

官方 token 快照是窄例外：只给有官方组件库、但文章正文没有数值的行用。快照放 `content/tokens/<来源>--tokens.md`，`status: partial`，正文逐条写变量名、值、来源文件与版本；文章只作原则来源。当前用于 Polaris、Spectrum、Umami Zen、GitLab Pajamas 与 Supabase。

## 进站方式

新卡落盘后重建即自动进站：文章页按分区生成，`catalog.json`、`search-index.json` 与 `/ai/meta.json` 都从同一份内容集合生成。项目选型点不在 `star-points.json` 里，由 `MAIN_SOURCES` 里 `files` 非空的行自动派生，所以把卡填进 `files` 就等于接上了选型。

## 现状

完整清单以 `site/src/data/guide.ts` 的 `MAIN_SOURCES` 为准，站点 `/starmap/` 的项目选型表与弹窗都从它生成。本文件只写选型规则，不再维护第二份清单。

框架与组件库看 `MAIN_SOURCES.stacks` / `libs`；图表库不跟组件库绑定，默认 ECharts，Carbon 体系用 `@carbon/charts`，纯图表页或极简需求才手写 SVG。引库锁版本，不用 latest。

## 同语境多候选怎么定

先排除不可用的：框架不匹配、没有官方组件库、项目已有体系不允许换、页面需要的组件该行没有。

剩下的按任务形状选，不按「哪套好看」选。中文中后台、协作型工单与知识库、数据密集与值班队列、公众表单、商家后台、开发者工具各有首选。每个选型的适用场景与换用条件只写在 `site/src/data/guide.ts` 的 `MAIN_SOURCES.scenario`，站点 `/starmap/` 从这份数据生成；本文不另抄一份，避免两处漂移。

同一任务两套都成立时，按同一需求对比两套规范与组件库：量 375 首个可操作对象 y、主按钮底边、1280 首屏行数、控件高度、冷启动，选密度更高、组件覆盖更全、运行成本更低的一套。

用户明确偏好某一版时，偏好优先于默认密度排序。偏好只作用于当前项目，不上升为全局规则。

## 版式与配色怎么核对（定稿与多站批）

这一节只在定稿核对与多站批分配时用，不作为单站生成的前置步骤。单站生成时结构交给 Hallmark，按产品动作定，不先选 nav/footer 三件，也不为了凑候选另出页面。

版式按产品动作挑，不按「安全」挑。默认组合是模板指纹，先当淘汰项：应用页的 Workbench + N1b + Ft3，营销页的 Marquee Hero + N1b + Ft1。只有产品确实没有第二种结构可用时才留，并在取值记录里写清其余件为什么不合身。

- 多站批开批前才出两套候选（版式骨架 + 强调色 + 首屏落点），写下淘汰另一套的理由，再定；单站不先做这件事。候选只写进取值记录，不另出第二份页面文件。
- 骨架里至少一件要承担产品自己的动作，例如柜格、队列、票据、时间轴、地图。件件都是中性容器就是没挑。
- 选件理由写「产品动作 ↔ 版式定义」一句，不写安全、稳妥、用户熟悉。
- 强调色在该项目的基准规范色板里取，写 `文件:行号`，不跨源借色。
- 版式件名与选用标准以 Hallmark 版式库（`skills/hallmark/references/macrostructures.md` 与 `layout.md`）为准，应用控制台按 `flow.md` 的 App screens 分支走选型对应的工作台拓扑。

## 选型流程

1. 定语境：产品做什么、给谁用、表单还是图表、有没有既有品牌要复刻。
2. 定基准规范：同语境有多套体系时按项目实际情况选一行。公共服务查询按一行内置（族内三个子档：中央部委门户、公安与公共查询、事业单位登录，2026-12-02 起），按页型选一个子档；旧英国与美国两套已于 2026-11-13 移除。选定后整套值都从这一行取，不跨行混用。需求开了框架的，只在有该框架官方组件库的行里选，选不到就换行。同语境多候选先按框架、既有体系与官方组件库排除，再按任务密度、首屏目标、组件覆盖与运行成本比，不按视觉偏好选。具体首选与换用条件见 `MAIN_SOURCES.scenario` 与站点 `/starmap/` 的选型表，本文不重复。
3. 读基准规范：从选中 Brand 与 Layout 的原文里取关键数值。
4. 补缺口：基准规范缺的维度回源取次源，回不到走兜底档并标 `derived`。
5. 回炉：出稿后按设计点复测，值对不上引用行就重取。

## 新增官方基准规范

1. 在官方文档仓或官方站确认四条资格，先看数值是不是真在正文里。
2. 按 `content/README.md` 的配方收文，一节一文件，色彩、字体、布局、动效分开落分区。
3. 在 `MAIN_SOURCES` 加一行：`context`、`id`、`short`、`source`、`files`、`note`，有官方 React 或 Vue 组件库的再填 `stacks`（框架加 npm 包名）。`id` 显式写，别靠基准规范名派生，同一基准规范多语境会撞 id。图表库不进 `stacks`，按上文的默认 ECharts 或 Carbon 体系走。
4. 跑 `npm run build`：文章不存在会让构建失败；项目选型点由 `MAIN_SOURCES` 自动派生，出现在设计地图、`/ai/design-points.json` 与 guide 对照表里，不用再改 `star-points.json`。新收的文章只放文件不填进任何点的 `articles` 或 `files` 时，构建会以「文章未被牵引」拦下。
5. 更新 `MAIN_SOURCES` 与本规范；选型清单不在本文另抄一份，站点从 `MAIN_SOURCES` 自动生成。

代码仓里的 token 文件不当文章收：那种文件没法带行号记账，也不能当叙述依据。

## 用 Hallmark 抽外部站点

复刻某个站点，或目标站没有公开设计系统时走这条线。

1. Hallmark 识别目标站：色板、字阶、间距、圆角、阴影、动效、组件语言、密度。
2. 落卡：`content/brands/designmd--<域名>.md`，frontmatter 八个字段照 `content/README.md`，`source` 写站点地址，`fetched` 写识别日期，`publisher` 写站点名加「站点抽取」。
3. 正文按 DESIGN.md 骨架写：
   - 概览：产品类型、气质一句话
   - 色板：hex 加用途
   - 字阶：字号、行高、字重
   - 间距与圆角：px 表
   - 动效：时长与缓动
   - 组件语言：按钮、卡片、表单的形状与状态
   - 可访问性：对比度实测结果
   - 边界：适合复刻什么，不适合什么
4. 在 `MAIN_SOURCES` 加一行：`context` 写「复刻 <站点>」，`id` 写 `project-<域名>`，`files` 指向刚落的卡。只落卡不填行时，构建会以「文章未被牵引」失败；填进 `files` 后重建，项目选型点自动生成。
5. 验收：抽 3 到 5 个关键值回原站复核，截图存证，证据等级标 derived。
6. 记账：取值记录引用写 `content/brands/designmd--<域名>.md:行号`。

抽取结果只服务这一个项目，不并进其他项目，也不拿来当通用规范。同一个站再抽取时覆盖旧卡，不并排留两份。

Umami 例外：已改为官方开源体系（`@umami/react-zen`），基准取 Zen 的官方文档与快照，`content/brands/designmd--umami.md` 只作应用层表面卡，记录站点实例覆盖值（主色 #3080ff、12px 卡片圆角），不再走站点抽取作通用规范。

## 公共服务查询

国内政务没有同时满足四条资格的公开 token 体系：国办发〔2017〕47号《政府网站发展指引》附件《网页设计规范》只给主色数量、三段结构、频道数与加载时间，ZWFW C 0102-2018《国家政务服务平台 政务服务门户建设要求》主要给字体、布局、1100px 内容区与页脚要求，两份正文都没有 hex、组件与动效。按「用 Hallmark 抽外部站点」路线落三张 derived 卡，合成一个族行、三个子档，一个项目只选一个子档：

- 中央部委门户：国家税务总局，`content/brands/designmd--chinatax.gov.cn.md`
- 公安与公共查询：山东公安印章网，`content/brands/designmd--dzyz.gat.shandong.gov.cn.md`
- 事业单位与培训登录：中国教育干部网络学院，`content/brands/designmd--estudy.enaea.edu.cn.md`

这三张卡是站点抽取，证据等级 derived，不是官方设计系统，也不进上面的官方基准规范表；取值按卡内的 1440×900 桌面实测，移动端仍按 `MOBILE_PATTERNS` 降级。族行例外：`MAIN_SOURCES` 只保留一行 `project-cn-public`，`files` 列三张子档卡；一行可含多个子档卡，每个子档一个来源，项目只能选一个子档，色板、字阶、圆角与动效不得跨子档拼。当前仅公共服务查询使用这个例外。上海市人民政府子档于 2026-12-03 撤下，城市形象式金色影像不作为公共服务查询样本。ICP 备案系统（beian.miit.gov.cn）反爬只返回挑战脚本，gsxt.gov.cn 的 body 为空，山东省人民政府现代 TLS 握手失败，三站暂不落卡。

## 候选池：2026-11-07 GitHub 核查

- Ant Design：`docs/spec` 有七十多篇中文规范页，价值观、色彩、字体、布局、动效、对比度、暗色、图标、文案都有，但色板与字阶由组件和图片渲染，hex 与字号取不到，暂不进基准规范表。
- Arco Design：`site/docs_spec` 以组件规范为主，同样取不到数值。
- Semi Design：Token 文档由组件渲染，数值不在 Markdown 里。
- Fluent 2：官方站是 JS 渲染，仓库里只有组件与架构文档，没有规范正文。
- Base Web、Gestalt：文档在仓库，内容以组件用法和文案规范为主，数值项待核查。

结论：仓库里能直接当基准规范用的没有。要数值就走站点抽取路线，或者等官方站可抽取时再收。

## 候选池：2026-11-08 复核

- Salesforce Lightning（`salesforce-ux/design-system`）：组件 `docs.mdx` 有用法与示例，基础色彩、字号、间距数值不在正文，暂不进。
- Backpack（`Skyscanner/backpack-docs`）：组件页为主，缺基础数值表，暂不进。
- GitLab Pajamas：已改走 GitLab 官方 Markdown，2026-11-08 收 10 篇进表；2026-11-11 从选型表删除，10 篇一并删除。
- Ant Design、Fluent 2 已在 2026-11-08 转为选型（官方 Markdown + token 快照）；Ant Design 于 2026-11-11 从选型表删除，29 篇全删；Fluent 2 保留；Material 3 已从本库移除，不再作为候选；Arco、Semi、Base Web、Gestalt 仍候选，数值在图片、组件占位符或 token 文件里，不进基准规范表。
- 补充核查 Mozilla Protocol、Wikimedia Codex、Evergreen：基础页有，但色彩/字号/间距由 `{{#each}}`、Vue token 表或组件占位符渲染，raw 不含最终值；满足不了 GitHub 直取，不新增。
- PatternFly（`patternfly/patternfly-org`）：Typography、Spacers、Iconography 有 Markdown 表值；Colors 是 React 色板组件与图片，Motion 没有时长，四类不齐，暂不进。

## 变更记录

- 2026-11-07 建立。政务两条合成一条，按体系二选一；新增数据看板、无障碍整改、自建设计系统三条；加复刻站点入口与 Hallmark 流程。
- 2026-11-11 删除 Ant Design 与 GitLab Pajamas 两个选型行；Ant Design 29 篇全删，GitLab 10 篇一并删除。同日删除新品牌官网转发行；DTCG 与 WCAG 两行从选型表降为方法点，分别落到「Token 结构与别名」与「无障碍审查清单」，文章保留。给 Polaris 与 Spectrum 补官方 token 快照（`tokens/polaris.shopify.com--tokens.md`、`tokens/spectrum.adobe.com--tokens.md`），两条留在选型表，基准规范资格加 token 快照窄例外。
- 2026-11-12 新增「版式与配色怎么挑」：默认组合先当淘汰项，选件要给两个候选与淘汰理由，三件里至少一件承担产品动作；规则只写本节。
- 2026-11-13 政务拆成英国与美国两行：原先并成一行、files 里混着 71 篇英国规范与 7 篇美国规范，违反「一个项目一套数值」；美国行只有基础篇，note 写明组件按官方站手写。
- 2026-11-13 删除政务整行：英国行与 71 篇文章、美国行与 13 篇文章一并移除；政务语境暂无内置基准规范，按需求另定。站点自身与旧案例里的引用记为历史。
- 2026-12-02 Umami 从站点抽取改为官方开源体系：锁 `@umami/react-zen@0.255.0`（commit ec284fb），收 5 篇官方文档与 1 份 token 快照，`brands/designmd--umami.md` 降为应用层表面卡并标注实例覆盖值；同时修正该行的暗色画布与圆角口径。
- 2026-12-02 新增公共服务查询四张子档卡（初为四行）：国家税务总局（中央部委门户）、上海市人民政府（地方政府门户）、山东公安印章网（公安与公共查询）、中国教育干部网络学院（事业单位登录）；四张 card 均为 derived 站点抽取。ICP、gsxt、山东省人民政府三站因反爬或 TLS 握手失败未落卡。
- 2026-12-03 合并为一个族行 `project-cn-public`：`MAIN_SOURCES` 只留一个入口，`files` 列子档卡；族内按页型选一个子档，数值不跨子档拼。合并时四张，同日撤下上海市人民政府子档后为三张；城市形象式金色影像不作为公共服务查询样本。文档补族行例外与选型流程说明。
- 2026-12-02 修跨源兜底：`GAP_RULES` 的色值与字阶不再点名回源 TDesign，改为从该选型自己的官方 token 或组件 CSS 取，取不到就整套派生标 derived；`scripts/token_presets.py` 的 Carbon、Fluent 2 预设改用各自官方 token 值，Apple HIG 无固定 hex 不再出预设，Umami 预设按 Zen 快照对齐。
- 2026-12-06 移除 `project-posthog-craft` 选型行：同步删除 `designmd--posthog.md`、`posthog.com--runtime.md` 与对应旧案例站（已归档），全链路计数 26 行/15 套/6 套通用回落为 25 行/14 套/5 套通用。
- 2026-12-03 破蓝系单调：补充两套非蓝官方/开源选型 `project-gitlab-pajamas`（紫橙系，含 `@gitlab/ui` Token 快照与 7 篇官方 Markdown）与 `project-supabase`（森林绿系，含 3 篇官方 MDX 与 CSS Token 快照），并在全链路提示词与硬规则确立「主色单源记账 + 同色板辅色分层 + 合理搭配不因怕错保守退缩」。
- 2026-12-03 扩充网站参考选型与全库通用文章口径：参考真实网站实测抽取与品牌卡沉淀 6 套通用网站风向标选型（`project-claude-editorial` / `project-vercel-mono` / `project-posthog-craft` / `project-wise-lime` / `project-sspai-media` / `project-linear-dark`）；同日基于 Chrome + CDP 全样式表与双视口子页深抓，新增 9 套业界高口碑设计标杆选型（`project-teenage-engineering` / `project-nothing` / `project-daylight` / `project-cosmos` / `project-chronicle` / `project-family` / `project-rauno` / `project-lusion` / `project-raycast`），并为全库 26 个数值选型行明确界定各自适用场景与切换边界。明确 `content/` 下的模式、组件交互、图表、无障碍与布局文章全选型通用（仅 hex/px/ms 数值单源锁定选中行），`pack-brief.py` 不再过滤通用文章，4 个 skill 按产品复杂度灵活运用。
