<p align="center">
  <img src="assets/cover.png" alt="UISpecs 封面：AI 做页面先查系列方案，方案背后的原文里 Carbon 第 131 行的暗色背景值 #161616 被标黄" width="100%" />
</p>

# UISpecs

让 AI 只从官方与参考网站原文取数值来实现组件和页面，再配合 6 个 UI Skill 自动补全规格、塑造三阶表面质感并去掉 AI Slop 味。采用 **Product Layout（9 套产品布局骨架）× 全库 Brand（单源锁定 Token）** 正交定型（无官方组件库的 React + Tailwind 工程统一配 `shadcn/ui` 原语底座）；模式、组件交互、图表、无障碍、版式与动效（`content/motion/`）全品牌通用，具体数值严格从选中 Brand 单源取。

## 快速开始

1. **在外部项目中使用**：打开[在线站点](https://hey-yx.com/ui-specs/)，点击标题右侧的「复制提示词」，在末尾附上你的页面需求发给 AI 即可（可联网时 AI 会自动拉取 `/ai/routing.json` 与 `/md/` 下的规范原文；离线也会按提示词内置规则执行）。
2. **安装本机 Skill**：将 [`skills/`](skills/) 里的 6 个 skill（核心为 `uispecs` 与 `anti-ai-slop`）复制到本机 Agent 目录，在任意项目里写页面时会自动触发规格补全、反模板约束与真机看图验收。
3. **本仓直接使用**：直接让 AI 读取本仓 [`AGENTS.md`](AGENTS.md) 与 `content/` 下对应选型的品牌卡、token 原文及通用指导文章。

> [!TIP]
> 如果当前模型容易产生幻觉、不按步骤取数和执行，生成效果会明显打折。遇到这种情况建议更换模型，推荐用 **Gemini 4 Hydrogen Medium** 生成。

## 怎么写需求

现在**只需要给一句大白话**。只要能说出「做什么产品、给谁用、这页要办完哪一件事」，AI 会自动补全 8–12 条可互相对账的真实业务样本数据，并自动拍板 1 个产品专属实体视觉锚（日志流、实时曲线图、票据/回执单、样张舞台等），不再反问或等待手写冗长 brief。

想让成品一次到位，顺带加上这三类信息最有效：

- **直接点名选型**：比如「照 umami 那套做」「用 Carbon 控台风格」，比「现代简洁一点」有效得多；点了它就只从那一行取数值，不会自己另挑一套。
- **给硬事实**：如果有真实接口字段、必须保留的入口、品牌色或明确要避开的风格，直接写出来，AI 会原样锁定。
- **不满意时说位置**：「首屏看不到主表」「结果区和输入框挤在一起」「第一眼像白底细线框」，说结构和质感问题它才动骨架；只说「不好看」，它只会换一层皮。

## 执行流程

<p align="center">
  <img src="assets/workflow.svg" alt="UISpecs 6 步执行流程：定 Product Layout × Brand、读原文与动效指导、定契约与反模板铁律、Tokens 取值与落稿、真机看图与质感终检、实操交互与定稿交付" width="100%" />
</p>

<p align="center">
  <img src="assets/skills-collab.svg" alt="规范原文库与 6 个 UI Skill 协同机制：原文库管数值与原则，6 个 Skill 管自动补全、去 AI Slop 味与真机打磨" width="100%" />
</p>

## 常用首选 Brand 参照

全库 [`content/brands/`](content/brands/)（80+ 品牌规范）均可按产品气质直接选用；以下列出 **9 套常用首选参照**，一个项目只锁一套 Brand，不跨源混用字阶和色板：

| 选型 ID | 适用语境 | 特点与技术栈说明 |
| --- | --- | --- |
| `project-umami` | 中文业务中后台 / 多表单 / 轻量看板 / 极简 SaaS | 高对比纸白与墨黑，React 工程直接选用 `@umami/react-zen` |
| `project-cn-public` | 政务门户 / 公共服务查询 / 事业单位登录 | 族内三子档按页型三选一（`chinatax` / `dzyz` / `estudy`），不跨档混用 |
| `project-carbon` | 工程控台 / 监控运维 / 高密度数据与设备调试 | 48px 墨黑顶栏、0px 直角分层，React 可配 `@carbon/react` |
| `project-linear-dark` | 暗色优先键盘工作台 / 研发任务流 | 极暗底 `#08090a` 配发丝线与键盘快捷键流 |
| `project-claude-editorial` | AI 写作 / 长文阅读 / 知识库 / 出版 | 暖羊皮纸 `#faf9f5` 与衬线排版，保持单栏简洁留白 |
| `project-vercel-mono` | 开发者基础设施 / 黑白几何技术官网 | 高对比黑白几何、等宽代码与技术网格 |
| `project-wise-lime` | 跨境汇款 / 消费级计算与亮绿金融页 | 深森林绿 `#163300` 配鲜柠绿 `#9fe870` |
| `project-family` | 消费级移动 App 官网 / 触感钱包与账单 | 奶油纸底 `#fbfaf9` 配果冻圆润触感与抽屉交互 |
| `project-teenage-engineering` | 硬件仪器 / 合成器 / 工业参数面板 | 包豪斯工业灰黑、实体旋钮与高精度刻度 |

> [!NOTE]
> 其余官方体系（TDesign、Polaris、Primer、Spectrum、Fluent 2、Apple HIG、GitLab Pajamas、Supabase）与网站标杆仍完整收录在 [`content/`](content/) 中作为归档参考。

## 实测案例（历史基线）

[`cases/`](cases/) 当前收录了 `v0.12` 时期按旧选型口径实测生成的 **8 套历史基线** 页面与 `1280×800` 首屏截图（可直接在浏览器打开对应 `index.html` 体验交互，后续将按 `Product Layout × Brand` 新口径逐步重跑更新）：

<p align="center"><a href="cases/project-umami/index.html"><img src="cases/project-umami/preview-1280.png" alt="project-umami：SaaS 团队成员权限与 API 密钥管理台" width="24%" /></a> <a href="cases/project-carbon/index.html"><img src="cases/project-carbon/preview-1280.png" alt="project-carbon：Kubernetes 集群节点告警与 Pod 资源监控控台" width="24%" /></a> <a href="cases/project-linear-dark/index.html"><img src="cases/project-linear-dark/preview-1280.png" alt="project-linear-dark：研发团队 Sprint 缺陷分诊与快捷键工作台" width="24%" /></a> <a href="cases/project-claude-editorial/index.html"><img src="cases/project-claude-editorial/preview-1280.png" alt="project-claude-editorial：面向研究者的长文精读与边栏批注知识库" width="24%" /></a></p>

<p align="center"><a href="cases/project-vercel-mono/index.html"><img src="cases/project-vercel-mono/preview-1280.png" alt="project-vercel-mono：边缘计算函数部署平台技术官网首页" width="24%" /></a> <a href="cases/project-wise-lime/index.html"><img src="cases/project-wise-lime/preview-1280.png" alt="project-wise-lime：跨境自由职业者多币种收款汇率计算工具" width="24%" /></a> <a href="cases/project-family/index.html"><img src="cases/project-family/preview-1280.png" alt="project-family：轻量订阅制记账 App 触感账单概览页" width="24%" /></a> <a href="cases/project-teenage-engineering/index.html"><img src="cases/project-teenage-engineering/preview-1280.png" alt="project-teenage-engineering：桌面级便携音频采样器与步进音序器参数面板" width="24%" /></a></p>

| 选型 ID | 实测页面主题 | 产物 |
| --- | --- | --- |
| `project-umami` | SaaS 团队成员权限与 API 密钥管理台 | [`index.html`](cases/project-umami/index.html) |
| `project-carbon` | Kubernetes 集群节点告警与 Pod 资源监控控台 | [`index.html`](cases/project-carbon/index.html) |
| `project-linear-dark` | 研发团队 Sprint 缺陷分诊与快捷键任务工作台 | [`index.html`](cases/project-linear-dark/index.html) |
| `project-claude-editorial` | 面向研究者的长文精读与边栏批注知识库页面 | [`index.html`](cases/project-claude-editorial/index.html) |
| `project-vercel-mono` | 面向开发者的边缘计算函数部署平台技术官网首页 | [`index.html`](cases/project-vercel-mono/index.html) |
| `project-wise-lime` | 跨境自由职业者多币种收款汇率计算与到账预估工具 | [`index.html`](cases/project-wise-lime/index.html) |
| `project-family` | 轻量订阅制记账 App 桌面端与移动端触感账单概览页 | [`index.html`](cases/project-family/index.html) |
| `project-teenage-engineering` | 桌面级便携音频采样器与步进音序器参数控制面板 | [`index.html`](cases/project-teenage-engineering/index.html) |

## 站点入口

| 路径 | 用途 |
| --- | --- |
| `/` | 全库目录、`⌘K` 全文搜索、首页「复制提示词」 |
| `/s/<分区>/` | 按分类浏览规范原文与方法文章 |
| `/starmap/` | 设计地图，按设计点与场景查必读清单 |
| `/ai/layout-presets.json` | 9 套 Product Layout 的开箱即用 HTML/CSS 最小骨架预设 |
| `/ai/guide.md` | 给 AI 读取的完整规范指南（JSON 版见 `/ai/guide.json`） |
| `/ai/routing.json` | 给 AI 读取的选型与场景路由表 |

## 本地运行

```bash
cd site
pnpm install
pnpm dev
```

构建生产静态站点（用于校验或发布）：

```bash
cd site
SITE_URL=https://hey-yx.com/ui-specs pnpm build
```

> [!NOTE]
> `content/` 收录的规范原文版权归各发布方所有；[`skills/`](skills/) 中的第三方 skill 保留各自原有协议。
