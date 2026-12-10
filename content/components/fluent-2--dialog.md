---
title: "Fluent 2 · Component · Dialog 对话框"
source: https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-dialog/stories/src/Dialog/DialogBestPractices.md
section: components
tag: "规范"
fetched: 2026-11-08
status: full
id: components-fluent-2--dialog
publisher: "Microsoft"
---

# Fluent 2 · Component · Dialog 对话框

> 来源：[https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-dialog/stories/src/Dialog/DialogBestPractices.md](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-dialog/stories/src/Dialog/DialogBestPractices.md)

## Best practices

### Do

- Dialog boxes consist of a header (`DialogTitle`), content (`DialogContent`), and footer (`DialogActions`), which should all be included inside a body (`DialogBody`).
- Validate that people’s entries are acceptable before closing the dialog. Show an inline validation error near the field they must correct.
- Modal dialogs should be used very sparingly—only when it’s critical that people make a choice or provide information before they can proceed. These dialogs are generally used for irreversible or potentially destructive tasks. They’re typically paired with a backdrop without a light dismiss.
- Add a `aria-describedby` attribute on `DialogSurface` pointing to the dialog content on short confirmation like dialogs.
- Add a `aria-label` or `aria-labelledby` attribute on `DialogSurface` if there is no `DialogTitle`

### Don't

- Don't use more than three buttons between `DialogActions`.
- Don't open nested `Dialog`s. They are an anti-pattern and should be avoided. Nested dialogs create complex focus restoration logic and confuse users. If your design requires stacking dialogs, consider using a multi-step wizard within a single dialog, sequential dialogs, or a different UI component (panels, sidebars, popovers).
- Don't use a `Dialog` with no focusable elements

---

## 通用组件设计规范（Anatomy · States · A11y）

### 1. 解剖结构与尺寸档位（Anatomy & Sizing）

```
[ Backdrop 遮罩：半透明深色，阻断底层交互 ]
  └─ [ DialogSurface 弹层容器：圆角 + 阴影/1px 描边 ]
       ├─ [ DialogTitle 标题区 + 右上角关闭按钮 × ]
       ├─ [ DialogContent 内容区：正文 / 表单字段，独立纵向滚动 ]
       └─ [ DialogActions 底部操作栏：右对齐，主按钮在右或左保持全站一致，最多 3 钮 ]
```

- **宽度档位**：
  - `Small / Confirm`（`400px–440px`）：短确认、不可逆删除警告。
  - `Medium / Form`（`520px–600px`）：常规新建/编辑表单、设置面板。
  - `Large / Preview`（`720px–900px`）：多栏对比、代码/文档预览；超过 `85dvh` 时仅内容区 `overflow-y: auto`，标题与操作栏固定。
- **移动端降级（`< 768px`）**：宽度收至 `calc(100vw - 32px)` 或贴底抽屉（Bottom Sheet），操作按钮高度 `>= 44px` 且支持全宽纵向排列。

### 2. 模态 vs 非模态选型与状态流

- **Modal（阻塞式模态）**：仅用于**必须立即决策**或**不可逆破坏性操作**（删除数据、丢弃未保存更改）。点击遮罩不自动关闭，防止误触丢失输入。
- **Non-modal / Drawer（非阻塞/侧滑抽屉）**：用于辅助编辑、详情查看或需要参照底层画布内容的场景，优先使用右侧 Drawer 而非居中模态框。
- **异步提交态**：点击主确认钮进入加载态时禁用关闭与二次提交，校验失败将错误行内提示贴在对应字段下方并把焦点移回首个出错控件。

### 3. 焦点管理与 ARIA 契约

- **必须属性**：容器标 `role="dialog"`（紧急破坏性确认可用 `role="alertdialog"`）与 `aria-modal="true"`；有标题时用 `aria-labelledby` 关联 `DialogTitle`，无可见标题时补 `aria-label`；短确认弹窗加 `aria-describedby` 指向正文。
- **焦点闭环（Focus Trap）**：
  1. 打开时记录触发元素，并将初始焦点移入弹窗内首个安全可聚焦元素（破坏性弹窗默认聚焦「取消」而非「删除」）。
  2. `Tab` / `Shift+Tab` 仅在弹窗内部元素间循环，不能跳到底层页面。
  3. 按 `Esc`（除非强制阻断操作）或点击关闭按钮后关闭弹窗，并将焦点**精确归还**给打开前的触发元素。

### 4. 反模式清单（Anti-Patterns）

- 禁止弹窗套弹窗（Nested Dialog）；需要多步流程时在单弹窗内切换 Step，或拆成侧滑抽屉。
- 禁止用模态框承载长篇阅读文档或复杂多表看板（应使用独立路由页或分栏视图）。
