# Folio Index — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="folio-index/index.html"
        title="Folio Index interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

data is a fixed array of row tuples, with group in the second field. Search and group values are read on each draw, giving deterministic filter intersections.

Search is trimmed, case-insensitive, and matches the joined row text; the category match is exact. No results is a legitimate empty state rather than an error.

The visible selectors documented by [component.json](component.json) are `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#search` | Search | input | search | native action |
| `#group` | Group | select | select | initial: All; choices: All, Colors, Shapes, Numbers |

## Scenario and expected state

Select Colors; the list shows A01 Amber riddle and A04 Rose pattern. Type rose into Search; one record remains. Clear text and choose All to restore the full collection.

The list is regenerated from the original dataset rather than mutating catalog rows; #summary reports the result count.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"folio-index",run:async(page,downloadFile)=>{
await page.locator('#group').selectOption("Colors");
  assert.equal(await page.locator('#summary').textContent(),'2 RECORDS');
  await page.locator('#search').fill("rose");
  assert.equal(await page.locator('#summary').textContent(),'1 RECORDS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=folio-index node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Modify data and select options together; keep each row's second entry equal to one category label. Use text-only values rather than markup or personal information.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
