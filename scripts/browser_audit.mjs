#!/usr/bin/env node
/**
 * 零依赖 Chromium CDP 真机验收脚本（供 verify-site.py --browser 调用）。
 * 用法: node browser_audit.mjs <url> [screenshotDir]
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const targetUrl = process.argv[2];
const shotDir = process.argv[3] || '';

if (!targetUrl) {
  console.error('Usage: node browser_audit.mjs <url> [screenshotDir]');
  process.exit(1);
}

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  'google-chrome',
  'chromium',
].filter(Boolean);

function findChrome() {
  for (const c of CHROME_CANDIDATES) {
    if (c.startsWith('/') && fs.existsSync(c)) return c;
  }
  return CHROME_CANDIDATES[0];
}

const VIEWPORTS = [
  { name: '1440x900', width: 1440, height: 900, mobile: false },
  { name: '1280x800', width: 1280, height: 800, mobile: false, screenshot: true },
  { name: '768x1024', width: 768, height: 1024, mobile: false },
  { name: '375x812', width: 375, height: 812, mobile: true, screenshot: true },
];

const AUDIT_EXPR = `(() => {
  const overflowX = document.documentElement.scrollWidth > window.innerWidth;
  const scrollWidth = document.documentElement.scrollWidth;
  const innerWidth = window.innerWidth;

  const brokenImages = Array.from(document.querySelectorAll('img'))
    .filter((img) => img.complete && img.naturalWidth === 0)
    .map((img) => img.getAttribute('src') || '(no src)');

  // 触控目标检查（仅移动端 < 768px，排除纯行内文本链接）
  const smallTargets = [];
  if (innerWidth < 768) {
    const els = document.querySelectorAll('button, input:not([type="hidden"]), select, textarea, [role="button"]');
    for (const el of els) {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.height < 40 || r.width < 40) {
        const label = (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 24);
        smallTargets.push({ label, w: Math.round(r.width), h: Math.round(r.height) });
      }
    }
  }

  // 对比度抽检（可见文本与按钮）
  function parseRgb(str) {
    const m = str && str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
    if (!m) return null;
    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  }
  function lum({ r, g, b }) {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }
  function contrastRatio(fg, bg) {
    const l1 = lum(fg);
    const l2 = lum(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function effectiveBg(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const c = parseRgb(getComputedStyle(cur).backgroundColor);
      if (c && c.a > 0.1) return c;
      cur = cur.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  }

  const lowContrast = [];
  if (innerWidth === 1280) {
    const candidates = document.querySelectorAll('h1, h2, h3, p, button, a, label, th, td');
    for (const el of Array.from(candidates).slice(0, 120)) {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.2) continue;
      const text = (el.innerText || '').trim();
      if (!text) continue;
      const fg = parseRgb(st.color);
      const bg = effectiveBg(el);
      if (!fg || fg.a < 0.2) continue;
      const ratio = contrastRatio(fg, bg);
      const size = parseFloat(st.fontSize) || 14;
      const bold = (parseInt(st.fontWeight, 10) || 400) >= 700;
      const minRatio = (size >= 24 || (size >= 18.66 && bold)) ? 3.0 : 4.5;
      if (ratio < minRatio) {
        lowContrast.push({
          text: text.slice(0, 24),
          ratio: Number(ratio.toFixed(2)),
          required: minRatio,
        });
        if (lowContrast.length >= 6) break;
      }
    }
  }

  return { overflowX, scrollWidth, innerWidth, brokenImages, smallTargets: smallTargets.slice(0, 8), lowContrast };
})()`;

async function waitForPort(userDataDir) {
  const portFile = path.join(userDataDir, 'DevToolsActivePort');
  for (let i = 0; i < 60; i++) {
    if (fs.existsSync(portFile)) {
      const lines = fs.readFileSync(portFile, 'utf8').trim().split('\n');
      if (lines[0]) return Number(lines[0]);
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Chrome DevToolsActivePort timeout');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  call(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

async function main() {
  const chrome = findChrome();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'uispecs-chrome-'));
  const proc = spawn(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    const port = await waitForPort(userDataDir);
    const listRes = await fetch(`http://127.0.0.1:${port}/json/list`);
    const targets = await listRes.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const cdp = new CDP(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();

    await cdp.call('Page.enable');
    await cdp.call('Runtime.enable');

    const consoleErrors = [];
    const pageErrors = [];
    await cdp.call('Page.navigate', { url: targetUrl });
    await new Promise((r) => setTimeout(r, 1200));

    for (const ev of cdp.events) {
      if (ev.method === 'Runtime.consoleAPICalled' && ev.params?.type === 'error') {
        const msg = (ev.params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        consoleErrors.push(msg.slice(0, 160));
      }
      if (ev.method === 'Runtime.exceptionThrown') {
        const desc = ev.params?.exceptionDetails?.exception?.description || ev.params?.exceptionDetails?.text || 'JS Exception';
        pageErrors.push(String(desc).slice(0, 160));
      }
    }

    const viewports = {};
    const screenshots = [];

    if (shotDir) fs.mkdirSync(shotDir, { recursive: true });

    for (const vp of VIEWPORTS) {
      await cdp.call('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.mobile ? 2 : 1,
        mobile: vp.mobile,
      });
      await new Promise((r) => setTimeout(r, 250));
      const evalRes = await cdp.call('Runtime.evaluate', {
        expression: AUDIT_EXPR,
        returnByValue: true,
      });
      viewports[vp.name] = evalRes.result?.value || {};

      if (vp.screenshot && shotDir) {
        const shot = await cdp.call('Page.captureScreenshot', { format: 'png' });
        const outPath = path.join(shotDir, `shot-${vp.name}.png`);
        fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
        screenshots.push(outPath);
      }
    }

    cdp.close();
    console.log(JSON.stringify({ url: targetUrl, consoleErrors, pageErrors, viewports, screenshots }, null, 2));
  } finally {
    proc.kill('SIGKILL');
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
