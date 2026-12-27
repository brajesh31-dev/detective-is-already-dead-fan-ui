# Using Bookmark Ribbon

## Workflow

Record one labelled page bookmark per page for an imaginary folio, with a visible ribbon color.

Save page 12 with First clue. Enter page 3 and save; page 3 sorts before page 12. Remove page 12; 1 BOOKMARKS remains.

**Expected visible result:** A row displays the page number, label and colored left border. Saving the same page replaces its value rather than creating another row.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#page` | Page | input | number | initial: 12; min: 1; max: 300 |
| `#label` | Label | input | input | initial: First clue; maxlength: 30 |
| `#color` | Ribbon | input | color | initial: #c08d44 |
| `#save` | Save bookmark | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

The page must be an integer from 1 to 300 and the label must be nonblank. Color comes from the native color picker; no persistent bookmark store exists.

The visible live model and status regions are `#marks`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Page must be integer 1–300 and label trimmed nonempty. Saving an existing page replaces its label and color (not an extra bookmark); display sorted numerically by page. The previous invalid status can remain after a valid save. No exported bookmarks.

## Local state and exports

a is a Map keyed by numeric page; value contains label and color. draw sorts map entries by numeric key, and the row remove button deletes that key.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Remove buttons name page number, which uniquely identifies a row. Color is supplemental to page/label text. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Change the page range and corresponding HTML min/max together. Adjust ribbon CSS for visual treatment but keep a visible page and label so color is not the only identifier.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
