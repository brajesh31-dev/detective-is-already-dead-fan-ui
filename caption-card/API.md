# Caption Card — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="caption-card/index.html"
        title="Caption Card interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw sets text, textAlign and summary from native fields with no persistent state.

Blank caption yields EMPTY instead of CAPTION READY. No rendered image export or online sharing.

The visible selectors documented by [component.json](component.json) are `#print`, `#photo`, `#text`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#caption` | Caption | input | input | initial: Quiet library; maxlength: 40 |
| `#align` | Alignment | select | select | initial: left; choices: left, center, right |

## Scenario and expected state

Set caption Folio desk and Alignment right: #text updates and #print textAlign is right.

The picture remains an unchanged local CSS background; the caption is rendered as plain text.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"caption-card",run:async(page,downloadFile)=>{
await page.locator('#caption').fill('Folio desk');
  await page.locator('#align').selectOption('right');
  assert.equal(await page.locator('#text').textContent(),'Folio desk');
  assert.equal(await page.locator('#print').evaluate(e=>e.style.textAlign),'right');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=caption-card node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Adjust print padding/border in CSS and native alignment choices in HTML. Keep caption legibility and test left/center/right as needed.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
