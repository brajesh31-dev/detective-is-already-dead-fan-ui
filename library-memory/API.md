# Library Memory — API, state and QA reference

## Integration boundary

This component exposes a browser-local DOM contract, not a public JavaScript SDK or remote API. Open `index.html` directly or embed it in a same-origin application:

```html
<iframe src="library-memory/index.html"
        title="Library Memory interactive demo"
        style="width:100%;height:850px;border:0"
        referrerpolicy="no-referrer"></iframe>
```

The [actual embedding example](example.html) uses the independent entrypoint. When copying the component outside the umbrella, keep its folder structure and use `index.html` relative to the new embedding page. Adjust iframe height to suit its content; the standalone page remains available as a direct link. No cross-origin messaging API is provided.

## Model and invariants

a is fixed deck order, open is the current revealed list, done the matched Set, moves counts completed two-card turns.

An incorrect pair stays visible until the next activation; same-card repeat does nothing. Restart clears matched/open state. No random shuffle or persistence.

The visible selectors documented by [component.json](component.json) are `#cards`, `#summary`, `#status`. Treat the entrypoint and explicit selectors as integration surfaces; internal closure variables are not exported. Avoid poking implementation variables from outside. Drive the native inputs and listen to the resulting DOM instead.

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#reset` | Restart | button | button | native action |

## Source-specific edge behavior

A fixed eight-card deck has four pairs. A repeat click on single open index is ignored; two unmatched remain revealed until next enabled card click clears them and begins a new attempt. Correct pairs disable both buttons. Moves count completed pair attempts, not clicks. Reset restores identical deck. No shuffle, external scoring or saved progress.

Card names include visible motif when revealed; matched buttons disabled. Redraw attempts focus on clicked replacement, but matching may disable it and browser may refuse focus. Review keyboard progression, especially after match. No export.

[Source-only selector types](types/component.d.ts) describe compile-time IDs; no constructor, globally mutable model, or runtime export. No new type declarations are included in strict v0.1.1.

## Scenario and expected state

Press Enter on Card 1, then click Card 6; both Folio and match. Summary 1/4 PAIRS · 1 MOVES. Restart resets deck.

The opened cards reveal motif text and matched cards become disabled; moves count pairs attempted.

The exact scenario below runs in the umbrella harness with a Playwright page and its download helper. It is also stored in [test.cjs](test.cjs), so the documentation is traceable to runnable assertions:

```js
'use strict';
const assert=require('node:assert/strict');
module.exports={name:"library-memory",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Card 1',exact:true}).press('Enter');
  await page.getByRole('button',{name:'Card 6',exact:true}).click();
  assert.equal(await page.locator('#summary').textContent(),'1/4 PAIRS · 1 MOVES');
}};
```

Run the actual scenario from the repository root after installing the pinned browser test runtime:

```sh
TEST_ONLY=library-memory node tools/test-components.cjs
```

The harness uses `PLAYWRIGHT_MODULE` if provided, launches the installed Chromium shell, verifies art decoding, no page errors, no horizontal overflow at all three target widths, and invokes the component scenario. The historical v0.1.0 neutral-placeholder/HTML edition has its own `COMPONENT_ROOT` test path. The proposed strict v0.1.1 archives are separately reviewed with a compatible host; no new artifact verification is asserted by these source docs. An example page can be tested independently in the embedding suite.

## Change safely

If randomizing, use deterministic seeded test setup or update tests to locate matching pairs without relying on position. Preserve accessible card labels.

When changing controls, update the manifest, usage and API reference as well as the executable scenario, with one genuinely changed file per commit. Actual original art is not covered by the code-only MIT grant; preserve the rights notice and distinguish source images from the separately reviewed strict code-only distribution. No remote service, storage or real investigation functionality is introduced.
