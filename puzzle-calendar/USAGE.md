# Using Puzzle Calendar

## Workflow

Demonstrate scheduling two fictional puzzle-book sessions without overlapping intervals.

Add Logic puzzle with 15:00–15:30. Rename the next activity Second session but keep the same time; Add is rejected as overlapping. Set 16:00–16:30 and add successfully.

**Expected visible result:** The schedule lists the actual start and end with activity names, sorted chronologically; the count reaches 2 SESSIONS.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#activity` | Activity | input | input | initial: Logic puzzle; maxlength: 32 |
| `#start` | Start | input | time | initial: 15:00 |
| `#end` | End | input | time | initial: 15:30 |
| `#add` | Add session | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Blank name/time, start at or after end, and an overlap reject insertion. Adjacent intervals are accepted because overlap checks use strict comparisons. Removes use the current row index.

The visible live model and status regions are `#sessions`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is an array of local {name,start,end} records; start/end are HTML time strings, sorted lexicographically. No dates, timezone or real calendar are involved.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native labelled fields, Add and dynamic Remove. Rebuild no explicit focus recovery; status may be stale. Read current ordered entries and summary. No download, external alerts or event delivery.

Adds trimmed nonempty activity name with native same-day times; rejects empty/reversed/equal interval or strict overlap with existing. Touching endpoints accepted. Successful records sorted by start; no date/timezone/overnight. Failed status can stay after success/removal; input remains. No real calendar or booking.

## Customize and troubleshoot

Rename sample activities and adjust default time windows in HTML. Keep HH:MM native time inputs; if adding dates, update interval comparisons and tests rather than reusing this single-day logic unchanged.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
