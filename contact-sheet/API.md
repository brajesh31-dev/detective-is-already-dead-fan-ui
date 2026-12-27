# Contact Sheet — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="contact-sheet/index.html"
        title="Contact Sheet interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

names array represents proof titles, a Set stores selected labels, and draw rebuilds native checkboxes.

This is a label-based contact-sheet selection, not an image pixel editor or photo export. Repeated selection does not duplicate the count.

The visible selectors documented by [component.json](component.json) are `#meter`, `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#only` | only | input | checkbox | native action |
| `#clear` | Reset list | button | button | native action |

## Runtime-native state and host integration

Set of six fixed named items; Only unchecked/remaining hides selected entries without clearing selection. Meter and count name all six independent of filter. Clear empties the Set and preserves filter selection. No uploaded or exported photos.

Generated checkboxes labelled by text are rebuilt; filtering can remove focused checkbox and require Tab navigation. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Check Folio table and select Show remaining only. The summary reaches 1/6 SELECTED and five unselected cards remain. Reset list restores all.

The progress model tracks selected proof names; the remaining filter hides selected proofs but does not change count.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"contact-sheet",run:async(page,downloadFile)=>{
await page.getByLabel("Folio table").check();
  assert.equal(await page.locator('#summary').textContent(),'1/6 SELECTED');
  await page.locator('#only').check();
  assert.equal(await page.locator('#list label').count(),5);
  await page.locator('#clear').click();
  assert.equal(await page.locator('#summary').textContent(),'0/6 SELECTED');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=contact-sheet node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Rename existing proof labels and max together; if adding per-proof imagery or actual file exports, implement and test explicitly.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
