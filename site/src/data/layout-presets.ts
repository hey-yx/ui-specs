/**
 * 16 套 Product Layout 的最小开箱即用 HTML/CSS 骨架预设。
 * 只管骨架拓扑、疏密比例与 <768px 移动端降级；颜色/字体/圆角全部引用语义 CSS 变量，
 * 可直接配合选中 Brand 的 `tokens/` 与 `brands/` 原文写入 `:root` 变量使用。
 */

export interface LayoutPreset {
  id: string
  shortName: string
  shortEn: string
  name: string
  docPath: string
  fit: string
  html: string
  css: string
}

export const LAYOUT_PRESETS: LayoutPreset[] = [
  {
    id: 'product--single-focal-prompt',
    shortName: '居中提示台',
    shortEn: 'Focal Prompt',
    name: '单主角居中工作台',
    docPath: '/md/layouts/product--single-focal-prompt.md',
    fit: 'AI 对话 / Agent 任务入口、无广告搜索引擎、灵感检索首屏',
    html: `<header class="top-bar">
  <a class="brand" href="#">Brand</a>
  <nav class="top-nav" aria-label="主导航">
    <a href="#">历史</a>
    <a href="#">文档</a>
    <button type="button" class="btn-primary">新建任务</button>
  </nav>
</header>
<main class="focal-main">
  <div class="focal-box">
    <h1>一句标题说明核心任务。</h1>
    <p class="focal-sub">简短说明输入内容或支持格式。</p>
    <form class="prompt-shell" role="search">
      <textarea rows="3" placeholder="输入需求、命令或检索词..." aria-label="任务输入"></textarea>
      <div class="prompt-actions">
        <button type="button" class="btn-ghost">附件</button>
        <button type="submit" class="btn-primary">执行</button>
      </div>
    </form>
    <div class="preset-row" aria-label="快捷预设">
      <button type="button" class="preset-chip">预设一</button>
      <button type="button" class="preset-chip">预设二</button>
      <button type="button" class="preset-chip">预设三</button>
    </div>
  </div>
</main>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.top-bar { display: flex; align-items: center; justify-content: space-between; height: 56px; padding-inline: clamp(16px, 4vw, 32px); }
.top-nav { display: flex; align-items: center; gap: 16px; }
.focal-main { min-height: calc(100dvh - 56px); display: grid; place-items: center; padding: 24px 16px 64px; }
.focal-box { width: 100%; max-width: 640px; text-align: center; }
.focal-box h1 { margin: 0 0 8px; font-size: clamp(28px, 4vw, 40px); line-height: 1.12; letter-spacing: -0.025em; }
.focal-sub { margin: 0 0 24px; color: var(--muted); font-size: 15px; }
.prompt-shell { display: flex; flex-direction: column; gap: 12px; padding: 14px; background: var(--sheet); border-radius: var(--radius-md, 12px); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08), 0 12px 32px -12px rgb(0 0 0 / 0.08); text-align: left; }
.prompt-shell textarea { width: 100%; border: 0; outline: none; resize: none; background: transparent; color: var(--ink); font: inherit; font-size: 15px; line-height: 1.5; }
.prompt-actions { display: flex; align-items: center; justify-content: space-between; }
.preset-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 16px; }
.preset-chip { height: 32px; padding: 0 12px; border: 1px solid var(--line); border-radius: 999px; background: var(--sheet); color: var(--ink-2); font-size: 13px; cursor: pointer; }
.btn-primary { min-height: 36px; padding: 0 16px; border: 0; border-radius: var(--radius-sm, 6px); background: var(--accent); color: var(--on-accent); font-weight: 500; cursor: pointer; }
.btn-ghost { min-height: 36px; padding: 0 12px; border: 0; background: transparent; color: var(--muted); cursor: pointer; }
@media (max-width: 767px) {
  .preset-row { flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; padding-bottom: 4px; }
  .preset-chip, .btn-primary { min-height: 44px; flex-shrink: 0; }
}`,
  },
  {
    id: 'product--bottom-dock-workbench',
    shortName: '底坞工作台',
    shortEn: 'Bottom Dock',
    name: '底部悬浮控制坞工作台',
    docPath: '/md/layouts/product--bottom-dock-workbench.md',
    fit: '样张/代码截图生成器、配色/渐变调试器、字体与音频参数台',
    html: `<div class="dock-app">
  <header class="top-bar">
    <strong>Workbench</strong>
    <button type="button" class="btn-primary">导出成品</button>
  </header>
  <main class="stage-area">
    <section class="preview-stage" aria-label="中央实时预览舞台">
      <!-- 实时渲染舞台 -->
    </section>
  </main>
  <footer class="bottom-dock" role="toolbar" aria-label="参数控制坞">
    <label class="dock-item"><span>Theme</span><select><option>Dark</option><option>Light</option></select></label>
    <label class="dock-item"><span>Background</span><input type="checkbox" checked /></label>
    <label class="dock-item"><span>Padding</span><input type="range" min="16" max="128" value="64" /></label>
    <label class="dock-item"><span>Language</span><select><option>TypeScript</option><option>Swift</option></select></label>
    <button type="button" class="dock-btn">重置</button>
  </footer>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.dock-app { display: grid; grid-template-rows: 52px minmax(0, 1fr) auto; height: 100dvh; overflow: hidden; }
.top-bar { display: flex; align-items: center; justify-content: space-between; padding-inline: 20px; border-bottom: 1px solid var(--line); }
.stage-area { display: grid; place-items: center; padding: 24px; min-height: 0; overflow: auto; }
.preview-stage { width: min(100%, 820px); aspect-ratio: 16 / 10; background: var(--sheet); border-radius: var(--radius-lg, 12px); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08), 0 20px 48px -16px rgb(0 0 0 / 0.14); }
.bottom-dock { display: flex; align-items: flex-end; gap: 20px; width: fit-content; max-width: calc(100vw - 32px); margin: 0 auto 20px; padding: 12px 18px; background: var(--sheet); border-radius: var(--radius-md, 10px); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08), 0 8px 24px -8px rgb(0 0 0 / 0.12); overflow-x: auto; }
.dock-item { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; flex-shrink: 0; font-size: 11px; color: var(--muted); }
.btn-primary, .dock-btn { min-height: 34px; padding: 0 14px; border: 0; border-radius: var(--radius-sm, 6px); cursor: pointer; flex-shrink: 0; }
.btn-primary { background: var(--accent); color: var(--on-accent); font-weight: 500; }
.dock-btn { background: var(--sheet-2); color: var(--ink); }
@media (max-width: 767px) {
  .bottom-dock { width: calc(100% - 24px); margin-bottom: 12px; gap: 12px; }
  .btn-primary, .dock-btn, .dock-item select { min-height: 44px; }
}`,
  },
  {
    id: 'product--dual-pane-split-stage',
    shortName: '双窗舞台',
    shortEn: 'Split Stage',
    name: '左右双窗对照与实时编译舞台',
    docPath: '/md/layouts/product--dual-pane-split-stage.md',
    fit: 'Markdown/Mermaid 实时编辑器、代码 Diff、AI 改写/翻译前后对照',
    html: `<div class="split-app">
  <header class="top-bar">
    <strong>Untitled.md</strong>
    <div class="mobile-tabs" role="tablist">
      <button type="button" role="tab" aria-selected="true" data-pane="edit">编辑</button>
      <button type="button" role="tab" aria-selected="false" data-pane="preview">预览</button>
    </div>
    <button type="button" class="btn-primary">导出</button>
  </header>
  <main class="split-grid">
    <section class="pane pane-left" aria-label="编辑区">
      <textarea placeholder="在此输入源码或原文..." aria-label="源码输入"></textarea>
    </section>
    <section class="pane pane-right" aria-label="实时预览区">
      <div class="pane-corner-tools"><button type="button">100%</button></div>
      <div class="preview-content"><!-- 实时渲染输出 --></div>
    </section>
  </main>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.split-app { display: grid; grid-template-rows: 52px minmax(0, 1fr); height: 100dvh; }
.top-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-inline: 16px; background: var(--sheet); border-bottom: 1px solid var(--line); }
.mobile-tabs { display: none; }
.split-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); min-height: 0; }
.pane { position: relative; min-width: 0; min-height: 0; overflow: auto; padding: 20px; }
.pane-left { background: var(--canvas); border-right: 1px solid var(--line); }
.pane-left textarea { width: 100%; height: 100%; border: 0; outline: none; resize: none; background: transparent; color: var(--ink); font-family: var(--font-mono); font-size: 14px; line-height: 1.65; }
.pane-right { background: var(--sheet); }
.pane-corner-tools { position: sticky; top: 0; float: right; }
.btn-primary { min-height: 34px; padding: 0 14px; border: 0; border-radius: var(--radius-sm, 6px); background: var(--accent); color: var(--on-accent); font-weight: 500; cursor: pointer; }
@media (max-width: 767px) {
  .mobile-tabs { display: flex; gap: 4px; }
  .mobile-tabs button { min-height: 36px; padding: 0 12px; border: 1px solid var(--line); border-radius: 6px; background: var(--sheet); color: var(--ink); }
  .split-grid { grid-template-columns: minmax(0, 1fr); }
  .pane-left { border-right: 0; }
  .pane-right { display: none; }
  .btn-primary { min-height: 44px; }
}`,
  },
  {
    id: 'product--three-column-triage',
    shortName: '三栏分诊台',
    shortEn: 'Three-Col Triage',
    name: '三栏主从分诊与笔记工作台',
    docPath: '/md/layouts/product--three-column-triage.md',
    fit: '客服工单/缺陷分诊、团队权限与密钥管理、多目录笔记与收件箱',
    html: `<div class="triage-app">
  <aside class="rail" aria-label="视图导航">
    <a href="#" aria-current="page">全部</a>
    <a href="#">待处理</a>
    <a href="#">已完成</a>
  </aside>
  <section class="queue" aria-label="队列列表">
    <header class="queue-head"><strong>队列</strong><span>12</span></header>
    <ul class="queue-list" role="listbox">
      <li><button type="button" role="option" aria-selected="true"><strong>条目标题</strong><span>2m</span></button></li>
      <li><button type="button" role="option" aria-selected="false"><strong>第二条记录</strong><span>14m</span></button></li>
    </ul>
  </section>
  <main class="detail" aria-label="当前对象详情">
    <header class="detail-head">
      <h1>条目标题</h1>
      <button type="button" class="btn-primary">完成处理</button>
    </header>
    <div class="detail-body"><p>保留 ≥ 30% 留白与清晰字阶，不堆砌多余外框。</p></div>
  </main>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.triage-app { display: grid; grid-template-columns: 180px 300px minmax(0, 1fr); height: 100dvh; }
.rail { display: flex; flex-direction: column; gap: 4px; padding: 16px 12px; background: var(--sheet-2); border-right: 1px solid var(--line); }
.rail a { padding: 8px 12px; border-radius: var(--radius-sm, 6px); color: var(--ink-2); text-decoration: none; font-size: 14px; }
.rail a[aria-current="page"] { background: var(--sheet); color: var(--ink); font-weight: 500; }
.queue { display: flex; flex-direction: column; min-height: 0; border-right: 1px solid var(--line); background: var(--canvas); }
.queue-head { display: flex; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid var(--line); font-size: 13px; font-variant-numeric: tabular-nums; }
.queue-list { list-style: none; margin: 0; padding: 0; overflow-y: auto; }
.queue-list button { display: flex; justify-content: space-between; align-items: baseline; width: 100%; padding: 12px 16px; border: 0; border-bottom: 1px solid var(--line); background: transparent; color: var(--ink); text-align: left; cursor: pointer; font-size: 14px; }
.queue-list button[aria-selected="true"] { background: var(--sheet); }
.queue-list span { color: var(--muted); font-size: 12px; font-variant-numeric: tabular-nums; }
.detail { min-width: 0; overflow-y: auto; padding: clamp(24px, 4vw, 48px); background: var(--sheet); }
.detail-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 24px; }
.detail-head h1 { margin: 0; font-size: 24px; letter-spacing: -0.02em; }
.detail-body { max-width: 58ch; line-height: 1.65; color: var(--ink-2); }
.btn-primary { min-height: 36px; padding: 0 16px; border: 0; border-radius: var(--radius-sm, 6px); background: var(--accent); color: var(--on-accent); font-weight: 500; cursor: pointer; }
@media (max-width: 767px) {
  .triage-app { grid-template-columns: minmax(0, 1fr); height: auto; min-height: 100dvh; }
  .rail { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); }
  .queue { border-right: 0; }
  .queue-list button { min-height: 48px; }
  .detail { display: none; }
}`,
  },
  {
    id: 'product--asymmetric-ledger-index',
    shortName: '档案账本',
    shortEn: 'Ledger Index',
    name: '非对称档案账本与索引目录',
    docPath: '/md/layouts/product--asymmetric-ledger-index.md',
    fit: '项目档案库、更新日志（Changelog）、快捷键速查、文献与规范索引',
    html: `<header class="top-bar">
  <a class="brand" href="#">Index</a>
  <nav class="top-nav"><a href="#">目录</a><a href="#">日志</a><a href="#">关于</a></nav>
</header>
<main class="ledger-wrap">
  <section class="ledger-col" aria-label="档案索引">
    <header class="ledger-head"><h1>档案账本</h1><span>2026</span></header>
    <ol class="ledger-rows">
      <li><a href="#"><span class="idx">01</span><strong>条目名称</strong><span class="meta">v1.4</span></a></li>
      <li><a href="#"><span class="idx">02</span><strong>第二条档案</strong><span class="meta">v1.3</span></a></li>
    </ol>
  </section>
  <aside class="ledger-space" aria-label="预览留白区"></aside>
</main>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.top-bar { display: flex; align-items: center; justify-content: space-between; max-width: 1200px; margin-inline: auto; height: 64px; padding-inline: clamp(16px, 4vw, 40px); }
.top-nav { display: flex; gap: 20px; font-size: 14px; }
.ledger-wrap { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); gap: 48px; max-width: 1200px; margin-inline: auto; padding: 32px clamp(16px, 4vw, 40px) 80px; }
.ledger-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 12px; border-bottom: 1px solid var(--ink); }
.ledger-head h1 { margin: 0; font-size: 20px; font-weight: 600; }
.ledger-rows { list-style: none; margin: 0; padding: 0; }
.ledger-rows a { display: grid; grid-template-columns: 32px minmax(0, 1fr) auto; align-items: baseline; gap: 12px; padding-block: 12px; border-bottom: 1px dashed var(--line); color: inherit; text-decoration: none; }
.ledger-rows a:hover { background: var(--sheet-2); }
.idx, .meta { color: var(--muted); font-family: var(--font-mono); font-size: 12px; font-variant-numeric: tabular-nums; }
@media (max-width: 767px) {
  .ledger-wrap { grid-template-columns: minmax(0, 1fr); gap: 0; padding-top: 16px; }
  .ledger-space { display: none; }
  .ledger-rows a { min-height: 44px; align-items: center; }
}`,
  },
  {
    id: 'product--spatial-infinite-canvas',
    shortName: '无限画布',
    shortEn: 'Infinite Canvas',
    name: '全屏自由画布与边角浮坞',
    docPath: '/md/layouts/product--spatial-infinite-canvas.md',
    fit: '空间白板、思维导图、节点工作流编排器、系统拓扑图编辑器',
    html: `<div class="canvas-app">
  <div class="infinite-surface" role="application" aria-label="空间画布">
    <!-- 可拖拽/缩放画布层 -->
  </div>
  <div class="hud hud-tl"><strong>Canvas</strong></div>
  <div class="hud hud-tr"><button type="button" class="btn-primary">分享</button></div>
  <div class="hud hud-bl"><span>100%</span></div>
  <div class="hud hud-bc" role="toolbar" aria-label="绘图工具">
    <button type="button">选择</button>
    <button type="button">节点</button>
    <button type="button">连线</button>
  </div>
</div>`,
    css: `html, body { margin: 0; overflow: hidden; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.canvas-app { position: relative; width: 100%; height: 100dvh; overflow: hidden; }
.infinite-surface { position: absolute; inset: 0; background-image: radial-gradient(rgb(0 0 0 / 0.08) 1px, transparent 1px); background-size: 20px 20px; }
.hud { position: absolute; z-index: 10; display: flex; align-items: center; gap: 8px; padding: 6px 10px; background: var(--sheet); border-radius: var(--radius-md, 10px); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08), 0 8px 20px -6px rgb(0 0 0 / 0.12); }
.hud-tl { top: 16px; left: 16px; }
.hud-tr { top: 16px; right: 16px; }
.hud-bl { bottom: 16px; left: 16px; font-family: var(--font-mono); font-size: 12px; font-variant-numeric: tabular-nums; }
.hud-bc { bottom: 16px; left: 50%; transform: translateX(-50%); }
.hud button { min-height: 34px; padding: 0 12px; border: 0; border-radius: var(--radius-sm, 6px); background: transparent; color: var(--ink); cursor: pointer; }
.hud .btn-primary { background: var(--accent); color: var(--on-accent); font-weight: 500; }
@media (max-width: 767px) {
  .hud-bl { display: none; }
  .hud button { min-height: 44px; }
}`,
  },
  {
    id: 'product--full-bleed-band-editorial',
    shortName: '通栏长文',
    shortEn: 'Band Editorial',
    name: '通栏色带叙事与交互长文',
    docPath: '/md/layouts/product--full-bleed-band-editorial.md',
    fit: '深度技术互动教程、硬件/软件发布页、品牌故事与年度报告',
    html: `<main class="band-doc">
  <section class="band band-light">
    <div class="measure">
      <h1>章节主标题。</h1>
      <p>正文严格控制行宽 38em–44em，保持宽裕留白与阅读呼吸。</p>
    </div>
  </section>
  <section class="band band-dark">
    <div class="band-stage">
      <h2>深色交互舞台</h2>
      <div class="stage-anchor"><!-- 产品特写或交互图解 --></div>
    </div>
  </section>
  <footer class="band band-light">
    <div class="measure"><p>页脚与结语。</p></div>
  </footer>
</main>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.band { width: 100%; padding-block: clamp(48px, 7vw, 96px); padding-inline: clamp(16px, 4vw, 40px); }
.band-light { background: var(--canvas); color: var(--ink); }
.band-dark { background: var(--stage); color: var(--on-stage); }
.measure { max-width: 44em; margin-inline: auto; line-height: 1.68; }
.measure h1 { margin: 0 0 16px; font-size: clamp(30px, 4.5vw, 46px); line-height: 1.1; letter-spacing: -0.03em; }
.band-stage { max-width: 1120px; margin-inline: auto; }
.stage-anchor { margin-top: 24px; aspect-ratio: 16 / 9; border-radius: var(--radius-md, 8px); background: var(--stage-2); box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1); }
@media (max-width: 767px) {
  .measure p { font-size: 16px; }
}`,
  },
  {
    id: 'product--single-task-form-receipt',
    shortName: '回执表单',
    shortEn: 'Form Receipt',
    name: '单任务查询与物理回执单',
    docPath: '/md/layouts/product--single-task-form-receipt.md',
    fit: '政务资格/证件核验、公共服务登记、跨境汇率/税费计算、发票验真',
    html: `<header class="service-head">
  <div class="service-inner"><strong>服务名称</strong><span>在线办理</span></div>
</header>
<main class="task-grid">
  <form class="task-form" aria-label="查询表单">
    <h1>业务核验</h1>
    <label><span>证件或单号</span><input type="text" placeholder="请输入 18 位编号" required /></label>
    <label><span>核验口径</span><select><option>个人</option><option>企业</option></select></label>
    <button type="submit" class="btn-primary">立即查询</button>
  </form>
  <aside class="receipt-card" aria-label="实时回执单">
    <div class="receipt-head"><strong>电子回执单</strong><span>已核验</span></div>
    <dl class="receipt-fields">
      <div><dt>流水号</dt><dd>20261208-0041</dd></div>
      <div><dt>核验金额</dt><dd class="amount">¥ 1,280.00</dd></div>
    </dl>
  </aside>
</main>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.service-head { background: var(--sheet); border-bottom: 1px solid var(--line); }
.service-inner { display: flex; justify-content: space-between; align-items: center; max-width: 1080px; margin-inline: auto; height: 56px; padding-inline: clamp(16px, 4vw, 32px); }
.task-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); max-width: 1080px; margin-inline: auto; padding: 32px clamp(16px, 4vw, 32px) 64px; align-items: start; }
.task-form { display: flex; flex-direction: column; gap: 16px; }
.task-form h1 { margin: 0 0 8px; font-size: 26px; letter-spacing: -0.02em; }
.task-form label { display: flex; flex-direction: column; gap: 6px; font-size: 14px; color: var(--ink-2); }
.task-form input, .task-form select { height: 42px; padding: 0 12px; border: 1px solid var(--line); border-radius: var(--radius-sm, 6px); background: var(--sheet); color: var(--ink); font: inherit; }
.btn-primary { min-height: 44px; padding: 0 20px; border: 0; border-radius: var(--radius-sm, 6px); background: var(--accent); color: var(--on-accent); font-weight: 500; cursor: pointer; }
.receipt-card { padding: 24px; background: var(--sheet); border-radius: var(--radius-md, 8px); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08), 0 8px 24px -8px rgb(0 0 0 / 0.08); }
.receipt-head { display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; border-bottom: 1px dashed var(--line); }
.receipt-fields { margin: 16px 0 0; display: grid; gap: 12px; }
.receipt-fields > div { display: flex; justify-content: space-between; gap: 12px; }
.receipt-fields dt { color: var(--muted); font-size: 13px; }
.receipt-fields dd { margin: 0; font-variant-numeric: tabular-nums; font-weight: 500; }
.amount { font-size: clamp(18px, 2.4vw, 24px); }
@media (max-width: 767px) {
  .task-grid { grid-template-columns: minmax(0, 1fr); }
  .task-form input, .task-form select, .btn-primary { min-height: 44px; }
}`,
  },
  {
    id: 'product--cockpit-dashboard',
    shortName: '精简驾驶舱',
    shortEn: 'Cockpit',
    name: '精简驾驶舱仪表盘',
    docPath: '/md/layouts/product--cockpit-dashboard.md',
    fit: 'API 网关监控、SaaS 轻量分析面板、队列与通道健康度驾驶舱',
    html: `<div class="cockpit-app">
  <header class="cockpit-top">
    <div class="top-left"><strong>Console</strong><span class="status-dot">在线 · 10ms</span></div>
    <nav class="top-nav" aria-label="视图"><a href="#" aria-current="page">概览</a><a href="#">接口</a><a href="#">密钥</a></nav>
    <div class="range-tabs" role="tablist" aria-label="时间窗">
      <button type="button" role="tab" aria-selected="true">24h</button>
      <button type="button" role="tab" aria-selected="false">7d</button>
      <button type="button" role="tab" aria-selected="false">30d</button>
    </div>
  </header>
  <section class="metric-strip" aria-label="核心摘要指标">
    <div class="metric-item"><span class="m-label">解析请求</span><strong class="m-val">106,399</strong><span class="m-delta">-17.0%</span></div>
    <div class="metric-item"><span class="m-label">成功率</span><strong class="m-val">98.4%</strong><span class="m-delta">-0.3pp</span></div>
    <div class="metric-item"><span class="m-label">P95 延迟</span><strong class="m-val">1.98s</strong><span class="m-delta">+13.0%</span></div>
    <div class="metric-item"><span class="m-label">缓存命中</span><strong class="m-val">38.0%</strong><span class="m-delta">0.0pp</span></div>
  </section>
  <main class="cockpit-grid">
    <section class="trend-stage" aria-label="主趋势舞台">
      <header class="stage-head"><h2>请求趋势</h2><span>样本与实测口径</span></header>
      <svg class="trend-svg" viewBox="0 0 640 240" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,180 C120,140 220,60 360,90 C480,115 560,40 640,55" fill="none" stroke="var(--accent)" stroke-width="2" />
      </svg>
    </section>
    <aside class="stream-col" aria-label="Top 5 与通道健康">
      <header class="stage-head"><h2>通道分布</h2><button type="button" class="link-btn">全部</button></header>
      <ul class="stream-list">
        <li><span>抖音</span><span class="num">31.9k · 712ms</span></li>
        <li><span>小红书</span><span class="num">18.1k · 1340ms</span></li>
        <li><span>快手</span><span class="num">13.8k · 448ms</span></li>
      </ul>
    </aside>
  </main>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.cockpit-app { max-width: 1200px; margin-inline: auto; padding: 0 clamp(16px, 4vw, 32px) 48px; }
.cockpit-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 56px; border-bottom: 1px solid var(--line); }
.top-left { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.status-dot { font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.top-nav { display: flex; gap: 16px; font-size: 14px; }
.top-nav a { color: var(--muted); text-decoration: none; }
.top-nav a[aria-current="page"] { color: var(--ink); font-weight: 500; }
.range-tabs { display: flex; gap: 4px; flex-shrink: 0; }
.range-tabs button { height: 30px; padding: 0 10px; border: 0; border-radius: var(--radius-sm, 6px); background: transparent; color: var(--muted); cursor: pointer; font-size: 13px; }
.range-tabs button[aria-selected="true"] { background: var(--sheet); color: var(--ink); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08); }
.metric-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; padding-block: 16px; border-bottom: 1px solid var(--line); }
.metric-item { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.m-label { font-size: 12px; color: var(--muted); }
.m-val { font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; }
.m-delta { font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.cockpit-grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: 32px; padding-top: 24px; align-items: start; }
.trend-stage, .stream-col { min-width: 0; }
.stage-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 12px; }
.stage-head h2 { margin: 0; font-size: 15px; font-weight: 600; }
.stage-head span, .link-btn { font-size: 12px; color: var(--muted); border: 0; background: transparent; padding: 0; cursor: pointer; }
.trend-svg { display: block; width: 100%; height: auto; background: var(--sheet); border-radius: var(--radius-md, 8px); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.06); }
.stream-list { list-style: none; margin: 0; padding: 0; border-top: 1px dashed var(--line); }
.stream-list li { display: flex; justify-content: space-between; align-items: baseline; padding-block: 10px; border-bottom: 1px dashed var(--line); font-size: 14px; }
.stream-list .num { color: var(--muted); font-family: var(--font-mono); font-size: 12px; font-variant-numeric: tabular-nums; }
@media (max-width: 767px) {
  .cockpit-top { flex-wrap: wrap; padding-block: 10px; }
  .top-nav { order: 3; width: 100%; overflow-x: auto; padding-top: 4px; }
  .metric-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 16px; }
  .cockpit-grid { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .range-tabs button { min-height: 36px; }
}`,
  },
  {
    id: 'product--centered-release-stage',
    shortName: '居中发布台',
    shortEn: 'Release Stage',
    name: '单列居中发布台',
    docPath: '/md/layouts/product--centered-release-stage.md',
    fit: '桌面/移动客户端分发页、独立工具/CLI 下载页、极简单品发布首屏',
    html: `<div class="release-shell">
  <header class="release-top">
    <nav class="release-nav" aria-label="主导航">
      <a href="#" aria-current="page">Apps</a><a href="#">FAQ</a><a href="#">API</a>
    </nav>
    <div class="release-actions"><button type="button" class="icon-btn" aria-label="切换语言">EN</button><button type="button" class="icon-btn" aria-label="切换主题">◐</button></div>
  </header>
  <main class="release-stage">
    <figure class="device-shot" aria-label="产品实机预览"><div class="shot-frame">App Preview</div></figure>
    <h1 class="release-title">Product Desktop</h1>
    <p class="release-lead">Fast and secure desktop app, synced seamlessly across your devices.</p>
    <div class="cta-matrix">
      <div class="cta-col"><a href="#" class="btn-pill">Get for macOS</a><a href="#" class="sub-link">Mac App Store</a></div>
      <div class="cta-col"><a href="#" class="btn-pill">Get for Windows x64</a><a href="#" class="sub-link">Portable version</a></div>
    </div>
    <p class="release-more"><button type="button" class="sub-link">Show all platforms</button></p>
    <footer class="release-foot"><a href="#">GPL v3</a> · <a href="#">GitHub</a> · <a href="#">Beta version</a></footer>
  </main>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.release-shell { min-height: 100dvh; display: flex; flex-direction: column; }
.release-top { display: flex; align-items: center; justify-content: space-between; padding: 0 clamp(16px, 4vw, 32px); min-height: 52px; border-bottom: 1px solid var(--line); }
.release-nav { display: flex; gap: 20px; font-size: 15px; font-weight: 500; }
.release-nav a { color: var(--muted); text-decoration: none; padding-block: 14px; position: relative; }
.release-nav a[aria-current="page"] { color: var(--accent); }
.release-nav a[aria-current="page"]::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; border-radius: 2px 2px 0 0; background: var(--accent); }
.release-actions { display: flex; gap: 8px; }
.icon-btn { min-width: 36px; min-height: 36px; border: 0; background: transparent; color: var(--muted); cursor: pointer; font-size: 13px; }
.release-stage { width: min(420px, calc(100% - 40px)); margin: auto; padding-block: clamp(32px, 6vh, 56px); text-align: center; }
.device-shot { margin: 0 0 28px; }
.shot-frame { aspect-ratio: 16 / 10; display: grid; place-items: center; border-radius: var(--radius-md, 10px); background: var(--sheet); border: 1px solid var(--line); color: var(--muted); font-size: 14px; }
.release-title { margin: 0 0 12px; font-size: clamp(22px, 3vw, 28px); font-weight: 400; letter-spacing: -0.03em; }
.release-lead { margin: 0 0 24px; font-size: 16px; line-height: 1.5; color: var(--muted); font-weight: 300; }
.cta-matrix { display: flex; justify-content: center; gap: 16px; margin-inline: -130px; flex-wrap: wrap; }
.cta-col { display: grid; gap: 8px; justify-items: center; }
.btn-pill { display: inline-flex; align-items: center; justify-content: center; min-width: 240px; min-height: 46px; padding: 10px 20px; border-radius: 999px; background: var(--accent); color: var(--on-accent); text-decoration: none; font-size: 15px; }
.sub-link { font-size: 13px; color: var(--accent); background: transparent; border: 0; padding: 0; text-decoration: none; cursor: pointer; }
.release-more { margin: 18px 0 0; }
.release-foot { margin-top: 40px; font-size: 13px; color: var(--muted); }
.release-foot a { color: var(--accent); text-decoration: none; }
@media (max-width: 767px) {
  .cta-matrix { margin-inline: 0; flex-direction: column; align-items: center; }
  .btn-pill { width: min(320px, 100%); min-width: 0; }
}`,
  },
  {
    id: 'product--marketplace-feed-grid',
    shortName: '市集卡片流',
    shortEn: 'Feed Grid',
    name: '市集卡片流',
    docPath: '/md/layouts/product--marketplace-feed-grid.md',
    fit: 'C2C 闲置市集、垂类好物发现、本地生活/素材交易广场',
    html: `<div class="market-shell">
  <header class="market-top">
    <div class="market-top-inner">
      <strong class="market-brand">Goofish</strong>
      <form class="market-search" role="search">
        <input type="search" placeholder="搜索闲置好物" aria-label="搜索商品" />
        <button type="submit">搜索</button>
      </form>
      <nav class="market-user" aria-label="账户与订单"><a href="#">登录</a><a href="#">订单</a></nav>
    </div>
  </header>
  <main class="market-main">
    <section class="market-hero" aria-label="类目与频道导购">
      <ul class="cate-list">
        <li><a href="#">手机 / 数码 / 电脑</a></li>
        <li><a href="#">服饰 / 箱包 / 运动</a></li>
        <li><a href="#">技能 / 卡券 / 潮玩</a></li>
        <li><a href="#">家具 / 家电 / 家装</a></li>
      </ul>
      <div class="channel-grid">
        <article class="channel-card"><h2>数码严选</h2><p>热门装备省心入</p></article>
        <article class="channel-card"><h2>衣橱捡漏</h2><p>时尚好物低价淘</p></article>
        <article class="channel-card"><h2>潮玩手办</h2><p>热门新品随手入</p></article>
        <article class="channel-card"><h2>省钱卡券</h2><p>吃喝玩乐放心购</p></article>
      </div>
    </section>
    <section class="feed-panel" aria-label="推荐商品流">
      <div class="filter-strip" role="tablist">
        <button type="button" role="tab" aria-selected="true">猜你喜欢</button>
        <button type="button" role="tab" aria-selected="false">个人闲置</button>
        <button type="button" role="tab" aria-selected="false">摄影摄像</button>
        <button type="button" role="tab" aria-selected="false">居家好物</button>
      </div>
      <div class="feed-grid">
        <article class="item-card"><div class="item-cover"></div><h3>99新 富士 X-T5 银色单机 快门不足两千</h3><p class="item-price"><span>¥</span>8650</p><p class="item-seller">摄影老张 · 信用极好</p></article>
        <article class="item-card"><div class="item-cover"></div><h3>自用人体工学椅 几乎全新 仅限同城自提</h3><p class="item-price"><span>¥</span>420</p><p class="item-seller">小林同学 · 粉丝好评</p></article>
        <article class="item-card"><div class="item-cover"></div><h3>AirPods Pro 二代 USB-C 官换闲置出</h3><p class="item-price"><span>¥</span>980</p><p class="item-seller">数码控 · 信用极好</p></article>
        <article class="item-card"><div class="item-cover"></div><h3>原木桌面收纳架 搬家低价转让包邮</h3><p class="item-price"><span>¥</span>68</p><p class="item-seller">拾光杂货 · 信用优秀</p></article>
      </div>
    </section>
  </main>
  <aside class="float-dock" aria-label="快捷工具">
    <button type="button">发闲置</button><button type="button">消息</button><button type="button">回顶部</button>
  </aside>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.market-top { background: var(--accent); padding: 14px 16px; }
.market-top-inner { max-width: 1296px; margin: auto; display: flex; align-items: center; gap: 16px; }
.market-brand { font-size: 20px; color: var(--on-accent); flex-shrink: 0; }
.market-search { flex: 1; max-width: 640px; margin-inline: auto; display: flex; align-items: center; height: 40px; padding: 2px 4px 2px 16px; border: 2px solid var(--ink); border-radius: 999px; background: var(--sheet); }
.market-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; font-size: 14px; color: var(--ink); }
.market-search button { height: 32px; padding: 0 18px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on-accent); font-weight: 500; cursor: pointer; }
.market-user { display: flex; gap: 14px; font-size: 13px; flex-shrink: 0; }
.market-user a { color: var(--on-accent); text-decoration: none; }
.market-main { max-width: 1296px; margin: 16px auto 32px; padding-inline: 16px; display: grid; gap: 16px; }
.market-hero { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 16px; padding: 16px; background: var(--sheet); border-radius: 20px; }
.cate-list { list-style: none; margin: 0; padding: 8px; border-radius: 16px; background: var(--canvas); display: grid; gap: 4px; }
.cate-list a { display: block; padding: 7px 10px; font-size: 14px; font-weight: 500; color: var(--ink); text-decoration: none; border-radius: 8px; }
.channel-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.channel-card { padding: 16px; border-radius: 16px; background: var(--canvas); }
.channel-card h2 { margin: 0 0 4px; font-size: 16px; }
.channel-card p { margin: 0; font-size: 12px; color: var(--muted); }
.feed-panel { padding: 16px; background: var(--sheet); border-radius: 20px; }
.filter-strip { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 14px; }
.filter-strip button { flex-shrink: 0; height: 38px; padding: 0 16px; border: 0; border-radius: 999px; background: var(--canvas); color: var(--ink); font-size: 15px; cursor: pointer; }
.filter-strip button[aria-selected="true"] { background: var(--accent); color: var(--on-accent); font-weight: 600; }
.feed-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.item-card { padding: 6px; border-radius: 20px; border: 6px solid transparent; transition: border-color .2s, box-shadow .3s; }
.item-card:hover { border-color: var(--sheet); box-shadow: 0 4px 14px rgb(0 0 0 / 0.1); }
.item-cover { aspect-ratio: 1 / 1; border-radius: 16px; background: var(--canvas); }
.item-card h3 { margin: 8px 4px 6px; font-size: 15px; font-weight: 500; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.item-price { margin: 0 4px 4px; font-size: 22px; font-weight: 700; font-variant-numeric: tabular-nums; color: var(--ink); }
.item-price span { font-size: 14px; margin-right: 1px; }
.item-seller { margin: 0 4px; font-size: 12px; color: var(--muted); }
.float-dock { position: fixed; right: 12px; top: 50%; transform: translateY(-50%); display: grid; gap: 6px; padding: 10px 6px; border-radius: 40px; background: var(--sheet); box-shadow: 0 6px 12px rgb(0 0 0 / 0.08); }
.float-dock button { border: 0; background: transparent; padding: 8px 6px; font-size: 12px; color: var(--ink); cursor: pointer; }
@media (max-width: 767px) {
  .market-top-inner { flex-wrap: wrap; }
  .market-search { order: 3; flex: 1 1 100%; max-width: none; }
  .market-hero { grid-template-columns: minmax(0, 1fr); }
  .cate-list { display: flex; overflow-x: auto; }
  .cate-list a { white-space: nowrap; }
  .feed-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .float-dock { display: none; }
}`,
  },
  {
    id: 'product--commerce-detail-stage',
    shortName: '商品详情舞台',
    shortEn: 'Detail Stage',
    name: '商品详情舞台',
    docPath: '/md/layouts/product--commerce-detail-stage.md',
    fit: '电商单品详情、C2C 闲置详情、数字资产/课程购买页',
    html: `<div class="detail-shell">
  <header class="detail-top"><div class="detail-top-inner"><strong>Goofish</strong><input type="search" placeholder="搜索同款" aria-label="搜索" /><span>订单</span></div></header>
  <main class="detail-main">
    <section class="seller-strip">
      <div class="seller-meta"><span class="avatar-dot"></span><div><strong>摄影老张</strong><small>浙江杭州 · 2小时前来过 · 好评率 99%</small></div></div>
      <a href="#" class="shop-btn">闲鱼号</a>
    </section>
    <section class="detail-stage">
      <div class="gallery-col">
        <ul class="thumb-list">
          <li class="active"><button type="button" aria-label="图1"></button></li>
          <li><button type="button" aria-label="图2"></button></li>
          <li><button type="button" aria-label="图3"></button></li>
        </ul>
        <div class="main-photo">1:1 / 3:4 商品主图画廊</div>
      </div>
      <div class="info-col">
        <div class="price-row"><span class="price"><em>¥</em>8650</span><span class="views">218人想要 · 4200浏览</span></div>
        <div class="service-box">描述不符包邮退 · 平台担保交易</div>
        <p class="item-desc">99新 富士 X-T5 银色单机，快门不足 2000 次，箱说发票齐全，屏幕已贴钢化膜，无磕碰划痕，杭州同城优先自提。</p>
        <div class="action-bar">
          <div class="split-btns"><button type="button" class="btn-chat">聊一聊</button><button type="button" class="btn-buy">立即购买</button></div>
          <button type="button" class="btn-fav">收藏</button>
        </div>
        <dl class="spec-grid">
          <div><dt>成色</dt><dd>几乎全新</dd></div>
          <div><dt>品牌</dt><dd>Fujifilm / 富士</dd></div>
          <div><dt>发货地</dt><dd>浙江 杭州</dd></div>
          <div><dt>运费</dt><dd>包邮</dd></div>
        </dl>
      </div>
    </section>
  </main>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.detail-top { background: var(--accent); padding: 12px 16px; }
.detail-top-inner { max-width: 1040px; margin: auto; display: flex; align-items: center; justify-content: space-between; gap: 16px; color: var(--on-accent); }
.detail-top-inner input { flex: 1; max-width: 420px; height: 36px; border: 2px solid var(--ink); border-radius: 999px; padding: 0 14px; background: var(--sheet); }
.detail-main { max-width: 1040px; margin: 16px auto 40px; padding-inline: 16px; display: grid; gap: 16px; }
.seller-strip { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; background: var(--sheet); border-radius: 20px; }
.seller-meta { display: flex; align-items: center; gap: 12px; }
.avatar-dot { width: 40px; height: 40px; border-radius: 50%; background: var(--canvas); }
.seller-meta strong { display: block; font-size: 15px; }
.seller-meta small { font-size: 12px; color: var(--muted); }
.shop-btn { padding: 7px 16px; border-radius: 999px; background: var(--canvas); color: var(--ink); font-size: 13px; text-decoration: none; }
.detail-stage { display: grid; grid-template-columns: 452px minmax(0, 1fr); gap: 40px; padding: 20px; background: var(--sheet); border-radius: 20px; align-items: start; }
.gallery-col { position: sticky; top: 16px; display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 16px; }
.thumb-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; align-content: start; }
.thumb-list button { width: 76px; height: 76px; border-radius: 16px; border: 2px solid transparent; background: var(--canvas); cursor: pointer; }
.thumb-list .active button { border-color: var(--ink); }
.main-photo { aspect-ratio: 3 / 4; border-radius: 16px; background: var(--canvas); display: grid; place-items: center; color: var(--muted); font-size: 14px; }
.price-row { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 14px; }
.price { font-size: 32px; font-weight: 700; color: var(--ink); font-variant-numeric: tabular-nums; }
.price em { font-style: normal; font-size: 18px; margin-right: 2px; }
.views { font-size: 12px; color: var(--muted); }
.service-box { padding: 12px 14px; border-radius: 14px; background: var(--canvas); font-size: 13px; margin-bottom: 16px; }
.item-desc { margin: 0 0 24px; font-size: 18px; line-height: 1.6; }
.action-bar { position: sticky; bottom: 16px; display: flex; gap: 12px; padding: 12px; border-radius: 16px; background: var(--sheet); box-shadow: 0 6px 18px rgb(0 0 0 / 0.08); margin-bottom: 24px; }
.split-btns { flex: 1; display: grid; grid-template-columns: 1fr 1fr; }
.split-btns button { height: 48px; border: 0; font-size: 16px; font-weight: 500; cursor: pointer; }
.btn-chat { border-radius: 999px 0 0 999px; background: var(--accent); color: var(--on-accent); }
.btn-buy { border-radius: 0 999px 999px 0; background: var(--ink); color: var(--sheet); }
.btn-fav { padding: 0 20px; height: 48px; border: 0; border-radius: 999px; background: var(--canvas); color: var(--ink); font-size: 16px; cursor: pointer; }
.spec-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin: 0; }
.spec-grid div { display: flex; gap: 10px; font-size: 13px; }
.spec-grid dt { color: var(--muted); }
.spec-grid dd { margin: 0; }
@media (max-width: 767px) {
  .detail-stage { grid-template-columns: minmax(0, 1fr); gap: 20px; padding: 14px; }
  .gallery-col { position: static; grid-template-columns: minmax(0, 1fr); }
  .thumb-list { display: flex; order: 2; }
  .thumb-list button { width: 52px; height: 52px; }
}`,
  },
  {
    id: 'product--faceted-search-grid',
    shortName: '分面检索页',
    shortEn: 'Faceted Search',
    name: '分面检索页',
    docPath: '/md/layouts/product--faceted-search-grid.md',
    fit: '电商/闲置搜索结果页、素材/模板高级检索、多条件筛选列表',
    html: `<div class="search-shell">
  <header class="search-top"><div class="search-top-inner"><strong>Goofish</strong><input type="search" value="机械键盘" aria-label="搜索词" /><span>订单</span></div></header>
  <main class="search-panel">
    <section class="facet-bar" aria-label="排序与分面筛选">
      <div class="facet-row-1">
        <div class="sort-pills"><button type="button" aria-pressed="true">综合 ▾</button><button type="button">新降价</button><button type="button">新发布 ▾</button><button type="button">价格 ▾</button></div>
        <div class="price-range"><input type="text" placeholder="¥ 最低" aria-label="最低价" /><span>-</span><input type="text" placeholder="¥ 最高" aria-label="最高价" /></div>
        <div class="tiny-pager"><span>&lt; 1/50 &gt;</span></div>
      </div>
      <div class="facet-row-2">
        <label><input type="checkbox" checked /> 个人闲置</label>
        <label><input type="checkbox" /> 验货宝</label>
        <label><input type="checkbox" /> 包邮</label>
        <label><input type="checkbox" /> 全新</label>
      </div>
    </section>
    <div class="result-grid">
      <article class="res-card"><div class="res-img"></div><h3>Keychron K2 铝框热插拔机械键盘</h3><p>¥ 260</p></article>
      <article class="res-card"><div class="res-img"></div><h3>Nuphy Air75 矮轴无线三模</h3><p>¥ 410</p></article>
      <article class="res-card"><div class="res-img"></div><h3>HHKB Professional HYBRID Type-S</h3><p>¥ 1180</p></article>
      <article class="res-card"><div class="res-img"></div><h3>Leopold FC750R 圣手二代 静音红轴</h3><p>¥ 480</p></article>
    </div>
    <nav class="pager-foot" aria-label="分页"><button type="button" class="active">1</button><button type="button">2</button><button type="button">3</button><span>到第 1 页</span></nav>
  </main>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.search-top { background: var(--accent); padding: 14px 16px; }
.search-top-inner { max-width: 1040px; margin: auto; display: flex; align-items: center; gap: 16px; color: var(--on-accent); }
.search-top-inner input { flex: 1; max-width: 504px; height: 40px; border: 2px solid var(--ink); border-radius: 999px; padding: 0 18px; background: var(--sheet); }
.search-panel { max-width: 1040px; margin: 16px auto 32px; padding: 16px; background: var(--sheet); border-radius: 20px; display: grid; gap: 16px; }
.facet-bar { display: grid; gap: 12px; }
.facet-row-1 { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.sort-pills { display: flex; gap: 6px; flex-wrap: wrap; }
.sort-pills button { height: 38px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; font-size: 14px; font-weight: 600; color: var(--ink); cursor: pointer; }
.sort-pills button[aria-pressed="true"], .sort-pills button:hover { background: var(--canvas); }
.price-range { display: flex; align-items: center; gap: 6px; }
.price-range input { width: 78px; height: 32px; border: 1px solid var(--line); border-radius: 6px; padding: 0 8px; }
.tiny-pager { font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }
.facet-row-2 { display: flex; flex-wrap: wrap; gap: 16px; font-size: 14px; }
.facet-row-2 label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.result-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.res-card { padding: 6px; border-radius: 20px; border: 6px solid transparent; transition: border-color .2s, box-shadow .3s; }
.res-card:hover { border-color: var(--sheet); box-shadow: 0 4px 14px rgb(0 0 0 / 0.1); }
.res-img { aspect-ratio: 1 / 1; border-radius: 16px; background: var(--canvas); }
.res-card h3 { margin: 8px 4px 4px; font-size: 15px; font-weight: 500; line-height: 1.4; }
.res-card p { margin: 0 4px; font-size: 20px; font-weight: 700; color: var(--ink); font-variant-numeric: tabular-nums; }
.pager-foot { display: flex; justify-content: flex-end; align-items: center; gap: 8px; font-size: 13px; }
.pager-foot button { width: 32px; height: 32px; border: 1px solid var(--line); border-radius: 4px; background: var(--sheet); cursor: pointer; }
.pager-foot button.active { background: var(--accent); color: var(--on-accent); border-color: transparent; font-weight: 600; }
@media (max-width: 767px) {
  .result-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
}`,
  },
  {
    id: 'product--profile-showcase-hub',
    shortName: '创作者主页',
    shortEn: 'Profile Hub',
    name: '创作者/店铺主页',
    docPath: '/md/layouts/product--profile-showcase-hub.md',
    fit: '个人卖家主页、独立设计师/创作者作品集、店铺与评价主页',
    html: `<div class="profile-shell">
  <header class="profile-top"><div class="profile-top-inner"><strong>Goofish</strong><nav><a href="#">消息</a><a href="#">订单</a></nav></div></header>
  <main class="profile-card">
    <section class="profile-banner">
      <div class="profile-avatar"></div>
      <div class="profile-info">
        <div class="profile-title"><h1>摄影老张的杂货铺</h1><span class="badge-pro">信用极好</span></div>
        <p class="profile-stats">浙江杭州 · 5188 粉丝 · 340 关注 · 已卖出 278 件</p>
        <p class="profile-bio">专注自用相机镜头与桌面外设，顺丰包邮，支持杭州线下验机。</p>
      </div>
      <button type="button" class="follow-btn">关注</button>
    </section>
    <nav class="profile-tabs" aria-label="主页分区">
      <button type="button" aria-selected="true">宝贝 380</button>
      <button type="button" aria-selected="false">信用及评价 4896</button>
    </nav>
    <div class="sub-filters"><button type="button" aria-pressed="true">在售 278</button><button type="button">已售出 102</button><button type="button">相机 49</button></div>
    <div class="showcase-grid">
      <article class="show-item"><div class="show-cover"></div><h3>富士 XF 35mm F1.4 R 定焦镜头</h3><p>¥ 2450</p></article>
      <article class="show-item"><div class="show-cover"></div><h3>索尼 A7C2 黑色单机 行货</h3><p>¥ 11200</p></article>
      <article class="show-item"><div class="show-cover"></div><h3>Peak Design 相机快装背带</h3><p>¥ 280</p></article>
      <article class="show-item"><div class="show-cover"></div><h3>适马 24-70mm F2.8 DG DN E口</h3><p>¥ 4600</p></article>
    </div>
  </main>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.profile-top { background: var(--accent); padding: 12px 16px; }
.profile-top-inner { max-width: 1040px; margin: auto; display: flex; justify-content: space-between; align-items: center; color: var(--on-accent); }
.profile-top-inner nav { display: flex; gap: 16px; font-size: 13px; }
.profile-top-inner a { color: var(--on-accent); text-decoration: none; }
.profile-card { max-width: 1040px; margin: 16px auto 32px; background: var(--sheet); border-radius: 20px; overflow: hidden; }
.profile-banner { display: flex; align-items: center; gap: 24px; padding: 36px 24px; background: linear-gradient(135deg, var(--canvas), var(--sheet)); }
.profile-avatar { width: 96px; height: 96px; border-radius: 50%; background: var(--sheet); border: 2px solid var(--line); flex-shrink: 0; }
.profile-info { flex: 1; min-width: 0; }
.profile-title { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; }
.profile-title h1 { margin: 0; font-size: 20px; font-weight: 600; }
.badge-pro { padding: 3px 10px; border-radius: 999px; background: var(--canvas); color: var(--accent); font-size: 12px; }
.profile-stats { margin: 0 0 8px; font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }
.profile-bio { margin: 0; font-size: 13px; color: var(--muted); }
.follow-btn { height: 40px; padding: 0 24px; border: 0; border-radius: 999px; background: var(--accent); color: var(--on-accent); font-size: 14px; font-weight: 500; cursor: pointer; flex-shrink: 0; }
.profile-tabs { display: flex; gap: 36px; padding: 0 24px; border-bottom: 1px solid var(--line); }
.profile-tabs button { position: relative; padding: 14px 0; border: 0; background: transparent; font-size: 16px; color: var(--muted); cursor: pointer; }
.profile-tabs button[aria-selected="true"] { color: var(--ink); font-weight: 700; }
.profile-tabs button[aria-selected="true"]::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 6px; border-radius: 3px; background: var(--accent); }
.sub-filters { display: flex; gap: 10px; padding: 16px 24px 0; overflow-x: auto; }
.sub-filters button { height: 34px; padding: 0 12px; border: 0; border-radius: 8px; background: var(--canvas); font-size: 13px; cursor: pointer; flex-shrink: 0; }
.sub-filters button[aria-pressed="true"] { background: var(--accent); color: var(--on-accent); font-weight: 700; }
.showcase-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; padding: 16px 24px 24px; }
.show-item { padding: 6px; border-radius: 20px; }
.show-cover { aspect-ratio: 1 / 1; border-radius: 16px; background: var(--canvas); }
.show-item h3 { margin: 8px 4px 4px; font-size: 14px; font-weight: 500; line-height: 1.4; }
.show-item p { margin: 0 4px; font-size: 18px; font-weight: 700; color: var(--ink); font-variant-numeric: tabular-nums; }
@media (max-width: 767px) {
  .profile-banner { flex-direction: column; align-items: flex-start; padding: 20px 16px; }
  .profile-avatar { width: 68px; height: 68px; }
  .follow-btn { width: 100%; }
  .showcase-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 16px; }
}`,
  },
  {
    id: 'product--pricing-matrix',
    shortName: '定价对比矩阵',
    shortEn: 'Pricing Matrix',
    name: '定价对比矩阵',
    docPath: '/md/layouts/product--pricing-matrix.md',
    fit: 'SaaS 多档订阅定价页、AI 工具额度套餐、云服务计费对比页',
    html: `<div class="pricing-shell">
  <header class="pricing-head">
    <div><h1>Pricing</h1><p>Start free, scale when your team needs deeper controls.</p></div>
    <label class="billing-switch"><input type="checkbox" checked /><span>按年付（省 20%）</span></label>
  </header>
  <section class="tier-grid" aria-label="套餐对比">
    <article class="tier-card"><h2>Free</h2><p class="tier-price">$0<span>/mo</span></p><p class="tier-desc">个人与轻量试用项目</p><a href="#" class="tier-btn">Get started</a></article>
    <article class="tier-card featured"><h2>Pro</h2><p class="tier-price">$16<span>/mo</span></p><p class="tier-desc">成长团队与生产工作流</p><a href="#" class="tier-btn primary">Start trial</a></article>
    <article class="tier-card"><h2>Enterprise</h2><p class="tier-price">Custom</p><p class="tier-desc">专属 SLA、SSO 与合规审计</p><a href="#" class="tier-btn">Contact sales</a></article>
  </section>
  <section class="matrix-wrap" aria-label="功能对比矩阵">
    <table class="matrix-table">
      <thead><tr><th>Features</th><th>Free</th><th>Pro</th><th>Enterprise</th></tr></thead>
      <tbody>
        <tr><td>Active seats</td><td>Up to 3</td><td>Unlimited</td><td>Unlimited</td></tr>
        <tr><td>Audit logs</td><td>7 days</td><td>90 days</td><td>Custom retention</td></tr>
        <tr><td>SAML SSO</td><td>—</td><td>Optional</td><td>Included</td></tr>
      </tbody>
    </table>
  </section>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.pricing-shell { max-width: 1120px; margin: 0 auto; padding: clamp(24px, 5vw, 48px) 16px; display: grid; gap: 28px; }
.pricing-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; }
.pricing-head h1 { margin: 0 0 6px; font-size: clamp(28px, 4vw, 40px); letter-spacing: -0.02em; }
.pricing-head p { margin: 0; color: var(--muted); font-size: 15px; }
.billing-switch { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: var(--sheet); border: 1px solid var(--line); font-size: 13px; cursor: pointer; }
.tier-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; background: var(--sheet); }
.tier-card { padding: 24px; display: grid; gap: 12px; align-content: start; border-right: 1px solid var(--line); }
.tier-card:last-child { border-right: 0; }
.tier-card.featured { background: var(--canvas); }
.tier-card h2 { margin: 0; font-size: 16px; font-weight: 600; }
.tier-price { margin: 0; font-size: 32px; font-weight: 600; font-variant-numeric: tabular-nums; }
.tier-price span { font-size: 14px; font-weight: 400; color: var(--muted); margin-left: 2px; }
.tier-desc { margin: 0; font-size: 13px; color: var(--muted); }
.tier-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; border-radius: 999px; border: 1px solid var(--line); text-decoration: none; color: var(--ink); font-size: 14px; font-weight: 500; }
.tier-btn.primary { background: var(--accent); color: var(--on-accent); border-color: transparent; }
.matrix-wrap { overflow-x: auto; }
.matrix-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.matrix-table th, .matrix-table td { padding: 12px 14px; border-bottom: 1px solid var(--line); text-align: left; }
.matrix-table th { color: var(--muted); font-weight: 500; }
@media (max-width: 767px) {
  .tier-grid { grid-template-columns: minmax(0, 1fr); }
  .tier-card { border-right: 0; border-bottom: 1px solid var(--line); }
  .tier-card:last-child { border-bottom: 0; }
  .tier-btn { min-height: 44px; }
}`,
  },
  {
    id: 'product--docs-portal',
    shortName: '技术文档门户',
    shortEn: 'Docs Portal',
    name: '技术文档门户',
    docPath: '/md/layouts/product--docs-portal.md',
    fit: '开发者文档、API 参考手册、SaaS 帮助中心与知识库',
    html: `<div class="docs-shell">
  <header class="docs-top">
    <div class="docs-brand"><strong>Docs</strong><span>API v2</span></div>
    <div class="docs-actions"><button type="button" class="search-trigger">Search docs… <kbd>⌘K</kbd></button><button type="button" class="theme-btn" aria-label="切换主题">◐</button></div>
  </header>
  <div class="docs-grid">
    <aside class="docs-nav" aria-label="文档目录">
      <p class="nav-group">Getting Started</p>
      <a href="#" aria-current="page">Quickstart</a>
      <a href="#">Authentication</a>
      <a href="#">SDK &amp; CLI</a>
    </aside>
    <article class="docs-article">
      <p class="docs-crumb">Getting Started / Quickstart</p>
      <h1>Quickstart</h1>
      <p class="docs-lead">Install the SDK and issue your first authenticated request in under two minutes.</p>
      <pre class="docs-code"><code>npm install @acme/sdk
npx acme init --project demo</code></pre>
      <div class="docs-pager"><a href="#">← Overview</a><a href="#">Authentication →</a></div>
    </article>
    <aside class="docs-toc" aria-label="本页目录">
      <p class="toc-title">On this page</p>
      <a href="#" class="active">Installation</a>
      <a href="#">First request</a>
      <a href="#">Next steps</a>
    </aside>
  </div>
</div>`,
    css: `html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.docs-top { position: sticky; top: 0; z-index: 10; height: 56px; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; background: var(--canvas); border-bottom: 1px solid var(--line); }
.docs-brand { display: flex; align-items: baseline; gap: 8px; font-size: 15px; }
.docs-brand span { font-size: 12px; color: var(--muted); }
.docs-actions { display: flex; align-items: center; gap: 10px; }
.search-trigger { display: inline-flex; align-items: center; gap: 16px; height: 34px; padding: 0 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--sheet); color: var(--muted); font-size: 13px; cursor: pointer; }
.search-trigger kbd { font-family: var(--font-mono); font-size: 11px; }
.theme-btn { width: 34px; height: 34px; border: 1px solid var(--line); border-radius: 8px; background: transparent; color: var(--ink); cursor: pointer; }
.docs-grid { max-width: 1360px; margin: 0 auto; display: grid; grid-template-columns: 240px minmax(0, 1fr) 220px; gap: 32px; padding: 24px 20px 64px; align-items: start; }
.docs-nav, .docs-toc { position: sticky; top: 76px; display: grid; gap: 6px; font-size: 13px; }
.nav-group, .toc-title { margin: 0 0 6px; font-size: 12px; font-weight: 600; color: var(--ink); }
.docs-nav a, .docs-toc a { padding: 5px 10px; border-left: 2px solid transparent; color: var(--muted); text-decoration: none; }
.docs-nav a[aria-current="page"], .docs-toc a.active { color: var(--accent); border-left-color: var(--accent); font-weight: 500; }
.docs-article { min-width: 0; max-width: 720px; }
.docs-crumb { margin: 0 0 8px; font-size: 12px; color: var(--muted); }
.docs-article h1 { margin: 0 0 10px; font-size: 32px; letter-spacing: -0.02em; }
.docs-lead { margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: var(--muted); }
.docs-code { margin: 0 0 28px; padding: 14px 16px; border-radius: 10px; background: var(--sheet); border: 1px solid var(--line); overflow-x: auto; font-family: var(--font-mono); font-size: 13px; line-height: 1.6; }
.docs-pager { display: flex; justify-content: space-between; padding-top: 20px; border-top: 1px solid var(--line); font-size: 14px; }
.docs-pager a { color: var(--accent); text-decoration: none; }
@media (max-width: 767px) {
  .docs-grid { grid-template-columns: minmax(0, 1fr); padding: 18px 16px 48px; }
  .docs-nav, .docs-toc { display: none; }
}`,
  },
]
