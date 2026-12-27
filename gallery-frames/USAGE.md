# Using Gallery Frames

## Workflow

Arrange four decorative original café-library frame labels and change each mat color.

Choose Amber mat for frame A and Apply mat; first frame data-mat=amber. Swap next; Folio is now second.

**Expected visible result:** The ordered frame objects keep their own mat property when swapped, so styling follows the frame rather than cell.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#frame` | Frame | select | select | initial: 0; choices: A (0), B (1), C (2), D (3) |
| `#mat` | Mat | select | select | initial: teal; choices: Teal (teal), Amber (amber), Ivory (ivory) |
| `#apply` | Apply mat | button | button | native action |
| `#swap` | Swap next | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Swap next disabled for last position; mat applies to current position. No image file changes or export.

The visible live model and status regions are `#frames`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Apply changes selected slot’s mat, Swap exchanges with following slot and disables at fourth position. Selection is a zero-based slot, not a frame identity; after swapping, selected slot and mat input remain unchanged while the frame and its stored mat travel together. Selecting a frame does not load its stored mat. Held source-only due fixed CSS art URL.

## Local state and exports

a stores {n,m} objects, swap exchanges adjacent objects; draw constructs frame labels and data-mat attributes.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Native slot/mat selects; visible frame name identifies row but color state is supplemental. At final slot Swap is disabled. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Adjust frame art or mat rules only with owned images. Add more frames with matching selector options, last-position checks and responsive grid.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. This fixed-artwork control is held out of the verified strict v0.1.1 edition. Keep its source gallery intact; no new registry command is offered. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
