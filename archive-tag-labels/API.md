# Archive Tag Labels — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="archive-tag-labels/index.html"
        title="Archive Tag Labels interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is the Set of selected tags; draw creates remove buttons and count; export downloads archive-tags.json.

There is no free-text tag input, all tags are fictional predefined categories. Duplicate add is idempotent.

The visible selectors documented by [component.json](component.json) are `#tags`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#tag` | Tag | select | select | initial: Tea; choices: Tea, Folio, Garden, School |
| `#add` | Add tag | button | button | native action |
| `#export` | Export tags | button | button | native action |

## Runtime-native state and host integration

Add stores the selected tag in a Set; adding an existing tag does not duplicate it or change insertion order. Removing and adding again puts that tag at the end. Export disabled until at least one tag; archive-tags.json is an array of strings in current insertion order.

Generated Remove labels identify literal tags; removing recreates the row list, so re-check focus. Export is user-initiated only. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Add Tea twice; count remains 1 TAGS. Export tags downloads JSON [Tea]. Remove Tea and the list empties.

Unique tags are stored and can be removed. Export is enabled only when the set is nonempty.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"archive-tag-labels",run:async(page,downloadFile)=>{
await page.locator('#add').click();
  await page.locator('#add').click();
  assert.equal(await page.locator('#summary').textContent(),'1 TAGS');
  assert.deepEqual(JSON.parse(await downloadFile('Export tags','archive-tags.json')),['Tea']);
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=archive-tag-labels node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Adjust option labels if changing categories; preserve unique values and test duplicate and export behavior.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
