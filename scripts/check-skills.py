#!/usr/bin/env python3
"""项目内 skill 核对：版本、来源、必需文件、无嵌套 .git、无主题照片。

用法：
  python3 scripts/check-skills.py
  python3 scripts/check-skills.py --json

退出码：0 通过；1 有失败；2 数据加载失败。
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
MANIFEST = SKILLS / "manifest.json"


def check_skill(skill, quiet=False):
    name = skill.get("name", "(missing)")
    base = SKILLS / skill.get("path", "")
    issues = []
    if not base.is_dir():
        issues.append(f"缺目录 {base.relative_to(ROOT)}")
    else:
        if not (base / "SKILL.md").is_file():
            issues.append("缺 SKILL.md")
        for rel in skill.get("requires", []):
            if not (base / rel).is_file():
                issues.append(f"缺 {rel}")
        for excluded in skill.get("excluded", []):
            if (base / excluded).is_dir() or (base / excluded).is_file():
                issues.append(f"excluded 项 {excluded} 仍在库内")
        if list(base.rglob(".git")):
            issues.append("含嵌套 .git，应该是 vendored 副本")
        if name == "hallmark" and list(base.rglob("*.jpg")):
            issues.append("含主题照片，可能引入 CC BY-SA 义务")

    want = str(skill.get("version", ""))
    # 项目内版本统一 0.x，不跟随上游；上游版本只记录不校验（见 SOURCES.md）
    if not re.fullmatch(r"0\.[0-9]+", want):
        issues.append(f"项目内版本应写成 0.x，manifest 里是 {want or '未填'}")

    ok = not issues
    if not quiet:
        for msg in issues:
            print(f"FAIL {name}: {msg}")
        layer = skill.get("layer", "?")
        print(f"{'PASS' if ok else 'FAIL'} {name} {want} (上游 {skill.get('upstream_version', '?')}, {layer})")
    return {"name": name, "ok": ok, "version": want, "issues": issues}


def main(argv):
    as_json = "--json" in argv
    if not MANIFEST.is_file():
        print(f"缺 {MANIFEST}", file=sys.stderr)
        return 2
    data = json.loads(MANIFEST.read_text(encoding="utf-8"))
    skills = data.get("skills", [])
    if not skills:
        print("manifest 没有 skills", file=sys.stderr)
        return 2
    results = [check_skill(s, quiet=as_json) for s in skills]
    passed = sum(1 for r in results if r["ok"])
    if as_json:
        print(json.dumps({"ok": passed == len(results), "passed": passed, "total": len(results), "skills": results}, ensure_ascii=False, indent=2))
    else:
        print(f"\n{'PASS' if passed == len(results) else 'FAIL'} {passed}/{len(results)}")
    return 0 if passed == len(results) else 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
