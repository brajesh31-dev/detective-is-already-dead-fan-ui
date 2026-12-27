# Using Packaging Slots

## Workflow

Practice simple integer capacity calculations for imaginary photo tokens packed into paper packages.

Default 14 tokens at 5 slots requires 3 packages and one spare. Change tokens to 15; spare becomes 0.

**Expected visible result:** The number is ceil(tokens/slots) and spare is packages × slots minus tokens.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#tokens` | Tokens | input | number | initial: 14; min: 0; max: 100 |
| `#slots` | Slots per package | input | number | initial: 5; min: 1; max: 12 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Tokens must be 0–100 and slots 1–12, whole integers. Invalid inputs show INVALID and a dash for boxes. This is an illustrative capacity calculation, not logistics advice.

The visible live model and status regions are `#boxes`, `#spare`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw reads count and slots, validates and calculates the output directly; no persistent state or package records.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Inputs use native input, read validity before interpreting spare. Existing text fields persist and status is not a separate API. No download.

Requires whole count0–100, explicitly rejects empty token field, and whole capacity1–12. Packages ceil(n/c), spare count package count×capacity−n. Zero valid. Invalid changes #summary and #boxes but does not clear previous #spare, which can be stale. No real packaging capacity or material/handling guidance.

## Customize and troubleshoot

Adjust ranges and the input constraints together. Add test for zero tokens and slots minimum if modifying arithmetic.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
