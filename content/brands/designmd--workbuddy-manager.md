---
title: "WorkBuddy Manager · 品牌设计语言"
source: https://github.com/ithtelab/workbuddy-manager
section: brands
tag: "品牌规范"
fetched: 2026-12-16
status: full
id: brands-101
publisher: "ithtelab/workbuddy-manager（基于 LDC 范式的账号池与反代网关控制台）"
---

# WorkBuddy Manager · 品牌设计语言（DESIGN.md）

> 来源：[github.com/ithtelab/workbuddy-manager](https://github.com/ithtelab/workbuddy-manager)（基于 `web/app/globals.css`、`web/app/(main)/layout.tsx`、`StatCard.tsx`、`ManagementBar.tsx`、`FloatingDock` 与 `PageHeader.tsx` 实测）

## 概览（Overview）

WorkBuddy Manager 是一套面向 **账号池调度、OpenAI 兼容反代网关与运营监控** 的「无侧栏浮动底栏 + 无边框柔灰胶囊卡（LDC 范式）」中性控制台品牌语言。与官方 `WorkBuddy`（`www.workbuddy.ai`）的薄荷翡翠绿对话工作台不同，WorkBuddy Manager 彻底取消左侧固定导航栏，采用居中定宽（`max-w-7xl`）的纯白/极暗中性画布，把全局路由收进底部可拖拽/可钉住的 **Floating Dock**，用 `rounded-[20px]` 柔灰底色卡（`bg-muted`）与极细发丝线表格承载高密度运维状态，仅用语义色点（翡翠绿/琥珀橙/正红/信息蓝）传达健康度与配额警告。

> **搭配边界**：本卡锁定 **WorkBuddy Manager（LDC 衍生）的 Zinc 中性 OKLCH 色板、无边框柔灰 `20px` 胶囊卡、Floating Dock 底部导航交互、`16px` 抗锯齿 Lucide 图标约束与 `wb-first-left` 表格对齐规则**；页面骨架由 Product Layout 决定（仪表盘监控推荐 `product--cockpit-dashboard`，多模块网关台推荐 `product--cloud-console-workspace` 或 `product--three-column-triage`）。

**核心特征：**
- **无侧栏 + 浮动/钉住双模式底栏（Floating Dock）**：全站不设左侧边栏，主容器底部预留 `pb-24` 避让区；桌面端默认底部居中悬浮 Dock（带分组分隔线与 `hover` 分组提示，支持 `500ms` 长按拖拽或切换为 `pinned` 固定居中避免遮挡正文）。
- **无边框柔灰胶囊卡（`rounded-[20px] bg-muted`）**：统计卡片摒弃 `1px` 细边框与重阴影，直接以 `--muted`（`oklch(0.967 0.001 286.375)`）浅灰底色 + `20px` 大圆角从纯白画布自然浮起，右上角配 `24×24px` 半透明圆徽章图标。
- **右上角「入口 → 状态」工具条**：页头上方固定右对齐工具条，严格按「命令面板 `⌘K`（入口）→ 语言切换 → 版本/域切换（状态）」从左到右排列，符合扫读顺序。
- **高克制语义色系**：全局主强调色为炭黑（`oklch(0.21 0.006 285.885)`），彩色仅用于状态点、指标数值语义档（`success` 翡翠绿 / `warning` 琥珀橙 / `danger` 正红 / `info` 蓝 / `accent` 紫）及图表曲线（并发 `--wb-rt-conc` 琥珀橙、RPM `--wb-rt-rpm` 翡翠绿）。

---

## 色板与对比度（Colors）

### 亮色模式表面与文字（`:root`）
| 语义角色 | CSS 变量 | 原始值 / 近似 Hex | 用途 |
|---|---|---|---|
| 主画布背景 | `--background` | `oklch(1 0 0)`（`#FFFFFF`） | 主工作区底色、数据表格背景 |
| 卡片与弹层 | `--card` / `--popover` | `oklch(1 0 0)`（`#FFFFFF`） | 趋势图外框、弹窗、下拉菜单底色 |
| 柔灰表面（胶囊卡底） | `--muted` / `--secondary` | `oklch(0.967 0.001 286.375)`（`#F4F4F5`） | `StatCard` 无边框底色、分段轨道、次级按钮底 |
| 主文字与主按钮 | `--foreground` / `--primary` | `oklch(0.141 0.005 285.823)` / `oklch(0.21 0.006 285.885)`（`#18181B` / `#27272A`） | 标题、正文、主确认按钮底色 |
| 次要说明文字 | `--muted-foreground` | `oklch(0.552 0.016 285.938)`（`#71717A`） | 页头描述、卡片标签、时间戳、表格表头 |
| 发丝线与输入边框 | `--border` / `--input` | `oklch(0.92 0.004 286.32)`（`#E4E4E7`） | 表格行分隔线、输入框描边、Popover 边框 |
| 危险操作色 | `--destructive` | `oklch(0.577 0.245 27.325)`（`#DC2626`） | 删除账号、清空日志、重启等高危按钮 |

### 暗色模式表面与语义色调（`.dark` & `StatTone`）
| 语义角色 | CSS 变量 / Tailwind 档 | 数值 | 用途 |
|---|---|---|---|
| 暗色主画布 | `--background` | `oklch(0.141 0.005 285.823)`（`#09090B`） | 暗色主工作区底色 |
| 暗色卡片 / 表面 | `--card` / `--muted` | `oklch(0.21 0.006 285.885)` / `oklch(0.274 0.006 286.033)` | 暗色 `StatCard` 与次级按钮底 |
| 暗色发丝线 | `--border` / `--input` | `oklch(1 0 0 / 10%)` / `oklch(1 0 0 / 15%)` | 暗色表格与表单分隔线 |
| 成功 / 正常（`success`） | `emerald-600` / `dark:emerald-400` | `#059669` / `#34D399` | 可用账号数、RPM 曲线（`--wb-rt-rpm`）、正常状态点 |
| 预警 / 冷却（`warning`） | `amber-600` / `dark:amber-400` | `#D97706` / `#FBBF24` | 异常/冷却提醒、并发曲线（`--wb-rt-conc`） |
| 信息 / 流量（`info`） | `blue-600` / `dark:blue-400` | `#2563EB` / `#60A5FA` | 今日 Token 消耗、吞吐速率 |
| 异常 / 封禁（`danger`） | `red-600` / `dark:red-400` | `#DC2626` / `#F87171` | 失效账号、Token 过期、错误率高亮 |

---

## 排版与字阶（Typography）

### 字体栈
- **UI 与正文字体栈**：`var(--font-inter), var(--font-noto-sans-sc), system-ui, sans-serif`（Inter 负责拉丁与数字几何精度，Noto Sans SC 负责中文清晰度）。
- **等宽与数据字体**：`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`，用于 UID、API Key 前缀、延迟（`ms`）与 Token 数量。
- **数字对齐**：所有 `StatCard` 数值、表格数字列与倒计时强制开启 `tabular-nums`，防止心跳刷新时数字横向跳动。

### 字阶与字重
| 角色 | 大小 | 字重 | 字距 / 行高 | 用途 |
|---|---|---|---|---|
| 指标主数值 | `20px–24px`（`text-xl sm:text-2xl`） | `600` | `-0.03em` | `StatCard` 核心统计数字 |
| 页面标题（`PageHeader`） | `18px`（`text-lg`） | `600` | `-0.01em` | `仪表盘`、`账号管理`、`用量统计` |
| 表格正文与按钮 | `13px–14px` | `400` / `500` | `1.45` | 账号昵称、操作按钮、密钥列表 |
| 页面描述与辅助栏 | `12px`（`text-xs`） | `400` | `1.5` | `PageHeader` 副标题、`账号池健康度、反代网关与今日用量总览` |
| 卡片标签与提示 | `11px`（`text-[11px]`） | `500` / `400` | `1.35` | `StatCard` 顶部标签与底部 `hint` 文案 |

---

## 布局与间距（Layout & Spacing）

- **单列居中容器**：主工作区使用 `max-w-7xl`（`1280px`）居中容器，外边距 `px-4 pt-12 py-8 sm:px-6 md:px-8 lg:px-12`，块间竖向间距 `gap-4 md:gap-6`，底部固定预留 `pb-24`（`96px`）给浮动底栏。
- **页头操作区策略（`PageHeader`）**：常规页面采用「左标题描述 + 右操作钮」；当操作钮超过 4 个时（如账号管理页 8 个操作钮），启用 `stacked` 上下布局，标题占满首行、操作钮另起一行右对齐一字排开，避免右侧按钮折行掉队。
- **圆角体系（`--radius: 0.625rem` / `10px`）**：
  - 小控件 / 徽章：`6px`（`--radius-sm`）与 `8px`（`--radius-md`）；
  - 常规卡片 / 表格外框 / 弹窗：`10px–14px`（`--radius-lg` / `--radius-xl`）；
  - `StatCard` 柔灰统计卡：`20px`（`rounded-[20px]`）；
  - 浮动底栏与右上角工具胶囊：`9999px` 全圆角或 `16px–20px` 胶囊托盘；
  - 状态指示点与图标底圆：`50%` 正圆（`24×24px`）。

---

## 组件语言（Components）

1. **无边框统计卡（`StatCard`）**
   - 最小高度 `88px`（`sm:min-h-[96px]`），内边距 `14px 12px`（`sm:px-4`），`bg-muted` 柔灰底、`rounded-[20px]`、**零边框零阴影**。
   - 结构严格收敛为三层：顶部左标签（`11px`）+ 右 `24×24px` 半透明白底圆图标（`bg-white/70 dark:bg-white/[0.05]`）；中部 `tabular-nums` 大字数值；底部 `11px` 语义副文案。
2. **分组浮动底栏（`FloatingDock` + `ManagementBar`）**
   - 按功能域分组（如总览监控 / 资源密钥 / 网关安全 / 系统设置），相邻不同 `groupKey` 之间绘制纵向分隔线，鼠标悬停分隔线显示分组名称。
   - 支持 `floating`（`500ms` 长按拖拽，松手吸附，位置写入 `localStorage`）与 `pinned`（固定底部居中）双模式，点击交互元素（`a, button, [data-dock-no-drag]`）不触发拖拽。
3. **对齐精细化数据表（`wb-first-left` / `wb-table-left`）**
   - 默认所有列水平居中（同时处理 `[data-slot='table-cell'] > div` 的 `justify-content: center`）；
   - 账号页等首列为「头像 + 昵称」的表格添加 `.wb-first-left`，保持首列左对齐方便扫读、其余状态/进度条/操作列居中；模型名称等长文本表使用 `.wb-table-left` 全表左对齐。
4. **按钮图标清晰度规范**
   - 按钮与触发器内（`:is([data-slot='button'], [data-slot$='-trigger']) svg.lucide`）统一锁定 `16×16px`（`1rem`）、默认 `stroke-width: 2` 并**保留抗锯齿**（禁止 `shape-rendering: crispEdges` 或强行加粗描边，防止曲线图标糊成色块）。

---

## 物理质感与动效（Elevation & Motion）

- **底色分层优先，极少投影**：常驻内容区（`StatCard`、分组面板、表格）不加扩散阴影，靠 `#FFFFFF` 画布与 `#F4F4F5`（`bg-muted`）底色差分层；仅悬浮 `FloatingDock`、命令面板（`⌘K`）与 `Dialog` 使用轻环境投影。
- **克制入场动效（`motion/react`）**：`PageHeader` 轻微上浮淡入（`y: -6 → 0`，`0.3s`）；`StatCard` 交错入场（`y: 12 → 0`，`0.35s`，支持 `delay` 递增）。
- **防误触拖拽阈值**：浮动 Dock 必须满足长按 `500ms` 且指针位移 `< 8px` 才进入拖拽态，并在拖拽后 `220ms` 内抑制 `click` 冒泡，杜绝慢点击误触发拖动。

---

## 禁忌与适用边界（Do's and Don'ts）

- **禁忌**：
  - **禁止在 `StatCard` 外层套边框或叠加扩散阴影**：破坏 LDC 柔灰胶囊卡靠底色区分的干净感；
  - **控制首屏 KPI 卡片密度**：原始面板若同时平铺 5 张 `StatCard` + 嵌套 4 张网关子卡会导致首屏信息过载；在通用业务中建议遵守 `UISpecs` `Cockpit` 约束，将次要指标收进趋势图上方内联摘要带或可折叠区；
  - **禁止把浮动 Dock 设为不可钉住**：自由拖拽的 Dock 若停留在视口中部会遮挡表单与正文，必须保留一键 `pinned` 固定底部居中开关；
  - **单日图表防孤立散点**：若趋势图仅命中 1 天数据，应降级为柱状/摘要提示或补全 14 天零值基线，避免画布中央只剩上下两个孤立圆点；
  - **不要与官方 `WorkBuddy` 品牌混用**：官方工作台用薄荷翡翠绿（`#1AD28A`）+ `280px` 左侧栏，本卡仅用于极简运维/网关控制台场景。

---

## 响应式行为（Responsive Behavior）

- **断点 `< 768px`（`md:` 以下）**：
  - **底栏切换为 `FloatingDockMobile`**：隐藏横向桌面 Dock，改为右下角折叠触发钮，点击向上弹出分组清单（按 `groupKey` 在交界处绘制**带组名文字的横线**，最大高度 `min(70dvh, 420px)` 可滚动）；
  - **右上角工具条紧凑化**：`LanguageToggle` 与 `RealmToggle` 切换为 `compact` 仅图标模式，防止窄屏下工具条被挤出两行；
  - **栅格与容器收缩**：主容器水平内边距收窄为 `px-4`（`16px`），`StatCard` 最小高收缩为 `88px`、`text-xl`（`20px`）数字，宽表格外层包裹横向滚动容器保证操作按钮热区不换行挤压。
