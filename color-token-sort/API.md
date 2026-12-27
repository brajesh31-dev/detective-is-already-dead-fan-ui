# Color Token Sort — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="color-token-sort/index.html"
        title="Color Token Sort interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

ans maps six token labels to bins; a stores the user's current token-to-bin choices; check computes matching keys against ans.

A token can be recategorized; the answer key is a small deterministic illustrative set, not a color-science reference. There are no duplicate token IDs in the object.

The visible selectors documented by [component.json](component.json) are `#tokens`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#token` | Token | select | select | initial: Amber; choices: Amber, Teal, Silver, Rose, Blue, Orange |
| `#bin` | Bin | select | select | initial: Warm; choices: Warm, Cool |
| `#sort` | Sort token | button | button | native action |
| `#check` | Check bins | button | button | native action |

## Runtime-native state and host integration

Sort overwrites the selected token’s category and counts number assigned, not number correct. Check compares assignments with the fixed answer map against six; status remains stale after later Sort until Check again. No fairness or grading claim.

Visible token rows record chosen category; explicitly use Check for accuracy rather than inferring from sorted count. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

First sort Amber into Warm. Select Teal and Cool, then Sort token. Check bins; 2/6 match. Try moving an assigned token to the other bin and observe its score change.

The displayed token rows reflect the assigned bin; the count is the number assigned and the check score is the number agreeing with the sample answer map.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"color-token-sort",run:async(page,downloadFile)=>{
await page.locator('#sort').click();
  await page.locator('#token').selectOption('Teal');
  await page.locator('#bin').selectOption('Cool');
  await page.locator('#sort').click();
  await page.locator('#check').click();
  assert.equal(await page.locator('#status').textContent(),'2/6 match');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=color-token-sort node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Edit the fictional token labels, corresponding select options and answer map together. Add a regression for a changed assignment and avoid treating this as professional color classification.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
