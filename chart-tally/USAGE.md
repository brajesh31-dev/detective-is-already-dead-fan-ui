# Using Chart Tally

## Workflow

Adjust three sample exhibit counts and inspect their relative proportional bars.

Set Folio tokens from 4 to 10; summary becomes 19 TOKENS and first card reads Folio · 10.

**Expected visible result:** Each card bar width is its count divided by total × 100; when total is zero each width is zero.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#a` | Folio tokens | input | range | initial: 4; min: 0; max: 20 |
| `#b` | Tea tokens | input | range | initial: 6; min: 0; max: 20 |
| `#c` | Garden tokens | input | range | initial: 3; min: 0; max: 20 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Native ranges allow 0–20. Bar percentages are relative distribution, not absolute calibrated quantities; sample counts have no live data.

The visible live model and status regions are `#bars`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Three native numeric slider values sum to summary tokens. Each bar is its fraction of the sum, not a fixed maximum scale. When all zero every bar width becomes zero. Text counts remain independent of visual bar widths.

## Local state and exports

draw collects all three inputs, sums values and creates proportional bar elements for each named category.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Read each named value and total; bar lengths do not need to be distinguished by color. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

If adding/removing categories, update labels, input set and output order. Retain numeric text as the accessible value rather than bar color alone.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
