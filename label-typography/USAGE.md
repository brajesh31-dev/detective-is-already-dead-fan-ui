# Using Label Typography

## Workflow

Experiment with a paper label’s typography and text alignment in a standalone preview.

Set Size 30 and Alignment right; #label has inline font-size 30px and text-align right. Replace text to see the live content.

**Expected visible result:** Each input updates the label immediately; summary reports current type size.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#text` | Text | input | input | initial: Folio No. 7; maxlength: 30 |
| `#size` | Size | input | range | initial: 24; min: 14; max: 36 |
| `#align` | Alignment | select | select | initial: left; choices: left, center, right |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

The range input restricts to 14–36. The label text is plain text, not interpreted as HTML. No actual print command.

The visible live model and status regions are `#label`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw writes text, fontSize and textAlign to #label; there is no separate model array.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native text/range/select events use input, persistent controls keep focus. Label preview may wrap; check zoom and contrast rather than assuming a chosen pixel size assures readability.

The label copies raw text, CSS fontSize in pixels, and textAlign from native inputs. The summary reports selected size, not line measurement, legibility, length or print dimensions. Text can be blank. No actual label printing or file export.

## Customize and troubleshoot

Customize font stack in CSS and range bounds in HTML/JS. For more alignment choices, maintain accessible select labels and test rendered styles.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
