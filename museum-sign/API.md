# Museum Sign — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="museum-sign/index.html"
        title="Museum Sign interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw maps title/subtitle/theme to textContent and selected data-theme.

No real museum event posting or signage manufacture. The text is plain, not interpreted as markup.

The visible selectors documented by [component.json](component.json) are `#poster`, `#headline`, `#subtitle`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#title` | Headline | input | input | initial: Paper Gallery; maxlength: 40 |
| `#sub` | Subtitle | textarea | textarea | initial: Room A · Archive folios; maxlength: 100 |
| `#theme` | Appearance | select | select | initial: Paper; choices: Paper, Teal, Amber |

## Scenario and expected state

Change title Archive exhibition, theme Teal; the displayed headline and data-theme update. Edit room subtitle to see immediate preview.

PREVIEW READY requires both fields nonblank; empty text yields INCOMPLETE.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"museum-sign",run:async(page,downloadFile)=>{
await page.locator('#title').fill('Archive exhibition');
  await page.locator('#theme').selectOption('Teal');
  assert.equal(await page.locator('#headline').textContent(),'Archive exhibition');
  assert.equal(await page.locator('#poster').getAttribute('data-theme'),'Teal');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=museum-sign node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Adjust default room label and theme CSS; test any additional appearance choices and keep contrast legible.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
