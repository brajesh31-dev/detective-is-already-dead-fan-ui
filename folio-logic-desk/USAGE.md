# Using Folio Logic Desk

## Workflow

Build an illustrated puzzle-book activity in which five fictional readers each need one desk and one folio color. This is a matching exercise, not a detective tracking system.

Start at 0/5 PAIRS. Select Siesta, choose Iris and silver, Assign pair. Select Kimihiko and try Assign without changing the choices: the duplicate is rejected. Set Cedar/amber, then Nagisa Lotus/teal, Aki Moon/rose, Ren Maple/ivory; Check clues.

**Expected visible result:** All five pairs solved! Undo returns to 4/5 PAIRS. The reader portraits remain fixed while the live assignments and color swatches change.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#desk` | Desk | select | select | initial: Maple; choices: Maple, Lotus, Iris, Cedar, Moon |
| `#color` | Folio color | select | select | initial: teal; choices: teal, rose, ivory, silver, amber |
| `#assign` | Assign pair | button | button | native action |
| `#check` | Check clues | button | button | native action |
| `#clear` | Clear reader | button | button | native action |
| `#undo` | Undo edit | button | button | native action |
| `#reset` | Reset puzzle | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

A desk or folio already assigned to another reader blocks the entire operation, so no overlapping state is created. Clear reader removes only the selected pair; Reset clears all; Undo restores the previous full assignment array.

The visible live model and status regions are `#readers`, `#assignments`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Assignment pairs require distinct desk and color across readers; assigning to same reader replaces their old pair. Snapshot precedes valid edits, clear and reset. Check evaluates the current fixed puzzle only; later edit clears checked styling but may leave status stale. Choosing an already-assigned reader loads stored values, while unassigned selection leaves current input choices unchanged. Held source-only because fixed named franchise records and CSS art coupling.

## Local state and exports

The names, colors, target and assignment arrays in the IIFE are the puzzle model; selected is the active reader index, h the undo history, checked controls feedback. A redraw preserves focus when a reader button is selected. The DOM model contains reader buttons and assignment rows.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Generated reader buttons have aria-pressed and explicit names, selection redraw restores focus; check output text and assignment rows, not color alone. No actual profiling or investigative use. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Edit the fictional clue text and target array together; maintain equal reader, desk and color cardinality and update the scenario. The hero image uses a 5-column sprite; change the image or its number of panels only with matching CSS positions and portrait alt/labels.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. This fixed-artwork control is held out of the verified strict v0.1.1 edition. Keep its source gallery intact; no new registry command is offered. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
