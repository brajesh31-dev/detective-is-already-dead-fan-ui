# Paper Panel Order — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="paper-panel-order/index.html"
        title="Paper Panel Order interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is the title sequence, h snapshots. splice handles insertion, and draw updates card list.

Position is one-based on screen but zero-based underlying select value. Each edit is saved in the undo array, including no-op moves.

The visible selectors documented by [component.json](component.json) are `#order`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#item` | Item | select | select | initial: Window; choices: Window, Garden, Cafe, Folio |
| `#pos` | Position | select | select | initial: 0; choices: 1 (0), 2 (1), 3 (2), 4 (3) |
| `#move` | Move item | button | button | native action |
| `#undo` | Undo move | button | button | native action |

## Source-specific edge behavior

Four fixed labels reordered on Move by removing selected item and inserting at native zero-based position. Even moving to same position records a history snapshot. Undo pops last snapshot and is disabled empty; raw callback assumes enabled. Summary count always4; no sequence validation, external list or export.

Native selects read only on Move; reordered static rows visible, no implicit reorder on selection. Persistent Move/Undo; validate rank text and disabled state.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Select Folio and Position 1, Move item, verify Folio first; Undo move restores Window first.

The list retains all four labels and re-numbers their shown position.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"paper-panel-order",run:async(page,downloadFile)=>{
await page.locator('#item').selectOption("Folio");
  await page.locator('#pos').selectOption({value:'0'});
  await page.locator('#move').click();
  assert.match(await page.locator('#order .card').first().textContent(),/Folio/);
  await page.locator('#undo').click();
  assert.match(await page.locator('#order .card').first().textContent(),/Window/);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=paper-panel-order node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Rename unique labels and update options; if adding visual panel assets, use owned assets and ensure accessible names and the scenario align.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
