# Desk Placement — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="desk-placement/index.html"
        title="Desk Placement interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is six null/name positions; lookup clears previous index, then writes selected destination. The desk pieces are A–F.

Assigning to an occupied desk replaces that desk's name; old placement of selected student is cleared. This is a local classroom diagram, not an official seating plan.

The visible selectors documented by [component.json](component.json) are `#desks`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#student` | Student | select | select | initial: Nagisa; choices: Nagisa, Aki, Ren, Kimihiko, Empty |
| `#desk` | Desk | select | select | initial: 0; choices: A (0), B (1), C (2), D (3), E (4), F (5) |
| `#assign` | Place student | button | button | native action |

## Runtime-native state and host integration

A selected sample name can occupy at most one desk: assigning it clears its previous position, replacing the target occupant without moving that occupant elsewhere. Choosing Empty clears target only. Code reads native values, with no hardcoded names in JS; existing illustrated markup records are excluded from new code-only package.

Native desk values are zero-based while visible letters represent positions. Read actual assignment rows, not just occupied count; no real students. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Assign Nagisa to desk A, then select desk C and Assign again. C contains Nagisa and A becomes Empty, while 1/6 DESKS remains.

A reassignment moves the existing student instead of duplicating them. Selecting Empty clears the selected desk.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"desk-placement",run:async(page,downloadFile)=>{
await page.locator('#assign').click();
  await page.locator('#desk').selectOption({value:'2'});
  await page.locator('#assign').click();
  assert.match(await page.locator('#desks .card').nth(2).textContent(),/Nagisa/);
  assert.equal(await page.locator('#summary').textContent(),'1/6 DESKS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=desk-placement node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

If a swap rather than replace is preferred, implement explicit swap semantics and tests. Keep options and grid count synchronized.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
