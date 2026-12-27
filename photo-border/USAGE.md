# Using Photo Border

## Workflow

Change a decorative border surrounding an original still-life illustration using CSS preview controls.

Set Width 20 and Radius 25; the preview style reports 20px and 25px. Pick another mat color and inspect it live.

**Expected visible result:** The underlying image is unchanged; border style is independent of the original asset.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#color` | Mat | input | color | initial: #c08d44 |
| `#width` | Width | input | range | initial: 9; min: 3; max: 25 |
| `#radius` | Radius | input | range | initial: 0; min: 0; max: 40 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Width 3–25 and Radius 0–40 are native range values. The output is a screen preview, not an exported image.

The visible live model and status regions are `#photo`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw writes borderColor, borderWidth and borderRadius on #photo; summary shows mat width.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native inputs use input events, read selected fields and text even when border color changes. No download; preserve separate illustration rights.

Color, width and radius set inline CSS border style values. Summary reports width only, not all three settings or physical print size. Exact original CSS includes local artwork URL, so held from proposed v0.1.1. No image processing or output.

## Customize and troubleshoot

Change CSS aspect-ratio and border bounds carefully; verify at 320 width to avoid overflow. Do not claim physical printing dimensions or image export.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. This component is held out of strict v0.1.1 because the original stylesheet contains a source artwork dependency.

See [API.md](API.md) for developer/testing details.
