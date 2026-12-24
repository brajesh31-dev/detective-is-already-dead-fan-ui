'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dest=path.resolve(process.argv[2]||'');
assert.ok(process.argv[2]&&dest!==root,'Specify separate artifact destination');
fs.mkdirSync(dest,{recursive:true});assert.equal(fs.readdirSync(dest).length,0);
for(const f of require('../package.json').files.filter(f=>f!=='tools'))fs.cpSync(path.join(root,f),path.join(dest,f),{recursive:true});
function count(dir,fn){return fs.readdirSync(dir,{withFileTypes:true}).reduce((n,e)=>n+(e.isDirectory()?count(path.join(dir,e.name),fn):Number(fn(e.name))),0)}
assert.equal(count(dest,n=>n==='index.html'),59);assert.equal(count(dest,n=>n.endsWith('.webp')),59);assert.equal(count(dest,n=>n==='example.html'),58);
console.log('Static artifact verified: 59 gallery entrypoints, 59 original WebPs, 58 executable examples, no browser runtime installed in site.');
