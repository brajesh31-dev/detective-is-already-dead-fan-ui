'use strict';
// Local preparation only. This tool does not authenticate or publish.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict'),os=require('node:os');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.argv[2]||'');
assert.ok(process.argv[2]&&out!==root&&!out.startsWith(root+path.sep),'Choose a separate empty output directory');
fs.mkdirSync(out,{recursive:true});assert.equal(fs.readdirSync(out).length,0);
const stage=path.join(out,'staged'),archives=path.join(out,'archives');fs.mkdirSync(archives);
cp.execFileSync(process.execPath,[path.join(__dirname,'stage-code-release.cjs'),stage],{stdio:'inherit'});
const raw=require('../package.json'),ids=raw.files.filter(f=>fs.existsSync(path.join(root,f,'component.json')));
assert.equal(ids.length,58);
const dirs=['.',...ids],registry='https://npm.pkg.github.com',entries=[],cache=fs.mkdtempSync(path.join(os.tmpdir(),'detective-pack-cache-'));
const env={...process.env,npm_config_cache:cache,npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',npm_config_update_notifier:'false'};
try{
 for(const dir of dirs){
  const base=path.join(stage,dir),p=path.join(base,'package.json'),m=JSON.parse(fs.readFileSync(p,'utf8'));
  const expected=dir==='.'?raw.name+'-code':require(path.join(root,dir,'package.json')).name+'-code';
  assert.equal(m.name,expected);assert.equal(m.version,raw.version);assert.equal(m.private,true);assert.equal(m.publishConfig.registry,registry);
  assert.match(m.version,/^\d+\.\d+\.\d+$/);
  // Only the ephemeral staged manifest becomes publishable. The source remains private.
  delete m.private;fs.writeFileSync(p,JSON.stringify(m,null,2)+'\n');
 }
 for(const dir of dirs){
  const base=path.join(stage,dir),m=JSON.parse(fs.readFileSync(path.join(base,'package.json'),'utf8'));
  const result=JSON.parse(cp.execFileSync('npm',['pack',base,'--pack-destination',archives,'--ignore-scripts','--offline','--no-audit','--no-fund','--json'],{env,encoding:'utf8'}))[0];
  const file=path.join(archives,result.filename);assert.equal(path.basename(file),result.filename);assert.ok(!result.files.some(x=>/\.(?:webp|jpe?g|png|gif|avif|ico)$/i.test(x.path)||/node_modules\//.test(x.path)));
  const manifest=JSON.parse(cp.execFileSync('tar',['-xOzf',file,'package/package.json'],{encoding:'utf8'}));
  assert.equal(manifest.name,m.name);assert.equal(manifest.version,m.version);assert.equal(manifest.private,undefined);assert.equal(manifest.publishConfig.registry,registry);
  const bytes=fs.readFileSync(file),integrity='sha512-'+crypto.createHash('sha512').update(bytes).digest('base64'),sha256=crypto.createHash('sha256').update(bytes).digest('hex');
  assert.equal(integrity,result.integrity);entries.push({scope:dir==='.'?'umbrella':'component',name:m.name,version:m.version,filename:result.filename,integrity,sha256});
  // Clean install each exact publishable tarball; no registry access or lifecycle scripts.
  const install=fs.mkdtempSync(path.join(out,'install-'));
  try{cp.execFileSync('npm',['install','--ignore-scripts','--no-package-lock','--offline','--no-audit','--no-fund',file],{cwd:install,env,stdio:'ignore'});const installed=path.join(install,'node_modules',m.name);assert.ok(fs.existsSync(path.join(installed,'index.html')));if(dir!=='.'){assert.ok(fs.existsSync(path.join(installed,'assets',dir+'.svg')));assert.ok(fs.existsSync(path.join(installed,'API.md')));assert.ok(fs.existsSync(path.join(installed,'USAGE.md')))}else assert.ok(fs.existsSync(path.join(installed,'CODE_ONLY_NOTICE.md')))}finally{fs.rmSync(install,{recursive:true,force:true})}
  console.log('Publishable code-only archive verified offline:',m.name);
 }
 assert.equal(entries.length,59);assert.equal(new Set(entries.map(x=>x.name)).size,59);
 fs.writeFileSync(path.join(archives,'packages.json'),JSON.stringify(entries,null,2)+'\n');
 fs.writeFileSync(path.join(archives,'SHA256SUMS'),entries.map(x=>x.sha256+'  '+x.filename).join('\n')+'\n');
 console.log('59 exact code-only archives prepared and verified. No registry publication.');
}finally{fs.rmSync(cache,{recursive:true,force:true})}
