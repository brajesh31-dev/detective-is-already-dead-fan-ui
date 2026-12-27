# Lighting Still Life — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="lighting-still-life/index.html"
        title="Lighting Still Life interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads native range values and builds a CSS filter string on #photo; reset assigns default values.

Ranges are fixed 60–140 brightness and 0–60 warmth. Reset overrides both values. No file export or calibrated photographic correction.

The visible selectors documented by [component.json](component.json) are `#photo`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#bright` | Brightness | input | range | initial: 100; min: 60; max: 140 |
| `#warm` | Warmth | input | range | initial: 0; min: 0; max: 60 |
| `#reset` | Reset | button | button | native action |

## Source-specific edge behavior

Brightness and warmth are CSS brightness and sepia percentages on the original photo element; these do not measure camera exposure, color temperature or actual illumination. Reset sets 100 and 0. Exact original CSS contains a fixed WebP URL, so the v0.1.1 component is held from code-only distribution. No altered image output or download.

Native ranges use input and Reset is explicit. Summary reports percentages independent of actual image; test chosen values using text. Keep source art references only in illustrated source.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Set Brightness 125 and Warmth 25; computed inline filter is brightness(125%) sepia(25%). Reset restores 100% brightness and 0% warmth.

The filter is a browser effect, not an operation on the underlying WebP; summary reports both percentages.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"lighting-still-life",run:async(page,downloadFile)=>{
await page.locator('#bright').fill('125');
  await page.locator('#warm').fill('25');
  assert.equal(await page.locator('#photo').evaluate(e=>e.style.filter),'brightness(125%) sepia(25%)');
  await page.locator('#reset').click();
  assert.equal(await page.locator('#summary').textContent(),'100% BRIGHT · 0% WARM');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=lighting-still-life node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. This artwork-dependent control is not in the verified strict v0.1.1 code-only archives; its original gallery and historical v0.1.0 edition remain distinct. An example page can be tested independently in the embedding suite.

## Change safely

Modify range values and filter expressions together; verify the computed filter after edit/reset. For color-critical applications, this is illustrative only.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
