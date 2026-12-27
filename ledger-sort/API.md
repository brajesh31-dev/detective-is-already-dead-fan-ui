# Ledger Sort — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="ledger-sort/index.html"
        title="Ledger Sort interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is a fixed tuple array; draw sorts a copy by selected numeric field index. No edits to row values are implemented.

Sorting numeric count uses subtraction, other fields use localeCompare. The reverse checkbox simply reverses sorted output; no tie policy beyond sort implementation.

The visible selectors documented by [component.json](component.json) are `#ledger`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#sort` | Sort | select | select | initial: 0; choices: Reference (0), Title (1), Count (2) |
| `#reverse` | reverse | input | checkbox | native action |

## Source-specific edge behavior

The three fictional rows remain fixed; sort copies the array and compares numeric count for option index2, otherwise localeCompare on text key. Reverse reverses the sorted copy, not the source array. Summary remains 3 RECORDS regardless of chosen sort. No editing, financial ledger, actual data retrieval or export.

Native sort and reverse change events redraw only static row cards; persistent controls maintain focus. Read reordered row text, since unchanged summary is expected.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Select Count by exact value 2, Tea cards appears first; tick Reverse order, Folio cards becomes first.

The displayed sort reorders a copied array, leaving the source dataset unchanged.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"ledger-sort",run:async(page,downloadFile)=>{
await page.locator('#sort').selectOption({value:'2'});
  assert.match(await page.locator('#ledger .card').first().textContent(),/Tea cards/);
  await page.locator('#reverse').check();
  assert.match(await page.locator('#ledger .card').first().textContent(),/Folio cards/);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=ledger-sort node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

If adding a new column, extend tuple schema, select values and comparator. Include tests for numeric vs alphabetic sorting.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
