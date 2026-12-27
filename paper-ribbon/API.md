# Paper Ribbon — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="paper-ribbon/index.html"
        title="Paper Ribbon interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads width/color/pattern and writes computed style to #ribbon.

Width is constrained 10–80; no actual cutting dimensions, manufacturing or exports. The visual units are CSS pixels.

The visible selectors documented by [component.json](component.json) are `#ribbon`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#width` | Width | input | range | initial: 35; min: 10; max: 80 |
| `#color` | Color | input | color | initial: #c08d44 |
| `#pattern` | Pattern | select | select | initial: Solid; choices: Solid, Stripe |

## Source-specific edge behavior

Height is selected width in CSS px; Solid assigns chosen color, other pattern applies fixed 45° repeating-linear-gradient using alternating 10px color and paper strips. Summary reports requested width/pattern. This is responsive decoration not length or physical printing.

Controls listen input, preview persists. Color and pattern both depend on selected option; preserve visible textual summary and contrast. No download.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Adjust Width to 60 and Pattern to Stripe; the bar height is 60px and summary 60PX STRIPE. Change the color to update its pattern.

The preview uses CSS height and either solid color or repeating-linear-gradient.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"paper-ribbon",run:async(page,downloadFile)=>{
await page.locator('#width').fill('60');
  await page.locator('#pattern').selectOption('Stripe');
  assert.equal(await page.locator('#ribbon').evaluate(e=>e.style.height),'60px');
  assert.equal(await page.locator('#summary').textContent(),'60PX STRIPE');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=paper-ribbon node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Change stripe interval in the CSS gradient expression or replace style palette values; maintain width range and test the two patterns.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
