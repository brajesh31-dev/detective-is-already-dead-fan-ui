# Chart Tally — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="chart-tally/index.html"
        title="Chart Tally interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw collects all three inputs, sums values and creates proportional bar elements for each named category.

Native ranges allow 0–20. Bar percentages are relative distribution, not absolute calibrated quantities; sample counts have no live data.

The visible selectors documented by [component.json](component.json) are `#bars`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#a` | Folio tokens | input | range | initial: 4; min: 0; max: 20 |
| `#b` | Tea tokens | input | range | initial: 6; min: 0; max: 20 |
| `#c` | Garden tokens | input | range | initial: 3; min: 0; max: 20 |

## Runtime-native state and host integration

Three native numeric slider values sum to summary tokens. Each bar is its fraction of the sum, not a fixed maximum scale. When all zero every bar width becomes zero. Text counts remain independent of visual bar widths.

Read each named value and total; bar lengths do not need to be distinguished by color. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Set Folio tokens from 4 to 10; summary becomes 19 TOKENS and first card reads Folio · 10.

Each card bar width is its count divided by total × 100; when total is zero each width is zero.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"chart-tally",run:async(page,downloadFile)=>{
await page.locator('#a').fill('10');
  assert.equal(await page.locator('#summary').textContent(),'19 TOKENS');
  assert.match(await page.locator('#bars .card').first().textContent(),/Folio · 10/);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=chart-tally node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

If adding/removing categories, update labels, input set and output order. Retain numeric text as the accessible value rather than bar color alone.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
