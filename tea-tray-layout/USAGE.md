# Using Tea Tray Layout

## Workflow

Compose six imaginary tea-cup markers in a decorative layout, selecting a marker then a plate position.

Choose Teal and press Enter on Cup 1 empty. Select Amber, activate Cup 6 empty; 2/6 CUPS. Empty tray clears all markers.

**Expected visible result:** Each cell updates its symbol, style, accessible label and the number of nonempty cells.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#marker` | Marker | select | select | initial: 1; choices: Teal (1), Amber (2), Clear (0) |
| `#reset` | Empty tray | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Selecting Clear then an existing cup empties that cell; placing on an occupied cell replaces its marker. No food quantity or real catering action.

The visible live model and status regions are `#tray`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is a six-element numeric array of marker states. draw rebuilds buttons with data-mark and preserves activated cell focus.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Generated button accessible name Cup N empty/teal/amber and data-mark, re-render focuses clicked replacement. Count communicates nonzero markers. No export.

Six indexed places each hold marker0/1/2; selecting marker alone does not mutate. Cup click assigns selected value, including zero clears. Repeating same selection leaves count unchanged. Reset empties all while retaining marker selection. No actual drink, order, reservation, dietary or handling instruction.

## Customize and troubleshoot

Change colors or marker names in CSS/JS together; for additional cells adjust grid, denominator and test. Keep accessible state labels independent of color.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
