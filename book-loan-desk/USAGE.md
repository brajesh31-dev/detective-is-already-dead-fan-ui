# Using Book Loan Desk

## Workflow

Simulate a one-copy fictional library loan desk with a sample book catalog and named fictional readers.

Lend Silver puzzle to the selected reader. Click Lend book again; the already-lent item is rejected and 1 LOANS remains. Choose Return Silver puzzle; no loans remain.

**Expected visible result:** Rows show Available or the assigned reader; Return buttons exist only for lent books. The summary counts borrowed titles.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#book` | Book | select | select | initial: Silver puzzle; choices: Silver puzzle, Amber journal, Teal atlas |
| `#reader` | Reader | select | select | initial: Siesta; choices: Siesta, Kimihiko, Nagisa |
| `#lend` | Lend book | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

An unavailable book cannot be lent again; returning a book resets its value to null. No dates, external accounts, real borrowers or payment.

The visible live model and status regions are `#books`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Fixed book keys each hold one selected reader value or null. Lend rejects an already loaned book without changing assignments; Return clears that book, not all of a reader’s loans. Multiple books may share a reader. Prior error status remains after successful redraw. Fictional sample only.

## Local state and exports

a maps each fictional title to a reader name or null. draw generates a row and conditional Return button from each object entry.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Return buttons exist only for currently lent books and describe the book. Generated rows are rebuilt, so confirm focus and total. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Replace book and reader options together with the book keys. If supporting multiple copies, redesign inventory model and availability checks; this version intentionally models one copy.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
