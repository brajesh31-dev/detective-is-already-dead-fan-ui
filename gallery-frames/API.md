# Gallery Frames — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="gallery-frames/index.html"
        title="Gallery Frames interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a stores {n,m} objects, swap exchanges adjacent objects; draw constructs frame labels and data-mat attributes.

Swap next disabled for last position; mat applies to current position. No image file changes or export.

The visible selectors documented by [component.json](component.json) are `#frames`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#frame` | Frame | select | select | initial: 0; choices: A (0), B (1), C (2), D (3) |
| `#mat` | Mat | select | select | initial: teal; choices: Teal (teal), Amber (amber), Ivory (ivory) |
| `#apply` | Apply mat | button | button | native action |
| `#swap` | Swap next | button | button | native action |

## Runtime-native state and host integration

Apply changes selected slot’s mat, Swap exchanges with following slot and disables at fourth position. Selection is a zero-based slot, not a frame identity; after swapping, selected slot and mat input remain unchanged while the frame and its stored mat travel together. Selecting a frame does not load its stored mat. Held source-only due fixed CSS art URL.

Native slot/mat selects; visible frame name identifies row but color state is supplemental. At final slot Swap is disabled. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

This chapter is held source-only in the new edition due to fixed artwork and/or franchise-data coupling. No v0.1.1 registry installation is offered; use the authorized illustrated source. Historical v0.1.0 neutral-art/HTML release artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Choose Amber mat for frame A and Apply mat; first frame data-mat=amber. Swap next; Folio is now second.

The ordered frame objects keep their own mat property when swapped, so styling follows the frame rather than cell.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"gallery-frames",run:async(page,downloadFile)=>{
await page.locator('#mat').selectOption('amber');
  await page.locator('#apply').click();
  assert.equal(await page.locator('#frames .frame').first().getAttribute('data-mat'),'amber');
  await page.locator('#swap').click();
  assert.equal(await page.locator('#frames .frame').nth(1).textContent(),'Folio');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=gallery-frames node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Adjust frame art or mat rules only with owned images. Add more frames with matching selector options, last-position checks and responsive grid.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
