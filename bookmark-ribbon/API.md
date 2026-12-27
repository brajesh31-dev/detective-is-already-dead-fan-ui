# Bookmark Ribbon — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="bookmark-ribbon/index.html"
        title="Bookmark Ribbon interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is a Map keyed by numeric page; value contains label and color. draw sorts map entries by numeric key, and the row remove button deletes that key.

The page must be an integer from 1 to 300 and the label must be nonblank. Color comes from the native color picker; no persistent bookmark store exists.

The visible selectors documented by [component.json](component.json) are `#marks`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#page` | Page | input | number | initial: 12; min: 1; max: 300 |
| `#label` | Label | input | input | initial: First clue; maxlength: 30 |
| `#color` | Ribbon | input | color | initial: #c08d44 |
| `#save` | Save bookmark | button | button | native action |

## Runtime-native state and host integration

Page must be integer 1–300 and label trimmed nonempty. Saving an existing page replaces its label and color (not an extra bookmark); display sorted numerically by page. The previous invalid status can remain after a valid save. No exported bookmarks.

Remove buttons name page number, which uniquely identifies a row. Color is supplemental to page/label text. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Save page 12 with First clue. Enter page 3 and save; page 3 sorts before page 12. Remove page 12; 1 BOOKMARKS remains.

A row displays the page number, label and colored left border. Saving the same page replaces its value rather than creating another row.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"bookmark-ribbon",run:async(page,downloadFile)=>{
await page.locator('#save').click();
  await page.locator('#page').fill('3');
  await page.locator('#save').click();
  assert.match(await page.locator('#marks .row').first().textContent(),/^3/);
  await page.getByRole('button',{name:'Remove page 12'}).click();
  assert.equal(await page.locator('#summary').textContent(),'1 BOOKMARKS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=bookmark-ribbon node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Change the page range and corresponding HTML min/max together. Adjust ribbon CSS for visual treatment but keep a visible page and label so color is not the only identifier.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
