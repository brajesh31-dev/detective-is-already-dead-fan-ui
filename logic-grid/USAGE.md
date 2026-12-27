# Using Logic Grid

## Workflow

Use a nine-cell paper logic-grid prototype that cycles through unknown, yes and no without automatically judging the puzzle.

Press Enter on Cell 1 unknown; it becomes yes. Activate it again to mark no, observe 1/9 MARKED, then Reset grid to clear everything.

**Expected visible result:** Each cell label and color marker changes through three states. The count includes both yes and no, meaning explicitly marked cells.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#reset` | Reset grid | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

A third activation wraps back to unknown; no row or column consistency constraint is imposed. Reset loses assumptions; no undo or export is implemented.

The visible live model and status regions are `#grid`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is a nine-number array with 0 unknown, 1 yes, 2 no; draw reconstructs native buttons and restores focus to the activated cell.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Each generated button has Cell N plus state accessible name and data-state. Runtime restores focus to clicked replacement after redraw. Preserve three text-symbol states as well as color.

Nine independent local cells cycle unknown→yes→no→unknown; summary counts all nonzero state values, both yes and no, not correctness. Reset clears all to unknown. There is no constraint solver, real suspect inference, scoring, identity data or export.

## Customize and troubleshoot

Change the matrix size only with matching grid CSS, count denominator, initial array and tests. Keep accessible labels explicit even if symbols/colors change.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
