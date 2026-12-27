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

## Runtime-native state and host integration

Fixed book keys each hold one selected reader value or null. Lend rejects an already loaned book without changing assignments; Return clears that book, not all of a reader’s loans. Multiple books may share a reader. Prior error status remains after successful redraw. Fictional sample only.

Return buttons exist only for currently lent books and describe the book. Generated rows are rebuilt, so confirm focus and total. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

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

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Replace book and reader options together with the book keys. If supporting multiple copies, redesign inventory model and availability checks; this version intentionally models one copy.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
