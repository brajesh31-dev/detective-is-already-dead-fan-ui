# Folio Logic Desk: embedding and interaction contract

Match five fictional puzzle-book readers to distinct library desks and colored folios. Both assignments must remain unique. Check the written clues, undo and reset.

## Run independently

Open [the standalone page](index.html) in a modern browser, or use the [executable embedding example](example.html). No JavaScript framework or network dependency is required. Files must remain together so the accompanying illustration and stylesheet resolve locally.

## Actual controls

- Desk (select, `#desk`); choices: Maple, Lotus, Iris, Cedar, Moon; default Maple.
- Folio color (select, `#color`); choices: teal, rose, ivory, silver, amber; default teal.
- Assign pair (button, `#assign`).
- Check clues (button, `#check`).
- Clear reader (button, `#clear`).
- Undo edit (button, `#undo`).
- Reset puzzle (button, `#reset`).

## Observable state

The demo writes to `#readers`, `#assignments` and reports its summary in `#summary`. The `#status` region provides operation feedback when applicable. Interactive state exists only for the current page session unless the component explicitly offers a local export. Reloading resets the demonstration.

## Keyboard and responsive use

Use Tab to reach native controls, Enter or Space for buttons, and arrow keys for native selection or range controls. The original illustration is not a substitute for the interaction. The browser suite checks 930, 390 and 320 CSS-pixel widths, including reduced motion at 320, and exercises actual component state.

## Test

The [executable scenario](test.cjs) exports an async Playwright test; the umbrella runner executes this scenario against this component at all three widths. The [machine-readable manifest](component.json) lists the actual DOM contract. Run `TEST_ONLY=folio-logic-desk node tools/test-components.cjs` from the umbrella checkout with the documented Playwright runtime.

Code-only MIT; original fan illustration and anime IP are excluded. No external action or real investigation.
