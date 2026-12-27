# Sequence Cards — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="sequence-cards/index.html"
        title="Sequence Cards interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is the ordered selected array; includes prevents duplicate; pop removes last; Blob export writes sequence-cards.json.

A repeated card is rejected. Remove last is disabled if empty; export disabled if empty. The array length cannot exceed distinct options.

The visible selectors documented by [component.json](component.json) are `#sequence`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#card` | Card | select | select | initial: Amber; choices: Amber, Teal, Silver, Ivory |
| `#append` | Append card | button | button | native action |
| `#remove` | Remove last | button | button | native action |
| `#export` | Export sequence | button | button | native action |

## Source-specific edge behavior

Append rejects exact duplicate choice, not necessarily a wrong puzzle order. Native choices define four distinct items; Remove pops latest. Export writes current ordered array as local JSON; both Remove and Export disabled empty. Duplicate status can remain after later success because redraw does not clear it. No external action.

Native select read on Append; static ordered cards and persistent buttons. Read count and ordering; disabled callbacks assume normal use. No export executed.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Append Amber twice; count stays 1/4 CARDS. Select Teal and append; export JSON [Amber,Teal]. Remove last to return to Amber.

The sequence order is explicit and output is a local JSON array, not a shuffled game.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"sequence-cards",run:async(page,downloadFile)=>{
await page.locator('#append').click();
  await page.locator('#append').click();
  assert.equal(await page.locator('#summary').textContent(),'1/4 CARDS');
  await page.locator('#card').selectOption('Teal');
  await page.locator('#append').click();
  assert.deepEqual(JSON.parse(await downloadFile('Export sequence','sequence-cards.json')),['Amber','Teal']);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=sequence-cards node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Replace unique option labels and update denominator and test if the number changes. To insert at arbitrary index use a separate position input and scenario.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
