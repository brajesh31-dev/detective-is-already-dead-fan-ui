# Using Tile Mosaic

## Workflow

Draw a simple fictional 4×4 decorative tile mosaic with optional column mirroring and undo.

With Mirror checked and Teal selected, press Enter on Tile 1 empty. Tile 1 and its mirrored tile populate; 2/16 TILES. Undo returns to zero.

**Expected visible result:** Marker symbols, colors and labels update; history snapshots allow returning to the previous grid.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#tile` | Tile | select | select | initial: 1; choices: Teal (1), Amber (2), Clear (0) |
| `#mirror` | mirror | input | checkbox | native action |
| `#undo` | Undo tile | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Clear tile with the clear option. Mirror toggles whether the same change applies to reflected column; undo returns the previous complete array.

The visible live model and status regions are `#tiles`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is 16 numeric values; h stores snapshots. Mirror index calculation stays within the same row.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Customize and troubleshoot

If changing dimensions, revise mirrored index arithmetic, grid CSS, denominator and tests. Preserve keyboard focus after a redraw.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through an offline tarball, verify that HTML, JS, CSS, assets and the manifest were present after installation.

See [API.md](API.md) for developer/testing details.
