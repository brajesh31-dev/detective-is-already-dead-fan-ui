# Using Stationery Stock

## Workflow

Reserve sample stationery quantities with fixed stock limits and reverse each reservation.

Reserve one Folio; total AVAILABLE drops from 19 to 18. Return it; return button becomes disabled because original stock is restored.

**Expected visible result:** Rows show each remaining count versus initial maximum, and total sums remaining items.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#item` | Item | select | select | initial: Folio; choices: Folio, Ribbon, Card |
| `#reserve` | Reserve | button | button | native action |
| `#return` | Return | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Reserve disabled at zero; Return disabled at the original maximum. Item selector changes which controls are enabled. No actual stock transaction.

The visible live model and status regions are `#stock`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a stores current counts, m is a shallow copy of original limits. Buttons mutate one selected key; draw recomputes totals.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native select change recalculates buttons; Reserve and Return persist. Text row shows current/cap; summary total all items. Preserve native disabled controls.

Three counts initialize Folio5, Ribbon6, Card8 with independent caps. Reserve decrement and Return increment for current selection; disabled at zero/cap, raw callbacks no second guard. No reservation history, actual supply service, payment or export.

## Customize and troubleshoot

Adjust sample capacities in the initial object; update corresponding option labels and test boundaries. Add persistence only as a separately reviewed feature.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
