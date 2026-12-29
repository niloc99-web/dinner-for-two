#!/bin/sh
# Rebuilds sync.js. Needs Node. Run from anywhere.
set -e
here=$(cd "$(dirname "$0")" && pwd); work=$(mktemp -d); cp "$here/sync.js" "$work/"; cd "$work"
npm init -y >/dev/null; npm i --silent firebase@13.5.1 esbuild@0.25.0
npx esbuild sync.js --bundle --minify --format=iife --target=safari16 --outfile="$here/../sync.js"
# Tie the page to this exact file, so a browser never pairs a new page with an old copy. Do the same by hand if config.js changes.
v=$(sha1sum "$here/../sync.js" | cut -c1-8); sed -i "s/sync\.js?v=[0-9a-f]*/sync.js?v=$v/" "$here/../index.html"
