# Using Paper Panel Order

## Workflow

Organize four original paper panel labels into a reading sequence with undo.

Select Folio and Position 1, Move item, verify Folio first; Undo move restores Window first.

**Expected visible result:** The list retains all four labels and re-numbers their shown position.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#item` | Item | select | select | initial: Window; choices: Window, Garden, Cafe, Folio |
| `#pos` | Position | select | select | initial: 0; choices: 1 (0), 2 (1), 3 (2), 4 (3) |
| `#move` | Move item | button | button | native action |
| `#undo` | Undo move | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Position is one-based on screen but zero-based underlying select value. Each edit is saved in the undo array, including no-op moves.

The visible live model and status regions are `#order`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is the title sequence, h snapshots. splice handles insertion, and draw updates card list.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native selects read only on Move; reordered static rows visible, no implicit reorder on selection. Persistent Move/Undo; validate rank text and disabled state.

Four fixed labels reordered on Move by removing selected item and inserting at native zero-based position. Even moving to same position records a history snapshot. Undo pops last snapshot and is disabled empty; raw callback assumes enabled. Summary count always4; no sequence validation, external list or export.

## Customize and troubleshoot

Rename unique labels and update options; if adding visual panel assets, use owned assets and ensure accessible names and the scenario align.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
