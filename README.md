<p align="center">
  <img src="assets/cover.png" alt="UISpecs 封面：AI 做页面先查系列方案，方案背后的原文里 Carbon 第 131 行的暗色背景值 #161616 被标黄" width="100%" />
</p>

# UISpecs

让 AI 只从官方原文取数值来实现组件和页面，再配合 UI 设计 skill 去掉 AI Slop 味。库内收录七套官方设计体系全文。做页面时先按产品类型定一套体系，字号、色值和间距直接从原文取，版式结构、交互状态与评审门禁交给 skill 管。

## 快速开始

打开[在线站点](https://hey-yx.com/ui-specs/)，点击标题右侧的「复制提示词」，在末尾附上你的页面需求发给 AI 即可；也可以直接让 AI 读取 `/ai/guide.md`。

把 [`skills/`](skills/) 里的四个 skill 复制到本机 Agent 目录后，生成阶段会一起做防模板化与状态检查。

> [!TIP]
> 如果当前模型容易产生幻觉、不按步骤取数和执行，生成效果会明显打折。遇到这种情况建议更换模型，推荐用 **Gemini 4 Hydrogen Medium** 生成。

## 外部项目一键使用

如果要在其他工程里直接套用本库数值并做真机验收，只需两条命令：

```bash
# 1. 一键生成精简简报与零幻觉 tokens.css（所有数值附带原文行号溯源）
python3 scripts/pack-brief.py --source project-tdesign --scenarios s8,s9 --emit-tokens /path/to/app/uispecs

# 2. 静态门禁 + Chromium 四档视口 / 对比度 / JS 报错真机验收与双端截图
python3 scripts/verify-site.py /path/to/app --browser --screenshot-dir /tmp/uispecs-shots
```

## 执行流程

<p align="center">
  <img src="assets/workflow.svg" alt="UISpecs 6 步执行流程：拉包定语境、选必读点、定版式比选、原文取数落稿、多端实测复审、回炉与定稿交付" width="100%" />
</p>

<p align="center">
  <img src="assets/skills-collab.svg" alt="规范原文库与四个 UI Skill 协同机制：原文库管数值与原则，四个 Skill 去 AI Slop 味与守底线" width="100%" />
</p>

## 收录体系

按产品类型分流，一个项目只用一套，不混用字阶和色板：

- **TDesign**：中文通用后台与企业官网
- **Carbon**：工程控台、监控运维与数据密集界面
- **Polaris**：商家后台与电商运营工具
- **Primer**：代码协作、开发工具与技术文档
- **Spectrum**：创意工具与媒体工作台
- **Fluent 2**：桌面门户与效率套件
- **Apple HIG**：消费级应用与原生桌面界面
- **Umami**：极简高对比技术向 SaaS 与轻量看板

## 站点入口

| 路径 | 用途 |
| --- | --- |
| `/` | 全库目录、`⌘K` 全文搜索、首页复制提示词 |
| `/s/<分区>/` | 按分类浏览规范文章 |
| `/starmap/` | 设计地图，按设计点与场景查必读清单 |
| `/examples/` | 用本库流程做出来的成品页面 |
| `/briefs/` | 案例对应的页面需求 |
| `/ai/guide.md` | 给 AI 读取的完整指南 |

## 设计案例

下面六个案例分别由不同官方体系与产品类型生成，点击任意卡片可直接跳转到在线预览页，完整案例见 [`examples/`](examples/)：

<p align="center"><a href="https://hey-yx.com/ui-specs/examples/promptshelf/"><img src="assets/case-promptshelf.png" alt="PromptShelf 填词台（GitHub Primer）" width="32.5%" /></a><a href="https://hey-yx.com/ui-specs/examples/needknows/"><img src="assets/case-needknows.png" alt="NeedKnows 日刊索引（IBM Carbon）" width="32.5%" /></a><a href="https://hey-yx.com/ui-specs/examples/allparse/"><img src="assets/case-allparse.png" alt="ALLParse 格式解析（Adobe Spectrum）" width="32.5%" /></a></p>

<p align="center"><a href="https://hey-yx.com/ui-specs/examples/chatcafe/"><img src="assets/case-chatcafe.png" alt="ChatCafe 对话应用（Apple HIG）" width="32.5%" /></a><a href="https://hey-yx.com/ui-specs/examples/hookpulse/"><img src="assets/case-hookpulse.png" alt="HookPulse 监控看板（Umami）" width="32.5%" /></a><a href="https://hey-yx.com/ui-specs/examples/rolerail/"><img src="assets/case-rolerail.png" alt="RoleRail 职位目录（TDesign）" width="32.5%" /></a></p>

## 本地运行

```bash
cd site
pnpm install
pnpm dev
```

> [!NOTE]
> `content/` 收录的规范原文版权归各发布方所有；[`skills/`](skills/) 中的第三方 skill 保留各自原有协议。
