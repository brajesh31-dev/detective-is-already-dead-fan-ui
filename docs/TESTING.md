# Testing

Install the pinned browser test runtime in a separate directory; the runtime under tools/test-runtime is private and locked. CI uses the Chromium headless shell only. Set PLAYWRIGHT_MODULE to its Playwright module; if using a pre-provisioned browser set PLAYWRIGHT_BROWSERS_PATH.

```sh
node tools/verify-contracts.cjs
node tools/verify-security.cjs
node tools/verify-all.cjs
bash tools/verify-pack.sh
bash tools/verify-code-release.sh
```

The component runner discovers each test.cjs from the umbrella manifest and executes its scenario with assertions against the actual standalone page. It decodes original art, checks horizontal overflow and page errors and tests exports where applicable. Gallery tests verify 58 results, category and search filters, real iframe interaction and height fitting. A separate embedding test verifies each executable example resolves its actual component. Use TEST_ONLY=component-id for a narrow component regression test. The archive shell script uses a fresh local cache and temp install directories per package with --offline, --ignore-scripts, audit/fund/update disabled. It verifies file presence after installation.
