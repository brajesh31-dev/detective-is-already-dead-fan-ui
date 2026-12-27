# Using Clue Cards

## Workflow

Introduce three short original number, color and geometry riddles as a self-paced study exercise.

On the first clue, choose Reveal answer; it shows Green. Next card displays the second riddle, Reveal shows 8, and the count reaches 2/3 REVEALED. Previous returns to an already revealed answer.

**Expected visible result:** The clue text, answer visibility, count and navigation button enabled states change; no saved data or timing logic is involved.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#prev` | Previous card | button | button | native action |
| `#reveal` | Reveal answer | button | button | native action |
| `#next` | Next card | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

The first and last navigation buttons are disabled at the ends. Repeated Reveal does not count twice because the revealed set stores one index per card.

The visible live model and status regions are `#card`, `#clue`, `#answer`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Each of three fixed elementary question cards can be revealed once into a Set; repeated Reveal does not increment count. Prev/Next move index within disabled boundaries. Revisited cards remain revealed; no score, timer or hidden evidence search.

## Local state and exports

Array a holds clue-answer pairs; i is the current index and shown is a Set of revealed indices. draw updates #clue, #answer and #summary.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Prev/Next disable at edges; question and revealed answer are text, no auto-navigation or remote lookup. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Replace only the fictional riddle/answer pairs and update the displayed count/navigation limit if adding cards. Ensure each question is answerable and test both boundaries and repeated reveal.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
