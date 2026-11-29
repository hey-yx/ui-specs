#!/usr/bin/env bash
# 渲染 README 封面：assets/cover.html → assets/cover.png（浅色）与 assets/cover-dark.png（深色）。
# 依赖本机 Google Chrome；可用 CHROME=/path/to/chrome 覆盖。
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
[ -x "$CHROME" ] || { echo "找不到 Chrome：$CHROME" >&2; exit 1; }

render() {
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --force-device-scale-factor=2 --window-size=1600,800 \
    --screenshot="$2" "file://$PWD/assets/cover.html$1" >/dev/null 2>&1
  echo "wrote $2"
}

render ""       assets/cover.png
render "#dark"  assets/cover-dark.png
