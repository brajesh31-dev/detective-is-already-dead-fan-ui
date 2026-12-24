# Using Desk Placement

## Workflow

Assign fictional students to six illustrated desk positions, ensuring a student occupies at most one desk.

Assign Nagisa to desk A, then select desk C and Assign again. C contains Nagisa and A becomes Empty, while 1/6 DESKS remains.

**Expected visible result:** A reassignment moves the existing student instead of duplicating them. Selecting Empty clears the selected desk.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#student` | Student | select | select | initial: Nagisa; choices: Nagisa, Aki, Ren, Kimihiko, Empty |
| `#desk` | Desk | select | select | initial: 0; choices: A (0), B (1), C (2), D (3), E (4), F (5) |
| `#assign` | Place student | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Assigning to an occupied desk replaces that desk's name; old placement of selected student is cleared. This is a local classroom diagram, not an official seating plan.

The visible live model and status regions are `#desks`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is six null/name positions; lookup clears previous index, then writes selected destination. The desk pieces are A–F.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Customize and troubleshoot

If a swap rather than replace is preferred, implement explicit swap semantics and tests. Keep options and grid count synchronized.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through an offline tarball, verify that HTML, JS, CSS, assets and the manifest were present after installation.

See [API.md](API.md) for developer/testing details.
