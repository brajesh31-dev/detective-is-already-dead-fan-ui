# Assignment Checklist — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="assignment-checklist/index.html"
        title="Assignment Checklist interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

names is the fixed task list; a is the Set; draw uses filter to rebuild labelled checkboxes and updates progress.

Rechecking cannot double count. Disable the filter to revisit a completed entry; reload resets the local checklist.

The visible selectors documented by [component.json](component.json) are `#meter`, `#list`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#only` | only | input | checkbox | native action |
| `#clear` | Reset list | button | button | native action |

## Runtime-native state and host integration

Completion is a Set of fixed task names. Only unchecked hides completed entries without removing completion state; meter and summary always count all five, not only visible rows. Clearing removes all completion state while leaving the filter selected.

Each generated labelled checkbox is recreated on a toggle; when filtering hides the focused item, focus can be lost. Tab to the next visible control and check the total. The visible summary is separate from the status paragraph; do not assume every redraw announces itself. The deferred classic script uses document-wide selectors, so isolate each instance in a dedicated document or iframe and retain the existing IDs and native event types. Assigning a value alone does not fire a native event. [Type-only selector map](types/component.d.ts) describes this existing source DOM, with no new runtime API.

The verified original-only GitHub v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred.

## Scenario and expected state

Mark Read chapter and enable Show remaining only; four labels remain and 1/5 DONE is visible. Reset list clears all tasks.

Progress meter, count and visible checklist reflect the same Set. Filtering hides completed tasks but does not delete them.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"assignment-checklist",run:async(page,downloadFile)=>{
await page.getByLabel("Read chapter").check();
  assert.equal(await page.locator('#summary').textContent(),'1/5 DONE');
  await page.locator('#only').check();
  assert.equal(await page.locator('#list label').count(),4);
  await page.locator('#clear').click();
  assert.equal(await page.locator('#summary').textContent(),'0/5 DONE');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=assignment-checklist node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical neutral-art/HTML harness can use `COMPONENT_ROOT`; the new strict JS/CSS-only archives contain no HTML or images and need separate archive/install and authorized host-markup checks. Do not treat older browser test evidence as new package validation. An example page can be tested independently in the embedding suite.

## Change safely

Replace fictional task titles and progress max together, and test both filter states. Avoid adding real homework tracking or private records.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note; the new strict code-only edition does not ship replacement art. No remote service, storage or real investigation functionality is introduced.
