# Clue Cards — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="clue-cards/index.html"
        title="Clue Cards interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

Array a holds clue-answer pairs; i is the current index and shown is a Set of revealed indices. draw updates #clue, #answer and #summary.

The first and last navigation buttons are disabled at the ends. Repeated Reveal does not count twice because the revealed set stores one index per card.

The visible selectors documented by [component.json](component.json) are `#card`, `#clue`, `#answer`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#prev` | Previous card | button | button | native action |
| `#reveal` | Reveal answer | button | button | native action |
| `#next` | Next card | button | button | native action |

## Runtime-native state and host integration

Each of three fixed elementary question cards can be revealed once into a Set; repeated Reveal does not increment count. Prev/Next move index within disabled boundaries. Revisited cards remain revealed; no score, timer or hidden evidence search.

Prev/Next disable at edges; question and revealed answer are text, no auto-navigation or remote lookup. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

On the first clue, choose Reveal answer; it shows Green. Next card displays the second riddle, Reveal shows 8, and the count reaches 2/3 REVEALED. Previous returns to an already revealed answer.

The clue text, answer visibility, count and navigation button enabled states change; no saved data or timing logic is involved.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"clue-cards",run:async(page,downloadFile)=>{
await page.locator('#reveal').click();
  assert.equal(await page.locator('#answer').textContent(),'Green');
  await page.locator('#next').click();
  await page.locator('#reveal').click();
  assert.equal(await page.locator('#summary').textContent(),'2/3 REVEALED');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=clue-cards node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Replace only the fictional riddle/answer pairs and update the displayed count/navigation limit if adding cards. Ensure each question is answerable and test both boundaries and repeated reveal.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
