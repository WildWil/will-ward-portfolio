#!/bin/sh
# scripts/mockup-build.sh      rebuild the local preview (http://localhost:4420) while its server keeps running
# `astro build` empties dist/ first, and `wrangler dev` stops finding the files when that happens.
# So this builds next door and copies the result over the top.
cd "$(dirname "$(readlink -f "$0")")/.." || exit 1
out=${OUT:-dist}
SITE_URL=${SITE_URL:-http://localhost:4420} npx astro build --outDir .mockup-build >/dev/null || exit 1
mkdir -p "$out" && rsync -a --delete .mockup-build/ "$out/" && rm -rf .mockup-build && echo "built $out"
