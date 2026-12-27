# Exhibit Poster — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="exhibit-poster/index.html"
        title="Exhibit Poster interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads headline, subtitle and selected theme and writes #headline/#subtitle plus data-theme.

Both text fields must be nonblank for PREVIEW READY. User text is rendered as textContent, not HTML.

The visible selectors documented by [component.json](component.json) are `#poster`, `#headline`, `#subtitle`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#title` | Headline | input | input | initial: Puzzle Folio Exhibition; maxlength: 40 |
| `#sub` | Subtitle | textarea | textarea | initial: A quiet collection of paper riddles.; maxlength: 100 |
| `#theme` | Appearance | select | select | initial: Paper; choices: Paper, Teal, Amber |

## Runtime-native state and host integration

Both title and subtitle trimmed nonempty are required for PREVIEW READY; raw strings remain literal DOM output. Theme changes data-theme without mutating content. No file, event registration or publication.

Labelled native fields and readiness text remain separate from decorative theme. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Change headline Archive exhibition and choose Teal. The text and themed preview update; remove subtitle to show INCOMPLETE.

Preview content and data-theme are derived from inputs; no submission, event booking or external publishing.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"exhibit-poster",run:async(page,downloadFile)=>{
await page.locator('#title').fill('Archive exhibition');
  await page.locator('#theme').selectOption('Teal');
  assert.equal(await page.locator('#headline').textContent(),'Archive exhibition');
  assert.equal(await page.locator('#poster').getAttribute('data-theme'),'Teal');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=exhibit-poster node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Customize theme styles and original default copy; add a matching option and contrast check for each theme.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
