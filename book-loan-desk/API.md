# Book Loan Desk — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="book-loan-desk/index.html"
        title="Book Loan Desk interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a maps each fictional title to a reader name or null. draw generates a row and conditional Return button from each object entry.

An unavailable book cannot be lent again; returning a book resets its value to null. No dates, external accounts, real borrowers or payment.

The visible selectors documented by [component.json](component.json) are `#books`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#book` | Book | select | select | initial: Silver puzzle; choices: Silver puzzle, Amber journal, Teal atlas |
| `#reader` | Reader | select | select | initial: Siesta; choices: Siesta, Kimihiko, Nagisa |
| `#lend` | Lend book | button | button | native action |

## Scenario and expected state

Lend Silver puzzle to the selected reader. Click Lend book again; the already-lent item is rejected and 1 LOANS remains. Choose Return Silver puzzle; no loans remain.

Rows show Available or the assigned reader; Return buttons exist only for lent books. The summary counts borrowed titles.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"book-loan-desk",run:async(page,downloadFile)=>{
await page.locator('#lend').click();
  await page.locator('#lend').click();
  assert.equal(await page.locator('#summary').textContent(),'1 LOANS');
  await page.getByRole('button',{name:'Return Silver puzzle'}).click();
  assert.equal(await page.locator('#summary').textContent(),'0 LOANS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=book-loan-desk node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Replace book and reader options together with the book keys. If supporting multiple copies, redesign inventory model and availability checks; this version intentionally models one copy.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
