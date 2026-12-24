# Packaging Slots — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="packaging-slots/index.html"
        title="Packaging Slots interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw reads count and slots, validates and calculates the output directly; no persistent state or package records.

Tokens must be 0–100 and slots 1–12, whole integers. Invalid inputs show INVALID and a dash for boxes. This is an illustrative capacity calculation, not logistics advice.

The visible selectors documented by [component.json](component.json) are `#boxes`, `#spare`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#tokens` | Tokens | input | number | initial: 14; min: 0; max: 100 |
| `#slots` | Slots per package | input | number | initial: 5; min: 1; max: 12 |

## Scenario and expected state

Default 14 tokens at 5 slots requires 3 packages and one spare. Change tokens to 15; spare becomes 0.

The number is ceil(tokens/slots) and spare is packages × slots minus tokens.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"packaging-slots",run:async(page,downloadFile)=>{
assert.equal(await page.locator('#boxes').textContent(),'3 packages');
  await page.locator('#tokens').fill('15');
  assert.equal(await page.locator('#spare').textContent(),'0 spare');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=packaging-slots node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The same scenarios are run against staged code-only neutral placeholders via `COMPONENT_ROOT`. An example page can be tested independently in the embedding suite.

## Change safely

Adjust ranges and the input constraints together. Add test for zero tokens and slots minimum if modifying arithmetic.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights note or use the generated neutral code-only placeholders. No remote service, storage or real investigation functionality is introduced.
