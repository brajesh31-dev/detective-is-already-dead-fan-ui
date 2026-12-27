'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '09280daa56b5797169ad7231616f97c76b649811';
const TESTS_SHA256 = 'f634413922c402ad8b15191aeb14bd6f3c7b26ee73c59434b6e3093ea6347938';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/detective-is-already-dead-fan-ui';
const HELD = ["caption-card", "folio-logic-desk", "gallery-frames", "lighting-still-life", "pastry-swatch", "photo-border", "photo-crop-frame"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.DETECTIVE_SOURCE
  ? path.resolve(process.env.DETECTIVE_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.DETECTIVE_AUDIT
  ? path.resolve(process.env.DETECTIVE_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

const TEST_MODULE_SHA256 = Object.freeze({
  "folio-logic-desk": "2f73f9315a7ddb6597416559490b6d4ac74989006dd83336834eb89e1bd78ee7",
  "clue-cards": "6926c96d9b69690f3e0d5fc58a77155bf001129b68882f4b0c3fecd7688b9f11",
  "folio-index": "f3894dfdba2f25b8d69efe66bab0704d8fd2ce38df4da61c1449a64798a41071",
  "logic-grid": "f76de1d8f2d6e05d7e61181154456499a0114cf4a27a314d87aef5c2984a3986",
  "color-token-sort": "552fa0a898e245abd3548dd6f703722321c8d5e1b8ea4c62497072de453062a8",
  "puzzle-calendar": "6c419381e5144cc96aa236a1f95dce008af3680b40f9742cdf79eb32d1deac59",
  "book-shelf-order": "d73a607e8e95415fbf0451e50d42b26e92ac46c473f7d293d3d01f27754b38f1",
  "reading-list": "ebc981601520a3025fe3a4f59e60c407b35974e2dbdc7414cdcec45e521406c6",
  "bookmark-ribbon": "94b41b3ac4dff77a6a69f87b57e44388123502d47fbb0b5874fb1f5c8a0e30c0",
  "shelf-label-generator": "84fedcdfa9f3040fbff48e9fa0fe4089737d9e516f501bd09f207f84e72b5e4e",
  "book-loan-desk": "3ab92eac95d902bb3b211966e287a118808dbc500fda4e2cd75450b219a61f27",
  "chapter-progress": "df2fe95a72d655f3510015e14a95e75977ec05a524dcc5dc3ea3b74c039dd263",
  "reading-journal": "3b058d9f479ad75ed1b698d75241eef8f220ee8c7ceac802b44ab4a0ff2b5ada",
  "pastry-swatch": "e7883dc396975aab967757c7c36eeaba7676a9e7daac5dbf439c9adcefcb1481",
  "cafe-menu": "1552b9fe3bb26c141fdd80965a164b80f31bc3274bbfea34f8b3a8cb20e9987e",
  "tea-tray-layout": "3b1a8907353423a5288565b87cd6980f10a0c2f532fec8880b996680ae0be465",
  "cafe-ticket-queue": "fb2e8443742707526035b9a44860067c8e8e7cf987d7e9006dca7b75c98386bc",
  "token-receipt": "1288a5ce7ee540a1764016cab54e789916004a1df89859fe052592bf0208943e",
  "packaging-slots": "1a369105fc3289f93af67bc8a2c95e6c55323e3c494da2139e92fa9a1705d46b",
  "ink-stamp": "3946055602eae40b4f2bd242eace1ff3fca8e751ce65e29575ec74a91040c759",
  "label-typography": "83a21b2dd395c8d31ccf62c9016a76a4953692b5fff745158cf82ca917697f17",
  "notebook-cover": "896e685322f8ae3c10fe10db4539aafe7b3a87d8acfabafeaad5b36c861e73b8",
  "envelope-layout": "868bf291254a4982c2c1764070bfbd1c95d392d3747220b437a9d62bfcbcb129",
  "color-swatch-mixer": "96326e2f136a75bda2e3f2fba28380e1a160014c0bcbfeb83d43611e0532ba95",
  "paper-ribbon": "abbc592b8df66b6988b63b83167a0a3342a53ef75847f9d49654fb0c9a25b609",
  "library-club-roster": "9a6bebe99d4116ac53d21d5a283bde0b9710e21c52543fb3ac8a45e3ad7751a5",
  "class-timetable": "691ecd6202c97f5c2344392115222a6801fc69c8a0d0036f85bd4241bed2e940",
  "assignment-checklist": "d2da0a941cad98bb946e0f92cda1c866f015d3470be0d396119b4406f48411a9",
  "desk-placement": "4996f756ce3a2fe36eaf32326def39cde01f7ee464363bfa4ec7c2eedf85c0af",
  "club-noticeboard": "305af4ca621a7bb2b5a967c8ff0cf0b7a6ff1546bba3465db5c9f1f76d4d6d8b",
  "stationery-stock": "9aee452ddf406ee36a2d58528e828662a9964a080af1378f045e723c4eb181cd",
  "article-headline": "6bbcdc83994d6e8b1cc14a97adcb828ed01bea8032052caf05f8d2ab81e46293",
  "photo-crop-frame": "4285ae05aa36541e090248a4105f1db0d652daf6f91fe9b94f103eda67d5ab0e",
  "lighting-still-life": "a7c61e038700743346f82f6a2c446a2d33d3ec4b65b313d547fbe3be58dc8332",
  "contact-sheet": "7f0af87f0a18ef7c34dabba60f61fea0a64c86d050bf1fe92fb83f41e510b662",
  "caption-card": "1eb30e9fed915241b12827744ad4adaeb790e4d1e9b473d6e1ee1209ca469d1b",
  "photo-border": "6d9b7ffaa4796310fe5a3eaf8f829bbe97346f6eadbfc794b62074e7318fd94c",
  "tile-mosaic": "0c98b717c16c8a9442c801f81f3fbdd0541fa2572fd4eec108b3c98fb69f8220",
  "geometric-pattern": "3f8e7eab95c1d40a9b5516728063030038c88ad306c77d571e5c69a00e337c2d",
  "missing-symbol": "8150f150a6ba3527d325ae7b70092006d92692d54877f6766d5dbd2d8f89c104",
  "library-memory": "5494e8ed8df81531b4b73f86582246438f275a01993362f6869ec2248b2cf703",
  "folio-match": "133075712963b6b0167a9350cd361edc01ccabf639cf9a647f4089ba5c1e3e3b",
  "paper-panel-order": "9e732c0cd998411a1d90eb758e19d5d37ad3247e7fb640d17d66b0736cdf1c32",
  "archive-tag-labels": "43b7c13729a5f8aef1190f873eb9d37f79ce3af35833c2c48734e9d52dec4024",
  "ledger-sort": "39a20c838d6c16e1682432ca778b12a801c21a17f448dde3b3f8cb809123da99",
  "record-filter": "ca5e4d14d9647ecebb344438f91d68ae0e41f3c974f618917acc43372f725f28",
  "chart-tally": "cc0ef2806f011e2d9296921394026cb063e27201c88002b8aa345efa500bc8ac",
  "timestamp-journal": "a334205dcda74776f4700dbfebd7e1f1fd9bcf7aae771bdb416cd54a81bf8ddb",
  "sequence-cards": "0c32613de93160a3d52a6c40999b1ea199cb46dee983ae4f8b3c548e65daa922",
  "exhibit-poster": "60a20fe7035b4b4153563e70f0552994cd04a6a356245b8a417f5edc2aa7a9ff",
  "bulletin-layout": "6c6bb3210998c29dd30502e9661f0d445cae41825f7c0800d4e5fef01191cb8a",
  "gallery-frames": "08dd3b2e19be0e95f24e44cd7028a7f8859d7641ee65544facb33b35b887fd27",
  "exhibit-ticket-counter": "210297005a1a4f452183b43d61dfe5a01cb723297f8f9080d8f1e3081a19813a",
  "paper-bunting": "5783be654cab66913def75315019d3ba1b55c393a6fc4f34e47d8e00ab8e8b1c",
  "museum-sign": "8a1007a30489a22fd67ba96eacf92fb8510ba67584ecb08847b600988ced3e51",
  "folio-checklist": "39659b34aa887f4f99b03b7219ba36400eb91294f6e27457cf9fd974638632a0",
  "archive-summary-booklet": "36908fc2e18150a54fb479608298726d12449206b3e7018fe9edf3ca226f5377",
  "export-reading-notes": "d60a9eaa3fbbfbfb07ea938047e2f70b5885c8233e357a3357d6a9321d5238dc"
});
function extractTests(catalog) {
  // Check the original shared runner and every original per-control module
  // against the verified baseline. Never execute the shared auto-run footer,
  // a held test body, or dynamically evaluated source.
  assert.equal(sha256(regularFile(path.join(root,'tools/test-components.cjs'))),TESTS_SHA256,
    'Original shared component runner changed; review against baseline');
  assert.deepEqual(sorted(Object.keys(TEST_MODULE_SHA256)),sorted(catalog.components.map(c=>c.slug)));
  const tests=new Map();
  for(const c of catalog.components){
    assert.equal(c.browserTest,'test.cjs');
    const modulePath=path.join(root,c.slug,c.browserTest);
    assert.equal(sha256(regularFile(modulePath)),TEST_MODULE_SHA256[c.slug],
      'Original native test module hash mismatch: '+c.slug);
    if(HELD.includes(c.slug)) continue;
    // These existing CommonJS files export native browser assertions. Require
    // the exact hash-checked module directly, preserving all original actions.
    const t=require(modulePath);
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(t.name,c.slug);
    assert.equal(typeof t.run,'function');
    tests.set(c.slug,t.run);
  }
  assert.equal(tests.size,51);
  assert.deepEqual([...tests.keys()],catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  return tests;
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing host-owned native input values (including
  // roster test options needed by the exact original test module); these are
  // fixture data only, absent from installed archive allowlists. Remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), rootManifest = readJSON(path.join(root, 'package.json'));
  assert.equal(rootManifest.name, '@'+SCOPE+'/detective-is-already-dead-fan-ui');
  const catalog = {components:rootManifest.files.filter(slug=>safeSlug(slug) && fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const c=readJSON(path.join(root,slug,'component.json'));
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(c.id,slug);
    assert.equal(p.name,'@'+SCOPE+'/detective-is-already-dead-'+slug);
    return {slug,entry:c.entrypoint,script:c.script,style:c.stylesheet,browserTest:c.scenario};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.1');
  assert.equal(audit.umbrellaBaseName, 'detective-is-already-dead-fan-ui-code');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 58);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,51);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'detective-is-already-dead-' + entry.slug + '-code');
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-detective-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.fail('Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.DETECTIVE_MODE, archiveRoot = process.env.DETECTIVE_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set DETECTIVE_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set DETECTIVE_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'detective-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:true});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async(button,filename)=>{
            const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:button}).click()]);
            assert.equal(dl.suggestedFilename(),filename);
            assert.equal(await dl.failure(),null,'Actual local download failed');
            const saved=await dl.path();
            assert.ok(saved,'Download bytes missing');
            return fsp.readFile(saved,'utf8');
          };
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*2,'exact installed JS/CSS byte matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

