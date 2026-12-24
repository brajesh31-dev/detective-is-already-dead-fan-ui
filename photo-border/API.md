# Photo Border — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="photo-border/index.html"
        title="Photo Border interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw writes borderColor, borderWidth and borderRadius on #photo; summary shows mat width.

Width 3–25 and Radius 0–40 are native range values. The output is a screen preview, not an exported image.

The visible selectors documented by [component.json](component.json) are `#photo`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#color` | Mat | input | color | initial: #c08d44 |
| `#width` | Width | input | range | initial: 9; min: 3; max: 25 |
| `#radius` | Radius | input | range | initial: 0; min: 0; max: 40 |

## Scenario and expected state

Set Width 20 and Radius 25; the preview style reports 20px and 25px. Pick another mat color and inspect it live.

The underlying image is unchanged; border style is independent of the original asset.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"photo-border",run:async(page,downloadFile)=>{
await page.locator('#width').fill('20');
  await page.locator('#radius').fill('25');
  assert.equal(await page.locator('#photo').evaluate(e=>e.style.borderWidth),'20px');
  assert.equal(await page.locator('#photo').evaluate(e=>e.style.borderRadius),'25px');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=photo-border node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Change CSS aspect-ratio and border bounds carefully; verify at 320 width to avoid overflow. Do not claim physical printing dimensions or image export.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
