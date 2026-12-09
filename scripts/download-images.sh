#!/usr/bin/env bash
# Ubuntu: bash scripts/download-images.sh [--force] [--retries=N]
set -euo pipefail
cd "$(dirname "$0")/.."

command -v node >/dev/null || { echo "Node.js is not installed. Install Node 22 first." >&2; exit 1; }
node -e 'const [a,b]=process.versions.node.split(".").map(Number); process.exit(a>22||(a===22&&b>=13)||(a===20&&b>=19)?0:1)' ||
  { echo "Node $(node -v) is too old. Use 20.19+, 22.13+ or 24+." >&2; exit 1; }
[ -d node_modules/sharp ] || npm ci

node scripts/download-images.mjs "$@"
