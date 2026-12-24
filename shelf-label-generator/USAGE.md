# Using Shelf Label Generator

## Workflow

Generate sequential printable-looking shelf labels for a fictional library section, not physical inventory tracking.

Default LIB labels start at 21. Set Start to 100 and Count to 6: the first becomes LIB-100 with six cards. Change prefix to ARCH to observe a live preview.

**Expected visible result:** The label string joins prefix, a hyphen and padded three-digit number; the number of cards equals count.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#prefix` | Prefix | input | input | initial: LIB; maxlength: 10 |
| `#start` | Start | input | number | initial: 21; min: 1; max: 999 |
| `#count` | Count | input | number | initial: 4; min: 1; max: 12 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Blank prefix, invalid integer start or count outside 1–12 clears the preview and shows INVALID. The start range is 1–999; resulting labels may extend beyond 999 if count overflows.

The visible live model and status regions are `#labels`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw reads prefix/start/count from inputs and creates a fresh array of labels; no saved list exists.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Customize and troubleshoot

Edit the label formatting expression if a different identifier scheme is needed, keep numeric bounds and tests synchronized, and use CSS for border/style rather than modifying data.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through an offline tarball, verify that HTML, JS, CSS, assets and the manifest were present after installation.

See [API.md](API.md) for developer/testing details.
