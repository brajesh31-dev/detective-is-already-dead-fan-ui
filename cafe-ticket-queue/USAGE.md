# Using Cafe Ticket Queue

## Workflow

Model an imaginary café order-card queue with a priority option and reversible completion.

Add Tea, choose Tart, tick Priority insertion, Add card: Tart appears first. Complete first removes it and Undo completion puts Tart back at the head.

**Expected visible result:** Each ticket has a unique incrementing number and item; count reports WAITING. Priority inserts at the head, regular entries at the tail.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#item` | Sample card | select | select | initial: Tea; choices: Tea, Tart, Cookie |
| `#priority` | priority | input | checkbox | native action |
| `#add` | Add card | button | button | native action |
| `#serve` | Complete first | button | button | native action |
| `#undo` | Undo completion | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Complete first is disabled with no waiting cards; undo is disabled with no completed history. Reopening a ticket restores its original identity.

The visible live model and status regions are `#queue`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Normal Add appends, priority Add prepends, so consecutive priority tickets are last-in-first-out relative to each other. Serve shifts first item into history and Undo prepends the latest served item; it does not undo Add. Ticket IDs keep increasing.

## Local state and exports

a is the waiting array, h completed stack, n monotonically increments. Completion shift and undo unshift make FIFO behavior observable.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Serve disabled when waiting empty; Undo disabled when history empty. Priority checkbox is explicit and queue entries include numbered IDs. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Edit fictional menu options; keep ticket IDs monotonic and preserve priority semantics. Add tests for multiple completion/undo and no-empty-queue operations if extending.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
