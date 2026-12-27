# Using Photo Crop Frame

## Workflow

Explore a real CSS crop preview of the original fictional still-life illustration with ratio, zoom and horizontal position.

Set Zoom 150 and Shift 20. Export settings; JSON shift is 20 and #photo transform is scale(1.5). Choose portrait ratio to adjust frame shape.

**Expected visible result:** The crop clips a scaled image inside an aspect-ratio frame; export contains ratio, zoom and shift settings, not a raster image.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#ratio` | Ratio | select | select | initial: 1/1; choices: Square (1/1), Wide (4/3), Portrait (3/4) |
| `#zoom` | Zoom | input | range | initial: 100; min: 100; max: 180 |
| `#shift` | Shift | input | range | initial: 50; min: 0; max: 100 |
| `#export` | Export settings | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Zoom is 100–180 and Shift 0–100; aspect ratios are predefined. There is no original-file modification or actual image export.

The visible live model and status regions are `#frame`, `#photo`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

data returns numeric zoom/shift plus ratio string. draw sets frame aspectRatio, photo transform and transformOrigin; export writes photo-crop.json.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native input events update frame; settings export explicit, no automatic save. Summary excludes shift, so compare selected field too. No export executed in review.

Frame aspect ratio assigned from select, image transform scale zoom/100 and transform-origin shift percent with vertical center. This is CSS preview, not pixel crop. Export writes only ratio, numeric zoom, shift as local JSON, no image bytes. Exact CSS references original WebP, so component is held from proposed new code-only release.

## Customize and troubleshoot

Replace only licensed local art and keep CSS background cover semantics. To export raster crops, add a separate reviewed canvas implementation rather than claiming JSON is an image.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. This component is held out of strict v0.1.1 because the original stylesheet contains a source artwork dependency.

See [API.md](API.md) for developer/testing details.
