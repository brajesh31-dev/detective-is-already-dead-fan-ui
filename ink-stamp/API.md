# Ink Stamp — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="ink-stamp/index.html"
        title="Ink Stamp interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads text, shape and color and constructs a circle or rectangle plus text in #stamp.

Native text limits to five characters in the UI; there is no export or physical stamping functionality. The SVG is a preview only.

The visible selectors documented by [component.json](component.json) are `#stamp`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#text` | Text | input | input | initial: FOL; maxlength: 5 |
| `#shape` | Shape | select | select | initial: Circle; choices: Circle, Square |
| `#color` | Ink | input | color | initial: #236d73 |

## Source-specific edge behavior

Native shape Circle selects a circle centered (115,80) radius60; other declared option uses a 120×120 rectangle. Both use selected stroke6 and text centered at (115,90) in SVG coordinates. Text is literal textContent; empty text still yields shape summary. No official seal, credential, actual stamp or download.

Text, color and shape respond to native input. Preserve labelled fields and accessible SVG description; the summary is shape only, not text validation. Review chosen color contrast.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Choose Square; a rectangle replaces the circle. Change Text to TEAL; the SVG text shows TEAL. Choose a color to update the outline and text.

The SVG is reconstructed from safe DOM nodes; text uses textContent. Shape and selected ink color determine geometry and fill.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"ink-stamp",run:async(page,downloadFile)=>{
await page.locator('#shape').selectOption('Square');
  assert.equal(await page.locator('#stamp rect').count(),1);
  await page.locator('#text').fill('TEAL');
  assert.equal(await page.locator('#stamp text').textContent(),'TEAL');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=ink-stamp node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Change dimensions or add a third decorative shape in draw, update label and shape options, and verify the relevant SVG element count.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
