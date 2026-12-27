# Token Receipt — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="token-receipt/index.html"
        title="Token Receipt interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

p maps fictional names to token values; a maps item names to quantities. Export constructs {item,count,tokens} records.

Remove deletes a row when its count reaches zero; Export is disabled if no items. No taxes, payment details, checkout or real pricing.

The visible selectors documented by [component.json](component.json) are `#items`, `#total`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#item` | Item | select | select | initial: Tea; choices: Tea, Tart, Cookie |
| `#add` | Add item | button | button | native action |
| `#export` | Export receipt | button | button | native action |

## Source-specific edge behavior

Fixed fictional point values Tea2,Tart5,Cookie3. Add increments selected item count; Remove decrements and deletes key at zero. Summary counts all units, not distinct types; total is sum price×count. Existing export local JSON contains item/count/tokens in object entry order. No actual transaction, price quote, payment or order processing.

Native select read on Add; Remove buttons dynamic and rebuilt without focus recovery. Export native disabled if empty, read item count and total. No download executed.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Add Tea twice; total 4 tokens and 2 ITEMS. Export receipt: first JSON line has count 2 and token total 4. Remove one Tea; the total becomes 2.

The receipt rows aggregate by item and recompute totals from selected counts and fixed token prices.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"token-receipt",run:async(page,downloadFile)=>{
await page.locator('#add').click();
  await page.locator('#add').click();
  assert.equal(await page.locator('#total').textContent(),'4 tokens');
  assert.equal(JSON.parse(await downloadFile('Export receipt','token-receipt.json'))[0].count,2);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=token-receipt node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

If changing the demonstration token values, update p and tests, not CSS. Do not add payment fields; use clear fictional token labels.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
