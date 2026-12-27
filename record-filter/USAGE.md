# Using Record Filter

## Workflow

Search a fictional archive ledger by category and text without editing records.

Choose Paper, then type poster. The two Paper entries narrow to one matching row. Clear query and choose All to restore.

**Expected visible result:** Result count derives from exact category and lowercased combined row text; no change to dataset.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#search` | Search | input | search | native action |
| `#group` | Group | select | select | initial: All; choices: All, Paper, Cafe, Puzzle |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

No matches leads to zero results. Search includes reference codes because fields are joined; text matching is not fuzzy.

The visible live model and status regions are `#list`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

data holds four [title,group] tuples and draw filters by native inputs.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Persistent input/search and native group select update with input/change respectively. Static rows rebuilt, no actionable records; use text count.

Four fixed fictional records; query is trimmed lowercased literal substring of joined record text and category, plus exact group selection or All. Filters intersect; summary is visible match count. Zero matches empty list. No external record search, private data, investigation or export.

## Customize and troubleshoot

Maintain matching group options and data when adding rows. For fuzzy search build separate functionality and tests; this demo intentionally uses substring matches.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
