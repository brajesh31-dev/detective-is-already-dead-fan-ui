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

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

If adding a new column, extend tuple schema, select values and comparator. Include tests for numeric vs alphabetic sorting.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
