# Cafe Ticket Queue — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="cafe-ticket-queue/index.html"
        title="Cafe Ticket Queue interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is the waiting array, h completed stack, n monotonically increments. Completion shift and undo unshift make FIFO behavior observable.

Complete first is disabled with no waiting cards; undo is disabled with no completed history. Reopening a ticket restores its original identity.

The visible selectors documented by [component.json](component.json) are `#queue`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#item` | Sample card | select | select | initial: Tea; choices: Tea, Tart, Cookie |
| `#priority` | priority | input | checkbox | native action |
| `#add` | Add card | button | button | native action |
| `#serve` | Complete first | button | button | native action |
| `#undo` | Undo completion | button | button | native action |

## Scenario and expected state

Add Tea, choose Tart, tick Priority insertion, Add card: Tart appears first. Complete first removes it and Undo completion puts Tart back at the head.

Each ticket has a unique incrementing number and item; count reports WAITING. Priority inserts at the head, regular entries at the tail.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"cafe-ticket-queue",run:async(page,downloadFile)=>{
await page.locator('#add').click();
  await page.locator('#item').selectOption('Tart');
  await page.locator('#priority').check();
  await page.locator('#add').click();
  assert.match(await page.locator('#queue .card').first().textContent(),/Tart/);
  await page.locator('#serve').click();
  await page.locator('#undo').click();
  assert.match(await page.locator('#queue .card').first().textContent(),/Tart/);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=cafe-ticket-queue node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Edit fictional menu options; keep ticket IDs monotonic and preserve priority semantics. Add tests for multiple completion/undo and no-empty-queue operations if extending.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
