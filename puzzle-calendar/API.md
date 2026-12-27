# Puzzle Calendar — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="puzzle-calendar/index.html"
        title="Puzzle Calendar interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is an array of local {name,start,end} records; start/end are HTML time strings, sorted lexicographically. No dates, timezone or real calendar are involved.

Blank name/time, start at or after end, and an overlap reject insertion. Adjacent intervals are accepted because overlap checks use strict comparisons. Removes use the current row index.

The visible selectors documented by [component.json](component.json) are `#sessions`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#activity` | Activity | input | input | initial: Logic puzzle; maxlength: 32 |
| `#start` | Start | input | time | initial: 15:00 |
| `#end` | End | input | time | initial: 15:30 |
| `#add` | Add session | button | button | native action |

## Source-specific edge behavior

Adds trimmed nonempty activity name with native same-day times; rejects empty/reversed/equal interval or strict overlap with existing. Touching endpoints accepted. Successful records sorted by start; no date/timezone/overnight. Failed status can stay after success/removal; input remains. No real calendar or booking.

Native labelled fields, Add and dynamic Remove. Rebuild no explicit focus recovery; status may be stale. Read current ordered entries and summary. No download, external alerts or event delivery.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Add Logic puzzle with 15:00–15:30. Rename the next activity Second session but keep the same time; Add is rejected as overlapping. Set 16:00–16:30 and add successfully.

The schedule lists the actual start and end with activity names, sorted chronologically; the count reaches 2 SESSIONS.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"puzzle-calendar",run:async(page,downloadFile)=>{
await page.locator('#add').click();
  await page.locator('#activity').fill('Second session');
  await page.locator('#add').click();
  assert.match(await page.locator('#status').textContent(),/overlapping/);
  await page.locator('#start').fill('16:00');
  await page.locator('#end').fill('16:30');
  await page.locator('#add').click();
  assert.equal(await page.locator('#summary').textContent(),'2 SESSIONS');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=puzzle-calendar node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Rename sample activities and adjust default time windows in HTML. Keep HH:MM native time inputs; if adding dates, update interval comparisons and tests rather than reusing this single-day logic unchanged.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
