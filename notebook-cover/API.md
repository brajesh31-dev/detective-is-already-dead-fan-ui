# Notebook Cover — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="notebook-cover/index.html"
        title="Notebook Cover interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw uses title text, borderLeftColor and data-motif; CSS renders the selected background pattern.

The default title is editable and the motif choices are Plain, Dots, Grid. Blank title is rendered blank; no validation or save is implemented.

The visible selectors documented by [component.json](component.json) are `#cover`, `#title-out`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#title` | Title | input | input | initial: Puzzle Notes; maxlength: 32 |
| `#spine` | Spine | input | color | initial: #236d73 |
| `#motif` | Motif | select | select | initial: Plain; choices: Plain, Dots, Grid |

## Source-specific edge behavior

Title text is literal; spine sets borderLeftColor and motif writes data-motif. Summary reports selected motif even when title is blank. The decorative virtual cover is not printed, manufactured, published or exported.

Native input events on fields, persistent preview. Use motif selection and summary rather than interpreting spine color as actual state validation; inspect wrapping for long titles.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Select Grid; the cover uses data-motif=Grid and displays grid lines. Set title Library; the cover title updates. Choose another spine color.

Only the preview styling and text change; the design does not generate a physical notebook or downloadable raster.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"notebook-cover",run:async(page,downloadFile)=>{
await page.locator('#motif').selectOption('Grid');
  assert.equal(await page.locator('#cover').getAttribute('data-motif'),'Grid');
  await page.locator('#title').fill('Library');
  assert.equal(await page.locator('#title-out').textContent(),'Library');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=notebook-cover node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Add motif styles in the stylesheet and options in HTML together; keep title text readable and test each motif state.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
