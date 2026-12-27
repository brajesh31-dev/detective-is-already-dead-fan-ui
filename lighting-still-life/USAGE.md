# Using Lighting Still Life

## Workflow

Preview actual CSS brightness and warm-tone effects on original decorative café art.

Set Brightness 125 and Warmth 25; computed inline filter is brightness(125%) sepia(25%). Reset restores 100% brightness and 0% warmth.

**Expected visible result:** The filter is a browser effect, not an operation on the underlying WebP; summary reports both percentages.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#bright` | Brightness | input | range | initial: 100; min: 60; max: 140 |
| `#warm` | Warmth | input | range | initial: 0; min: 0; max: 60 |
| `#reset` | Reset | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Ranges are fixed 60–140 brightness and 0–60 warmth. Reset overrides both values. No file export or calibrated photographic correction.

The visible live model and status regions are `#photo`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw reads native range values and builds a CSS filter string on #photo; reset assigns default values.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native ranges use input and Reset is explicit. Summary reports percentages independent of actual image; test chosen values using text. Keep source art references only in illustrated source.

Brightness and warmth are CSS brightness and sepia percentages on the original photo element; these do not measure camera exposure, color temperature or actual illumination. Reset sets 100 and 0. Exact original CSS contains a fixed WebP URL, so the v0.1.1 component is held from code-only distribution. No altered image output or download.

## Customize and troubleshoot

Modify range values and filter expressions together; verify the computed filter after edit/reset. For color-critical applications, this is illustrative only.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. This component is held out of strict v0.1.1 because the original stylesheet contains a source artwork dependency.

See [API.md](API.md) for developer/testing details.
