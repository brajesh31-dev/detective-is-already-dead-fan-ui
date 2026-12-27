# Reading List — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="reading-list/index.html"
        title="Reading List interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

names is the immutable title list; a is a Set of completed names; draw builds labelled native checkbox rows filtered by remaining state.

Selecting a title as complete repeatedly cannot double count. If the item disappears in the filtered view, switch off the filter to inspect or uncheck it.

The visible selectors documented by [component.json](component.json) are `#meter`, `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#only` | only | input | checkbox | native action |
| `#clear` | Reset list | button | button | native action |

## Source-specific edge behavior

Five fixed titles, completion Set. Only filter hides completed; check under it removes row immediately. Clear empties Set while retaining filter, meter value always completed count. Summary count over all five, not visible rows. No actual reading records, lending or download.

Label-wrapped generated checkboxes; native change on checkbox/filter. Row redraw replaces input without explicit focus recovery. Switch filter off to revisit read items.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Mark Amber mysteries using its checkbox. 1/5 READ appears. Select Show remaining only to hide this title; four unchecked titles remain. Reset list clears progress.

The checkbox states represent read items, the progress element value and live count agree, and filtering does not alter the completion set.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"reading-list",run:async(page,downloadFile)=>{
await page.getByLabel("Amber mysteries").check();
  assert.equal(await page.locator('#summary').textContent(),'1/5 READ');
  await page.locator('#only').check();
  assert.equal(await page.locator('#list label').count(),4);
  await page.locator('#clear').click();
  assert.equal(await page.locator('#summary').textContent(),'0/5 READ');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=reading-list node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Replace labels with unique fictional titles and update progress maximum/count tests. Keep checkbox labels and do not filter by mutating the original list.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
