/**
 * 18 套 Product Layout 的最小开箱即用 HTML/CSS 骨架预设。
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
  <a class="brand" href="#">TraceHub</a>
  <nav class="top-nav" aria-label="主导航">
    <a href="#">历史记录</a>
    <a href="#">接入文档</a>
    <button type="button" class="btn-primary">新建会话</button>
  </nav>
</header>
<main class="focal-main">
  <div class="focal-box">
    <h1>输入接口路径、报错栈或变更单</h1>
    <p class="focal-sub">支持粘贴 cURL、Trace ID、SQL 片段，或直接描述排查目标。</p>
    <form class="prompt-shell" role="search">
      <textarea rows="3" placeholder="例如：对比 /v2/orders 在 14:00 前后的 P95 耗时与异常分布..." aria-label="任务输入"></textarea>
      <div class="prompt-actions">
        <button type="button" class="btn-ghost">上传日志 / 片段</button>
        <button type="submit" class="btn-primary">开始分析</button>
      </div>
    </form>
    <div class="preset-row" aria-label="快捷预设">
      <button type="button" class="preset-chip">排查近 2h 502 链路</button>
      <button type="button" class="preset-chip">生成 v2.4.0 变更摘要</button>
      <button type="button" class="preset-chip">校验 OpenAPI 必填字段</button>
    </div>
  </div>
</main>`,
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.top-bar { display: flex; align-items: center; justify-content: space-between; height: 56px; padding-inline: clamp(16px, 4vw, 32px); }
.brand { color: var(--ink); font-weight: 600; text-decoration: none; letter-spacing: -0.01em; }
.top-nav { display: flex; align-items: center; gap: 18px; font-size: 14px; }
.top-nav a { color: var(--muted); text-decoration: none; }
.focal-main { min-height: calc(100dvh - 56px); display: grid; place-items: center; padding: 24px 16px 64px; }
.focal-box { width: 100%; max-width: 640px; text-align: center; }
.focal-box h1 { margin: 0 0 10px; font-size: clamp(28px, 4vw, 40px); line-height: 1.1; letter-spacing: -0.025em; }
.focal-sub { margin: 0 0 24px; color: var(--muted); font-size: 15px; line-height: 1.5; }
.prompt-shell { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px; background: var(--sheet); border-radius: var(--radius-md, 12px); box-shadow: 0 0 0 1px rgb(22 22 24 / 0.08), 0 12px 32px -12px rgb(0 0 0 / 0.08); text-align: left; }
.prompt-shell textarea { width: 100%; border: 0; outline: none; resize: none; background: transparent; color: var(--ink); font: inherit; font-size: 15px; line-height: 1.5; }
.prompt-actions { display: flex; align-items: center; justify-content: space-between; }
.preset-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 16px; }
.preset-chip { height: 32px; padding: 0 12px; border: 0; box-shadow: 0 0 0 1px rgb(22 22 24 / 0.08); border-radius: 999px; background: var(--sheet); color: var(--ink-2); font-size: 13px; cursor: pointer; }
.btn-primary { min-height: 36px; padding: 0 16px; border: 0; border-radius: var(--radius-sm, 6px); background: var(--accent); color: var(--on-accent); font-weight: 500; cursor: pointer; box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.22); transition: transform 140ms ease; }
.btn-primary:active { transform: translateY(1px); }
.btn-ghost { min-height: 36px; padding: 0 10px; border: 0; background: transparent; color: var(--muted); cursor: pointer; font-size: 13px; }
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
      <div class="shot-card">
        <div class="shot-bar"><i class="d1"></i><i class="d2"></i><i class="d3"></i><span>theme-tokens.ts</span></div>
        <pre class="shot-code"><code>export const designSystem = &#123;
  theme: "adaptive",
  accent: "var(--accent)",
  radius: "var(--radius-md)",
  elevation: "hairline"
&#125;</code></pre>
      </div>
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.dock-app { display: grid; grid-template-rows: 52px minmax(0, 1fr) auto; height: 100dvh; overflow: hidden; }
.top-bar { display: flex; align-items: center; justify-content: space-between; padding-inline: 20px; border-bottom: 1px solid var(--line); }
.stage-area { display: grid; place-items: center; padding: 24px; min-height: 0; overflow: auto; }
.preview-stage { display: grid; place-items: center; padding: 32px; width: min(100%, 760px); aspect-ratio: 16 / 9; background: linear-gradient(135deg, var(--stage), color-mix(in srgb, var(--accent) 45%, var(--stage))); border-radius: var(--radius-lg, 12px); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08), 0 20px 48px -16px rgb(0 0 0 / 0.14); }
.shot-card { width: min(100%, 480px); background: var(--sheet); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius-md, 10px); overflow: hidden; box-shadow: 0 16px 36px -12px rgb(0 0 0 / 0.25); }
.shot-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--line); background: var(--canvas); font-size: 12px; color: var(--muted); font-family: var(--font-mono); }
.shot-bar i { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.shot-bar .d1 { background: #ef4444; } .shot-bar .d2 { background: #f59e0b; } .shot-bar .d3 { background: #10b981; }
.shot-bar span { margin-left: 6px; }
.shot-code { margin: 0; padding: 18px 20px; font-family: var(--font-mono); font-size: 13px; line-height: 1.65; overflow: hidden; }
.bottom-dock { display: flex; align-items: flex-end; gap: 20px; width: fit-content; max-width: calc(100vw - 32px); margin: 0 auto 20px; padding: 12px 18px; background: var(--sheet); border-radius: var(--radius-md, 10px); box-shadow: 0 0 0 1px rgb(0 0 0 / 0.08), 0 8px 24px -8px rgb(0 0 0 / 0.12); overflow-x: auto; }
.dock-item { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; flex-shrink: 0; font-size: 11px; color: var(--muted); }
.dock-item select { background: var(--canvas); color: var(--ink); border: 1px solid var(--line); border-radius: var(--radius-sm, 6px); padding: 4px 8px; font-size: 12px; }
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
      <textarea readonly aria-label="源码输入"># API 网关接入指南

使用 'SECRET_ID' 签发请求令牌：

- 默认并发上限：200 req/s
- 响应格式：JSON / Text

> 提示：生产环境请开启 IP 白名单校验。</textarea>
    </section>
    <section class="pane pane-right" aria-label="实时预览区">
      <div class="pane-corner-tools"><button type="button" class="zoom-chip">100%</button></div>
      <article class="preview-content">
        <h1>API 网关接入指南</h1>
        <p>使用 <code>SECRET_ID</code> 签发请求令牌：</p>
        <ul><li>默认并发上限：200 req/s</li><li>响应格式：JSON / Text</li></ul>
        <blockquote>提示：生产环境请开启 IP 白名单校验。</blockquote>
      </article>
    </section>
  </main>
</div>`,
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.split-app { display: grid; grid-template-rows: 52px minmax(0, 1fr); height: 100dvh; }
.top-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-inline: 16px; background: var(--sheet); border-bottom: 1px solid var(--line); }
.mobile-tabs { display: none; }
.split-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); min-height: 0; }
.pane { position: relative; min-width: 0; min-height: 0; overflow: auto; padding: 20px; }
.pane-left { background: var(--canvas); border-right: 1px solid var(--line); }
.pane-left textarea { width: 100%; height: 100%; border: 0; outline: none; resize: none; background: transparent; color: var(--ink); font-family: var(--font-mono); font-size: 14px; line-height: 1.65; }
.pane-right { background: var(--sheet); }
.pane-corner-tools { position: sticky; top: 0; float: right; }
.zoom-chip { padding: 3px 8px; border: 1px solid var(--line); border-radius: 6px; background: var(--canvas); color: var(--muted); font-size: 11px; font-family: var(--font-mono); }
.preview-content { max-width: 52ch; font-size: 14px; line-height: 1.65; }
.preview-content h1 { margin: 0 0 12px; font-size: 22px; }
.preview-content code { padding: 2px 6px; border-radius: 4px; background: var(--canvas); font-family: var(--font-mono); font-size: 12px; color: var(--accent); }
.preview-content blockquote { margin: 14px 0 0; padding: 10px 14px; border-left: 3px solid var(--accent); background: var(--canvas); color: var(--ink-2); font-size: 13px; }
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
    <strong class="rail-brand">Inbox</strong>
    <a href="#" aria-current="page">全部工单 <span>12</span></a>
    <a href="#">待我处理 <span>4</span></a>
    <a href="#">高优先级 <span>2</span></a>
    <a href="#">已解决</a>
    <a href="#">已归档</a>
  </aside>
  <section class="queue" aria-label="队列列表">
    <header class="queue-head"><strong>待处理队列</strong><span>12 条</span></header>
    <ul class="queue-list" role="listbox">
      <li><button type="button" role="option" aria-selected="true"><div class="q-top"><span class="q-dot high"></span><strong>API 密钥白名单校验异常</strong><time>2m</time></div><p>华东节点请求返回 403，需核对签名时间窗…</p></button></li>
      <li><button type="button" role="option" aria-selected="false"><div class="q-top"><span class="q-dot mid"></span><strong>隧道代理 Pro 并发扩容申请</strong><time>14m</time></div><p>企业用户申请临时提升并发上限至 200…</p></button></li>
      <li><button type="button" role="option" aria-selected="false"><div class="q-top"><span class="q-dot"></span><strong>对公转账发票抬头变更</strong><time>1h</time></div><p>已上传最新营业执照扫描件，请协助审核…</p></button></li>
      <li><button type="button" role="option" aria-selected="false"><div class="q-top"><span class="q-dot"></span><strong>Python SDK 异步连接池示例</strong><time>3h</time></div><p>咨询 aiohttp 在高并发下的超时参数建议…</p></button></li>
    </ul>
  </section>
  <main class="detail" aria-label="当前对象详情">
    <header class="detail-head">
      <div>
        <div class="detail-meta"><span class="badge-prio">高优先 · #TK-2048</span><span>2 分钟前 · 企业版</span></div>
        <h1>API 密钥白名单校验异常</h1>
      </div>
      <div class="detail-actions">
        <button type="button" class="btn-ghost">指派</button>
        <button type="button" class="btn-primary">完成处理</button>
      </div>
    </header>
    <div class="detail-body">
      <p>客户在华东集群启用动态白名单后，部分并发请求仍偶发返回 <code>403 Forbidden</code>。经日志核对，客户端本地时钟与服务端相差 42 秒，触发了签名时间窗保护。</p>
      <div class="detail-box"><strong>建议处理方案</strong><p>引导客户端开启 NTP 时钟同步，或在控制台将时间容差调整至 ±120s。</p></div>
      <div class="reply-box">
        <textarea rows="3" placeholder="输入处理结论或内部备注…" aria-label="回复内容"></textarea>
        <div class="reply-foot"><span>支持 Markdown · ⌘Enter 发送</span><button type="button" class="btn-primary">发送回复</button></div>
      </div>
    </div>
  </main>
</div>`,
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.triage-app { display: grid; grid-template-columns: 184px 316px minmax(0, 1fr); height: 100dvh; }
.rail { display: flex; flex-direction: column; gap: 4px; padding: 16px 12px; background: var(--sheet-2); border-right: 1px solid var(--line); }
.rail-brand { padding: 4px 12px 12px; font-size: 14px; }
.rail a { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; border-radius: var(--radius-sm, 6px); color: var(--ink-2); text-decoration: none; font-size: 13px; }
.rail a span { font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
.rail a[aria-current="page"] { background: var(--sheet); color: var(--ink); font-weight: 600; }
.queue { display: flex; flex-direction: column; min-height: 0; border-right: 1px solid var(--line); background: var(--canvas); }
.queue-head { display: flex; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid var(--line); font-size: 13px; font-variant-numeric: tabular-nums; }
.queue-list { list-style: none; margin: 0; padding: 0; overflow-y: auto; }
.queue-list button { display: grid; gap: 4px; width: 100%; padding: 12px 16px; border: 0; border-bottom: 1px solid var(--line); background: transparent; color: var(--ink); text-align: left; cursor: pointer; font-size: 13px; }
.queue-list button[aria-selected="true"] { background: var(--sheet); border-left: 3px solid var(--accent); padding-left: 13px; }
.q-top { display: flex; align-items: center; gap: 6px; }
.q-top strong { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.q-top time { color: var(--muted); font-size: 11px; font-variant-numeric: tabular-nums; }
.q-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); flex-shrink: 0; }
.q-dot.high { background: #ef4444; }
.q-dot.mid { background: #f59e0b; }
.queue-list p { margin: 0; font-size: 12px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.detail { min-width: 0; overflow-y: auto; padding: clamp(24px, 4vw, 40px); background: var(--sheet); }
.detail-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding-bottom: 18px; margin-bottom: 20px; border-bottom: 1px solid var(--line); }
.detail-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; font-size: 12px; color: var(--muted); }
.badge-prio { padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--accent) 12%, transparent); color: var(--accent); font-weight: 500; }
.detail-head h1 { margin: 0; font-size: 22px; letter-spacing: -0.02em; }
.detail-actions { display: flex; gap: 8px; flex-shrink: 0; }
.detail-body { max-width: 60ch; display: grid; gap: 16px; line-height: 1.65; color: var(--ink-2); font-size: 14px; }
.detail-body p { margin: 0; }
.detail-body code { padding: 2px 5px; border-radius: 4px; background: var(--canvas); font-family: var(--font-mono); font-size: 12px; }
.detail-box { padding: 12px 14px; border-radius: var(--radius-sm, 6px); background: var(--canvas); border: 1px solid var(--line); display: grid; gap: 4px; font-size: 13px; }
.reply-box { border: 1px solid var(--line); border-radius: var(--radius-md, 8px); padding: 12px; display: grid; gap: 10px; background: var(--canvas); }
.reply-box textarea { width: 100%; border: 0; outline: none; resize: none; background: transparent; color: var(--ink); font: inherit; font-size: 13px; }
.reply-foot { display: flex; align-items: center; justify-content: space-between; font-size: 12px; color: var(--muted); }
.btn-primary { min-height: 34px; padding: 0 14px; border: 0; border-radius: var(--radius-sm, 6px); background: var(--accent); color: var(--on-accent); font-size: 13px; font-weight: 500; cursor: pointer; }
.btn-ghost { min-height: 34px; padding: 0 12px; border: 1px solid var(--line); border-radius: var(--radius-sm, 6px); background: transparent; color: var(--ink); font-size: 13px; cursor: pointer; }
@media (max-width: 767px) {
  .triage-app { grid-template-columns: minmax(0, 1fr); height: auto; min-height: 100dvh; }
  .rail { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); }
  .rail-brand { display: none; }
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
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
    <svg class="edges" viewBox="0 0 1200 680" preserveAspectRatio="none" aria-hidden="true">
      <path d="M 350 259 C 420 259, 425 199, 495 199" fill="none" stroke="var(--accent)" stroke-width="2.2" />
      <path d="M 705 199 C 775 199, 780 299, 850 299" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4" />
    </svg>
    <div class="node" style="left:140px;top:220px;"><span class="n-tag">Trigger</span><strong>Webhook 接收请求</strong><p>POST /api/v2/dispatch</p></div>
    <div class="node active" style="left:495px;top:160px;"><span class="n-tag">Router</span><strong>节点智能调度</strong><p>延迟 &lt; 18ms · 华东集群</p></div>
    <div class="node" style="left:850px;top:260px;"><span class="n-tag">Output</span><strong>回调与日志归档</strong><p>状态 200 OK · 写入队列</p></div>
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
.infinite-surface { position: absolute; inset: 0; background-image: radial-gradient(var(--line) 1.2px, transparent 1.2px); background-size: 22px 22px; }
.edges { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.node { position: absolute; width: 210px; padding: 12px 14px; border: 1px solid var(--line); border-radius: var(--radius-md, 10px); background: var(--sheet); box-shadow: 0 8px 24px -10px rgb(0 0 0 / 0.12); display: grid; gap: 4px; font-size: 13px; }
.node.active { border-color: var(--accent); box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 20%, transparent), 0 12px 28px -10px rgb(0 0 0 / 0.16); }
.n-tag { font-size: 10px; font-family: var(--font-mono); color: var(--accent); text-transform: uppercase; letter-spacing: 0.04em; }
.node p { margin: 0; font-size: 11px; color: var(--muted); font-family: var(--font-mono); }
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
      <p class="band-meta">工程手记 · 2026-12</p>
      <h1>为什么 16.6ms 帧预算决定交互是否跟手</h1>
      <p>当指针按下、列表拖拽或弹窗展开时，浏览器只有 16.6ms（120Hz 下仅 8.3ms）完成输入采样、样式重算与合成提交。把行宽收敛在 38em–44em 之间，先用清晰段落建立阅读节奏，再进入深色交互图解。</p>
    </div>
  </section>
  <section class="band band-dark" aria-label="帧预算时间轴图解">
    <div class="band-stage">
      <div class="stage-head-row">
        <h2>单帧管线分配（60Hz / 16.67ms）</h2>
        <span class="stage-stat">合成器线程提交 · 0.9ms</span>
      </div>
      <div class="stage-anchor">
        <svg viewBox="0 0 760 200" class="frame-svg" role="img" aria-label="渲染帧时间分配图">
          <line x1="28" y1="36" x2="732" y2="36" stroke="currentColor" stroke-opacity="0.16"/>
          <line x1="28" y1="164" x2="732" y2="164" stroke="currentColor" stroke-opacity="0.16"/>
          <line x1="650" y1="24" x2="650" y2="176" stroke="#f59e0b" stroke-dasharray="4 4"/>
          <text x="656" y="34" fill="#f59e0b" font-size="11" font-family="monospace">16.6ms 截止线</text>
          <rect x="28" y="64" width="110" height="34" rx="4" fill="var(--accent)" fill-opacity="0.9"/>
          <text x="40" y="85" fill="var(--on-accent)" font-size="12">Input · 1.8ms</text>
          <rect x="144" y="64" width="168" height="34" rx="4" fill="currentColor" fill-opacity="0.16"/>
          <text x="156" y="85" fill="currentColor" font-size="12">Script · 3.4ms</text>
          <rect x="318" y="64" width="136" height="34" rx="4" fill="currentColor" fill-opacity="0.12"/>
          <text x="330" y="85" fill="currentColor" font-size="12">Layout · 2.6ms</text>
          <rect x="460" y="64" width="118" height="34" rx="4" fill="currentColor" fill-opacity="0.22"/>
          <text x="472" y="85" fill="currentColor" font-size="12">Composite · 2.1ms</text>
          <text x="28" y="136" fill="currentColor" fill-opacity="0.6" font-size="12" font-family="monospace">仅修改 transform 与 opacity 可跳过 Layout 与 Paint，把主线程占用压回 4ms 内。</text>
        </svg>
      </div>
    </div>
  </section>
  <footer class="band band-light">
    <div class="measure"><p class="band-foot">上一节：合成层与 GPU 纹理上传 · 下一节：prefers-reduced-motion 降级策略</p></div>
  </footer>
</main>`,
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.band { width: 100%; box-sizing: border-box; padding-block: clamp(44px, 6vw, 84px); padding-inline: clamp(16px, 4vw, 40px); }
.band-light { background: var(--canvas); color: var(--ink); }
.band-dark { background: var(--stage); color: var(--on-stage); }
.measure { max-width: 44em; margin-inline: auto; line-height: 1.68; }
.band-meta { margin: 0 0 10px; font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.measure h1 { margin: 0 0 16px; font-size: clamp(28px, 4.2vw, 44px); line-height: 1.1; letter-spacing: -0.03em; }
.measure p { margin: 0; color: var(--ink-2); }
.band-stage { max-width: 960px; margin-inline: auto; }
.stage-head-row { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; }
.stage-head-row h2 { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: -0.015em; }
.stage-stat { font-size: 12px; opacity: 0.72; font-family: var(--font-mono); }
.stage-anchor { margin-top: 20px; padding: 12px 16px; border-radius: var(--radius-md, 8px); background: var(--stage-2); box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1); }
.frame-svg { display: block; width: 100%; height: auto; }
.band-foot { font-size: 13px; color: var(--muted); }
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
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
    <div class="top-left">
      <strong>API 网关 · cn-east-1</strong>
      <span class="status-dot"><i class="dot ok"></i>健康 · P95 184ms</span>
    </div>
    <div class="top-actions">
      <div class="range-tabs" role="tablist" aria-label="时间窗">
        <button type="button" role="tab" aria-selected="true">24h</button>
        <button type="button" role="tab" aria-selected="false">7d</button>
        <button type="button" role="tab" aria-selected="false">30d</button>
      </div>
      <button type="button" class="ghost-action">导出快照</button>
    </div>
  </header>
  <section class="metric-strip" aria-label="核心摘要指标">
    <div class="metric-item"><span class="m-label">总请求</span><strong class="m-val">106,399</strong><span class="m-delta">-17.0%</span></div>
    <div class="metric-item"><span class="m-label">可用率</span><strong class="m-val">99.42%</strong><span class="m-delta">+0.1pp</span></div>
    <div class="metric-item"><span class="m-label">5xx 异常</span><strong class="m-val">64</strong><span class="m-delta">-12</span></div>
  </section>
  <main class="cockpit-grid">
    <section class="trend-stage" aria-label="主趋势舞台">
      <header class="stage-head"><h2>请求量分布（24h）</h2><span>15:00 峰值 6,420 req/h</span></header>
      <div class="trend-card">
        <svg class="trend-svg" viewBox="0 0 640 220" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cpArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="currentColor" stop-opacity="0.14"/>
              <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <g class="cp-grid">
            <line x1="0" y1="36" x2="640" y2="36"/><line x1="0" y1="90" x2="640" y2="90"/><line x1="0" y1="144" x2="640" y2="144"/><line x1="0" y1="196" x2="640" y2="196"/>
          </g>
          <path d="M8,184 L58,188 L112,186 L168,162 L224,112 L278,128 L334,84 L392,52 L446,44 L504,76 L562,118 L632,148 L632,196 L8,196 Z" fill="url(#cpArea)"/>
          <path d="M8,184 L58,188 L112,186 L168,162 L224,112 L278,128 L334,84 L392,52 L446,44 L504,76 L562,118 L632,148" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
          <line x1="446" y1="24" x2="446" y2="196" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="3 3"/>
          <circle cx="446" cy="44" r="4" fill="var(--sheet)" stroke="currentColor" stroke-width="2.2"/>
        </svg>
        <div class="trend-axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:59</span></div>
      </div>
    </section>
    <aside class="stream-col" aria-label="Top 5 与通道健康">
      <header class="stage-head"><h2>边缘节点 Top 5</h2><button type="button" class="link-btn">抽屉详情 →</button></header>
      <ul class="stream-list">
        <li><span class="ch-name"><i class="dot ok"></i>华东 · 上海</span><span class="num">31.9k · 30%</span></li>
        <li><span class="ch-name"><i class="dot ok"></i>华南 · 广州</span><span class="num">18.1k · 17%</span></li>
        <li><span class="ch-name"><i class="dot ok"></i>华北 · 北京</span><span class="num">13.8k · 13%</span></li>
        <li><span class="ch-name"><i class="dot warn"></i>亚太 · 新加坡</span><span class="num">11.7k · 11%</span></li>
        <li><span class="ch-name"><i class="dot ok"></i>美西 · 硅谷</span><span class="num">8.4k · 8%</span></li>
      </ul>
    </aside>
  </main>
</div>`,
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.cockpit-app { max-width: 1200px; margin-inline: auto; padding: 0 clamp(16px, 4vw, 32px) 48px; }
.cockpit-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 56px; border-bottom: 1px solid var(--line); }
.top-left { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
.status-dot { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.top-actions { display: flex; align-items: center; gap: 12px; }
.range-tabs { display: flex; gap: 4px; flex-shrink: 0; }
.range-tabs button { height: 30px; padding: 0 10px; border: 0; border-radius: var(--radius-sm, 6px); background: transparent; color: var(--muted); cursor: pointer; font-size: 13px; }
.range-tabs button[aria-selected="true"] { background: var(--sheet); color: var(--ink); box-shadow: 0 0 0 1px rgb(22 22 24 / 0.08); }
.ghost-action { height: 30px; padding: 0 10px; border: 0; border-radius: var(--radius-sm, 6px); background: transparent; color: var(--ink-2); font-size: 12px; cursor: pointer; box-shadow: 0 0 0 1px rgb(22 22 24 / 0.08); }
.metric-strip { display: flex; flex-wrap: wrap; gap: 12px 32px; padding-block: 14px; border-bottom: 1px solid var(--line); }
.metric-item { display: inline-flex; align-items: baseline; gap: 8px; }
.m-label { font-size: 12px; color: var(--muted); }
.m-val { font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; }
.m-delta { font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.cockpit-grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: 32px; padding-top: 24px; align-items: start; }
.trend-stage, .stream-col { min-width: 0; }
.stage-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 12px; }
.stage-head h2 { margin: 0; font-size: 15px; font-weight: 600; }
.stage-head span, .link-btn { font-size: 12px; color: var(--muted); border: 0; background: transparent; padding: 0; cursor: pointer; }
.trend-card { padding: 16px 18px 12px; background: var(--sheet); border-radius: var(--radius-md, 8px); box-shadow: 0 0 0 1px rgb(22 22 24 / 0.06); color: var(--accent); }
.trend-svg { display: block; width: 100%; height: 220px; }
.cp-grid line { stroke: var(--line); stroke-width: 1; }
.trend-axis { display: flex; justify-content: space-between; margin-top: 6px; font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
.stream-list { list-style: none; margin: 0; padding: 0; border-top: 1px dashed var(--line); }
.stream-list li { display: flex; justify-content: space-between; align-items: center; padding-block: 11px; border-bottom: 1px dashed var(--line); font-size: 13px; }
.ch-name { display: inline-flex; align-items: center; gap: 8px; }
.dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
.dot.ok { background: #10b981; }
.dot.warn { background: #f59e0b; }
.stream-list .num { color: var(--muted); font-family: var(--font-mono); font-size: 12px; font-variant-numeric: tabular-nums; }
@media (max-width: 767px) {
  .cockpit-top { flex-wrap: wrap; padding-block: 10px; }
  .ghost-action { display: none; }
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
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
    <article class="tier-card">
      <div class="tier-top"><h2>Starter</h2><span class="tier-badge">个人试用</span></div>
      <p class="tier-price">¥0<span>/月</span></p>
      <p class="tier-desc">个人开发与轻量 API 调试</p>
      <a href="#" class="tier-btn">免费开始</a>
      <ul class="tier-list"><li>✓ 每日 1,000 次调用</li><li>✓ 2 个并发通道</li><li>✓ 基础 7 天日志</li></ul>
    </article>
    <article class="tier-card featured">
      <div class="tier-top"><h2>Pro 专业版</h2><span class="tier-badge hot">推荐</span></div>
      <p class="tier-price">¥128<span>/月</span></p>
      <p class="tier-desc">生产级业务与高频稳定采集</p>
      <a href="#" class="tier-btn primary">立即开通</a>
      <ul class="tier-list"><li>✓ 每日 100,000 次调用</li><li>✓ 50 个高并发通道</li><li>✓ 90 天审计与告警</li></ul>
    </article>
    <article class="tier-card">
      <div class="tier-top"><h2>Enterprise</h2><span class="tier-badge">企业定制</span></div>
      <p class="tier-price">定制</p>
      <p class="tier-desc">专属 SLA、独享资源池与合规支持</p>
      <a href="#" class="tier-btn">联系顾问</a>
      <ul class="tier-list"><li>✓ 无限并发与独享池</li><li>✓ SAML SSO 与子账号</li><li>✓ 7×24 专属技术群</li></ul>
    </article>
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
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.pricing-shell { max-width: 1120px; margin: 0 auto; padding: clamp(24px, 5vw, 48px) 16px; display: grid; gap: 28px; }
.pricing-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; }
.pricing-head h1 { margin: 0 0 6px; font-size: clamp(28px, 4vw, 40px); letter-spacing: -0.02em; }
.pricing-head p { margin: 0; color: var(--muted); font-size: 15px; }
.billing-switch { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: var(--sheet); border: 1px solid var(--line); font-size: 13px; cursor: pointer; }
.tier-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; background: var(--sheet); }
.tier-card { padding: 24px; display: grid; gap: 12px; align-content: start; border-right: 1px solid var(--line); }
.tier-card:last-child { border-right: 0; }
.tier-card.featured { background: var(--canvas); }
.tier-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.tier-badge { padding: 2px 8px; border-radius: 999px; border: 1px solid var(--line); font-size: 11px; color: var(--muted); }
.tier-badge.hot { background: var(--accent); color: var(--on-accent); border-color: transparent; }
.tier-list { list-style: none; margin: 4px 0 0; padding: 12px 0 0; border-top: 1px solid var(--line); display: grid; gap: 8px; font-size: 13px; color: var(--ink-2); }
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
    <div class="docs-brand"><strong>Docs</strong><span>API v2.4</span></div>
    <div class="docs-actions"><button type="button" class="search-trigger">搜索文档、接口或错误码… <kbd>⌘K</kbd></button><button type="button" class="theme-btn" aria-label="切换主题">◐</button></div>
  </header>
  <div class="docs-grid">
    <aside class="docs-nav" aria-label="文档目录">
      <p class="nav-group">快速入门</p>
      <a href="#" aria-current="page">Quickstart</a>
      <a href="#">密钥鉴权</a>
      <a href="#">SDK 与 CLI</a>
      <p class="nav-group" style="margin-top:12px;">API 参考</p>
      <a href="#">获取代理列表</a>
      <a href="#">IP 白名单管理</a>
      <a href="#">错误码表</a>
    </aside>
    <article class="docs-article">
      <p class="docs-crumb">快速入门 / Quickstart</p>
      <h1>Quickstart</h1>
      <p class="docs-lead">安装官方 SDK 并配置密钥令牌，两分钟内发起你的第一次高并发代理请求。</p>
      <div class="docs-callout"><strong>开发提示</strong><span>建议在服务端环境变量中注入 <code>SECRET_ID</code> 与 <code>SECRET_KEY</code>，避免明文写入客户端代码。</span></div>
      <div class="docs-code-card">
        <div class="code-tabs"><span class="active">Python</span><span>cURL</span><span>Node.js</span><button type="button">复制</button></div>
        <pre class="docs-code"><code>import requests

resp = requests.get(
    "https://dps.kdlapi.com/api/getdps/",
    params={"secret_id": "o9097...", "num": 5, "format": "json"}
)
print(resp.json())</code></pre>
      </div>
      <table class="docs-table">
        <thead><tr><th>参数名</th><th>类型</th><th>说明</th></tr></thead>
        <tbody>
          <tr><td><code>secret_id</code></td><td>string</td><td>订单唯一密钥标识（必填）</td></tr>
          <tr><td><code>num</code></td><td>integer</td><td>单次提取 IP 数量（1–200）</td></tr>
        </tbody>
      </table>
      <div class="docs-pager"><a href="#">← 产品概览</a><a href="#">密钥鉴权 →</a></div>
    </article>
    <aside class="docs-toc" aria-label="本页目录">
      <p class="toc-title">本页目录</p>
      <a href="#" class="active">安装与配置</a>
      <a href="#">发起请求</a>
      <a href="#">请求参数表</a>
      <a href="#">下一步</a>
    </aside>
  </div>
</div>`,
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.docs-top { position: sticky; top: 0; z-index: 10; height: 56px; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; background: var(--canvas); border-bottom: 1px solid var(--line); }
.docs-brand { display: flex; align-items: baseline; gap: 8px; font-size: 15px; }
.docs-brand span { padding: 1px 7px; border-radius: 999px; background: var(--sheet); border: 1px solid var(--line); font-size: 11px; color: var(--muted); }
.docs-actions { display: flex; align-items: center; gap: 10px; }
.search-trigger { display: inline-flex; align-items: center; gap: 16px; height: 34px; padding: 0 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--sheet); color: var(--muted); font-size: 13px; cursor: pointer; }
.search-trigger kbd { font-family: var(--font-mono); font-size: 11px; }
.theme-btn { width: 34px; height: 34px; border: 1px solid var(--line); border-radius: 8px; background: transparent; color: var(--ink); cursor: pointer; }
.docs-grid { max-width: 1360px; margin: 0 auto; display: grid; grid-template-columns: 220px minmax(0, 1fr) 200px; gap: 32px; padding: 24px 24px 48px; align-items: start; }
.docs-nav, .docs-toc { position: sticky; top: 76px; display: grid; gap: 4px; font-size: 13px; }
.nav-group, .toc-title { margin: 0 0 6px; font-size: 12px; font-weight: 600; color: var(--ink); }
.docs-nav a, .docs-toc a { padding: 5px 10px; border-left: 2px solid transparent; color: var(--muted); text-decoration: none; }
.docs-nav a[aria-current="page"], .docs-toc a.active { color: var(--accent); border-left-color: var(--accent); font-weight: 500; }
.docs-article { min-width: 0; max-width: 720px; }
.docs-crumb { margin: 0 0 8px; font-size: 12px; color: var(--muted); }
.docs-article h1 { margin: 0 0 10px; font-size: 30px; letter-spacing: -0.02em; }
.docs-lead { margin: 0 0 18px; font-size: 15px; line-height: 1.6; color: var(--muted); }
.docs-callout { margin: 0 0 20px; padding: 12px 14px; border-left: 3px solid var(--accent); border-radius: 0 8px 8px 0; background: color-mix(in srgb, var(--accent) 8%, var(--sheet)); display: grid; gap: 4px; font-size: 13px; }
.docs-callout code { font-family: var(--font-mono); font-size: 12px; }
.docs-code-card { margin: 0 0 22px; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; background: var(--sheet); }
.code-tabs { display: flex; align-items: center; gap: 14px; padding: 8px 14px; border-bottom: 1px solid var(--line); background: var(--canvas); font-size: 12px; color: var(--muted); }
.code-tabs span.active { color: var(--accent); font-weight: 600; }
.code-tabs button { margin-left: auto; border: 1px solid var(--line); border-radius: 4px; background: var(--sheet); color: var(--ink); font-size: 11px; padding: 2px 8px; cursor: pointer; }
.docs-code { margin: 0; padding: 14px 16px; overflow-x: auto; font-family: var(--font-mono); font-size: 12.5px; line-height: 1.6; }
.docs-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px; }
.docs-table th, .docs-table td { padding: 9px 10px; border-bottom: 1px solid var(--line); text-align: left; }
.docs-table th { color: var(--muted); font-weight: 500; }
.docs-table code { font-family: var(--font-mono); font-size: 12px; color: var(--accent); }
.docs-pager { display: flex; justify-content: space-between; padding-top: 18px; border-top: 1px solid var(--line); font-size: 13px; }
.docs-pager a { color: var(--accent); text-decoration: none; }
@media (max-width: 767px) {
  .docs-grid { grid-template-columns: minmax(0, 1fr); padding: 18px 16px 48px; }
  .docs-nav, .docs-toc { display: none; }
}`,
  },
  {
    id: 'product--cloud-console-workspace',
    shortName: '云控制台',
    shortEn: 'Cloud Console',
    name: '云服务控制台工作区',
    docPath: '/md/layouts/product--cloud-console-workspace.md',
    fit: '多产品线云控制台、API 代理与节点会员中心、密钥/Agent 权限后台',
    html: `<div class="console-shell">
  <header class="console-top">
    <div class="console-top-l">
      <strong class="console-logo"><span class="logo-dot"></span>Cloud Console</strong>
      <nav class="console-domains" aria-label="全局产品域">
        <a href="#" aria-current="page">实例与配额</a>
        <a href="#">隧道代理</a>
        <a href="#">Agent 授权</a>
        <a href="#">用量账单</a>
      </nav>
    </div>
    <div class="console-top-r">
      <a href="#">接入文档</a>
      <a href="#">工单</a>
      <span class="user-id">dev@acme.io</span>
    </div>
  </header>
  <div class="console-body">
    <aside class="console-side" aria-label="模块导航">
      <p class="side-title">资源与账务</p>
      <a href="#" aria-current="page">额度与实例</a>
      <a href="#">密钥与白名单</a>
      <a href="#">Agent 凭证</a>
      <a href="#">调用明细</a>
      <a href="#">订单与发票</a>
    </aside>
    <main class="console-main">
      <div class="console-grid">
        <section class="console-primary">
          <div class="uc-summary">
            <div class="uc-sum-item">
              <span>可用余额</span>
              <div class="uc-sum-val"><strong>¥ 1,280.00</strong><button type="button" class="btn-mini">充值</button></div>
            </div>
            <div class="uc-sum-item"><span>运行实例</span><strong>4</strong></div>
            <div class="uc-sum-item"><span>今日调用</span><strong>42,180</strong></div>
          </div>

          <section class="uc-section">
            <div class="uc-sec-head">
              <h2>今日调用趋势（24h）</h2>
              <span class="chart-legend">成功率 99.4% · 峰值 4,820/h</span>
            </div>
            <div class="uc-chart-box">
              <svg viewBox="0 0 640 132" class="uc-chart" role="img" aria-label="24小时调用趋势图">
                <defs>
                  <linearGradient id="ucArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="currentColor" stop-opacity="0.14"/>
                    <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <g class="grid-lines">
                  <line x1="0" y1="20" x2="640" y2="20"/>
                  <line x1="0" y1="54" x2="640" y2="54"/>
                  <line x1="0" y1="88" x2="640" y2="88"/>
                  <line x1="0" y1="118" x2="640" y2="118"/>
                </g>
                <path d="M 10 106 L 65 110 L 120 104 L 175 82 L 230 56 L 285 62 L 340 46 L 395 32 L 450 28 L 505 48 L 560 68 L 628 84 L 628 118 L 10 118 Z" fill="url(#ucArea)"/>
                <path d="M 10 106 L 65 110 L 120 104 L 175 82 L 230 56 L 285 62 L 340 46 L 395 32 L 450 28 L 505 48 L 560 68 L 628 84" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                <line x1="450" y1="14" x2="450" y2="118" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3 3"/>
                <circle cx="450" cy="28" r="3.5" fill="var(--sheet)" stroke="currentColor" stroke-width="2.2"/>
              </svg>
              <div class="chart-x"><span>00:00</span><span>06:00</span><span>12:00</span><span>16:00</span><span>23:00</span></div>
            </div>
          </section>

          <section class="uc-section">
            <div class="uc-sec-head"><h2>我的实例</h2><a href="#">新建实例</a></div>
            <div class="uc-table-wrap">
              <table class="uc-table">
                <thead><tr><th>实例名称</th><th>鉴权密钥</th><th>状态</th><th>到期时间</th><th>操作</th></tr></thead>
                <tbody>
                  <tr><td>隧道代理 Pro</td><td><code>tps_9097...526</code></td><td><span class="st-dot ok">运行中</span></td><td>2027-01-12</td><td><a href="#">管理</a></td></tr>
                  <tr><td>私密代理专业版</td><td><code>dps_8842...109</code></td><td><span class="st-dot warn">即将到期</span></td><td>明天到期</td><td><a href="#">续费</a></td></tr>
                  <tr><td>Agent 凭证授权</td><td><code>agt_3c18...a4f</code></td><td><span class="st-dot">已启用</span></td><td>长期有效</td><td><a href="#">配置</a></td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </section>
        <aside class="console-aside" aria-label="安全与公告">
          <div class="aside-sec">
            <div class="uc-sec-head"><h2>安全与白名单</h2><span class="aside-meta">个人实名</span></div>
            <p class="uc-alert">建议开启 IP 白名单与密钥轮换，避免未授权流量消耗。</p>
            <div class="uc-kv"><span>API 白名单</span><strong>12 / 50 IP</strong></div>
            <div class="uc-kv"><span>上次密钥轮换</span><strong>14 天前</strong></div>
          </div>
          <div class="aside-sec">
            <div class="uc-sec-head"><h2>快速接入</h2><a href="#">全部文档</a></div>
            <div class="support-links">
              <a href="#">API 鉴权快速接入 →</a>
              <a href="#">CLI 与 Agent 授权 →</a>
              <a href="#">对公转账与发票 →</a>
            </div>
          </div>
          <div class="aside-sec">
            <div class="uc-sec-head"><h2>变更公告</h2><a href="#">历史</a></div>
            <ul class="uc-notice">
              <li><span>华东节点集群维护窗口公告</span><time>12-12</time></li>
              <li><span>CLI 与 Agent 授权已上线</span><time>12-08</time></li>
              <li><span>隧道代理 Pro 支持按量扩容</span><time>11-29</time></li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  </div>
</div>`,
    css: `*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; overflow-x: clip; background: var(--canvas); color: var(--ink); font-family: var(--font-body); }
.console-shell { min-height: 100dvh; display: flex; flex-direction: column; }
.console-top { height: 50px; padding: 0 20px; background: var(--stage); color: var(--on-stage); display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.console-top-l, .console-top-r { display: flex; align-items: center; gap: 18px; }
.console-logo { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; white-space: nowrap; }
.logo-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
.console-domains { display: flex; gap: 16px; }
.console-top a { color: inherit; opacity: 0.72; text-decoration: none; font-size: 13px; white-space: nowrap; }
.console-top a[aria-current="page"], .console-top a:hover { opacity: 1; font-weight: 500; }
.user-id { font-size: 12px; opacity: 0.78; font-family: var(--font-mono); white-space: nowrap; }
.console-body { flex: 1; display: grid; grid-template-columns: 188px minmax(0, 1fr); }
.console-side { background: var(--sheet); border-right: 1px solid var(--line); padding: 16px 0; display: flex; flex-direction: column; }
.side-title { margin: 0 0 8px; padding: 0 20px; font-size: 12px; color: var(--muted); font-weight: 500; }
.console-side a { height: 38px; padding: 0 20px; display: flex; align-items: center; font-size: 13px; color: var(--ink-2); text-decoration: none; }
.console-side a[aria-current="page"] { color: var(--accent); background: color-mix(in srgb, var(--accent) 8%, transparent); font-weight: 500; border-right: 2px solid var(--accent); }
.console-main { padding: 20px 24px; min-width: 0; }
.console-grid { display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 28px; align-items: start; }
.console-primary, .console-aside { display: flex; flex-direction: column; gap: 24px; min-width: 0; }
.uc-summary { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 36px; padding-bottom: 16px; border-bottom: 1px solid var(--line); }
.uc-sum-item { display: flex; flex-direction: column; gap: 4px; }
.uc-sum-item span { font-size: 12px; color: var(--muted); }
.uc-sum-item strong { font-size: 20px; font-weight: 600; font-variant-numeric: tabular-nums; }
.uc-sum-val { display: flex; align-items: center; gap: 10px; }
.btn-mini { padding: 3px 10px; border: 0; border-radius: var(--radius-sm, 4px); background: var(--accent); color: var(--on-accent); font-size: 12px; cursor: pointer; }
.uc-sec-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 10px; gap: 8px; }
.uc-sec-head h2 { margin: 0; font-size: 14px; font-weight: 600; }
.uc-sec-head a { font-size: 12px; color: var(--accent); text-decoration: none; }
.chart-legend, .aside-meta { font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.uc-chart-box { padding: 14px 16px 10px; background: var(--sheet); border-radius: var(--radius-sm, 6px); color: var(--accent); }
.uc-chart { width: 100%; height: 124px; display: block; }
.grid-lines line { stroke: var(--line); stroke-width: 1; }
.chart-x { display: flex; justify-content: space-between; margin-top: 4px; font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
.uc-table-wrap { overflow-x: auto; background: var(--sheet); border-radius: var(--radius-sm, 6px); }
.uc-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.uc-table th, .uc-table td { padding: 10px 12px; border-bottom: 1px solid var(--line); text-align: left; white-space: nowrap; }
.uc-table tr:last-child td { border-bottom: 0; }
.uc-table th { color: var(--muted); font-weight: 500; font-size: 12px; }
.uc-table code { font-family: var(--font-mono); font-size: 12px; color: var(--ink-2); }
.uc-table td a { color: var(--accent); text-decoration: none; }
.st-dot { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--ink-2); }
.st-dot::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--muted); }
.st-dot.ok { color: #059669; }
.st-dot.ok::before { background: #10b981; }
.st-dot.warn { color: #d97706; }
.st-dot.warn::before { background: #f59e0b; }
.aside-sec { padding-bottom: 18px; border-bottom: 1px solid var(--line); }
.aside-sec:last-child { border-bottom: 0; }
.uc-alert { margin: 0 0 12px; padding: 8px 10px; border-radius: 0; border-left: 2px solid #ef4444; background: color-mix(in srgb, #ef4444 8%, var(--sheet)); font-size: 12px; line-height: 1.5; color: var(--ink-2); }
.uc-kv { display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--muted); padding: 4px 0; }
.uc-kv strong { color: var(--ink); font-variant-numeric: tabular-nums; }
.support-links { display: grid; gap: 6px; }
.support-links a { padding: 6px 0; color: var(--ink-2); font-size: 12px; text-decoration: none; border-bottom: 1px dashed var(--line); }
.support-links a:last-child { border-bottom: 0; }
.uc-notice { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; font-size: 12px; color: var(--muted); }
.uc-notice li { display: flex; justify-content: space-between; gap: 8px; }
.uc-notice span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ink-2); }
.uc-notice time { flex-shrink: 0; font-variant-numeric: tabular-nums; }
@media (max-width: 767px) {
  .console-domains, .user-id { display: none; }
  .console-body { grid-template-columns: minmax(0, 1fr); }
  .console-side { flex-direction: row; overflow-x: auto; padding: 8px 12px; border-right: 0; border-bottom: 1px solid var(--line); }
  .side-title { display: none; }
  .console-side a { height: 36px; padding: 0 12px; flex-shrink: 0; border-right: 0; }
  .console-main { padding: 16px; }
  .console-grid { grid-template-columns: minmax(0, 1fr); }
}`,
  },
  {
    id: 'product--agent-task-workspace',
    shortName: '智能体工作台',
    shortEn: 'Agent Workspace',
    name: '智能体任务工作台',
    docPath: '/md/layouts/product--agent-task-workspace.md',
    fit: 'AI 办公智能体工作台、多轮对话 + Artifact 实时预览、带扩展市场与知识库的 Copilot 应用',
    html: `<div class="agent-shell">
  <aside class="agent-rail" aria-label="任务导航">
    <div class="rail-head">
      <strong class="rail-brand"><span class="brand-mark"></span>AgentDesk</strong>
      <button type="button" class="icon-btn" aria-label="折叠侧栏">◧</button>
    </div>
    <nav class="rail-nav">
      <a href="#" class="rail-item active">新建任务</a>
      <a href="#" class="rail-item">知识库</a>
      <a href="#" class="rail-item">技能 · 连接器</a>
    </nav>
    <div class="rail-recent">
      <p class="rail-label">最近任务</p>
      <a href="#" class="thread-link active"><span>Q4 营收复盘与图表生成</span><time>Oct 23</time></a>
      <a href="#" class="thread-link"><span>接口异常日志自动分诊</span><time>Oct 22</time></a>
      <a href="#" class="thread-link"><span>产品发布页多端适配</span><time>Oct 21</time></a>
    </div>
    <footer class="rail-foot">
      <span class="acct-name">dev@workspace.ai</span>
      <span class="acct-badge">Pro</span>
    </footer>
  </aside>

  <main class="agent-stage">
    <header class="stage-bar">
      <div class="stage-title">
        <h2>Q4 营收复盘与图表生成</h2>
        <span class="mode-pill">Work</span>
      </div>
      <div class="stage-actions">
        <button type="button" class="btn-ghost">检索对话</button>
        <button type="button" class="btn-ghost">预览面板</button>
      </div>
    </header>

    <div class="stage-stream">
      <div class="msg-user">整理华东与华南区 Q4 订单数据，输出结构化结论并生成可交互看板预览。</div>
      <article class="msg-ai">
        <details class="think-box">
          <summary>已完成推理与数据核验（3.2s）</summary>
          <p>已校验 12,480 条订单记录，剔除测试单 42 笔并按周聚合环比增速。</p>
        </details>
        <div class="ai-body">
          <p>已完成 Q4 区域营收核对，核心结论如下：</p>
          <ul>
            <li><strong>华东区</strong>：环比增长 18.4%，高客单企业版续费贡献主要增量；</li>
            <li><strong>华南区</strong>：环比增长 11.2%，渠道自助开通转化率提升至 24.6%。</li>
          </ul>
        </div>
        <div class="ai-meta"><span>0.45 credits</span><span>·</span><span>Fast Model</span></div>
      </article>
    </div>

    <form class="dock-composer">
      <textarea rows="2" placeholder="继续追问，输入 @ 引用文件，或 / 调用技能..." aria-label="任务输入"></textarea>
      <div class="composer-bar">
        <div class="composer-left">
          <button type="button" class="btn-mini">+ 上下文</button>
          <button type="button" class="btn-mini">技能</button>
        </div>
        <div class="composer-right">
          <span class="model-tag">Fast 0.15x</span>
          <button type="submit" class="send-circle" aria-label="发送">↑</button>
        </div>
      </div>
    </form>
  </main>

  <aside class="artifact-drawer" aria-label="产物预览抽屉">
    <header class="drawer-bar">
      <span class="drawer-url">preview://q4-revenue-board</span>
      <button type="button" class="btn-mini">刷新</button>
    </header>
    <div class="drawer-card">
      <span class="drawer-kicker">LIVE ARTIFACT</span>
      <h3>Q4 区域营收对比看板</h3>
      <div class="drawer-metrics">
        <div><span>华东区</span><strong>+18.4%</strong></div>
        <div><span>华南区</span><strong>+11.2%</strong></div>
      </div>
    </div>
  </aside>
</div>`,
    css: `.agent-shell { min-height: 100%; display: grid; grid-template-columns: 260px minmax(0, 1fr) 300px; background: var(--canvas); color: var(--ink); }
.agent-rail { background: var(--sheet); border-right: 1px solid var(--line); display: flex; flex-direction: column; padding: 12px; gap: 12px; }
.rail-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px; }
.rail-brand { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; }
.brand-mark { width: 10px; height: 10px; border-radius: 999px; background: var(--accent); }
.icon-btn { width: 30px; height: 30px; border: 1px solid var(--line); border-radius: var(--radius-sm, 6px); background: transparent; color: var(--muted); cursor: pointer; }
.rail-nav { display: grid; gap: 4px; }
.rail-item { padding: 8px 10px; border-radius: var(--radius-sm, 6px); font-size: 13px; font-weight: 500; color: var(--ink-2); text-decoration: none; }
.rail-item.active { background: color-mix(in srgb, var(--ink) 6%, transparent); color: var(--ink); }
.rail-recent { flex: 1; display: grid; align-content: start; gap: 4px; padding-top: 8px; border-top: 1px solid var(--line); }
.rail-label { margin: 0 0 4px; padding: 0 8px; font-size: 11px; color: var(--muted); }
.thread-link { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 8px; border-radius: var(--radius-sm, 6px); font-size: 13px; color: var(--ink-2); text-decoration: none; }
.thread-link span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.thread-link time { font-size: 11px; color: var(--muted); flex-shrink: 0; font-variant-numeric: tabular-nums; }
.thread-link.active { background: color-mix(in srgb, var(--ink) 5%, transparent); color: var(--ink); font-weight: 500; }
.rail-foot { display: flex; align-items: center; justify-content: space-between; padding-top: 10px; border-top: 1px solid var(--line); font-size: 12px; }
.acct-name { color: var(--ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.acct-badge { padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--accent); font-size: 11px; font-weight: 600; }
.agent-stage { display: flex; flex-direction: column; min-width: 0; }
.stage-bar { height: 48px; padding: 0 20px; border-bottom: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.stage-title { display: flex; align-items: center; gap: 10px; min-width: 0; }
.stage-title h2 { margin: 0; font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mode-pill { padding: 2px 10px; border-radius: 999px; border: 1px solid var(--line); font-size: 11px; color: var(--muted); }
.stage-actions { display: flex; gap: 8px; }
.btn-ghost, .btn-mini { padding: 5px 10px; border: 1px solid var(--line); border-radius: 999px; background: transparent; color: var(--ink-2); font-size: 12px; cursor: pointer; }
.stage-stream { flex: 1; padding: 20px 24px; display: grid; align-content: start; gap: 18px; max-width: 44em; width: 100%; margin: 0 auto; }
.msg-user { justify-self: end; max-width: 82%; padding: 10px 14px; border-radius: var(--radius-md, 12px); background: var(--sheet); border: 1px solid var(--line); font-size: 14px; line-height: 1.5; }
.msg-ai { display: grid; gap: 10px; font-size: 14px; line-height: 1.6; }
.think-box { font-size: 12px; color: var(--muted); }
.think-box summary { cursor: pointer; font-weight: 500; }
.think-box p { margin: 6px 0 0; padding-left: 10px; border-left: 2px solid var(--line); }
.ai-body p { margin: 0 0 8px; }
.ai-body ul { margin: 0; padding-left: 18px; display: grid; gap: 4px; }
.ai-meta { display: flex; gap: 6px; font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
.dock-composer { margin: 0 20px 16px; padding: 12px 14px; border: 1px solid var(--line); border-radius: var(--radius-md, 12px); background: var(--canvas); display: grid; gap: 10px; }
.dock-composer textarea { width: 100%; border: 0; outline: 0; resize: none; background: transparent; color: var(--ink); font: inherit; font-size: 14px; }
.composer-bar { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.composer-left, .composer-right { display: flex; align-items: center; gap: 8px; }
.model-tag { font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.send-circle { width: 32px; height: 32px; border: 0; border-radius: 50%; background: var(--accent); color: var(--on-accent); font-weight: 600; cursor: pointer; }
.artifact-drawer { border-left: 1px solid var(--line); background: var(--sheet); display: flex; flex-direction: column; }
.drawer-bar { height: 48px; padding: 0 14px; border-bottom: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.drawer-url { font-size: 12px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.drawer-card { margin: 16px; padding: 16px; border: 1px solid var(--line); border-radius: var(--radius-md, 12px); background: var(--canvas); display: grid; gap: 12px; }
.drawer-kicker { font-size: 11px; font-weight: 600; color: var(--accent); letter-spacing: 0.04em; }
.drawer-card h3 { margin: 0; font-size: 15px; }
.drawer-metrics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.drawer-metrics div { padding: 10px; border: 1px solid var(--line); border-radius: var(--radius-sm, 6px); display: grid; gap: 4px; }
.drawer-metrics span { font-size: 12px; color: var(--muted); }
.drawer-metrics strong { font-size: 16px; font-variant-numeric: tabular-nums; }
@media (max-width: 767px) {
  .agent-shell { grid-template-columns: minmax(0, 1fr); }
  .agent-rail, .artifact-drawer { display: none; }
  .stage-bar { padding: 0 14px; }
  .stage-stream { padding: 16px 14px; }
  .dock-composer { margin: 0 12px 12px; }
  .btn-ghost, .btn-mini, .send-circle { min-height: 44px; min-width: 44px; }
}`,
  },
  {
    id: 'product--gov-service-hall',
    shortName: '政务办事大厅',
    shortEn: 'Gov Service Hall',
    name: '政务办事大厅',
    docPath: '/md/layouts/product--gov-service-hall.md',
    fit: '政务网厅、在线报税与社保医保平台、高校一站式办事大厅',
    html: `<div class="gov-shell">
  <header class="gov-header">
    <div class="gov-inner gov-utility">
      <div class="gov-brand">
        <span class="gov-emblem" aria-hidden="true">税</span>
        <strong>自然人电子税务局</strong>
      </div>
      <div class="gov-tools">
        <input class="gov-search" type="search" placeholder="搜索政策或办税事项" aria-label="站内搜索" />
        <a href="#">待办</a>
        <a href="#">消息</a>
        <a href="#">帮助中心</a>
        <span class="gov-avatar">张</span>
      </div>
    </div>
    <nav class="gov-inner gov-nav" aria-label="主导航">
      <a href="#">首页</a>
      <a href="#">我要办税</a>
      <a class="is-active" href="#">我要查询</a>
      <a href="#">公众服务</a>
      <a href="#">特色应用</a>
    </nav>
  </header>
  <main class="gov-stage">
    <div class="gov-crumb-row">
      <nav class="gov-crumb" aria-label="面包屑">
        <span>我要查询</span><span aria-hidden="true">&gt;</span>
        <span>申报查询</span><span aria-hidden="true">&gt;</span>
        <strong>综合所得年度汇算（简易申报）</strong>
      </nav>
      <div class="gov-crumb-actions">
        <button type="button" class="btn-outline">更正</button>
        <button type="button" class="btn-outline">作废</button>
      </div>
    </div>
    <ol class="gov-steps" aria-label="办理步骤">
      <li class="is-done">1 核对基础信息</li>
      <li class="is-current">2 确认收入与扣除</li>
      <li>3 提交并获取回执</li>
    </ol>
    <section class="gov-kpi-card" aria-label="申报汇总">
      <div class="gov-kpi-item">
        <span>税款所属期</span>
        <strong>2024年</strong>
      </div>
      <div class="gov-kpi-item">
        <span>应补 / 退税额</span>
        <strong class="is-accent">0.00 元</strong>
      </div>
      <div class="gov-kpi-item">
        <span>缴税状态</span>
        <strong>已完成</strong>
      </div>
    </section>
    <section class="gov-detail-card">
      <div class="gov-sec-head">
        <h2>纳税人基本信息</h2>
      </div>
      <div class="gov-kv-grid">
        <div class="gov-kv"><span>纳税人姓名</span><strong>张永鑫</strong></div>
        <div class="gov-kv"><span>国籍（地区）</span><strong>中华人民共和国</strong></div>
        <div class="gov-kv"><span>身份证件号码</span><strong>3****************X</strong></div>
        <div class="gov-kv"><span>联系手机</span><strong>131****3535</strong></div>
      </div>
      <div class="gov-sec-head">
        <h2>汇算地与已缴税额</h2>
      </div>
      <div class="gov-kv-grid">
        <div class="gov-kv"><span>主管税务机关</span><strong>国家税务总局济南市历下区税务局</strong></div>
        <div class="gov-kv"><span>年度收入合计</span><strong>14,612.28 元</strong></div>
        <div class="gov-kv"><span>减除费用与专项扣除</span><strong>60,000.00 元</strong></div>
        <div class="gov-kv"><span>已预缴税额</span><strong>0.00 元</strong></div>
      </div>
    </section>
  </main>
  <footer class="gov-dock">
    <div class="gov-inner gov-dock-bar">
      <button type="button" class="btn-secondary">返回列表</button>
      <button type="button" class="btn-primary">下一步</button>
    </div>
  </footer>
</div>`,
    css: `*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: var(--font-body); background: var(--canvas); color: var(--ink); overflow-x: clip; }
.gov-shell { min-height: 100vh; display: flex; flex-direction: column; }
.gov-header { background: var(--accent); color: var(--on-accent); }
.gov-inner { width: min(1000px, 100% - 32px); margin: 0 auto; }
.gov-utility { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 0 10px; flex-wrap: wrap; }
.gov-brand { display: flex; align-items: center; gap: 10px; font-size: 16px; }
.gov-emblem { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 700; background: var(--on-accent); color: var(--accent); }
.gov-tools { display: flex; align-items: center; gap: 14px; font-size: 13px; flex-wrap: wrap; }
.gov-tools a { color: var(--on-accent); text-decoration: none; opacity: 0.9; }
.gov-search { width: 180px; height: 30px; padding: 0 10px; border: 1px solid color-mix(in srgb, var(--on-accent) 30%, transparent); border-radius: var(--radius-sm, 4px); background: color-mix(in srgb, var(--on-accent) 16%, transparent); color: var(--on-accent); font: inherit; font-size: 12px; }
.gov-search::placeholder { color: color-mix(in srgb, var(--on-accent) 75%, transparent); }
.gov-avatar { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-size: 12px; font-weight: 600; background: color-mix(in srgb, var(--on-accent) 22%, transparent); }
.gov-nav { display: flex; gap: 24px; border-top: 1px solid color-mix(in srgb, var(--on-accent) 18%, transparent); }
.gov-nav a { padding: 10px 0; color: var(--on-accent); text-decoration: none; font-size: 14px; opacity: 0.85; border-bottom: 2px solid transparent; }
.gov-nav a.is-active { opacity: 1; font-weight: 600; border-bottom-color: var(--on-accent); }
.gov-stage { flex: 1; width: min(1000px, 100% - 32px); margin: 0 auto; padding: 18px 0 28px; display: grid; gap: 16px; align-content: start; }
.gov-crumb-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.gov-crumb { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--muted); flex-wrap: wrap; }
.gov-crumb strong { color: var(--ink); font-weight: 600; }
.gov-crumb-actions { display: flex; gap: 8px; }
.btn-outline { height: 32px; padding: 0 14px; border: 1px solid var(--accent); border-radius: var(--radius-sm, 4px); background: var(--sheet); color: var(--accent); font: inherit; font-size: 13px; cursor: pointer; }
.gov-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 1px solid var(--line); border-radius: var(--radius-sm, 4px); overflow: hidden; background: var(--sheet); }
.gov-steps li { padding: 10px 14px; font-size: 13px; text-align: center; color: var(--muted); border-right: 1px solid var(--line); }
.gov-steps li:last-child { border-right: 0; }
.gov-steps li.is-done { background: color-mix(in srgb, var(--accent) 10%, var(--sheet)); color: var(--accent); font-weight: 500; }
.gov-steps li.is-current { background: var(--accent); color: var(--on-accent); font-weight: 600; }
.gov-kpi-card { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); background: var(--sheet); border: 1px solid var(--line); border-radius: var(--radius-sm, 4px); padding: 18px 0; }
.gov-kpi-item { padding: 0 24px; border-right: 1px solid var(--line); display: grid; gap: 6px; }
.gov-kpi-item:last-child { border-right: 0; }
.gov-kpi-item span { font-size: 12px; color: var(--muted); }
.gov-kpi-item strong { font-size: 20px; font-weight: 600; font-variant-numeric: tabular-nums; }
.gov-kpi-item strong.is-accent { color: var(--accent); }
.gov-detail-card { background: var(--sheet); border: 1px solid var(--line); border-radius: var(--radius-sm, 4px); padding: 20px; display: grid; gap: 16px; }
.gov-sec-head { background: var(--sheet-2); padding: 10px 14px; border-left: 3px solid var(--accent); }
.gov-sec-head h2 { margin: 0; font-size: 14px; font-weight: 600; }
.gov-kv-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.gov-kv { display: flex; justify-content: space-between; gap: 12px; padding: 10px 14px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); font-size: 13px; }
.gov-kv span { color: var(--muted); }
.gov-kv strong { font-weight: 500; text-align: right; font-variant-numeric: tabular-nums; }
.gov-dock { background: var(--sheet); border-top: 1px solid var(--line); padding: 12px 0; }
.gov-dock-bar { display: flex; justify-content: flex-end; gap: 12px; }
.btn-secondary { height: 36px; padding: 0 18px; border: 1px solid var(--line); border-radius: var(--radius-sm, 4px); background: var(--sheet); color: var(--ink); font: inherit; font-size: 14px; cursor: pointer; }
.btn-primary { height: 36px; padding: 0 20px; border: 0; border-radius: var(--radius-sm, 4px); background: var(--accent); color: var(--on-accent); font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; }
@media (max-width: 767px) {
  .gov-search, .gov-tools a { display: none; }
  .gov-nav { overflow-x: auto; gap: 16px; }
  .gov-nav a { white-space: nowrap; }
  .gov-steps, .gov-kpi-card, .gov-kv-grid { grid-template-columns: minmax(0, 1fr); }
  .gov-steps li, .gov-kpi-item { border-right: 0; border-bottom: 1px solid var(--line); padding: 12px 16px; }
  .gov-steps li:last-child, .gov-kpi-item:last-child { border-bottom: 0; }
  .btn-outline, .btn-secondary, .btn-primary { min-height: 44px; }
}`,
  },
]
