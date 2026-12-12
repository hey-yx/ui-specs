#!/usr/bin/env python3
"""站内链接体检：扫 dist 里所有 HTML 的 href/src，找出指向不存在路径的内部链接。

用法：python3 check-dist-links.py <dist 目录> [--by-area]

判读：
- 站点骨架（导航、左栏、案例页、需求页）= 0 命中才算干净。
- 命中全在 a/ 文章页时，是采集层遗留：源文的相对链接与样例 HTML（example.css、
  /card-design-woes 这类）被按本站路径解析。单列报告，不夹在当次改动里顺手改。
"""
import collections
import os
import re
import sys
import urllib.parse

PAT = re.compile(r'(?:href|src)="([^"]+)"', re.I)
# 代码块里的 href/src 是示例文本，页面不会产生真链接，必须剥掉再扫
# script 里的 'href="' + item.href + '"' 是运行时拼串，静态扫不出真实目标，同样剥掉
CODE_BLOCK = re.compile(r'<pre\b[\s\S]*?</pre>|<code\b[\s\S]*?</code>|<script\b[\s\S]*?</script>', re.I)


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: check-dist-links.py <dist> [--by-area] [--base /subpath]")
        return 2
    root = os.path.abspath(sys.argv[1])
    if not os.path.isdir(root):
        print(f"dist 目录不存在：{root}", file=sys.stderr)
        return 2
    by_area = '--by-area' in sys.argv
    base = ''
    if '--base' in sys.argv:
        idx = sys.argv.index('--base')
        if idx + 1 >= len(sys.argv):
            print("--base requires a path argument")
            return 2
        base = '/' + sys.argv[idx + 1].strip('/')
        if base == '/':
            base = ''
    broken = collections.Counter()
    where = {}
    areas = collections.Counter()

    for dp, _dn, fn in os.walk(root):
        for f in fn:
            if not f.endswith('.html'):
                continue
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, root)
            try:
                html = open(p, encoding='utf-8', errors='ignore').read()
            except OSError:
                continue
            html = CODE_BLOCK.sub('', html)
            for u in PAT.findall(html):
                if u.startswith(('http', 'mailto', 'tel', '#', 'data:', 'javascript:')) or '://' in u:
                    continue
                clean = urllib.parse.unquote(u.split('#')[0].split('?')[0])
                if not clean:
                    continue
                if not clean.startswith('/'):
                    joined = os.path.normpath(os.path.join(dp, clean))
                    if joined != root and not joined.startswith(root + os.sep):
                        broken[clean] += 1
                        where.setdefault(clean, rel)
                        areas['越界路径'] += 1
                        continue
                    clean = '/' + os.path.relpath(joined, root)
                elif base:
                    if clean == base:
                        clean = '/'
                    elif clean.startswith(base + '/'):
                        clean = clean[len(base):]
                target = os.path.join(root, clean.lstrip('/'))
                if os.path.isdir(target):
                    target = os.path.join(target, 'index.html')
                if not os.path.exists(target):
                    broken[clean] += 1
                    where.setdefault(clean, rel)
                    area = 'a/ 文章页' if rel.startswith('a/') else rel.split('/')[0]
                    areas[area] += 1

    for u, n in broken.most_common(30):
        print(f"{n:3d}  {u}   <- {where[u]}")
    print(f"坏链目标 {len(broken)} 个，引用 {sum(broken.values())} 处")
    if by_area:
        print('按页面区域:', dict(areas))
    return 1 if broken else 0


if __name__ == '__main__':
    raise SystemExit(main())
