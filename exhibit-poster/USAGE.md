# Using Exhibit Poster

## Workflow

Compose a fictional archive exhibit preview with editable headline/subtitle and paper theme.

Change headline Archive exhibition and choose Teal. The text and themed preview update; remove subtitle to show INCOMPLETE.

**Expected visible result:** Preview content and data-theme are derived from inputs; no submission, event booking or external publishing.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#title` | Headline | input | input | initial: Puzzle Folio Exhibition; maxlength: 40 |
| `#sub` | Subtitle | textarea | textarea | initial: A quiet collection of paper riddles.; maxlength: 100 |
| `#theme` | Appearance | select | select | initial: Paper; choices: Paper, Teal, Amber |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Both text fields must be nonblank for PREVIEW READY. User text is rendered as textContent, not HTML.

The visible live model and status regions are `#poster`, `#headline`, `#subtitle`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Both title and subtitle trimmed nonempty are required for PREVIEW READY; raw strings remain literal DOM output. Theme changes data-theme without mutating content. No file, event registration or publication.

## Local state and exports

draw reads headline, subtitle and selected theme and writes #headline/#subtitle plus data-theme.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Labelled native fields and readiness text remain separate from decorative theme. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Customize theme styles and original default copy; add a matching option and contrast check for each theme.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
