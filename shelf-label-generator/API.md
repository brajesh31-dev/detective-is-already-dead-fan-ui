# Shelf Label Generator — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="shelf-label-generator/index.html"
        title="Shelf Label Generator interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads prefix/start/count from inputs and creates a fresh array of labels; no saved list exists.

Blank prefix, invalid integer start or count outside 1–12 clears the preview and shows INVALID. The start range is 1–999; resulting labels may extend beyond 999 if count overflows.

The visible selectors documented by [component.json](component.json) are `#labels`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#prefix` | Prefix | input | input | initial: LIB; maxlength: 10 |
| `#start` | Start | input | number | initial: 21; min: 1; max: 999 |
| `#count` | Count | input | number | initial: 4; min: 1; max: 12 |

## Source-specific edge behavior

Prefix trimmed nonempty, start whole1–999, count whole1–12. Generates prefix plus hyphen plus numeric start+i padded to at least3 digits; final labels may exceed999 when start near cap, no upper bound on generated suffix. Invalid clears list. No physical printing, barcode or real inventory.

Native inputs update on input; dynamic noninteractive labels use textContent. Text count indicates valid/invalid; do not rely on art or generated label format as an identity proof.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Default LIB labels start at 21. Set Start to 100 and Count to 6: the first becomes LIB-100 with six cards. Change prefix to ARCH to observe a live preview.

The label string joins prefix, a hyphen and padded three-digit number; the number of cards equals count.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"shelf-label-generator",run:async(page,downloadFile)=>{
await page.locator('#start').fill('100');
  await page.locator('#count').fill('6');
  assert.equal(await page.locator('#labels .card').count(),6);
  assert.equal(await page.locator('#labels .card').first().textContent(),'LIB-100');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=shelf-label-generator node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Edit the label formatting expression if a different identifier scheme is needed, keep numeric bounds and tests synchronized, and use CSS for border/style rather than modifying data.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
