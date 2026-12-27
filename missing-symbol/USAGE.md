# Using Missing Symbol

## Workflow

Solve two original simple repeating symbol sequences and check the selected missing shape.

First sequence ○ □ △ ○ □ ? needs Triangle; choose and Check answer, status Correct! Next puzzle, choose Circle, check correct.

**Expected visible result:** The display alternates between two deterministic patterns, and check gives textual correctness feedback.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#answer` | Missing shape | select | select | initial: Circle; choices: Circle, Square, Triangle |
| `#check` | Check answer | button | button | native action |
| `#next` | Next puzzle | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Wrong answer reports Try another symbol; Next rotates the puzzle index, not a random generator. There is no scoring history.

The visible live model and status regions are `#sequence`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a stores [sequence,answer] pairs; i cycles modulo length. draw writes sequence and puzzle number; check compares selection.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native Check and Next with persistent answer select, read literal status feedback; summary puzzle number is not a correctness indicator. No external assessment or download.

Two fixed decorative pattern sequences alternate on Next. Check compares current answer select text with exact stored answer and writes only status. Next redraws sequence and summary, changes status to New puzzle without selecting a fresh answer automatically. No count of correct answers, randomization or scoring service.

## Customize and troubleshoot

Add new pairs and answer choices together, avoid ambiguous patterns, and include a test for every added puzzle.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
