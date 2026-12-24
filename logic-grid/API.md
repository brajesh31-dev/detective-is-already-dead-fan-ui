# Logic Grid — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="logic-grid/index.html"
        title="Logic Grid interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is a nine-number array with 0 unknown, 1 yes, 2 no; draw reconstructs native buttons and restores focus to the activated cell.

A third activation wraps back to unknown; no row or column consistency constraint is imposed. Reset loses assumptions; no undo or export is implemented.

The visible selectors documented by [component.json](component.json) are `#grid`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#reset` | Reset grid | button | button | native action |

## Scenario and expected state

Press Enter on Cell 1 unknown; it becomes yes. Activate it again to mark no, observe 1/9 MARKED, then Reset grid to clear everything.

Each cell label and color marker changes through three states. The count includes both yes and no, meaning explicitly marked cells.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"logic-grid",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Cell 1 unknown'}).press('Enter');
  await page.getByRole('button',{name:'Cell 1 yes'}).click();
  assert.equal(await page.getByRole('button',{name:'Cell 1 no'}).count(),1);
  await page.locator('#reset').click();
  assert.equal(await page.locator('#summary').textContent(),'0/9 MARKED');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=logic-grid node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Change the matrix size only with matching grid CSS, count denominator, initial array and tests. Keep accessible labels explicit even if symbols/colors change.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
