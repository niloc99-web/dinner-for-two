#!/bin/sh
# Rebuilds sync.js. Needs Node. Run from anywhere.
set -e
here=$(cd "$(dirname "$0")" && pwd); work=$(mktemp -d); cp "$here/sync.js" "$work/"; cd "$work"
npm init -y >/dev/null; npm i --silent firebase@13.5.1 esbuild@0.25.0
npx esbuild sync.js --bundle --minify --format=iife --target=safari16 --outfile="$here/../sync.js"
