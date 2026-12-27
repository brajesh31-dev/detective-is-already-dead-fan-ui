# Using Museum Sign

## Workflow

Preview a fictional paper gallery room sign with a headline, subtitle and local appearance theme.

Change title Archive exhibition, theme Teal; the displayed headline and data-theme update. Edit room subtitle to see immediate preview.

**Expected visible result:** PREVIEW READY requires both fields nonblank; empty text yields INCOMPLETE.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#title` | Headline | input | input | initial: Paper Gallery; maxlength: 40 |
| `#sub` | Subtitle | textarea | textarea | initial: Room A · Archive folios; maxlength: 100 |
| `#theme` | Appearance | select | select | initial: Paper; choices: Paper, Teal, Amber |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

No real museum event posting or signage manufacture. The text is plain, not interpreted as markup.

The visible live model and status regions are `#poster`, `#headline`, `#subtitle`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw maps title/subtitle/theme to textContent and selected data-theme.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native input/select/textarea input events update existing preview nodes. Read readiness text and field values; theme changes independent. No output export; preserve wrap and contrast.

Title and subtitle copied verbatim into textContent while readiness checks both trimmed nonempty. Theme writes a data attribute, not a new image. PREVIEW READY is a presence check only, not layout certification, permission, actual exhibit submission or saved publication.

## Customize and troubleshoot

Adjust default room label and theme CSS; test any additional appearance choices and keep contrast legible.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
