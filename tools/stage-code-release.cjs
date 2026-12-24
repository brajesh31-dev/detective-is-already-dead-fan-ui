'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),root=path.resolve(__dirname,'..'),dest=path.resolve(process.argv[2]||'');
assert.ok(process.argv[2],'Specify an empty destination outside the repository');
assert.ok(dest!==root&&!dest.startsWith(root+path.sep),'Destination must be outside source checkout');
fs.mkdirSync(dest,{recursive:true});assert.equal(fs.readdirSync(dest).length,0,'Destination not empty');
const manifest=require('../package.json');
const placeholder=label=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" role="img" aria-label="Neutral code-only placeholder"><rect width="720" height="480" fill="#faf3df"/><path d="M120 90h480v300H120z" fill="#e2ece9" stroke="#236d73" stroke-width="7"/><circle cx="360" cy="210" r="75" fill="#cbdcdf"/><path d="M260 310h200" stroke="#c08d44" stroke-width="12"/></svg>
';
function copy(rel){
 const src=path.join(root,rel),out=path.join(dest,rel);const stat=fs.statSync(src);
 if(stat.isDirectory()){fs.mkdirSync(out,{recursive:true});for(const f of fs.readdirSync(src))copy(path.join(rel,f));return}
 fs.mkdirSync(path.dirname(out),{recursive:true});
 if(/\.webp$/i.test(rel)){fs.writeFileSync(out.replace(/\.webp$/i,'.svg'),placeholder(rel));return}
 if(/\.(?:png|jpe?g|gif|avif|ico)$/i.test(rel))return;
 if(/\.(?:html|css|js|cjs|json|md)$/i.test(rel)){let text=fs.readFileSync(src,'utf8').replace(/\.webp\b/g,'.svg');fs.writeFileSync(out,text)}else fs.copyFileSync(src,out);
}
for(const rel of manifest.files)if(rel!=='tools')copy(rel);
const m={...manifest,name:'@brajesh31-dev/detective-is-already-dead-fan-ui-code',private:true,publishConfig:{registry:'https://npm.pkg.github.com'},description:'Original source code only; all fan artwork replaced by neutral SVG placeholders.',files:manifest.files.filter(f=>f!=='tools'),scripts:{}};
fs.writeFileSync(path.join(dest,'package.json'),JSON.stringify(m,null,2)+'
');
for(const id of m.files.filter(f=>fs.existsSync(path.join(dest,f,'component.json')))){const p=path.join(dest,id,'package.json'),c=JSON.parse(fs.readFileSync(p));c.private=true;c.name+='-code';c.publishConfig={registry:'https://npm.pkg.github.com'};fs.writeFileSync(p,JSON.stringify(c,null,2)+'
')}
fs.writeFileSync(path.join(dest,'CODE_ONLY_NOTICE.md'),'# Code-only candidate

All original fan artwork is excluded and replaced by neutral SVG placeholders. Anime names and underlying character rights remain with rights holders; the MIT grant covers original software only. This private candidate has not been published.
');
m.files.push('CODE_ONLY_NOTICE.md');fs.writeFileSync(path.join(dest,'package.json'),JSON.stringify(m,null,2)+'
');
console.log('Private code-only GitHub Packages candidate staged locally:',dest);
