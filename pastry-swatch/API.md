# Pastry Swatch — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="pastry-swatch/index.html"
        title="Pastry Swatch interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw writes borderColor and borderRadius to #pastry, with original WebP defined as CSS background.

Native range limits radius to 0–35 and color picker ensures valid hex color; no actual image file is modified or exported.

The visible selectors documented by [component.json](component.json) are `#pastry`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#color` | Mat color | input | color | initial: #c08d44 |
| `#radius` | Corner radius | input | range | initial: 8; min: 0; max: 35 |

## Source-specific edge behavior

Chosen color modifies borderColor and range sets borderRadius CSS pixels. Summary reports corner radius only. Pixels are decorative host styles, no physical product measurements or alteration of raster. Exact original CSS references its WebP; held from proposed new code-only distribution.

Native color/range input; text radius readout independent of source illustration. No actual export or asset replacement.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Adjust Corner radius to 25; the CSS borderRadius becomes 25px. Pick a different Mat color to see the border update live.

The illustration stays the same; only the visual border changes. Summary reports the current corner radius.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"pastry-swatch",run:async(page,downloadFile)=>{
await page.locator('#radius').fill('25');
  assert.equal(await page.locator('#pastry').evaluate(e=>e.style.borderRadius),'25px');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=pastry-swatch node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. This artwork-dependent control is not in the verified strict v0.1.1 code-only archives; its original gallery and historical v0.1.0 edition remain distinct. An example page can be tested independently in the embedding suite.

## Change safely

Change the original image in the local asset folder only if licensed/owned; update the background path and image tests. For actual raster export, this demo would need a separate reviewed implementation.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
