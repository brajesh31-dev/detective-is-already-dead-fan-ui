# Book Shelf Order — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="book-shelf-order/index.html"
        title="Book Shelf Order interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is the ordered title array; h stores array copies before insertion. splice removes the selected title then inserts it at the destination.

The positional selector represents zero-based array indices even though the labels are one-based; undo restores the prior order snapshot. No drag-and-drop or cross-page persistence.

The visible selectors documented by [component.json](component.json) are `#order`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#item` | Item | select | select | initial: Amber Folio; choices: Amber Folio, Silver Notes, Teal Riddles, Ivory Book |
| `#pos` | Position | select | select | initial: 0; choices: 1 (0), 2 (1), 3 (2), 4 (3) |
| `#move` | Move item | button | button | native action |
| `#undo` | Undo move | button | button | native action |

## Runtime-native state and host integration

Visible positions 1–4 correspond to values 0–3. Move removes the selected book then inserts it at the chosen position; every Move snapshots state, even a no-op move to its existing position. Undo restores the most recent snapshot; count remains four and order is shown in rows.

Native selects and Undo button; no drag gesture. Read the row order rather than the invariant summary. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Select Ivory Book and Position 1; Move item inserts it first. Undo move restores Amber Folio as the first item. Inspect the list after each change.

The displayed list re-numbers entries and the summary remains 4 ITEMS. Each title is present exactly once.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"book-shelf-order",run:async(page,downloadFile)=>{
await page.locator('#item').selectOption("Ivory Book");
  await page.locator('#pos').selectOption({value:'0'});
  await page.locator('#move').click();
  assert.match(await page.locator('#order .card').first().textContent(),/Ivory Book/);
  await page.locator('#undo').click();
  assert.match(await page.locator('#order .card').first().textContent(),/Amber Folio/);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=book-shelf-order node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Replace the unique title labels and options together. For more titles, regenerate the position options and assert first/last moves and undo with the same cardinality.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
