# Using Ink Stamp

## Workflow

Design a simple decorative archive stamp containing a short label, shape and ink color.

Choose Square; a rectangle replaces the circle. Change Text to TEAL; the SVG text shows TEAL. Choose a color to update the outline and text.

**Expected visible result:** The SVG is reconstructed from safe DOM nodes; text uses textContent. Shape and selected ink color determine geometry and fill.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#text` | Text | input | input | initial: FOL; maxlength: 5 |
| `#shape` | Shape | select | select | initial: Circle; choices: Circle, Square |
| `#color` | Ink | input | color | initial: #236d73 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Native text limits to five characters in the UI; there is no export or physical stamping functionality. The SVG is a preview only.

The visible live model and status regions are `#stamp`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw reads text, shape and color and constructs a circle or rectangle plus text in #stamp.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Text, color and shape respond to native input. Preserve labelled fields and accessible SVG description; the summary is shape only, not text validation. Review chosen color contrast.

Native shape Circle selects a circle centered (115,80) radius60; other declared option uses a 120×120 rectangle. Both use selected stroke6 and text centered at (115,90) in SVG coordinates. Text is literal textContent; empty text still yields shape summary. No official seal, credential, actual stamp or download.

## Customize and troubleshoot

Change dimensions or add a third decorative shape in draw, update label and shape options, and verify the relevant SVG element count.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
