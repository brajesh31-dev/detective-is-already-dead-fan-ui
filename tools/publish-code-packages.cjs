'use strict';
// Registry writes can occur only inside the explicitly confirmed GitHub Actions job.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const registry='https://npm.pkg.github.com',root=path.resolve(__dirname,'..'),raw=require('../package.json');
assert.equal(process.env.GITHUB_ACTIONS,'true');assert.equal(process.env.GITHUB_EVENT_NAME,'workflow_dispatch');
assert.equal(process.env.GITHUB_REF,'refs/heads/main');assert.equal(process.env.PACKAGE_CONFIRMATION,'publish-github-packages');
assert.ok(process.env.NODE_AUTH_TOKEN,'GitHub token missing');assert.ok(process.env.NPM_CONFIG_USERCONFIG,'Temporary GitHub-only npm config missing');
assert.ok(process.argv[2],'Specify verified archive directory');const dir=path.resolve(process.argv[2]);
const scope=process.env.PACKAGE_SCOPE;assert.ok(['umbrella-only','components-only','all-code-only'].includes(scope),'Select explicit scope');
const entries=JSON.parse(fs.readFileSync(path.join(dir,'packages.json'),'utf8'));
const ids=raw.files.filter(f=>fs.existsSync(path.join(root,f,'component.json'))),expected=new Set([raw.name+'-code',...ids.map(id=>require(path.join(root,id,'package.json')).name+'-code')]);
assert.equal(entries.length,expected.size);assert.equal(expected.size,59);assert.equal(new Set(entries.map(x=>x.name)).size,59);
for(const e of entries){assert.ok(expected.has(e.name),'Unexpected candidate');assert.equal(e.version,raw.version);assert.equal(e.scope,e.name===raw.name+'-code'?'umbrella':'component');assert.match(e.filename,/^[a-z\d-]+-\d+\.\d+\.\d+\.tgz$/);const file=path.join(dir,e.filename);const bytes=fs.readFileSync(file);assert.equal('sha512-'+crypto.createHash('sha512').update(bytes).digest('base64'),e.integrity);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),e.sha256);const m=JSON.parse(cp.execFileSync('tar',['-xOzf',file,'package/package.json'],{encoding:'utf8'}));assert.equal(m.name,e.name);assert.equal(m.version,e.version);assert.equal(m.private,undefined);assert.equal(m.publishConfig.registry,registry);assert.ok(!cp.execFileSync('tar',['-tzf',file],{encoding:'utf8'}).split('\n').some(p=>/\.(?:webp|png|jpe?g|gif|avif|ico)$/i.test(p)));}
const selected=entries.filter(e=>scope==='all-code-only'||(scope==='umbrella-only'&&e.scope==='umbrella')||(scope==='components-only'&&e.scope==='component'));
const env={...process.env,npm_config_registry:registry,npm_config_audit:'false',npm_config_fund:'false',npm_config_update_notifier:'false',npm_config_offline:'false'};
function query(spec){return cp.spawnSync('npm',['view',spec,'dist.integrity','--json','--registry='+registry],{encoding:'utf8',env})}
for(const e of selected){
 const spec=e.name+'@'+e.version,existing=query(spec);
 if(existing.status===0){let found;try{found=JSON.parse(existing.stdout)}catch{throw new Error('Unable to read existing version integrity: '+spec)}if(found===e.integrity){console.log('Already published with same integrity:',spec);continue}throw new Error('Existing version differs; no overwrite: '+spec)}
 if(!/E404\b|404 Not Found/i.test(existing.stdout+'\n'+existing.stderr))throw new Error('Registry lookup failed; stop without publishing '+spec);
 const result=cp.spawnSync('npm',['publish',path.join(dir,e.filename),'--registry='+registry,'--ignore-scripts'],{stdio:'inherit',env});
 if(result.status!==0)throw new Error('Publish failed; inspect registry before retry: '+spec);
 const verified=query(spec);if(verified.status!==0||JSON.parse(verified.stdout)!==e.integrity)throw new Error('Published version needs integrity verification: '+spec);
 console.log('Verified GitHub Packages version:',spec);
}
