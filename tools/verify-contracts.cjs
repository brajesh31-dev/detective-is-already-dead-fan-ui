'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),root=path.resolve(__dirname,'..');
const pkg=require('../package.json'),ids=pkg.files.filter(f=>fs.existsSync(path.join(root,f,'component.json')));
assert.equal(ids.length,58);assert.equal(new Set(ids).size,58);
const hashes=new Set(),packages=new Set();
for(const id of ids){
 const base=path.join(root,id),c=require(path.join(base,'component.json')),m=require(path.join(base,'package.json')),markup=fs.readFileSync(path.join(base,'index.html'),'utf8');
 assert.equal(c.schemaVersion,1);assert.equal(c.id,id);assert.equal(c.networkAccess,false);assert.deepEqual(c.runtimeDependencies,[]);
 for(const key of ['entrypoint','script','stylesheet','artwork','example','scenario'])assert.ok(fs.existsSync(path.join(base,c[key])),id+' missing '+key);
 for(const f of c.controls)assert.ok(markup.includes('id="'+f.id+'"'),id+' invalid control '+f.id);
 for(const f of c.modelSelectors)assert.ok(markup.includes('id="'+f.slice(1)+'"'),id+' invalid model '+f);
 assert.ok(fs.readFileSync(path.join(base,c.example),'utf8').includes('src="index.html"'));
 assert.ok(fs.existsSync(path.join(base,'API.md'))&&m.files.includes('API.md'),id+' missing packaged API guide');
 assert.equal(require(path.join(base,c.scenario)).name,id);assert.equal(typeof require(path.join(base,c.scenario)).run,'function');
 assert.ok(!packages.has(m.name));packages.add(m.name);assert.equal(m.private,true);
 const digest=crypto.createHash('sha256').update(fs.readFileSync(path.join(base,c.artwork))).digest('hex');assert.ok(!hashes.has(digest),id+' duplicate artwork');hashes.add(digest);
}
const cover=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'art/diary-cover.webp'))).digest('hex');assert.ok(!hashes.has(cover));
console.log('58 independent contracts, scenarios, examples and distinct WebPs verified; cover distinct.');
