# Folio Checklist — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="folio-checklist/index.html"
        title="Folio Checklist interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

names holds six fixed tasks and a stores completed titles, with draw rebuilding checkbox entries.

Completion set avoids duplicates; reset clears all. Reload resets the demonstration.

The visible selectors documented by [component.json](component.json) are `#meter`, `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#only` | only | input | checkbox | native action |
| `#clear` | Reset list | button | button | native action |

## Scenario and expected state

Check Title card; summary 1/6 COMPLETE. Enable Show remaining only: five task labels remain. Reset list returns 0/6.

Progress meter and visible labels reflect completion set; filter hides finished tasks rather than removing data.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"folio-checklist",run:async(page,downloadFile)=>{
await page.getByLabel("Title card").check();
  assert.equal(await page.locator('#summary').textContent(),'1/6 COMPLETE');
  await page.locator('#only').check();
  assert.equal(await page.locator('#list label').count(),5);
  await page.locator('#clear').click();
  assert.equal(await page.locator('#summary').textContent(),'0/6 COMPLETE');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=folio-checklist node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Replace tasks with distinct paper assembly labels and adjust progress max/count tests; preserve label and keyboard behavior.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
