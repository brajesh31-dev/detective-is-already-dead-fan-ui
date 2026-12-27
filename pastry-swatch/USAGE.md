# Using Pastry Swatch

## Workflow

Preview decorative mat styling around one original café pastry illustration.

Adjust Corner radius to 25; the CSS borderRadius becomes 25px. Pick a different Mat color to see the border update live.

**Expected visible result:** The illustration stays the same; only the visual border changes. Summary reports the current corner radius.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#color` | Mat color | input | color | initial: #c08d44 |
| `#radius` | Corner radius | input | range | initial: 8; min: 0; max: 35 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Native range limits radius to 0–35 and color picker ensures valid hex color; no actual image file is modified or exported.

The visible live model and status regions are `#pastry`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw writes borderColor and borderRadius to #pastry, with original WebP defined as CSS background.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native color/range input; text radius readout independent of source illustration. No actual export or asset replacement.

Chosen color modifies borderColor and range sets borderRadius CSS pixels. Summary reports corner radius only. Pixels are decorative host styles, no physical product measurements or alteration of raster. Exact original CSS references its WebP; held from proposed new code-only distribution.

## Customize and troubleshoot

Change the original image in the local asset folder only if licensed/owned; update the background path and image tests. For actual raster export, this demo would need a separate reviewed implementation.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. This component is held out of strict v0.1.1 because the original stylesheet contains a source artwork dependency.

See [API.md](API.md) for developer/testing details.
