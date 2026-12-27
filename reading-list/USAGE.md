# Using Reading List

## Workflow

Keep track of a small fictional reading list, with a view that hides completed titles.

Mark Amber mysteries using its checkbox. 1/5 READ appears. Select Show remaining only to hide this title; four unchecked titles remain. Reset list clears progress.

**Expected visible result:** The checkbox states represent read items, the progress element value and live count agree, and filtering does not alter the completion set.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#only` | only | input | checkbox | native action |
| `#clear` | Reset list | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Selecting a title as complete repeatedly cannot double count. If the item disappears in the filtered view, switch off the filter to inspect or uncheck it.

The visible live model and status regions are `#meter`, `#list`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

names is the immutable title list; a is a Set of completed names; draw builds labelled native checkbox rows filtered by remaining state.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Label-wrapped generated checkboxes; native change on checkbox/filter. Row redraw replaces input without explicit focus recovery. Switch filter off to revisit read items.

Five fixed titles, completion Set. Only filter hides completed; check under it removes row immediately. Clear empties Set while retaining filter, meter value always completed count. Summary count over all five, not visible rows. No actual reading records, lending or download.

## Customize and troubleshoot

Replace labels with unique fictional titles and update progress maximum/count tests. Keep checkbox labels and do not filter by mutating the original list.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
