# Article Headline — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="article-headline/index.html"
        title="Article Headline interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw writes plain text and data-theme, reads form values directly; no stored draft model.

No article is submitted, published or rendered as HTML. Empty text yields INCOMPLETE.

The visible selectors documented by [component.json](component.json) are `#poster`, `#headline`, `#subtitle`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#title` | Headline | input | input | initial: Puzzle of the Month; maxlength: 40 |
| `#sub` | Subtitle | textarea | textarea | initial: Three colors and five folios.; maxlength: 100 |
| `#theme` | Appearance | select | select | initial: Paper; choices: Paper, Teal, Amber |

## Runtime-native state and host integration

Title and subtitle input values are mirrored literally via textContent; trimmed nonempty versions of both determine PREVIEW READY. Theme changes set data-theme on poster; a whitespace-only field remains visible as typed but makes readiness INCOMPLETE. No publish or export.

Native labelled fields, including textarea, permit keyboard edits. Read readiness text, not poster color. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Enter Archive exhibition as the headline and select Teal. Verify the live headline and data-theme; adjust subtitle to preview the result.

Both title and subtitle must contain text for PREVIEW READY. Appearance changes underlying CSS only.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"article-headline",run:async(page,downloadFile)=>{
await page.locator('#title').fill('Archive exhibition');
  await page.locator('#theme').selectOption('Teal');
  assert.equal(await page.locator('#headline').textContent(),'Archive exhibition');
  assert.equal(await page.locator('#poster').getAttribute('data-theme'),'Teal');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=article-headline node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Change default headline and subtitle for your project; add theme CSS+options together and preserve plain-text output.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
