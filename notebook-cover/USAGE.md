# Using Notebook Cover

## Workflow

Compose a decorative virtual notebook cover with a title, colored spine and paper motif.

Select Grid; the cover uses data-motif=Grid and displays grid lines. Set title Library; the cover title updates. Choose another spine color.

**Expected visible result:** Only the preview styling and text change; the design does not generate a physical notebook or downloadable raster.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#title` | Title | input | input | initial: Puzzle Notes; maxlength: 32 |
| `#spine` | Spine | input | color | initial: #236d73 |
| `#motif` | Motif | select | select | initial: Plain; choices: Plain, Dots, Grid |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

The default title is editable and the motif choices are Plain, Dots, Grid. Blank title is rendered blank; no validation or save is implemented.

The visible live model and status regions are `#cover`, `#title-out`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw uses title text, borderLeftColor and data-motif; CSS renders the selected background pattern.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native input events on fields, persistent preview. Use motif selection and summary rather than interpreting spine color as actual state validation; inspect wrapping for long titles.

Title text is literal; spine sets borderLeftColor and motif writes data-motif. Summary reports selected motif even when title is blank. The decorative virtual cover is not printed, manufactured, published or exported.

## Customize and troubleshoot

Add motif styles in the stylesheet and options in HTML together; keep title text readable and test each motif state.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
