# Label Typography — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="label-typography/index.html"
        title="Label Typography interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw writes text, fontSize and textAlign to #label; there is no separate model array.

The range input restricts to 14–36. The label text is plain text, not interpreted as HTML. No actual print command.

The visible selectors documented by [component.json](component.json) are `#label`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#text` | Text | input | input | initial: Folio No. 7; maxlength: 30 |
| `#size` | Size | input | range | initial: 24; min: 14; max: 36 |
| `#align` | Alignment | select | select | initial: left; choices: left, center, right |

## Source-specific edge behavior

The label copies raw text, CSS fontSize in pixels, and textAlign from native inputs. The summary reports selected size, not line measurement, legibility, length or print dimensions. Text can be blank. No actual label printing or file export.

Native text/range/select events use input, persistent controls keep focus. Label preview may wrap; check zoom and contrast rather than assuming a chosen pixel size assures readability.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Set Size 30 and Alignment right; #label has inline font-size 30px and text-align right. Replace text to see the live content.

Each input updates the label immediately; summary reports current type size.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"label-typography",run:async(page,downloadFile)=>{
await page.locator('#size').fill('30');
  await page.locator('#align').selectOption('right');
  assert.equal(await page.locator('#label').evaluate(e=>e.style.fontSize),'30px');
  assert.equal(await page.locator('#label').evaluate(e=>e.style.textAlign),'right');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=label-typography node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Customize font stack in CSS and range bounds in HTML/JS. For more alignment choices, maintain accessible select labels and test rendered styles.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
