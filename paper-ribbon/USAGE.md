# Using Paper Ribbon

## Workflow

Preview a fictional paper ribbon with width, color and solid/striped styling.

Adjust Width to 60 and Pattern to Stripe; the bar height is 60px and summary 60PX STRIPE. Change the color to update its pattern.

**Expected visible result:** The preview uses CSS height and either solid color or repeating-linear-gradient.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#width` | Width | input | range | initial: 35; min: 10; max: 80 |
| `#color` | Color | input | color | initial: #c08d44 |
| `#pattern` | Pattern | select | select | initial: Solid; choices: Solid, Stripe |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Width is constrained 10–80; no actual cutting dimensions, manufacturing or exports. The visual units are CSS pixels.

The visible live model and status regions are `#ribbon`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw reads width/color/pattern and writes computed style to #ribbon.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Controls listen input, preview persists. Color and pattern both depend on selected option; preserve visible textual summary and contrast. No download.

Height is selected width in CSS px; Solid assigns chosen color, other pattern applies fixed 45° repeating-linear-gradient using alternating 10px color and paper strips. Summary reports requested width/pattern. This is responsive decoration not length or physical printing.

## Customize and troubleshoot

Change stripe interval in the CSS gradient expression or replace style palette values; maintain width range and test the two patterns.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
