# Paper Bunting — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="paper-bunting/index.html"
        title="Paper Bunting interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

draw generates an SVG path and n polygon elements; selected accent appears on odd indices.

Native range 3–12, all flags are ornamental. No real event setup, physical measurements or export.

The visible selectors documented by [component.json](component.json) are `#bunting`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#count` | Flags | input | range | initial: 6; min: 3; max: 12 |
| `#color` | Accent | input | color | initial: #c08d44 |

## Source-specific edge behavior

Each draw replaces SVG with one fixed curved path plus n triangle polygons. Position/width derive from count, sinusoidal y offset is decoration. Even indices keep teal #267e83, odd use chosen color; summary counts only flags, not path. No actual structural dimensions, construction procedure or export.

Native ranges and color update on input; preserve accessible SVG description and textual flag count. No interactive sub-elements; persistent control focus.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Set Flags 9; SVG contains nine polygons. Change Accent to #ffcc88 and verify second polygon uses the color.

The SVG path represents a decorative curved line, with pennants arranged according to count and alternating teal/accent.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"paper-bunting",run:async(page,downloadFile)=>{
await page.locator('#count').fill('9');
  assert.equal(await page.locator('#bunting polygon').count(),9);
  await page.locator('#color').fill('#ffcc88');
  assert.equal(await page.locator('#bunting polygon').nth(1).getAttribute('fill'),'#ffcc88');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=paper-bunting node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

Edit geometry and display dimensions carefully, preserve the count range, accessible SVG label and tests for shapes/color.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
