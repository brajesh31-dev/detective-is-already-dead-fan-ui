# Photo Crop Frame — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="photo-crop-frame/index.html"
        title="Photo Crop Frame interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

data returns numeric zoom/shift plus ratio string. draw sets frame aspectRatio, photo transform and transformOrigin; export writes photo-crop.json.

Zoom is 100–180 and Shift 0–100; aspect ratios are predefined. There is no original-file modification or actual image export.

The visible selectors documented by [component.json](component.json) are `#frame`, `#photo`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#ratio` | Ratio | select | select | initial: 1/1; choices: Square (1/1), Wide (4/3), Portrait (3/4) |
| `#zoom` | Zoom | input | range | initial: 100; min: 100; max: 180 |
| `#shift` | Shift | input | range | initial: 50; min: 0; max: 100 |
| `#export` | Export settings | button | button | native action |

## Source-specific edge behavior

Frame aspect ratio assigned from select, image transform scale zoom/100 and transform-origin shift percent with vertical center. This is CSS preview, not pixel crop. Export writes only ratio, numeric zoom, shift as local JSON, no image bytes. Exact CSS references original WebP, so component is held from proposed new code-only release.

Native input events update frame; settings export explicit, no automatic save. Summary excludes shift, so compare selected field too. No export executed in review.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Set Zoom 150 and Shift 20. Export settings; JSON shift is 20 and #photo transform is scale(1.5). Choose portrait ratio to adjust frame shape.

The crop clips a scaled image inside an aspect-ratio frame; export contains ratio, zoom and shift settings, not a raster image.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"photo-crop-frame",run:async(page,downloadFile)=>{
await page.locator('#zoom').fill('150');
  await page.locator('#shift').fill('20');
  assert.equal(await page.locator('#photo').evaluate(e=>e.style.transform),'scale(1.5)');
  assert.equal(JSON.parse(await downloadFile('Export settings','photo-crop.json')).shift,20);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=photo-crop-frame node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. This artwork-dependent control is not in the verified strict v0.1.1 code-only archives; its original gallery and historical v0.1.0 edition remain distinct. An example page can be tested independently in the embedding suite.

## Change safely

Replace only licensed local art and keep CSS background cover semantics. To export raster crops, add a separate reviewed canvas implementation rather than claiming JSON is an image.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
