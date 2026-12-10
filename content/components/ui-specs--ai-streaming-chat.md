---
title: "UISpecs · AI Streaming & Chat Turn 流式对话与思考块"
source: https://github.com/hey-yx/ui-specs
section: components
tag: "规范"
fetched: 2026-12-10
status: full
id: components-ui-specs--ai-streaming-chat
publisher: "UISpecs 组件库"
---

# UISpecs · AI Streaming & Chat Turn 流式对话与思考块

> 适用场景：AI 助手对话流、Agent 任务执行回执、Copilot 侧边栏与代码/文档流式生成界面。

---

## 1. 对话轮次解剖结构（Turn Anatomy）

- **用户消息（User Turn）**：右对齐紧凑气泡或全宽浅底条，保留纯文本编辑/重发入口；字号与 AI 正文一致（`15px–16px`），最大行宽 `38em–44em`。
- **AI 响应（Assistant Turn）**：采用**无气泡全宽/定宽文档流**（不套厚重边框气泡，减少长文本与代码块嵌套压迫感），包含四个可选区段：
  1. `Thinking / Tool Steps`（思考过程与工具调用折叠块）
  2. `Streaming Markdown Body`（流式正文、列表、表格与代码块）
  3. `Inline Citations`（行内引用角标 `[1]` 与底部来源芯片）
  4. `Action Bar`（复制、重新生成、点赞/点踩、分支继续）

---

## 2. 流式输出状态机与防抖动（Streaming States）

| 阶段 | 视觉与交互规范 | 工程约束 |
| --- | --- | --- |
| **Connecting（首字等待）** | 仅显示轻量脉冲点或单行状态词（如「正在思考...」），不渲染大块骨架屏 | 避免首 Token 到达后整体高度剧烈塌缩 |
| **Thinking / Tool Call** | 默认**实时展开**当前正在执行的步骤标题与耗时；完成后自动折叠为单行摘要（如「已检索 3 个文件 · 1.2s」），支持点击展开详情 | 不在流式过程中不断重排下方已生成正文 |
| **Streaming（字符流式）** | 增量渲染 Markdown；代码块预先撑开等宽字体容器并带语言标签与右上角「复制」按钮 | **滚动锁定规则**：用户未向上滚动时自动贴底跟随；一旦用户主动向上滚轮/触摸回看历史，**立即暂停自动吸底**，并在右下角显示「回到底部 ↓」悬浮按钮 |
| **Interrupted / Error** | 点击「停止生成」保留已输出的部分内容并标注「已停止」；网络失败时在当前轮次末尾渲染行内重试条，不弹出阻塞 Modal | 保留用户输入，支持一键原地重试 |

---

## 3. 引用角标与代码块规范（Citations & Code Blocks）

- **行内引用**：使用 `18px–20px` 圆角数字角标（如 `1`、`2`），点击或悬停弹出轻量化来源预览卡（标题 + 域名 + 摘录），不直接跳离当前对话中断阅读。
- **代码块**：桌面端水平溢出时在 `<pre>` 内部 `overflow-x: auto`，严禁撑破外层对话流导致整页横向滚动；流式输出尚未闭合 ` ``` ` 时也应按代码块样式预渲染，防止闭合瞬间样式闪烁。

---

## 4. 无障碍与反模式（A11y & Anti-Patterns）

- **A11y**：切勿把整段高频更新的流式文本直接标为 `aria-live="assertive"`（会导致屏幕阅读器每收到一个词就打断重读）；应在流式开始和**生成完成时**通过礼貌提示区（`aria-live="polite"`）播报「回复已生成」。
- **底部输入框**：支持 `Enter` 发送、`Shift+Enter` 换行（中文输入法 `isComposing === true` 时按 `Enter` 选词**绝不可触发发送**）；生成中主发送按钮切换为清晰的方形「停止」按钮（触控区 `>= 44×44px`）。
- **反模式**：禁止在 AI 响应气泡外部再套一层阴影卡片；禁止在用户向上翻阅历史消息时强行把滚动条拉回底部。
