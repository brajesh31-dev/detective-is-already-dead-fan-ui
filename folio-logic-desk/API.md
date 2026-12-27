# Folio Logic Desk — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="folio-logic-desk/index.html"
        title="Folio Logic Desk interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

The names, colors, target and assignment arrays in the IIFE are the puzzle model; selected is the active reader index, h the undo history, checked controls feedback. A redraw preserves focus when a reader button is selected. The DOM model contains reader buttons and assignment rows.

A desk or folio already assigned to another reader blocks the entire operation, so no overlapping state is created. Clear reader removes only the selected pair; Reset clears all; Undo restores the previous full assignment array.

The visible selectors documented by [component.json](component.json) are `#readers`, `#assignments`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#desk` | Desk | select | select | initial: Maple; choices: Maple, Lotus, Iris, Cedar, Moon |
| `#color` | Folio color | select | select | initial: teal; choices: teal, rose, ivory, silver, amber |
| `#assign` | Assign pair | button | button | native action |
| `#check` | Check clues | button | button | native action |
| `#clear` | Clear reader | button | button | native action |
| `#undo` | Undo edit | button | button | native action |
| `#reset` | Reset puzzle | button | button | native action |

## Runtime-native state and host integration

Assignment pairs require distinct desk and color across readers; assigning to same reader replaces their old pair. Snapshot precedes valid edits, clear and reset. Check evaluates the current fixed puzzle only; later edit clears checked styling but may leave status stale. Choosing an already-assigned reader loads stored values, while unassigned selection leaves current input choices unchanged. Held source-only because fixed named franchise records and CSS art coupling.

Generated reader buttons have aria-pressed and explicit names, selection redraw restores focus; check output text and assignment rows, not color alone. No actual profiling or investigative use. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

This chapter is held source-only in the new edition due to fixed artwork and/or franchise-data coupling. No v0.1.1 registry installation is offered; use the authorized illustrated source. Historical v0.1.0 neutral-art/HTML release artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Start at 0/5 PAIRS. Select Siesta, choose Iris and silver, Assign pair. Select Kimihiko and try Assign without changing the choices: the duplicate is rejected. Set Cedar/amber, then Nagisa Lotus/teal, Aki Moon/rose, Ren Maple/ivory; Check clues.

All five pairs solved! Undo returns to 4/5 PAIRS. The reader portraits remain fixed while the live assignments and color swatches change.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"folio-logic-desk",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Select Siesta'}).press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('aria-label')),'Select Siesta');
  await page.locator('#desk').selectOption('Iris');
  await page.locator('#color').selectOption('silver');
  await page.locator('#assign').click();
  await page.getByRole('button',{name:'Select Kimihiko'}).click();
  await page.locator('#assign').click();
  assert.match(await page.locator('#status').textContent(),/already assigned/);
  await page.locator('#desk').selectOption('Cedar');
  await page.locator('#color').selectOption('amber');
  await page.locator('#assign').click();
  await page.getByRole('button',{name:'Select Nagisa'}).click();
  await page.locator('#desk').selectOption('Lotus');
  await page.locator('#color').selectOption('teal');
  await page.locator('#assign').click();
  await page.getByRole('button',{name:'Select Aki'}).click();
  await page.locator('#desk').selectOption('Moon');
  await page.locator('#color').selectOption('rose');
  await page.locator('#assign').click();
  await page.getByRole('button',{name:'Select Ren'}).click();
  await page.locator('#desk').selectOption('Maple');
  await page.locator('#color').selectOption('ivory');
  await page.locator('#assign').click();
  await page.locator('#check').click();
  assert.equal(await page.locator('#status').textContent(),'All five pairs solved!');
  await page.locator('#undo').click();
  assert.equal(await page.locator('#summary').textContent(),'4/5 PAIRS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=folio-logic-desk node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Edit the fictional clue text and target array together; maintain equal reader, desk and color cardinality and update the scenario. The hero image uses a 5-column sprite; change the image or its number of panels only with matching CSS positions and portrait alt/labels.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
