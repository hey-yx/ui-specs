#!/usr/bin/env python3
"""
UISpecs 一键机械 + 真机浏览器验收脚本。

对目标目录（或指定 HTML 文件 / URL）自动运行：
1. Hallmark sloplint 静态门禁（默认放行主源允许纯白的 FAIL 7a，保留裸色值、100vw、100vh、off-scale token 等真实硬伤）；
2. CSS 工程底线检查（[hidden] 显隐兜底、禁用 transition: all、禁用 100vw 溢出）；
3. 加 `--browser` 时，调用零依赖 Chromium CDP 对 1440 / 1280 / 768 / 375 四档进行真机实测（横向溢出、JS/Console 报错、破图、移动端触控尺寸、对比度抽检）并可输出双端截图。

用法示例：
  python3 scripts/verify-site.py /path/to/site-dir --browser --screenshot-dir /tmp/shots
  python3 scripts/verify-site.py http://localhost:4321/ --browser
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import re
import socketserver
import subprocess
import sys
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLOPLINT = ROOT / "skills" / "hallmark" / "scripts" / "sloplint.mjs"
BROWSER_AUDIT = ROOT / "scripts" / "browser_audit.mjs"


def check_css_file(css_path: Path) -> list[str]:
    issues: list[str] = []
    text = css_path.read_text(encoding="utf-8", errors="ignore")
    lines = text.splitlines()

    uses_layout_display = bool(re.search(r"display\s*:\s*(flex|grid|inline-flex|inline-grid)\b", text))
    has_hidden_rule = bool(re.search(r"\[hidden\]\s*\{[^}]*display\s*:\s*none", text, re.S))
    if uses_layout_display and not has_hidden_rule:
        issues.append(f"{css_path.name}: 使用了 display: flex/grid，但缺少 `[hidden] {{ display: none !important; }}` 兜底")

    for idx, line in enumerate(lines, 1):
        if re.search(r"transition\s*:[^;]*\ball\b", line):
            issues.append(f"{css_path.name}:{idx} 禁止使用 `transition: all`，请明确列出过渡属性")
        if re.search(r"\b100vw\b", line):
            issues.append(f"{css_path.name}:{idx} 禁止使用 `100vw`（带纵向滚动条时会横向溢出），请改用 `100%`")

    return issues


def run_sloplint(html_path: Path, strict_pure_white: bool) -> list[str]:
    if not SLOPLINT.exists():
        return [f"未找到 sloplint 脚本：{SLOPLINT}"]
    proc = subprocess.run(
        ["node", str(SLOPLINT), str(html_path)],
        capture_output=True,
        text=True,
        check=False,
    )
    output = (proc.stdout or "") + ("\n" + proc.stderr if proc.stderr else "")
    fails: list[str] = []
    current_file = html_path.name
    for raw in output.splitlines():
        line = raw.rstrip()
        if line.startswith("/") or line.endswith(".css") or line.endswith(".html"):
            current_file = Path(line.strip()).name
            continue
        stripped = line.strip()
        if not stripped.startswith("FAIL "):
            continue
        if not strict_pure_white and re.match(r"^FAIL\s+7[ab]\b", stripped):
            continue
        fails.append(f"{current_file} -> {stripped}")
    return fails


def run_browser_audit(url_or_dir: str, entry_html: str, shot_dir: str) -> tuple[list[str], list[str]]:
    """运行 Chromium CDP 真机验收，返回 (硬伤列表, 提示/截图路径列表)。"""
    issues: list[str] = []
    notes: list[str] = []
    if not BROWSER_AUDIT.exists():
        return [f"未找到真机验收脚本：{BROWSER_AUDIT}"], notes

    server = None
    target_url = url_or_dir
    if not url_or_dir.startswith(("http://", "https://")):
        serve_dir = Path(url_or_dir).resolve()
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(serve_dir))
        class QuietHandler(http.server.SimpleHTTPRequestHandler):
            def __init__(self, *args, **kwargs):
                super().__init__(*args, directory=str(serve_dir), **kwargs)
            def log_message(self, format, *args):
                pass
        server = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
        port = server.server_address[1]
        t = threading.Thread(target=server.serve_forever, daemon=True)
        t.start()
        target_url = f"http://127.0.0.1:{port}/{entry_html}"

    try:
        cmd = ["node", str(BROWSER_AUDIT), target_url]
        if shot_dir:
            cmd.append(shot_dir)
        proc = subprocess.run(cmd, capture_output=True, text=True, check=False, timeout=45)
        if proc.returncode != 0:
            issues.append(f"真机验收执行失败: {(proc.stderr or proc.stdout).strip()}")
            return issues, notes
        data = json.loads(proc.stdout)
    except Exception as exc:
        issues.append(f"真机验收异常: {exc}")
        return issues, notes
    finally:
        if server:
            server.shutdown()
            server.server_close()

    for err in data.get("pageErrors", []):
        issues.append(f"[Browser JS 异常] {err}")
    for err in data.get("consoleErrors", []):
        issues.append(f"[Browser Console Error] {err}")

    for vp_name, vp in data.get("viewports", {}).items():
        if vp.get("overflowX"):
            issues.append(f"[横向溢出 {vp_name}] scrollWidth={vp.get('scrollWidth')} > innerWidth={vp.get('innerWidth')}")
        for img in vp.get("brokenImages", []):
            issues.append(f"[破图 {vp_name}] {img}")
        if vp_name == "375x812":
            small = vp.get("smallTargets", [])
            if small:
                sample = ", ".join(f"{s['label']}({s['w']}x{s['h']})" for s in small[:4])
                notes.append(f"[375 触控提醒] {len(small)} 个交互控件小于 40px: {sample}")
        if vp_name == "1280x800":
            low = vp.get("lowContrast", [])
            for item in low:
                issues.append(f"[对比度不足 {vp_name}] '{item['text']}' 实测 {item['ratio']}:1 < {item['required']}:1")

    for sp in data.get("screenshots", []):
        notes.append(f"真机截图: {sp}")
    return issues, notes


def main() -> int:
    parser = argparse.ArgumentParser(description="UISpecs 一键机械 + 真机验收工具")
    parser.add_argument("target", help="待检查的网站目录、HTML 文件路径或 http(s) URL")
    parser.add_argument("--strict-pure-white", action="store_true", help="严格拦截 pure #fff (FAIL 7a)")
    parser.add_argument("--browser", action="store_true", help="开启 Chromium 真机四档、对比度与报错验收")
    parser.add_argument("--screenshot-dir", default="", help="保存 1280x800 与 375x812 截图的目录")
    args = parser.parse_args()

    is_url = args.target.startswith(("http://", "https://"))
    all_issues: list[str] = []
    notes: list[str] = []

    if is_url:
        if not args.browser:
            print("ERROR: 传入 URL 时请同时指定 --browser", file=sys.stderr)
            return 1
        b_issues, b_notes = run_browser_audit(args.target, "", args.screenshot_dir)
        all_issues.extend(b_issues)
        notes.extend(b_notes)
    else:
        target = Path(args.target).resolve()
        if not target.exists():
            print(f"ERROR: 目标不存在: {target}", file=sys.stderr)
            return 1

        if target.is_file():
            html_files = [target] if target.suffix.lower() == ".html" else []
            css_files = list(target.parent.glob("*.css"))
            serve_root = str(target.parent)
            entry_html = target.name
        else:
            html_files = sorted(target.glob("*.html"))
            css_files = sorted(target.glob("*.css"))
            serve_root = str(target)
            entry_html = "index.html" if (target / "index.html").exists() else (html_files[0].name if html_files else "")

        if not html_files and not css_files:
            print(f"ERROR: 未在 {target} 下找到 .html 或 .css 文件", file=sys.stderr)
            return 1

        for css in css_files:
            all_issues.extend(check_css_file(css))
        for html in html_files:
            all_issues.extend(run_sloplint(html, args.strict_pure_white))

        print(f"静态检查：已检查 {len(html_files)} 个 HTML，{len(css_files)} 个 CSS。")
        if args.browser and entry_html:
            b_issues, b_notes = run_browser_audit(serve_root, entry_html, args.screenshot_dir)
            all_issues.extend(b_issues)
            notes.extend(b_notes)

    for n in notes:
        print(f"  * {n}")

    if all_issues:
        print(f"\nFAIL（共 {len(all_issues)} 项需修复）：")
        for item in all_issues:
            print(f"  - {item}")
        return 1

    print("PASS：所有静态门禁与真机验收均已通过。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
