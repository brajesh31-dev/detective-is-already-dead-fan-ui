# Envelope Layout — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="envelope-layout/index.html"
        title="Envelope Layout interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

side is a string toggled between front/back; draw updates label text, seal background and data-side.

Flip is visual only, not a mail send. Blank label remains blank; no recipient validation or external contact.

The visible selectors documented by [component.json](component.json) are `#envelope`, `#name-out`, `#seal`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#name` | Label | input | input | initial: Library Club; maxlength: 32 |
| `#color` | Seal | input | color | initial: #c08d44 |
| `#flip` | Flip envelope | button | button | native action |

## Runtime-native state and host integration

Name is mirrored exactly, seal color updates inline, and Flip changes front/back CSS dataset only. Flipping retains current name and color; no address validation, sending, printing or export.

Use labelled native inputs and Flip; summary announces FRONT or BACK visually rather than relying on geometry. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Click Flip envelope; summary becomes BACK and data-side=back. Edit Label to Puzzle Club; live preview updates. Flip again to return FRONT.

The envelope changes background treatment according to side and retains the label and seal color.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"envelope-layout",run:async(page,downloadFile)=>{
await page.locator('#flip').click();
  assert.equal(await page.locator('#envelope').getAttribute('data-side'),'back');
  await page.locator('#name').fill('Puzzle Club');
  assert.equal(await page.locator('#name-out').textContent(),'Puzzle Club');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=envelope-layout node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Adjust the front/back styling via [data-side] rules; if adding more views, update the toggle logic and test both directions.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
