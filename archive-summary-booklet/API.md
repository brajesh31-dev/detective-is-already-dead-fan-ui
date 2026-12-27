# Archive Summary Booklet — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="archive-summary-booklet/index.html"
        title="Archive Summary Booklet interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw validates inputs and computes independent number outputs; no print file or saved state.

Pages 1–300, signature size 1–16, both integers. Invalid inputs show INVALID and an em dash. This is a simple planning calculation, not professional printing imposition.

The visible selectors documented by [component.json](component.json) are `#booklet`, `#blanks`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#pages` | Pages | input | number | initial: 25; min: 1; max: 300 |
| `#signature` | Pages per signature | input | number | initial: 8; min: 1; max: 16 |

## Runtime-native state and host integration

Changing either number triggers input. Invalid values set summary INVALID and booklet to an em dash but do not update the blank-pages output; it can still display the previous valid calculation. Blank fields coerce to zero and fail the lower bounds. Treat blank count as meaningful only when summary VALID.

Keyboard-edit both labelled numeric inputs and read the validity summary before the secondary blank-page count. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Default 25 pages, 8 pages/signature yields 4 signatures and seven blanks. Set pages 24; blanks become 0.

Signature count is ceiling division, blank pages are signatures × capacity minus pages.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"archive-summary-booklet",run:async(page,downloadFile)=>{
assert.equal(await page.locator('#booklet').textContent(),'4 signatures');
  await page.locator('#pages').fill('24');
  assert.equal(await page.locator('#blanks').textContent(),'0 blank pages');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=archive-summary-booklet node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

If changing ranges adjust HTML and validation together. For physical booklet production, add verified imposition rules separately instead of treating this count as print instructions.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
