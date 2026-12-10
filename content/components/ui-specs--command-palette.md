---
title: "UISpecs · Command Palette 命令面板（⌘K）"
source: https://github.com/hey-yx/ui-specs
section: components
tag: "规范"
fetched: 2026-12-10
status: full
id: components-ui-specs--command-palette
publisher: "UISpecs 组件库"
---

# UISpecs · Command Palette 命令面板（⌘K）

> 适用场景：SaaS 工作台、IDE/编辑器、文档站与 AI 应用的全局快速跳转、命令执行与高频操作入口。

---

## 1. 解剖结构（Anatomy）

```
[ Backdrop 轻量遮罩：点击外部关闭 ]
  └─ [ Palette Surface 居中浮层：宽 560px–640px，距视口顶部 15vh–20vh ]
       ├─ [ Search Input 顶部输入框（带放大镜图标 + Esc 提示徽标） ]
       ├─ [ Results List 结果列表：最大高 min(400px, 55dvh)，独立纵向滚动 ]
       │    ├─ [ Group Heading 分组标题：最近使用 / 页面跳转 / 动作命令 ]
       │    └─ [ Command Item 单行命令：图标 + 标题 + 副标题/路径 + 右侧快捷键徽标 ]
       └─ [ Footer Hints 底部键盘提示栏：↑↓ 选择 · ↵ 执行 · Esc 关闭 ]
```

- **位置纪律**：不要垂直完全居中（`50%`），应固定在距视口顶部 `15vh–20vh` 处。用户输入过滤时列表高度会动态收缩，顶部锚定能防止输入框上下跳动。
- **单行高度**：命令项高 `40px–44px`（左右内边距 `12px–16px`），避免双行卡片挤压首屏可见结果数（首屏至少露出 `6–8` 条）。

---

## 2. 搜索、分组与排序规范（Filtering & Grouping）

- **默认态（输入为空）**：展示 `最近使用（Recent）`（最多 `3–5` 项）与当前上下文最相关的推荐命令，禁止空列表留白。
- **模糊匹配与高亮**：支持拼音首字母或连续子串模糊匹配，仅高亮命中的字符片段（加粗或高对比度主题字色），不整行涂色。
- **空结果态（Zero State）**：无匹配命令时给出明确提示（如 `未找到与 "xxx" 匹配的命令`）及可选兜底动作（如「在全站文档中搜索 "xxx"」或「向 AI 提问」）。

---

## 3. 键盘与 ARIA 契约（WAI-ARIA Combobox Pattern）

- **全局热键**：同时绑定 `⌘K`（macOS）与 `Ctrl+K`（Windows/Linux），并在页面触发按钮旁标注对应平台快捷键；注意在 `<input>` / `<textarea>` / `contenteditable` 内按 `/` 不应误触发命令面板，但 `⌘K` / `Ctrl+K` 应全局生效。
- **ARIA 结构**：
  - 输入框：`role="combobox"`、`aria-expanded="true"`、`aria-controls="cmd-list"`、`aria-activedescendant="active-item-id"`。
  - 结果列表：`role="listbox"`，分组容器用 `role="group"` + `aria-labelledby`。
  - 命令项：`role="option"`、`aria-selected="true|false"`。
- **键盘游走**：
  - `↓` / `↑`（以及 `Ctrl+N` / `Ctrl+P`）：循环切换高亮项并自动 `scrollIntoView({ block: 'nearest' })`。
  - `Enter`：执行当前高亮项并关闭面板（若为多级子命令如「切换主题 →」，则推进到子命令列表并清空搜索框）。
  - `Backspace`（搜索框为空时）：从子命令层级退回上一级。
  - `Esc`：关闭面板并将焦点**精确归还**给打开前的元素。

---

## 4. 移动端降级（< 768px）与反模式

- **移动端适配**：顶部提供可点击的搜索触发钮（不依赖键盘快捷键），弹层宽度 `calc(100vw - 24px)`、距顶部 `16px`，单行高度 `>= 44px`，隐藏底部键盘快捷键提示栏。
- **反模式清单**：
  - 禁止在列表内容过滤时改变弹层整体上下居中位置导致输入框抖动。
  - 禁止把破坏性操作（如「删除当前工作区」）放进一键直达的命令列表而不加二次确认。
