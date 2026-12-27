# Using Ledger Sort

## Workflow

Sort three fictional paper card records by reference, title or numeric count, ascending or descending.

Select Count by exact value 2, Tea cards appears first; tick Reverse order, Folio cards becomes first.

**Expected visible result:** The displayed sort reorders a copied array, leaving the source dataset unchanged.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#sort` | Sort | select | select | initial: 0; choices: Reference (0), Title (1), Count (2) |
| `#reverse` | reverse | input | checkbox | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Sorting numeric count uses subtraction, other fields use localeCompare. The reverse checkbox simply reverses sorted output; no tie policy beyond sort implementation.

The visible live model and status regions are `#ledger`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is a fixed tuple array; draw sorts a copy by selected numeric field index. No edits to row values are implemented.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native sort and reverse change events redraw only static row cards; persistent controls maintain focus. Read reordered row text, since unchanged summary is expected.

The three fictional rows remain fixed; sort copies the array and compares numeric count for option index2, otherwise localeCompare on text key. Reverse reverses the sorted copy, not the source array. Summary remains 3 RECORDS regardless of chosen sort. No editing, financial ledger, actual data retrieval or export.

## Customize and troubleshoot

If adding a new column, extend tuple schema, select values and comparator. Include tests for numeric vs alphabetic sorting.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
