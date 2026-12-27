# Color Swatch Mixer — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="color-swatch-mixer/index.html"
        title="Color Swatch Mixer interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

rgb parses color strings; draw maps three colors into swatches and calculates midpoint; current values are read from inputs.

Native color pickers provide six-digit hex; mixing is simple channel interpolation, not physical pigment or color-management simulation.

The visible selectors documented by [component.json](component.json) are `#swatches`, `#mix`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#a` | Ink A | input | color | initial: #267e83 |
| `#b` | Ink B | input | color | initial: #c08d44 |
| `#c` | Ink C | input | color | initial: #cbdcdf |

## Runtime-native state and host integration

Each channel is independently rounded from arithmetic RGB midpoint (Math.round), not perceptual or physical paint mixing. Output text lowercases hexadecimal while summary uppercases. This is a decorative local display, not contrast certification.

Native color selection plus text hex outputs make values available without distinguishing color alone. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Set A to black and B to white; midpoint text is #808080. Change C to see its swatch update without affecting the midpoint.

RGB channels are parsed from each hex pair and rounded after averaging A/B. C is an independent accent swatch.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"color-swatch-mixer",run:async(page,downloadFile)=>{
await page.locator('#a').fill('#000000');
  await page.locator('#b').fill('#ffffff');
  assert.equal(await page.locator('#mix').textContent(),'#808080');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=color-swatch-mixer node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Change the interpolation formula only with tests for known endpoints and rounding. Keep all hex labels visible because swatch hue alone may be inaccessible.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
