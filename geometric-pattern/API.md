# Geometric Pattern — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="geometric-pattern/index.html"
        title="Geometric Pattern interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw computes x/y centers and rotation for n SVG rectangles; the selected color is used on alternate indices.

Count range is 3–10, avoiding division by zero; it is decorative geometry, not a measurement or fabrication tool.

The visible selectors documented by [component.json](component.json) are `#pattern`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#count` | Diamonds | input | range | initial: 5; min: 3; max: 10 |
| `#color` | Color | input | color | initial: #267e83 |

## Source-specific edge behavior

Centers x=22+i×256/(n−1) and alternate y=68/112 in the SVG viewBox; every rect is 32×32 rotated45° about its own center. The chosen color is applied to even zero-based indices only; odd indices keep amber #c08d44. Count is bounded by native range3–10, not an independent argument validator. This is decorative geometry, not a fabrication dimension.

Both input controls update on input; SVG child shapes are static and rebuilt without changing focus on persistent range/color controls. Use summary diamond count, not color alone. No actual export.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Set Diamonds to 8; SVG contains eight rect elements. Choose #88ccaa and verify the first element fill changes.

Each diamond is a rotated rectangle at a calculated center; alternate diamonds use the amber constant.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"geometric-pattern",run:async(page,downloadFile)=>{
await page.locator('#count').fill('8');
  assert.equal(await page.locator('#pattern rect').count(),8);
  await page.locator('#color').fill('#88ccaa');
  assert.equal(await page.locator('#pattern rect').first().getAttribute('fill'),'#88ccaa');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=geometric-pattern node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Adjust the drawing dimensions or spacing formula and verify count, overflow and accessible SVG description. Preserve the minimum of two or more for division.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
