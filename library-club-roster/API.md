# Library Club Roster — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="library-club-roster/index.html"
        title="Library Club Roster interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a maps member names to role names; uniqueness is checked against all other entries before assigning.

A current member can be reassigned to an available role; one role cannot be held by two people. Remove deletes that member assignment.

The visible selectors documented by [component.json](component.json) are `#roster`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#person` | Member | select | select | initial: Kimihiko; choices: Kimihiko, Nagisa, Aki, Ren |
| `#role` | Role | select | select | initial: Folio editor; choices: Folio editor, Reader, Poster designer, Book arranger |
| `#assign` | Assign role | button | button | native action |

## Source-specific edge behavior

Person and role are exact host-owned select values, not franchise labels embedded in JS. A member can change role if no other already owns it; rejected duplicate role writes status while success/removal redraws without clearing that old message. Actual count and rows are authoritative. Provide neutral fictional labels in compatible authorized host; no external membership, real people, access control or record export.

Assign and Remove buttons operate local object; removals recreate rows and no explicit focus restoration exists. Status may be stale, so compare current summary. Existing illustrated source markup/scenario names stay outside the proposed archive.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Assign Kimihiko to Folio editor. Select Nagisa and try same role; it is rejected. Select Reader and assign; 2 ASSIGNED.

The roster contains one current role per member and a removal button; attempts to duplicate another member’s role leave state unchanged.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"library-club-roster",run:async(page,downloadFile)=>{
await page.locator('#assign').click();
  await page.locator('#person').selectOption('Nagisa');
  await page.locator('#assign').click();
  assert.equal(await page.locator('#summary').textContent(),'1 ASSIGNED');
  await page.locator('#role').selectOption('Reader');
  await page.locator('#assign').click();
  assert.equal(await page.locator('#summary').textContent(),'2 ASSIGNED');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=library-club-roster node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Update fictional member and role selects; maintain unique labels and test collision versus legitimate reassignment. This is not an actual personnel directory.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
