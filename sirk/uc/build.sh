#!/bin/sh
# js/uc.js: the 3D picture as one classic script (three.js with its licence is inside)
# needs only esbuild at tools/dl/esb/bin (not kept with the sources; any 0.2x of it: npm pack @esbuild/linux-x64, unpack, or set ESBUILD).
# vendor/three.js was made once by tools/vendor.sh out of three 0.188.0
# a private bundle for own trials: OUT=/somewhere/my.js sh uc/build.sh, then the tools of uc/test with UCJS=/somewhere/my.js
D=$(cd "$(dirname "$0")" && pwd); OUT=${OUT:-$D/../js/uc.js}
"${ESBUILD:-$D/tools/dl/esb/bin/esbuild}" "$D/main.js" --bundle --minify --format=iife --target=es2020 --charset=utf8 --legal-comments=inline --outfile="$OUT" --log-level=warning && ls -l "$OUT" | awk '{print $5}'
