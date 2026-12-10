# Design · UISpecs 产品站

锁定系统。改版式、配色、字号前先读这份；页面之间不一致按这里裁决。

基准规范：库内选型行 `project-claude-editorial`（Claude 暖纸陶土）。数值单源取自 `content/brands/designmd--claude.md` 与 `content/tokens/claude.com--runtime.md`；本文件记录映射后的站内 token，改基准先改这里再动 `skin.css`。

## 版式家族

- 首页：SaaS 产品落地页。衬线大标题主张、一句说明、主 CTA、统计带、取值签名卡、能力卡、六步流程、CTA 带；文章与分区列表下沉为次级区块，不再当首页主角。
- 内容页（`/s/`、`/a/`、`/starmap/`）：Long Document 加文档三栏，保持文档可读。单栏正文、hairline 分隔、目录按需。

## 全站骨架（文档三栏）

常驻左导航 + 正文 + 本页目录。改骨架只动 `site/src/layouts/Base.astro` 与 `skin.css` 的 `.shell` 段。

- 宽度：外壳 1200（Claude max content width），左栏 216，右栏 168，栏距 48（4px 基数的 12 号档）；正文上限 42em。首页 landing 区块全宽自控，不走三栏。
- 左栏：全部分区与篇数，篇数由内容集合算，不写死；当前分区用 `aria-current="page"` 标出。首页不显示左栏。
- 右栏：本页 h2/h3 目录，与 header 的目录抽屉共用一次 DOM 采集；少于 2 条或本页无小标题时不占列。
- 断点：≥1200 三栏；1024-1199 两栏（无右栏）；<1024 收起左栏，分区导航由首页目录与 `/s/` 分区页承担。
- 首页例外：不显示左栏，主栏拿到全宽，由 `.shell:has(.home-intro)` 判定。
- 顶栏：cream 底 `--paper` 加 1px hairline 底边，墨色字；品牌衬线 24，与主栏左缘对齐。

## 主题

色值按 Claude 基准映射，`skin.css` 的 `:root` 是唯一色值来源，`color-scheme: light`，只有一套亮色值：

- 纸面：`--paper` cream `#faf9f5`；软底带 `--paper-2` `#f5f0e8`；卡片 `--cream-3` `#efe9de`；强奶油 `--cream-4` `#e8e0d2`
- 主文字：`--ink` `#141413`；正文 `--muted` `#3d3d3a`；次强调 `--faint` `#6c6a64`
- 深面板：`--graphite` `#181715`，其上文字 `--on-graphite` `#faf9f5`，弱化字 `--on-dark-soft` `#a09d96`，深面板内卡片 `--dark-2` `#252320`
- 链接：`--accent` `#a9583e`。派生说明：规范原文正文链接用 coral `#cc785c`，对 cream 底只有约 3.1:1，不达 4.5:1，取按下色 coral-deep `#a9583e`（对 cream 约 4.6:1）作链接色；hover 加深一档 `--accent-2` `#8a4530`（同族派生）
- 主 CTA：`--coral` `#cc785c` 配白字（大块面用），小按钮与链接 `--accent` coral-deep 配白字 4.95:1
- 点缀：teal `#5db8a6`、amber `#e8a55a`，只用于状态点、标签与图形，不当主色
- 选区：`--selection` `#f1e3d3`（coral 同族浅暖派生）
- 焦点：`--focus` `#a9583e`，3px 环
- 分隔线：`--rule` hairline `#e6dfd8`

## 字体与字阶

零外部请求。标题衬线：Tiempos Headline 不可得，栈为 `'Tiempos Headline', 'Songti SC', 'Noto Serif SC', Georgia, 'Times New Roman', serif`（中文落宋体）；正文沿用系统 sans（近 StyreneB/Inter 的人文比例）；等宽不变。

display 字重一律 400，负字距 -0.3 到 -1.5px 是基准原文的硬要求；正文 400，标签 500。

字阶映射（Claude 64/48/36/28/22/18/16/14 压到站内七档）：14 / 15 / 15 / 17 / 17 / 17 / 22 / 36 / 56。首页 hero 56 衬线（全页最大），内容页标题衬线 36，区块标题 22-36，条目标题 22，正文 17，元数据 15，密集处 14。品牌 24 衬线。

## 间距与圆角

间距 4px 基数，档位 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128；<768 降一档规则沿用。区块节奏 96，卡内 32，代码窗与磁贴 24。

圆角：控件 8（`--radius-ctl`），卡片 12（`--radius-card`），小件 6（`--radius-sm`），徽章 pill 9999，hero 插画容器 16。

## 动效

150ms 微反馈，200ms 常规 hover，300ms 大面积变化；缓动 `cubic-bezier(0.165, 0.84, 0.44, 1)`（基准原文 tabs 曲线）。首页 CTA/卡重排允许 500ms `cubic-bezier(0.19, 1, 0.22, 1)`，只在首页组件内联。`prefers-reduced-motion: reduce` 时过渡与平滑滚动全部关掉。

## 组件语气

色块分层为主，阴影几乎不用（浮层玻璃除外），深度来自 cream 与 dark 的面层对比。

- 链接：coral-deep，下划线常驻，hover 加深；不做位移。
- 按钮：主钮 coral 底白字 8px 圆角（40px 高，14px/500），按下转 `--accent`；次钮 cream 底 hairline 描边墨字；深面板上的次钮 `--dark-2` 底 cream 字，不反白。
- 列表行（案例、需求）：单列行式保留，行间 1px hairline，hover 整行落 `--cream-3`；案例缩略图 hairline 边框加 cream-3 底。
- 面板（提示词、搜索、弹层）：cream 底，12px 圆角，hairline 边，浮层允许少量阴影。
- 分隔：1px hairline，不叠阴影。
- 焦点：3px coral 环，offset 2px，立即出现。
- 徽章：pill，cream-3 底墨字；重点徽章 coral 底白字。

## 页面之间

必须一致：字体、配色、圆角、分隔线、焦点环、动效档位、页脚。

允许不同：分区表的列宽、案例缩略图尺寸、目录出现方式、首页统计行的内容、首页 landing 的深浅面层节奏（cream → cream-card → dark → cream → coral 带）。

## 文件归属

- 皮肤与 token：`site/src/styles/skin.css`
- 布局与主题脚本：`site/src/layouts/Base.astro`
- 首页：`site/src/pages/index.astro`
- 数值覆盖报告：`design-coverage.md`（`scripts/check-source-coverage.py --write` 生成）
