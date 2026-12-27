# Contributor testing: scenario-first verification

This guide explains how to write an actual regression for a standalone component rather than asserting that an illustration or a click is present. The examples are drawn from the shipped source. The project's tests are functional integration tests, with additional static, archive and security checks. They do not claim exhaustive branch coverage.

## Test layers and counts

The root tools have distinct responsibilities:
- `verify-contracts.cjs` checks the 58 declared contract files, actual paths and IDs, scenario exports, examples, unique package names and SHA256-distinct art.
- `verify-security.cjs` checks the 59 private production manifests (umbrella plus components), no runtime dependencies, selected risky runtime patterns and locked test dependency integrity.
- `test-components.cjs` discovers each per-component test.cjs through the root package manifest and executes its async run method at three widths: 174 cases.
- `test-gallery.cjs` runs the real searchable gallery and its iframe interaction at those same widths: 3 cases, yielding 177 responsive cases total.
- `test-examples.cjs` opens 58 actual embedding documents at 390 width and checks embedded art and model state.
- `verify-pack.sh` packs and installs 59 illustrated private packages offline.
- Historical `verify-code-release.sh` packs and installs 59 private neutral-art/HTML candidates offline.
- Historical `prepare-code-archives.cjs` prepares 59 neutral-art/HTML -code archives offline, not strict v0.1.1 artifacts.
- Historical raw and example suites ran against the neutral stage; separately test strict installed JS/CSS at actual installed paths.

Each layer catches different defects. A static contract pass cannot prove an interaction operates. A browser pass cannot prove a package includes its required files. An offline package pass cannot prove the registry has a published version. An advisory audit cannot prove an application has no vulnerabilities.

## Set up the browser test environment

The pinned development-only Playwright version is declared in tools/test-runtime/package.json and locked by integrity in package-lock.json. Use:

```sh
npm ci --prefix tools/test-runtime --ignore-scripts --no-audit --no-fund
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
```

The browser is a development-only verification tool. The app itself has no npm runtime dependencies. In a restricted environment, if you use an existing compatible browser runtime instead of downloading the locked shell, set PLAYWRIGHT_MODULE and PLAYWRIGHT_BROWSERS_PATH accordingly and record the actual version. The CI gate uses the pinned runtime, not whichever browser is on a local machine.

## Write the smallest real scenario

A component test module exports `{name, run}` with an async run(page, downloadFile) function. The harness navigates to its standalone entrypoint, checks the primary image decode and horizontal overflow, collects page errors, runs the scenario, and produces a screenshot. Write the assertion to observe the state transition, not just button existence.

For example, a meaningful validation test for Puzzle Calendar:
1. Click Add session with the initial time range.
2. Fill a second activity title but leave the same interval.
3. Click Add session again.
4. Assert that #status contains the overlap rejection.
5. Assert that the session count remains one.
6. Change start and end to a non-overlapping range.
7. Add and assert count two.

This covers acceptance, rejection and subsequent valid operation. Clicking both buttons without checking the actual state would not prove the intended validator exists. The per-component [API reference](../puzzle-calendar/API.md) includes the exact executable scenario.

### Native selector caution

Use getByRole/getByLabel where a stable accessible name exists. Static form IDs are defined in component.json. A native select's displayed label can differ from its actual value; use `selectOption({value:'2'})` if an option label could also be interpreted as another value. This distinction was observed during development of a desk-position test. Do not treat a failed test selector as a reason to bypass testing; inspect the actual inputValue and model state, then correct the assertion or fix the implementation.

Dynamic buttons may rebuild the model. Use locators that resolve the new elements rather than holding a stale DOM element handle. If a tile name changes from unknown to yes, target the new accessible name after cycling.

### Inspect actual downloads

Several demos provide local JSON exports using a Blob URL. The test harness's downloadFile helper expects a button accessible name and an output filename. It waits for the actual browser download, checks suggestedFilename and reads the file. Assert the parsed JSON contents, including whether the export is full data or filtered display. For example, Reading Journal exports all entries even when its search returns zero visible rows.

Do not assert that clicking Export is sufficient. It could create the wrong filename, incorrect content or no download at all. The gallery search test similarly opens the real iframe and changes a control inside it rather than counting static cards alone.

## Add a regression after an identified bug

Record what was observed, which workflow failed, and the exact expected behavior. Reproduce in the existing scenario or add the narrowest assertion that fails on the bug. Make the substantive source fix in one genuinely changed file commit, then the scenario change in its own commit. If public control fields change, update contracts and guides separately. Run TEST_ONLY=component-id node tools/test-components.cjs from the umbrella root after configuring the browser runtime.

A passing targeted test is useful evidence, but shared assumptions may still be broken. If you change gallery.js or a general packaging tool, run the full suite, examples and applicable strict package checks. If you add an external package dependency, do not bypass the zero-runtime-dependency guard: reconsider architecture and obtain appropriate review.

## Strict installed candidate testing

The historic neutral-art/HTML v0.1.0 stage was distinct. Proposed v0.1.1 uses 51 eligible original JS/CSS pairs, plus one umbrella per scope. Seven CSS-art modules including Folio Logic Desk are source-only. For strict test install exact audited archive offline into an isolated consumer, verify manifest identity, exports, allowlist and unchanged original JS/CSS hashes. No HTML/art/neutral replacements/examples or newly authored source types are package content.

Use independently authorized source markup and artwork as test fixture outside archive, but load actual installed JS/CSS response paths. Assert returned bytes equal source, native state after real actions and expected download with synthetic text where appropriate. Test both individual and umbrella forms. Do not fallback to source runtime; that would test source rather than installed artifact. Host values for Library Club Roster are synthetic; no named franchise values in candidate metadata. Archive, installed browser and source/Pages gates are independently reported.

## Evidence and claims

Report exact passed counts, source SHA, browser version and any known limitation. The historical baseline records 177 responsive cases, 58 embedding cases, 59 illustrated offline installs, and separate historical 59 private and 59 publishable neutral-art/HTML installs and staged browser cases. These are not new strict v0.1.1 results. A local locked dependency audit is point-in-time and new results need independent verification. A future release must rerun the gates against its intended version.

Do not claim formal accessibility or security certification from these checks. See [Accessibility evaluation](ACCESSIBILITY_EVALUATION.md) and [Threat model](THREAT_MODEL.md). If a check cannot be run, identify the specific blocker and avoid reporting it as passed.
