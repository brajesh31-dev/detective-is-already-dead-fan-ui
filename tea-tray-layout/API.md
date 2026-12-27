# Tea Tray Layout — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="tea-tray-layout/index.html"
        title="Tea Tray Layout interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is a six-element numeric array of marker states. draw rebuilds buttons with data-mark and preserves activated cell focus.

Selecting Clear then an existing cup empties that cell; placing on an occupied cell replaces its marker. No food quantity or real catering action.

The visible selectors documented by [component.json](component.json) are `#tray`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#marker` | Marker | select | select | initial: 1; choices: Teal (1), Amber (2), Clear (0) |
| `#reset` | Empty tray | button | button | native action |

## Source-specific edge behavior

Six indexed places each hold marker0/1/2; selecting marker alone does not mutate. Cup click assigns selected value, including zero clears. Repeating same selection leaves count unchanged. Reset empties all while retaining marker selection. No actual drink, order, reservation, dietary or handling instruction.

Generated button accessible name Cup N empty/teal/amber and data-mark, re-render focuses clicked replacement. Count communicates nonzero markers. No export.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Choose Teal and press Enter on Cup 1 empty. Select Amber, activate Cup 6 empty; 2/6 CUPS. Empty tray clears all markers.

Each cell updates its symbol, style, accessible label and the number of nonempty cells.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"tea-tray-layout",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Cup 1 empty'}).press('Enter');
  await page.locator('#marker').selectOption('2');
  await page.getByRole('button',{name:'Cup 6 empty'}).click();
  assert.equal(await page.locator('#summary').textContent(),'2/6 CUPS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=tea-tray-layout node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Change colors or marker names in CSS/JS together; for additional cells adjust grid, denominator and test. Keep accessible state labels independent of color.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
