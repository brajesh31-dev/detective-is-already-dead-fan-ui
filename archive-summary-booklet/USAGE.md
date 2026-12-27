# Using Archive Summary Booklet

## Workflow

Calculate how many imaginary booklet signatures are needed for a page count and pages-per-signature.

Default 25 pages, 8 pages/signature yields 4 signatures and seven blanks. Set pages 24; blanks become 0.

**Expected visible result:** Signature count is ceiling division, blank pages are signatures × capacity minus pages.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#pages` | Pages | input | number | initial: 25; min: 1; max: 300 |
| `#signature` | Pages per signature | input | number | initial: 8; min: 1; max: 16 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Pages 1–300, signature size 1–16, both integers. Invalid inputs show INVALID and an em dash. This is a simple planning calculation, not professional printing imposition.

The visible live model and status regions are `#booklet`, `#blanks`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Changing either number triggers input. Invalid values set summary INVALID and booklet to an em dash but do not update the blank-pages output; it can still display the previous valid calculation. Blank fields coerce to zero and fail the lower bounds. Treat blank count as meaningful only when summary VALID.

## Local state and exports

draw validates inputs and computes independent number outputs; no print file or saved state.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Keyboard-edit both labelled numeric inputs and read the validity summary before the secondary blank-page count. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

If changing ranges adjust HTML and validation together. For physical booklet production, add verified imposition rules separately instead of treating this count as print instructions.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
