# Using Geometric Pattern

## Workflow

Generate a row of alternating decorative rotated diamond motifs with count and accent color.

Set Diamonds to 8; SVG contains eight rect elements. Choose #88ccaa and verify the first element fill changes.

**Expected visible result:** Each diamond is a rotated rectangle at a calculated center; alternate diamonds use the amber constant.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#count` | Diamonds | input | range | initial: 5; min: 3; max: 10 |
| `#color` | Color | input | color | initial: #267e83 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Count range is 3–10, avoiding division by zero; it is decorative geometry, not a measurement or fabrication tool.

The visible live model and status regions are `#pattern`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw computes x/y centers and rotation for n SVG rectangles; the selected color is used on alternate indices.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Both input controls update on input; SVG child shapes are static and rebuilt without changing focus on persistent range/color controls. Use summary diamond count, not color alone. No actual export.

Centers x=22+i×256/(n−1) and alternate y=68/112 in the SVG viewBox; every rect is 32×32 rotated45° about its own center. The chosen color is applied to even zero-based indices only; odd indices keep amber #c08d44. Count is bounded by native range3–10, not an independent argument validator. This is decorative geometry, not a fabrication dimension.

## Customize and troubleshoot

Adjust the drawing dimensions or spacing formula and verify count, overflow and accessible SVG description. Preserve the minimum of two or more for division.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
