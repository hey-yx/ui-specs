#!/usr/bin/env python3
"""
UISpecs 一键拉点与零幻觉 Token 打包脚本。

传入主源选型 id 与命中的设计场景（自动补齐 s2/s3/s16/s17 基础必选场景），
一次合并输出：主源 surface_grammar、核心 token 原文路径、method_required 要点、
全部命中设计点的 checks 核对清单（已过滤未选中选型的专属文章）及移动端降级配方；
加 `--emit-tokens <目录>` 可同时直接落盘经过原文行号核验的 `tokens.css` 与 `BRIEF.md`。

用法示例：
  python3 scripts/pack-brief.py --source project-tdesign --scenarios s8,s9,s12
  python3 scripts/pack-brief.py --source project-carbon --scenarios s8 --emit-tokens /path/to/app/uispecs
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from token_presets import TOKEN_PRESETS, get_tokens_css

ROOT = Path(__file__).resolve().parent.parent
AI_DIR = ROOT / "site" / "dist" / "ai"

BASE_SCENARIOS = ["s2", "s3", "s16", "s17"]

SOURCE_MARKERS: dict[str, tuple[str, ...]] = {
    "project-tdesign": ("tdesign.tencent.com",),
    "project-carbon": ("carbondesignsystem.com", "carbon--"),
    "project-polaris": ("polaris.shopify.com", "polaris--"),
    "project-primer": ("primer.style", "primer--"),
    "project-spectrum": ("spectrum.adobe.com",),
    "project-fluent-2": ("fluent-2--", "learn.microsoft.com"),
    "project-apple-hig": ("developer.apple.com",),
    "project-umami": ("designmd--umami",),
}


def load_json(path: Path) -> dict:
    if not path.exists():
        raise FileNotFoundError(f"缺少构建产物 {path}，请先在 site/ 下运行 pnpm build")
    return json.loads(path.read_text(encoding="utf-8"))


def belongs_to_other_source(article_path: str, selected_source: str) -> bool:
    for src_id, markers in SOURCE_MARKERS.items():
        if src_id == selected_source:
            continue
        if any(m in article_path for m in markers):
            return True
    return False


def build_brief(source_id: str, scenarios_raw: str) -> str:
    routing = load_json(AI_DIR / "routing.json")
    sources = {s["id"]: s for s in routing.get("main_sources", []) if s.get("id")}
    if source_id not in sources:
        valid = ", ".join(sorted(sources.keys()))
        raise ValueError(f"未知选型 '{source_id}'，可选值：{valid}")

    src = sources[source_id]
    requested = [x.strip().lower() for x in scenarios_raw.split(",") if x.strip()]
    ordered_scenarios: list[str] = []
    for s in BASE_SCENARIOS + requested:
        if s not in ordered_scenarios:
            ordered_scenarios.append(s)

    req_map = {r["id"].lower(): r for r in routing.get("required_scenarios", [])}
    method_ids = [m["id"] for m in routing.get("method_required", [])]

    point_ids: list[str] = []
    for mid in method_ids:
        if mid not in point_ids:
            point_ids.append(mid)
    for sid in ordered_scenarios:
        r = req_map.get(sid)
        if not r:
            continue
        for pid in r.get("points", []):
            if pid not in point_ids:
                point_ids.append(pid)

    lines: list[str] = []
    lines.append(f"# UISpecs 打包简报 · {src['source']} (`{source_id}`)")
    lines.append("")
    lines.append(f"- **适用语境**：{src['context']}")
    lines.append(f"- **命中场景**：{', '.join(ordered_scenarios)}")
    if src.get("stacks"):
        stacks = ", ".join(f"{st['framework']}: `{st['pkg']}`" for st in src["stacks"])
        lines.append(f"- **官方组件栈**：{stacks}")
    lines.append("")

    sg = src.get("surface_grammar")
    if sg:
        lines.append("## 1. 表面气质参考（`surface_grammar`）")
        lines.append(f"- **画布**：{sg.get('canvas', '')}")
        lines.append(f"- **顶栏**：{sg.get('header', '')}")
        lines.append(f"- **容器**：{sg.get('container', '')}")
        lines.append(f"- **避坑**：{sg.get('avoid', '')}")
        lines.append("")

    src_point_file = AI_DIR / "points" / f"{source_id}.json"
    if src_point_file.exists():
        sp = load_json(src_point_file)
        lines.append("## 2. 唯一主源核心原文（读取数值用）")
        for art in sp.get("articles", [])[:12]:
            lines.append(f"- `content/{art['path']}` — {art['title']}")
        if len(sp.get("articles", [])) > 12:
            lines.append(f"- （其余 {len(sp['articles']) - 12} 篇组件/细节篇按需读取 `site/dist/ai/points/{source_id}.json`）")
        lines.append("")

    lines.append(f"## 3. 必读方法与场景设计点（共 {len(point_ids)} 个，已过滤非本选型文章）")
    lines.append("")
    for pid in point_ids:
        pfile = AI_DIR / "points" / f"{pid}.json"
        if not pfile.exists():
            continue
        pt = load_json(pfile)
        lines.append(f"### `{pt['id']}` · {pt['name']}")
        if pt.get("select"):
            lines.append(f"- **判据**：{pt['select']}")
        filtered_articles = [
            a for a in pt.get("articles", [])
            if not belongs_to_other_source(a["path"], source_id)
        ]
        if filtered_articles:
            art_str = " | ".join(f"`content/{a['path']}`" for a in filtered_articles[:4])
            lines.append(f"- **相关原文**：{art_str}")
        checks = pt.get("checks", [])
        if checks:
            lines.append("- **必过 `checks`**：")
            for chk in checks:
                lines.append(f"  - Q: {chk['q']} → **{chk['a']}**（`{chk.get('cite', '')}`）")
        lines.append("")

    lines.append("## 4. 移动端（`< 768px`）组件降级配方")
    for mp in routing.get("mobile_patterns", []):
        lines.append(f"- **{mp['component']}**：{mp['rule']}（禁止：{mp['avoid']}）")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="UISpecs 一键拉点与 Token 打包工具")
    parser.add_argument("--source", required=True, help="主源选型 id，如 project-tdesign")
    parser.add_argument("--scenarios", default="", help="逗号分隔附加场景，如 s8,s9,s12")
    parser.add_argument("--out", default="", help="可选简报输出文件路径，默认输出到 stdout")
    parser.add_argument("--emit-tokens", default="", help="目标目录：直接落盘 tokens.css 与 BRIEF.md")
    parser.add_argument("--tokens-only", action="store_true", help="仅输出 tokens.css 到 stdout")
    args = parser.parse_args()

    try:
        if args.tokens_only:
            print(get_tokens_css(args.source))
            return 0
        output = build_brief(args.source, args.scenarios)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.emit_tokens:
        target_dir = Path(args.emit_tokens).resolve()
        target_dir.mkdir(parents=True, exist_ok=True)
        brief_path = target_dir / "BRIEF.md"
        brief_path.write_text(output, encoding="utf-8")
        print(f"OK: 已生成简报 -> {brief_path}")
        if args.source in TOKEN_PRESETS:
            tokens_path = target_dir / "tokens.css"
            tokens_path.write_text(get_tokens_css(args.source), encoding="utf-8")
            print(f"OK: 已生成零幻觉 Token -> {tokens_path}")
        else:
            print(f"WARN: '{args.source}' 暂无内置 tokens.css 预设，请按 BRIEF.md 路径手取", file=sys.stderr)
        return 0

    if args.out:
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(output, encoding="utf-8")
        print(f"OK: 已生成简报 -> {out_path}")
    else:
        print(output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
