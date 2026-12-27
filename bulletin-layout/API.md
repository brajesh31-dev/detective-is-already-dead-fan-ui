# Bulletin Layout — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="bulletin-layout/index.html"
        title="Bulletin Layout interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads layout/spacing, updates #board CSS grid and reconstructs static card labels.

This is a responsive layout demonstration, not a real bulletin posting system. Native spacing range is 3–16.

The visible selectors documented by [component.json](component.json) are `#board`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#layout` | Layout | select | select | initial: 1; choices: Stacked (1), Two columns (2), Three columns (3) |
| `#gap` | Spacing | input | range | initial: 8; min: 3; max: 16 |

## Runtime-native state and host integration

Native layout and gap controls feed CSS gridTemplateColumns and gap on each input. The same three fixed cards are rebuilt; no content editing or arrangement by dragging. At one column the gap still separates vertical cards.

Select and range labels describe the layout; card text and DOM reading order do not change with the visual grid. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Choose Three columns (value 3), set spacing 14. Board gap is 14px and summary 3 COLUMNS.

CSS gridTemplateColumns and gap are updated; the same three cards retain their data.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"bulletin-layout",run:async(page,downloadFile)=>{
await page.locator('#layout').selectOption({value:'3'});
  await page.locator('#gap').fill('14');
  assert.equal(await page.locator('#board').evaluate(e=>e.style.gap),'14px');
  assert.equal(await page.locator('#summary').textContent(),'3 COLUMNS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=bulletin-layout node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Change card list or column options, preserve minmax(0,1fr) so narrow viewports do not overflow, test 320 width.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
