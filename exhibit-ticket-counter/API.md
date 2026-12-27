# Exhibit Ticket Counter — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="exhibit-ticket-counter/index.html"
        title="Exhibit Ticket Counter interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

n is a local integer from 0 to 8. draw sets progress, button states, count and remaining capacity.

Reserve disabled at full; release disabled at zero. Reset clears all reservations; no external action.

The visible selectors documented by [component.json](component.json) are `#count`, `#meter`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#reserve` | Reserve sample | button | button | native action |
| `#release` | Release sample | button | button | native action |
| `#reset` | Reset tickets | button | button | native action |

## Runtime-native state and host integration

Local integer reservations capped 0–8 by disabled buttons; reserve increments, release decrements and reset sets zero. Summary is availability, count is reserved tickets. The button guards assume normal native activation. No transaction, sale or actual reservation.

Reserve disabled at eight, Release disabled at zero; meter and numeric count clarify availability. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Reserve sample twice; summary 6 AVAILABLE and 2/8 tickets. Release sample; count becomes 1/8. Reset returns zero.

The progress element and count reflect n, with 8 as fixed capacity.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"exhibit-ticket-counter",run:async(page,downloadFile)=>{
await page.locator('#reserve').click();
  await page.locator('#reserve').click();
  assert.equal(await page.locator('#summary').textContent(),'6 AVAILABLE');
  await page.locator('#release').click();
  assert.equal(await page.locator('#count').textContent(),'1/8 tickets');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=exhibit-ticket-counter node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Change capacity constant, progress max and displayed text together; test full and empty boundary behavior.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
