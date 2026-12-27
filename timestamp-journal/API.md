# Timestamp Journal — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="timestamp-journal/index.html"
        title="Timestamp Journal interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a stores {date,note} objects; draw filters by note substring. File name timestamp-journal.json is fixed.

Both date and nonblank note are required. Duplicate entries are permitted; Remove deletes selected record. Reload clears the data.

The visible selectors documented by [component.json](component.json) are `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#date` | Date | input | date | initial: 2026-12-24 |
| `#note` | Entry | textarea | textarea | initial: Teal folio catalogued; maxlength: 150 |
| `#save` | Save entry | button | button | native action |
| `#search` | Search entries | input | search | native action |
| `#export` | Export entries | button | button | native action |

## Source-specific edge behavior

Native date and trimmed nonempty note stored locally, sorted by ISO date; no automatic timestamp or clock time. Save clears note, retains date/search. Search matches note lowercase literal, not date. Duplicate records allowed, removal by object identity, export all entries even hidden by filter. Status can stay after valid Save. No actual export generated.

Native controls and named Remove rows, rebuilt without explicit focus recovery. Summary visible/total; Export disabled only on empty dataset. Avoid private entries or real timestamp surveillance.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Save Teal folio catalogued. Search nonexistent, summary 0/1 ENTRIES. Export entries includes the saved note despite the filter.

Records sort by selected date; search only affects display, and all entries export.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"timestamp-journal",run:async(page,downloadFile)=>{
await page.locator('#save').click();
  await page.locator('#search').fill('nonexistent');
  assert.equal(await page.locator('#summary').textContent(),'0/1 ENTRIES');
  assert.equal(JSON.parse(await downloadFile('Export entries',"timestamp-journal.json"))[0].note,"Teal folio catalogued");
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=timestamp-journal node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Change sample note, date defaults or export filename and update tests. Do not store real investigation logs or personal data.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
