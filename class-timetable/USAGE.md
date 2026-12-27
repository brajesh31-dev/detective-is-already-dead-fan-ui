# Using Class Timetable

## Workflow

Create a fictional single-day class timetable with chronological ordering and interval collision validation.

Add Literature lesson 15:00–15:30. Change name to Second session, keep same interval, add: overlapping interval rejected. Change it to 16:00–16:30; count 2 SESSIONS.

**Expected visible result:** Session rows list times and titles sorted by start; overlap checks use strict comparisons so adjacent sessions can coexist.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#activity` | Activity | input | input | initial: Literature lesson; maxlength: 32 |
| `#start` | Start | input | time | initial: 15:00 |
| `#end` | End | input | time | initial: 15:30 |
| `#add` | Add session | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Missing name/start/end, start >= end and overlap reject insertion. No date, recurrence, timezone or synchronization.

The visible live model and status regions are `#sessions`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Name trims nonempty; times must exist, start strictly before end, with overlap test start<existing.end and end>existing.start. Touching endpoints are allowed, overnight intervals rejected. Rows sort chronologically. Valid Add leaves earlier invalid status and input fields intact.

## Local state and exports

a stores {name,start,end}; comparison works for normal native HH:MM values; removal deletes current index.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Native time fields and named Remove controls; duplicate names can require row context. No notifications or real calendars. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

For an actual multi-day timetable, create a separate date-keyed model and test conflicts by day; do not assume the single-day validator handles dates.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
