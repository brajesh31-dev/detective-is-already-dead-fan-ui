# Club Noticeboard — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="club-noticeboard/index.html"
        title="Club Noticeboard interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads the title, subtitle and theme, writes #headline/#subtitle, and sets data-theme on #poster.

This does not post or send an announcement. Blank fields remain visible as blank. No dates, recipients or external publishing.

The visible selectors documented by [component.json](component.json) are `#poster`, `#headline`, `#subtitle`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#title` | Headline | input | input | initial: Library Club; maxlength: 40 |
| `#sub` | Subtitle | textarea | textarea | initial: Bring a puzzle book.; maxlength: 100 |
| `#theme` | Appearance | select | select | initial: Paper; choices: Paper, Teal, Amber |

## Runtime-native state and host integration

Both trimmed title and subtitle must be nonempty for PREVIEW READY, but displayed text uses raw field values. Theme only changes poster data-theme. No dispatch, official notice or publication.

Use native labels and readiness summary; no textual feedback is implied by theme choice. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Set headline Archive exhibition, select Teal, and observe the headline text and data-theme. Edit the subtitle to see the live preview.

Title/subtitle update as text; summary is PREVIEW READY only if both are nonblank, otherwise INCOMPLETE.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"club-noticeboard",run:async(page,downloadFile)=>{
await page.locator('#title').fill('Archive exhibition');
  await page.locator('#theme').selectOption('Teal');
  assert.equal(await page.locator('#headline').textContent(),'Archive exhibition');
  assert.equal(await page.locator('#poster').getAttribute('data-theme'),'Teal');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=club-noticeboard node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Customize theme CSS or default fictional message. Keep text contrast and validation aligned when adding a theme; no HTML injection.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
