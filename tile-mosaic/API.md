# Tile Mosaic — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="tile-mosaic/index.html"
        title="Tile Mosaic interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is 16 numeric values; h stores snapshots. Mirror index calculation stays within the same row.

Clear tile with the clear option. Mirror toggles whether the same change applies to reflected column; undo returns the previous complete array.

The visible selectors documented by [component.json](component.json) are `#tiles`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#tile` | Tile | select | select | initial: 1; choices: Teal (1), Amber (2), Clear (0) |
| `#mirror` | mirror | input | checkbox | native action |
| `#undo` | Undo tile | button | button | native action |

## Source-specific edge behavior

Sixteen indexed cells, selected palette0–2. When Mirror checked, a click applies selected value to the horizontally reflected column in the same four-column row; changing checkbox does not retroactively mirror. Every click stores previous snapshot, including no-op, Undo restores cell array but not current selection/mirror. No actual material construction or export.

Generated buttons named Tile N state; redraw restores focus after tile click, not after separate Undo. Summary counts nonzero cells and Undo native disabled when empty. Preserve labels and focus.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

With Mirror checked and Teal selected, press Enter on Tile 1 empty. Tile 1 and its mirrored tile populate; 2/16 TILES. Undo returns to zero.

Marker symbols, colors and labels update; history snapshots allow returning to the previous grid.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"tile-mosaic",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Tile 1 empty'}).press('Enter');
  assert.equal(await page.locator('#summary').textContent(),'2/16 TILES');
  await page.locator('#undo').click();
  assert.equal(await page.locator('#summary').textContent(),'0/16 TILES');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=tile-mosaic node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

If changing dimensions, revise mirrored index arithmetic, grid CSS, denominator and tests. Preserve keyboard focus after a redraw.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
