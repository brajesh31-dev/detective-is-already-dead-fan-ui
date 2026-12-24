# Class Timetable — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="class-timetable/index.html"
        title="Class Timetable interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a stores {name,start,end}; comparison works for normal native HH:MM values; removal deletes current index.

Missing name/start/end, start >= end and overlap reject insertion. No date, recurrence, timezone or synchronization.

The visible selectors documented by [component.json](component.json) are `#sessions`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#activity` | Activity | input | input | initial: Literature lesson; maxlength: 32 |
| `#start` | Start | input | time | initial: 15:00 |
| `#end` | End | input | time | initial: 15:30 |
| `#add` | Add session | button | button | native action |

## Scenario and expected state

Add Literature lesson 15:00–15:30. Change name to Second session, keep same interval, add: overlapping interval rejected. Change it to 16:00–16:30; count 2 SESSIONS.

Session rows list times and titles sorted by start; overlap checks use strict comparisons so adjacent sessions can coexist.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"class-timetable",run:async(page,downloadFile)=>{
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
TEST_ONLY=class-timetable node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

For an actual multi-day timetable, create a separate date-keyed model and test conflicts by day; do not assume the single-day validator handles dates.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
