# Using Book Shelf Order

## Workflow

Build a small order editor for four fictional folio titles, suitable for arranging a paper reading sequence.

Select Ivory Book and Position 1; Move item inserts it first. Undo move restores Amber Folio as the first item. Inspect the list after each change.

**Expected visible result:** The displayed list re-numbers entries and the summary remains 4 ITEMS. Each title is present exactly once.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#item` | Item | select | select | initial: Amber Folio; choices: Amber Folio, Silver Notes, Teal Riddles, Ivory Book |
| `#pos` | Position | select | select | initial: 0; choices: 1 (0), 2 (1), 3 (2), 4 (3) |
| `#move` | Move item | button | button | native action |
| `#undo` | Undo move | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

The positional selector represents zero-based array indices even though the labels are one-based; undo restores the prior order snapshot. No drag-and-drop or cross-page persistence.

The visible live model and status regions are `#order`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Visible positions 1–4 correspond to values 0–3. Move removes the selected book then inserts it at the chosen position; every Move snapshots state, even a no-op move to its existing position. Undo restores the most recent snapshot; count remains four and order is shown in rows.

## Local state and exports

a is the ordered title array; h stores array copies before insertion. splice removes the selected title then inserts it at the destination.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Native selects and Undo button; no drag gesture. Read the row order rather than the invariant summary. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Replace the unique title labels and options together. For more titles, regenerate the position options and assert first/last moves and undo with the same cardinality.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
