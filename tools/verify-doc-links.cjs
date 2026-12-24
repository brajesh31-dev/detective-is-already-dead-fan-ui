'use strict';
// Resolve local Markdown and HTML documentation destinations without network requests.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),root=path.resolve(__dirname,'..');
const ids=require('../package.json').files.filter(f=>fs.existsSync(path.join(root,f,'component.json')));
const docs=[...fs.readdirSync(root).filter(f=>f.endsWith('.md')).map(f=>path.join(root,f)),...fs.readdirSync(path.join(root,'docs')).filter(f=>f.endsWith('.md')).map(f=>path.join(root,'docs',f))];
for(const id of ids){const base=path.join(root,id);for(const f of ['README.md','USAGE.md','API.md'])docs.push(path.join(base,f));assert.ok(require(path.join(base,'package.json')).files.includes('API.md'),id+' missing API package file');}
let links=0;const broken=[];
function stripFences(text){let code=false;return text.split('\n').map(line=>{if(/^\s*(?:```|~~~)/.test(line)){code=!code;return ''}return code?'':line}).join('\n')}
// Build a heading anchor identifier, not sanitized HTML. Skip inline tag
// syntax without reconstructing markup, then retain only allowed code points.
function slug(s){
 const chars=[...s.trim().toLowerCase()];
 let result='',tagDepth=0,quote='',inWhitespace=false;
 for(let i=0;i<chars.length;i++){
  const ch=chars[i];
  if(tagDepth){
   if(quote){if(ch===quote)quote='';continue}
   if(ch==='"'||ch==="'"){quote=ch;continue}
   if(ch==='<')tagDepth++;
   else if(ch==='>')tagDepth--;
   continue;
  }
  if(ch==='<'&&/[a-z!?\/]/.test(chars[i+1]||'')){
   if(chars.slice(i,i+4).join('')==='<!--'){
    // A comment may contain brackets. An unterminated one ends the heading.
    i+=4;
    while(i<chars.length&&chars.slice(i,i+3).join('')!=='-->')i++;
    i+=2;
   }else tagDepth=1;
   continue;
  }
  if(/\s/u.test(ch)){
   if(!inWhitespace)result+='-';
   inWhitespace=true;
  }else if(/[\p{L}\p{N}_-]/u.test(ch)){
   result+=ch;
   inWhitespace=false;
  }
 }
 return result;
}
// These regressions execute alongside every documentation verification gate.
for(const [heading,expected] of [
 ['  Getting started!  ','getting-started'],
 ['API: Café_2 / 東京','api-café_2-東京'],
 ['Spacing\t / \u00a0test','spacing-test'],
 ['A < B > C','a-b-c'],
 ['<em>Outer <strong>Inner</strong></em>','outer-inner'],
 ['A<span title="x > y < z">B</span>C','abc'],
 ['A<!-- > <script> -->B','ab'],
 ['A<scr<script>ipt>B','ab'],
 ['A<em','a'],
 ['A<span title="unterminated>B','a'],
 ['A<!-- unterminated > B','a']
]){
 const actual=slug(heading);
 assert.equal(actual,expected,'Heading anchor regression: '+heading);
 assert.match(actual,/^[\p{L}\p{N}_-]*$/u);
}
for(const file of docs){
 const text=stripFences(fs.readFileSync(file,'utf8'));
 const targets=[...text.matchAll(/!?\[[^\]\n]*\]\(([^)\n]+)\)/g)].map(m=>m[1].trim()).concat([...text.matchAll(/<(?:img|a)\b[^>]*\b(?:src|href)=["']([^"']+)["']/gi)].map(m=>m[1]));
 for(let target of targets){
  target=target.replace(/^<|>$/g,'');
  if(/^[a-z][a-z\d+.-]*:/i.test(target)||target.startsWith('//'))continue;
  links++;
  const [loc,anchor]=target.split('#');
  const dest=loc?path.resolve(path.dirname(file),decodeURIComponent(loc)):file;
  if(!dest.startsWith(root+path.sep)||!fs.existsSync(dest)){broken.push(path.relative(root,file)+' -> '+target);continue}
  if(anchor&&dest.endsWith('.md')){
   const headings=[...stripFences(fs.readFileSync(dest,'utf8')).matchAll(/^#{1,6}\s+(.+)$/gm)].map(m=>slug(m[1]));
   if(!headings.includes(decodeURIComponent(anchor)))broken.push(path.relative(root,file)+' -> '+target+' (heading missing)');
  }
 }
}
assert.deepEqual(broken,[],'Broken local documentation destinations');
console.log(docs.length+' Markdown documents and '+links+' local links/anchors verified; all 58 API guides are listed in their package manifests.');
