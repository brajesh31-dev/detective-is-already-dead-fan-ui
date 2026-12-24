#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
export npm_config_cache="$TMP/cache" npm_config_offline=true npm_config_audit=false npm_config_fund=false npm_config_update_notifier=false
node tools/stage-code-release.cjs "$TMP/stage"
test "$(find "$TMP/stage" -name '*.webp' -type f | wc -l)" -eq 0
test "$(find "$TMP/stage" -name index.html -type f | wc -l)" -eq 59
node -e 'const assert=require("node:assert/strict"),m=require(process.argv[1]);assert.equal(m.private,true);assert.equal(m.publishConfig.registry,"https://npm.pkg.github.com")' "$TMP/stage/package.json"
mkdir "$TMP/archive" "$TMP/install"
ARCH="$(npm pack "$TMP/stage" --pack-destination "$TMP/archive" --ignore-scripts --offline --no-audit --no-fund --json | node -e 'let s="";process.stdin.on("data",d=>s+=d);process.stdin.on("end",()=>console.log(JSON.parse(s)[0].filename))')"
(cd "$TMP/install" && npm install --ignore-scripts --no-package-lock --offline --no-audit --no-fund "$TMP/archive/$ARCH" >/dev/null)
PKG="$TMP/install/node_modules/@brajesh31-dev/detective-is-already-dead-fan-ui-code"
test -f "$PKG/index.html"
test -f "$PKG/CODE_ONLY_NOTICE.md"
test "$(find "$PKG" -name '*.webp' -type f | wc -l)" -eq 0
test "$(find "$PKG" -name index.html -type f | wc -l)" -eq 59
echo 'Code-only candidate offline umbrella archive install verified; no fan WebPs, no registry publication.'
for COMP in $(node -e 'const fs=require("node:fs"),p=process.argv[1];for(const f of require(p+"/package.json").files)if(fs.existsSync(p+"/"+f+"/component.json"))console.log(f)' "$TMP/stage"); do
  SRC="$TMP/stage/$COMP"
  NAME="$(node -p 'require(process.argv[1]).name' "$SRC/package.json")"
  node -e 'const assert=require("node:assert/strict"),m=require(process.argv[1]);assert.equal(m.private,true);assert.equal(m.publishConfig.registry,"https://npm.pkg.github.com")' "$SRC/package.json"
  D="$(mktemp -d "$TMP/pack.XXXXXX")"; I="$(mktemp -d "$TMP/install.XXXXXX")"
  A="$(npm pack "$SRC" --pack-destination "$D" --ignore-scripts --offline --no-audit --no-fund --json | node -e 'let s="";process.stdin.on("data",d=>s+=d);process.stdin.on("end",()=>console.log(JSON.parse(s)[0].filename))')"
  (cd "$I" && npm install --ignore-scripts --no-package-lock --offline --no-audit --no-fund "$D/$A" >/dev/null)
  test -f "$I/node_modules/$NAME/index.html"
  test -f "$I/node_modules/$NAME/assets/$COMP.svg"
  test -f "$I/node_modules/$NAME/API.md"
  test -f "$I/node_modules/$NAME/USAGE.md"
  test "$(find "$I/node_modules/$NAME" -name '*.webp' -type f | wc -l)" -eq 0
  echo "Code-only component offline archive verified: $NAME"
done
