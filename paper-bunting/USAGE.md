# Using Paper Bunting

## Workflow

Design simple alternating decorative pennants in an original SVG diagram.

Set Flags 9; SVG contains nine polygons. Change Accent to #ffcc88 and verify second polygon uses the color.

**Expected visible result:** The SVG path represents a decorative curved line, with pennants arranged according to count and alternating teal/accent.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#count` | Flags | input | range | initial: 6; min: 3; max: 12 |
| `#color` | Accent | input | color | initial: #c08d44 |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Native range 3–12, all flags are ornamental. No real event setup, physical measurements or export.

The visible live model and status regions are `#bunting`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

draw generates an SVG path and n polygon elements; selected accent appears on odd indices.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Native ranges and color update on input; preserve accessible SVG description and textual flag count. No interactive sub-elements; persistent control focus.

Each draw replaces SVG with one fixed curved path plus n triangle polygons. Position/width derive from count, sinusoidal y offset is decoration. Even indices keep teal #267e83, odd use chosen color; summary counts only flags, not path. No actual structural dimensions, construction procedure or export.

## Customize and troubleshoot

Edit geometry and display dimensions carefully, preserve the count range, accessible SVG label and tests for shapes/color.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
