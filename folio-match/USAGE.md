# Using Folio Match

## Workflow

Match four fictional labels to four unique binding colors with a reference answer map.

Match Moon to Silver. Select Garden and try same Silver; rejected, 1/4 MATCHED. Pick Teal, Match folio, Check all: 2/4 correct.

**Expected visible result:** Each label has at most one current binding and bindings cannot be shared across labels.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#label` | Label | select | select | initial: Moon; choices: Moon, Garden, Tea, Cloud |
| `#binding` | Binding | select | select | initial: Silver; choices: Silver, Teal, Amber, Ivory |
| `#match` | Match folio | button | button | native action |
| `#check` | Check all | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Matching a label again can replace its binding with an unused one; check compares assigned pairs to the answer map. No reset/undo buttons are implemented.

The visible live model and status regions are `#matches`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Match selection enforces unique binding across distinct label keys; changing a key can replace its old binding. Summary counts assigned labels, not correctness; Check compares fixed answers and status may remain stale after changing an assignment. No external search or leaderboard.

## Local state and exports

ans holds expected label-to-binding pairs, a current assignments. Collision checks other labels before insertion.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Read selected label/binding and named match rows; use Check again after every edit. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Update both select menus and ans map if replacing puzzle labels. Ensure bindings are unique and test incorrect, duplicate and valid choices.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
