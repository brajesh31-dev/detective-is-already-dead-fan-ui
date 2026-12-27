# Missing Symbol — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="missing-symbol/index.html"
        title="Missing Symbol interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a stores [sequence,answer] pairs; i cycles modulo length. draw writes sequence and puzzle number; check compares selection.

Wrong answer reports Try another symbol; Next rotates the puzzle index, not a random generator. There is no scoring history.

The visible selectors documented by [component.json](component.json) are `#sequence`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#answer` | Missing shape | select | select | initial: Circle; choices: Circle, Square, Triangle |
| `#check` | Check answer | button | button | native action |
| `#next` | Next puzzle | button | button | native action |

## Source-specific edge behavior

Two fixed decorative pattern sequences alternate on Next. Check compares current answer select text with exact stored answer and writes only status. Next redraws sequence and summary, changes status to New puzzle without selecting a fresh answer automatically. No count of correct answers, randomization or scoring service.

Native Check and Next with persistent answer select, read literal status feedback; summary puzzle number is not a correctness indicator. No external assessment or download.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

First sequence ○ □ △ ○ □ ? needs Triangle; choose and Check answer, status Correct! Next puzzle, choose Circle, check correct.

The display alternates between two deterministic patterns, and check gives textual correctness feedback.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"missing-symbol",run:async(page,downloadFile)=>{
await page.locator('#answer').selectOption('Triangle');
  await page.locator('#check').click();
  assert.equal(await page.locator('#status').textContent(),'Correct!');
  await page.locator('#next').click();
  await page.locator('#answer').selectOption('Circle');
  await page.locator('#check').click();
  assert.equal(await page.locator('#status').textContent(),'Correct!');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=missing-symbol node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Add new pairs and answer choices together, avoid ambiguous patterns, and include a test for every added puzzle.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
