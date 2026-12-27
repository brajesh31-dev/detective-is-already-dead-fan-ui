# Using Sequence Cards

## Workflow

Build an ordered array of up to four distinct symbolic colors and export the sequence.

Append Amber twice; count stays 1/4 CARDS. Select Teal and append; export JSON [Amber,Teal]. Remove last to return to Amber.

**Expected visible result:** The sequence order is explicit and output is a local JSON array, not a shuffled game.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#card` | Card | select | select | initial: Amber; choices: Amber, Teal, Silver, Ivory |
| `#append` | Append card | button | button | native action |
| `#remove` | Remove last | button | button | native action |
| `#export` | Export sequence | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

A repeated card is rejected. Remove last is disabled if empty; export disabled if empty. The array length cannot exceed distinct options.

The visible live model and status regions are `#sequence`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is the ordered selected array; includes prevents duplicate; pop removes last; Blob export writes sequence-cards.json.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native select read on Append; static ordered cards and persistent buttons. Read count and ordering; disabled callbacks assume normal use. No export executed.

Append rejects exact duplicate choice, not necessarily a wrong puzzle order. Native choices define four distinct items; Remove pops latest. Export writes current ordered array as local JSON; both Remove and Export disabled empty. Duplicate status can remain after later success because redraw does not clear it. No external action.

## Customize and troubleshoot

Replace unique option labels and update denominator and test if the number changes. To insert at arbitrary index use a separate position input and scenario.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
