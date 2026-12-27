# Using Color Token Sort

## Workflow

Practice classifying fictional teal, silver, amber and rose tokens into warm/cool bins and checking answers.

First sort Amber into Warm. Select Teal and Cool, then Sort token. Check bins; 2/6 match. Try moving an assigned token to the other bin and observe its score change.

**Expected visible result:** The displayed token rows reflect the assigned bin; the count is the number assigned and the check score is the number agreeing with the sample answer map.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#token` | Token | select | select | initial: Amber; choices: Amber, Teal, Silver, Rose, Blue, Orange |
| `#bin` | Bin | select | select | initial: Warm; choices: Warm, Cool |
| `#sort` | Sort token | button | button | native action |
| `#check` | Check bins | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

A token can be recategorized; the answer key is a small deterministic illustrative set, not a color-science reference. There are no duplicate token IDs in the object.

The visible live model and status regions are `#tokens`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Sort overwrites the selected token’s category and counts number assigned, not number correct. Check compares assignments with the fixed answer map against six; status remains stale after later Sort until Check again. No fairness or grading claim.

## Local state and exports

ans maps six token labels to bins; a stores the user's current token-to-bin choices; check computes matching keys against ans.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Visible token rows record chosen category; explicitly use Check for accuracy rather than inferring from sorted count. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Edit the fictional token labels, corresponding select options and answer map together. Add a regression for a changed assignment and avoid treating this as professional color classification.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
