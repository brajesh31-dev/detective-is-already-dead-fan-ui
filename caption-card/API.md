# Caption Card — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="caption-card/index.html"
        title="Caption Card interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw sets text, textAlign and summary from native fields with no persistent state.

Blank caption yields EMPTY instead of CAPTION READY. No rendered image export or online sharing.

The visible selectors documented by [component.json](component.json) are `#print`, `#photo`, `#text`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#caption` | Caption | input | input | initial: Quiet library; maxlength: 40 |
| `#align` | Alignment | select | select | initial: left; choices: left, center, right |

## Runtime-native state and host integration

Caption is copied literally and text alignment uses selected CSS value. Readiness tests trimmed text only; blank caption is allowed and yields EMPTY. This illustrated source depends on a fixed art URL and remains source-only. No PDF or image export.

Labels and text output describe caption independent of picture; alignment is decorative rather than a semantic change. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

This chapter is held source-only in the new edition due to fixed artwork and/or franchise-data coupling. No v0.1.1 registry installation is offered; use the authorized illustrated source. Historical v0.1.0 neutral-art/HTML release artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Set caption Folio desk and Alignment right: #text updates and #print textAlign is right.

The picture remains an unchanged local CSS background; the caption is rendered as plain text.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"caption-card",run:async(page,downloadFile)=>{
await page.locator('#caption').fill('Folio desk');
  await page.locator('#align').selectOption('right');
  assert.equal(await page.locator('#text').textContent(),'Folio desk');
  assert.equal(await page.locator('#print').evaluate(e=>e.style.textAlign),'right');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=caption-card node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Adjust print padding/border in CSS and native alignment choices in HTML. Keep caption legibility and test left/center/right as needed.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
