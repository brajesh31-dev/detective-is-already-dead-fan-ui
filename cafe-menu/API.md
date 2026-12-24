# Cafe Menu — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="cafe-menu/index.html"
        title="Cafe Menu interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

data holds four [name,category] tuples. draw uses filter predicates from search and group controls.

An unmatched search gives 0 RECORDS. The menu is not dietary or shopping guidance and no payment action is present.

The visible selectors documented by [component.json](component.json) are `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#search` | Search | input | search | native action |
| `#group` | Group | select | select | initial: All; choices: All, Drink, Pastry |

## Scenario and expected state

Select Pastry; Teal tart and Berry cake display. Search berry; only Berry cake remains. Clear query and choose All to see the four records.

Filtering is a case-insensitive text match plus exact group match. It does not change the underlying menu.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"cafe-menu",run:async(page,downloadFile)=>{
await page.locator('#group').selectOption("Pastry");
  assert.equal(await page.locator('#summary').textContent(),'2 RECORDS');
  await page.locator('#search').fill("berry");
  assert.equal(await page.locator('#summary').textContent(),'1 RECORDS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=cafe-menu node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Replace fictional menu rows and category options together; preserve the second tuple field as category. Extend tests for each category if changing the dataset.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
