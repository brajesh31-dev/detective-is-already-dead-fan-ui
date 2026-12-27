# Record Filter — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="record-filter/index.html"
        title="Record Filter interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

data holds four [title,group] tuples and draw filters by native inputs.

No matches leads to zero results. Search includes reference codes because fields are joined; text matching is not fuzzy.

The visible selectors documented by [component.json](component.json) are `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#search` | Search | input | search | native action |
| `#group` | Group | select | select | initial: All; choices: All, Paper, Cafe, Puzzle |

## Source-specific edge behavior

Four fixed fictional records; query is trimmed lowercased literal substring of joined record text and category, plus exact group selection or All. Filters intersect; summary is visible match count. Zero matches empty list. No external record search, private data, investigation or export.

Persistent input/search and native group select update with input/change respectively. Static rows rebuilt, no actionable records; use text count.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Choose Paper, then type poster. The two Paper entries narrow to one matching row. Clear query and choose All to restore.

Result count derives from exact category and lowercased combined row text; no change to dataset.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"record-filter",run:async(page,downloadFile)=>{
await page.locator('#group').selectOption("Paper");
  assert.equal(await page.locator('#summary').textContent(),'2 RECORDS');
  await page.locator('#search').fill("poster");
  assert.equal(await page.locator('#summary').textContent(),'1 RECORDS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=record-filter node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Maintain matching group options and data when adding rows. For fuzzy search build separate functionality and tests; this demo intentionally uses substring matches.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
