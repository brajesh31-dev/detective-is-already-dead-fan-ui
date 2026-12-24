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

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Change the page range and corresponding HTML min/max together. Adjust ribbon CSS for visual treatment but keep a visible page and label so color is not the only identifier.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
