# Accessibility evaluation and evidence boundaries

This document distinguishes what the shipped browser suite actually verified from work that remains to be evaluated. It is not a WCAG certification or a claim that every possible combination of browser, screen reader, input device or zoom setting has been tested.

## Test matrix and what passes mean

The repository has 58 independent scenarios. The runner loads each standalone HTML entrypoint with Playwright Chromium at 930, 390 and 320 CSS-pixel widths, for 174 component cases. Three gallery cases verify directory search/filter, opening an actual iframe and interaction inside it, producing 177 responsive cases. The 320-width browser context requests reduced motion. The runner decodes the primary WebP, asserts a non-overflowing document width, and captures page errors. Each independent scenario performs actual controls and asserts resulting DOM text, state, geometry or downloaded JSON.

A separate suite opens all 58 actual example.html documents at 390 width and asserts the embedded standalone page has a decoded art image and readable nonempty model summary. The historical v0.1.0 neutral SVG/HTML candidate was also exercised by the 177 responsive and 58 embedded checks; that is not a fresh strict v0.1.1 installed browser result. This is stronger than evaluating screenshots alone, but narrower than comprehensive accessibility auditing. It verifies the selected operations, not every possible user path.

## Semantic controls and keyboard use

The application uses native buttons, inputs, selects, textareas and progress bars. The shared component styling provides visible focus outlines and the controls use readable labels. Native browser behavior supplies Tab navigation, Enter/Space activation for buttons and arrows for native selects or range inputs. The tests explicitly exercise keyboard actions in components such as Folio Logic Desk, Logic Grid, Tea Tray Layout, Tile Mosaic, Library Memory, and other grid-like interfaces.

Because some dynamic lists redraw by replacing their child elements, focus can be lost when the original active element disappears. The grid implementations specifically restore focus to the new button after an activation, and the Folio Logic Desk test asserts that the selected reader retains an accessible name and focus after keyboard activation. Other dynamically rebuilt row lists may require the user to navigate again. This is a known limitation: not all rebuild paths have dedicated focus restoration assertions. The gallery focuses the preview title when a user activates a preview control, helping establish orientation in the new section.

A manual keyboard review should:
1. Start at the top of a standalone panel and Tab through all actionable elements.
2. Activate the first action with Enter or Space.
3. Check where focus lands after the update, especially after deleting a row.
4. Continue using keyboard-only interaction to a validation failure and a reset/undo, if present.
5. Ensure the user can return to a preceding field with Shift+Tab.
6. Repeat in the actual gallery iframe as well as standalone.

For a regression, record the component ID and exact focus sequence. Do not assume pointer-click success proves keyboard usability.

## Text labels, status and non-color signals

The primary illustration has alternative text. Decorative SVGs include accessible descriptions where defined in HTML. The dynamic state is not communicated through art alone: the assignment rows include reader/desk/color names; the grid buttons name states such as unknown, yes and no; the ticket and counter controls display numeric totals. The paper palette may use teal/amber styling, but the status and summary text provide separate written values.

Some visual-only preview controls alter CSS values without a detailed textual description of the entire rendered picture. For example, Photo Border reports mat width, and Photo Crop Frame reports aspect ratio and zoom; those values are enough to understand the selected state but do not verbally describe the visual nuance. A screen reader user may need to rely on the named controls and model values rather than seeing the composition. Improving text summaries of all appearance settings is a legitimate future task.

Validation feedback uses the status region where implemented. The visible summary reports the current state independently. Not every operation changes the status region; for some controls the summary or model itself is the only change. The browser tests inspect text directly but do not verify announcement timing with a real assistive technology.

## Mobile, reduced motion and zoom

The standalone styles switch the two-column layout into one column at narrow widths. The gallery search/filter wraps and cards collapse from three columns to two, then one. Native action controls have minimum sizing in the shared component CSS, with grid-specific rules where necessary. The browser asserts document scroll width is no larger than viewport width. This verifies absence of horizontal overflow in the exercised state at target widths, not all possible extreme text values.

The styles respect reduced-motion media preferences, and the browser requests reduced motion at 320 width. Some visual effects use simple transforms or transitions; the shared reduced-motion rule disables movement and transitions. A separate manual review should inspect browser zoom at 200% and 400% depending on the intended use, text wrapping at unusual browser font sizes, mobile Safari, and touch target spacing. Those specific configurations have not been individually certified.

## Contrast, reading order and illustrations

The cream paper, dark teal ink and amber accents were selected for the fictional archive direction. Strong text colors and bordered fields provide intuitive separation. The current suite does not include automated contrast-ratio measurements, full screen-reader audits, or a per-component minimum-target-size checker. The visual screenshots are evidence of ordinary rendering at tested widths, not proof of compliance. If changing color tokens, perform explicit contrast measurement on actual foreground/background combinations including disabled and selected states.

Reading order follows the HTML: header, illustration/title, live model, controls, status and footer. At narrow widths the CSS stacks content; visual placement must not create a keyboard order that diverges from meaningful task order. Keep semantic headings and form labels when changing layouts.

## Improvements and regression process

Track issues as reproducible cases rather than broad claims. Useful examples:
- a dynamically replaced button loses focus and requires navigation back to the control;
- status text doesn't reflect an invalid operation;
- the selected state is visible only via hue;
- a long user-provided label wraps beyond a narrow card;
- a keyboard action works standalone but not inside the gallery preview;
- an illustration or SVG has an inaccurate accessible description.

A corrective test should exercise the actual state through the user entrypoint. Add a named assertion in the component test.cjs, rerun the targeted scenario at the three widths, test the executable embedding example, then run the full gallery and staged-code candidate. Record what was verified and what still needs manual evaluation. Do not claim assistive technology support unless that technology was explicitly tested.

For exact interfaces see each component's API.md. For changing the visual system without breaking focus or text behavior, read [Theme customization](THEME_CUSTOMIZATION.md). For scenario authoring and test counts read [Contributor testing](CONTRIBUTOR_TESTING.md).

The strict original-code candidate contains no artwork or markup; consumer controls and labels require separate keyboard, focus, contrast and assistive technology review. Source-gallery keyboard evidence remains relevant but cannot certify an independently constructed host. Seven artwork-coupled chapters are tested source-only. Installed regression should check actual native states with script/style response provenance and separate host fixtures. See [Package inventory](PACKAGES.md).
