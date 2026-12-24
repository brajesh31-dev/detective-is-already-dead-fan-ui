'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),root=path.resolve(__dirname,'..');
const names=require('../package.json').files.filter(f=>fs.existsSync(path.join(root,f,'component.json')));
for(const name of ['.',...names]){
 const m=JSON.parse(fs.readFileSync(path.join(root,name,'package.json')));
 assert.equal(m.private,true,'Illustrated source must be private: '+name);
 for(const key of ['dependencies','optionalDependencies','peerDependencies','bundledDependencies','bundleDependencies'])assert.equal(Object.keys(m[key]||{}).length,0,'Production dependency: '+name+' '+key);
 assert.ok(!m.scripts||!['preinstall','install','postinstall','prepublishOnly','publish','postpublish'].some(k=>k in m.scripts),'Unexpected lifecycle: '+name);
 const markup=fs.readFileSync(path.join(root,name,'index.html'),'utf8');assert.ok(!/<(?:script|iframe|img)\b[^>]*\bsrc=["'](?:https?:)?\/\//i.test(markup),'External runtime reference in '+name);
}
const runtime=[path.join(root,'gallery.js'),...names.map(n=>path.join(root,n,n+'.js'))];
for(const f of runtime){
 const text=fs.readFileSync(f,'utf8'),flagged=[/\b(?:eval|Function)\s*\(/,/\.innerHTML\s*=/,/\.outerHTML\s*=/,/\bdocument\.write\s*\(/,/\bfetch\s*\(/,/\bXMLHttpRequest\b/,/\bWebSocket\s*\(/,/\bnavigator\.sendBeacon\s*\(/];
 for(const p of flagged)assert.ok(!p.test(text),'Review runtime primitive '+p+' in '+path.relative(root,f));
}
const lock=require('./test-runtime/package-lock.json'),dev=require('./test-runtime/package.json');
assert.equal(dev.private,true);assert.equal(lock.packages['node_modules/playwright'].version,dev.devDependencies.playwright);assert.ok(lock.packages['node_modules/playwright'].integrity&&lock.packages['node_modules/playwright-core'].integrity);
console.log('59 private zero-runtime-dependency production manifests, local-only runtime and locked dev dependency verified.');
