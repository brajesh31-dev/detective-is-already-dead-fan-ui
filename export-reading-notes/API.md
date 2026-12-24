# Export Reading Notes — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="export-reading-notes/index.html"
        title="Export Reading Notes interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a stores {date,note}; draw uses lowercased note search; export file reading-notes.json includes all records.

Blank date or note blocks save. Duplicate entries allowed; reload resets all. No remote storage, personal data collection or investigation records.

The visible selectors documented by [component.json](component.json) are `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#date` | Date | input | date | initial: 2026-12-24 |
| `#note` | Entry | textarea | textarea | initial: Puzzle notebook reflection; maxlength: 150 |
| `#save` | Save entry | button | button | native action |
| `#search` | Search entries | input | search | native action |
| `#export` | Export entries | button | button | native action |

## Scenario and expected state

Save Puzzle notebook reflection. Search nonexistent to show 0/1 ENTRIES, then Export entries and verify the original note remains in JSON.

The filtered view is separate from the complete export data; record rows are date-ordered and individually removable.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"export-reading-notes",run:async(page,downloadFile)=>{
await page.locator('#save').click();
  await page.locator('#search').fill('nonexistent');
  assert.equal(await page.locator('#summary').textContent(),'0/1 ENTRIES');
  assert.equal(JSON.parse(await downloadFile('Export entries',"reading-notes.json"))[0].note,"Puzzle notebook reflection");
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=export-reading-notes node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Adjust default example and export name in source plus scenario. Do not use it for sensitive notes; use a purpose-built storage solution if persistence is needed.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
