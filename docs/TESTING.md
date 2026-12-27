# Testing

Install the pinned browser test runtime in a separate directory; the runtime under tools/test-runtime is private and locked. CI uses the Chromium headless shell only. Set PLAYWRIGHT_MODULE to its Playwright module; if using a pre-provisioned browser set PLAYWRIGHT_BROWSERS_PATH.

```sh
node tools/verify-contracts.cjs
node tools/verify-security.cjs
node tools/verify-all.cjs
bash tools/verify-pack.sh
 # Historical neutral source-stage checks documented separately; not strict candidate verification.
```

The component runner discovers each test.cjs from the umbrella manifest and executes its scenario with assertions against the actual standalone page. It decodes original art, checks horizontal overflow and page errors and tests exports where applicable. Gallery tests verify 58 results, category and search filters, real iframe interaction and height fitting. A separate embedding test verifies each executable example resolves its actual component. Use TEST_ONLY=component-id for a narrow component regression test. The archive shell script uses a fresh local cache and temp install directories per package with --offline, --ignore-scripts, audit/fund/update disabled. It verifies file presence after installation.

## Exact strict archive verification

The earlier illustrated private-source archive checks cover all 59 source manifests. Historical v0.1.0 neutral stage tested 59 separate -code packages with HTML/SVG. Proposed strict v0.1.1 has 51 eligible JS/CSS controls plus umbrella, 52 per destination/scope and 156 total candidate archives only if actually built. Seven CSS-coupled controls stay source-only. No existing types at baseline; any new source-side types excluded.

For each archive inspect exact tar entry allowlist, version/name/exports, original script/style bytes and approved docs/license/metadata. Install in isolated offline consumer with lifecycle scripts disabled. Native browser tests load exact installed script/style responses in umbrella and individual forms; source host markup/art only as authorized fixture outside package. Do not claim installed evidence from source or historic neutral suite. Record actual source revision, browser, package digest and check result, distinguish live Pages, security and actual registry visibility. Public npm staging remains deferred.
