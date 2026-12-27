# Using Color Swatch Mixer

## Workflow

Experiment with decorative digital RGB mixing using three independent ink swatches and a midpoint of colors A and B.

Set A to black and B to white; midpoint text is #808080. Change C to see its swatch update without affecting the midpoint.

**Expected visible result:** RGB channels are parsed from each hex pair and rounded after averaging A/B. C is an independent accent swatch.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#a` | Ink A | input | color | initial: #267e83 |
| `#b` | Ink B | input | color | initial: #c08d44 |
| `#c` | Ink C | input | color | initial: #cbdcdf |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Native color pickers provide six-digit hex; mixing is simple channel interpolation, not physical pigment or color-management simulation.

The visible live model and status regions are `#swatches`, `#mix`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Each channel is independently rounded from arithmetic RGB midpoint (Math.round), not perceptual or physical paint mixing. Output text lowercases hexadecimal while summary uppercases. This is a decorative local display, not contrast certification.

## Local state and exports

rgb parses color strings; draw maps three colors into swatches and calculates midpoint; current values are read from inputs.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Native color selection plus text hex outputs make values available without distinguishing color alone. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Change the interpolation formula only with tests for known endpoints and rounding. Keep all hex labels visible because swatch hue alone may be inaccessible.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
