# Desk Placement — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="desk-placement/index.html"
        title="Desk Placement interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is six null/name positions; lookup clears previous index, then writes selected destination. The desk pieces are A–F.

Assigning to an occupied desk replaces that desk's name; old placement of selected student is cleared. This is a local classroom diagram, not an official seating plan.

The visible selectors documented by [component.json](component.json) are `#desks`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#student` | Student | select | select | initial: Nagisa; choices: Nagisa, Aki, Ren, Kimihiko, Empty |
| `#desk` | Desk | select | select | initial: 0; choices: A (0), B (1), C (2), D (3), E (4), F (5) |
| `#assign` | Place student | button | button | native action |

## Scenario and expected state

Assign Nagisa to desk A, then select desk C and Assign again. C contains Nagisa and A becomes Empty, while 1/6 DESKS remains.

A reassignment moves the existing student instead of duplicating them. Selecting Empty clears the selected desk.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"desk-placement",run:async(page,downloadFile)=>{
await page.locator('#assign').click();
  await page.locator('#desk').selectOption({value:'2'});
  await page.locator('#assign').click();
  assert.match(await page.locator('#desks .card').nth(2).textContent(),/Nagisa/);
  assert.equal(await page.locator('#summary').textContent(),'1/6 DESKS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=desk-placement node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

If a swap rather than replace is preferred, implement explicit swap semantics and tests. Keep options and grid count synchronized.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
