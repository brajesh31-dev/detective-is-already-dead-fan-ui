# Chapter Progress — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="chapter-progress/index.html"
        title="Chapter Progress interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads two numeric inputs, clamps the calculated read value to total and updates the progress element and text. No timers or reading data.

Total must be 1–100, read 0–100, both integers; invalid values show INVALID and a dash instead of a percentage. No chapter records are stored.

The visible selectors documented by [component.json](component.json) are `#meter`, `#percent`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#total` | Total chapters | input | number | initial: 12; min: 1; max: 100 |
| `#read` | Read chapters | input | number | initial: 4; min: 0; max: 100 |

## Scenario and expected state

Set Read chapters to 6 while Total is 12; the percentage shows 50%. Reduce Total to 3; summary becomes 3/3 CHAPTERS because visible read count is clamped.

The progress maximum and value update, with rounded integer percentage. The raw read input can still display a higher number than the clamped output.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"chapter-progress",run:async(page,downloadFile)=>{
await page.locator('#read').fill('6');
  assert.equal(await page.locator('#percent').textContent(),'50%');
  await page.locator('#total').fill('3');
  assert.equal(await page.locator('#summary').textContent(),'3/3 CHAPTERS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=chapter-progress node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

If changing bounds, align HTML limits and JS validation; if you want the input value itself clamped, explicitly update it and add a corresponding test.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
