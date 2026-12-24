# Folio Match — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="folio-match/index.html"
        title="Folio Match interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

ans holds expected label-to-binding pairs, a current assignments. Collision checks other labels before insertion.

Matching a label again can replace its binding with an unused one; check compares assigned pairs to the answer map. No reset/undo buttons are implemented.

The visible selectors documented by [component.json](component.json) are `#matches`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#label` | Label | select | select | initial: Moon; choices: Moon, Garden, Tea, Cloud |
| `#binding` | Binding | select | select | initial: Silver; choices: Silver, Teal, Amber, Ivory |
| `#match` | Match folio | button | button | native action |
| `#check` | Check all | button | button | native action |

## Scenario and expected state

Match Moon to Silver. Select Garden and try same Silver; rejected, 1/4 MATCHED. Pick Teal, Match folio, Check all: 2/4 correct.

Each label has at most one current binding and bindings cannot be shared across labels.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"folio-match",run:async(page,downloadFile)=>{
await page.locator('#match').click();
  await page.locator('#label').selectOption('Garden');
  await page.locator('#match').click();
  assert.equal(await page.locator('#summary').textContent(),'1/4 MATCHED');
  await page.locator('#binding').selectOption('Teal');
  await page.locator('#match').click();
  await page.locator('#check').click();
  assert.equal(await page.locator('#status').textContent(),'2/4 correct');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=folio-match node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Update both select menus and ans map if replacing puzzle labels. Ensure bindings are unique and test incorrect, duplicate and valid choices.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
