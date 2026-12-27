# Design system and safe theme customization

The theme is a fictional printed puzzle library: cream paper, dark teal ink, silver-blue page fields and amber seal accents. Each component deliberately owns its CSS rather than importing a shared stylesheet, so an extracted component keeps its appearance and accessibility controls. The gallery has its own stylesheet; changing the gallery alone does not change the standalone panels.

## Palette and visual hierarchy

The standalone styles define CSS custom properties for primary ink, accent, base paper, cream, decorative red/accent and gold. In the Detective collection the base colors include dark teal-blue ink (#254552), teal accents (#236d73 or #267e83), warm paper (#faf3df), silver-blue paper fields (#e2ece9), pale silver borders (#cbdcdf), and amber (#c08d44). Some components set a local variation in their style sheet or fixed decorative color inside their model renderer. The gallery uses a related but separately implemented palette.

Use these values as a visual starting point, not as a claim that every pairing passes a formal contrast audit. Foreground/background combinations should be measured for the intended use, including active controls, disabled controls, focus outlines and error states. For a custom host, choose a dark enough text color for paper fields; avoid relying on thin pale text over an illustration.

| Visual role | Example value | Intended use |
| --- | --- | --- |
| ink | #254552 | heading and body text, outline |
| teal | #236d73 | active control, navigation, selected state |
| paper | #faf3df | main surface and paper cards |
| silver | #cbdcdf | rule, frame or secondary panel accent |
| amber | #c08d44 | decorative stamp or border |
| soft teal paper | #e2ece9 | live model background |

Two different color systems exist: decorative accent choices (e.g. user-selected stamp color or grid marker) and the interface chrome. Do not globally replace every color-looking string. In Folio Logic Desk, the model uses the specific named folio colors to communicate its fictional puzzle rules, so replacing all of them would change the exercise as well as the theme. Preserve the labels as non-color state indicators.

## Keep the file separation

A standalone panel consists of its HTML, its own CSS and JS, one art asset and local supporting files. To customize Photo Border, start with `photo-border/photo-border.css`, not the root gallery.css. Its actual CSS preview element is #photo. The styling includes an aspect ratio and a local background asset. The JS sets borderColor, borderWidth and borderRadius from native inputs.

A local style adjustment could replace the preview's decorative base border or page background. Keep the JS-controlled properties available for runtime changes. An overriding `!important` rule on the controlled property would defeat interaction. Prefer changing fixed defaults or adding a class-specific rule.

The hero portrait strip is a single original WebP arranged in five equal panels. CSS background-size 500% and the calculated background-position selects a reader's image. If replacing the artwork, keep the equal panel widths and order. Maintain distinct label text and alt description. A single landscape photo cannot be substituted without adapting the sprite coordinates. The historical v0.1.0 neutral edition used SVG placeholders. Verified GitHub strict v0.1.1 holds the coupled Folio Logic Desk entirely source-only instead of changing the runtime or sprites.

## Typography and spacing

Large editorial headings use a readable serif accent to evoke printed folios. Control labels and summary regions have compact typography suitable for archive tickets. Keep heading hierarchy (h1 for component name, h2 for live model or controls) and readable text sizes. Do not use text-only images for important controls or labels.

The standalone layout has a split illustration/title area and a two-column work area on wider screens. Both reflow to stacked regions on narrow screens. Grid controls use minmax(0,1fr) or narrow fractions where appropriate. Card text should wrap inside its own container, not force page overflow.

If increasing body type, test at 320 width and with unusually long allowed text (e.g. a notebook title or journal note). In an iframe, the host should avoid clipping the component. The gallery iframe height adjusts to the content. External embedding examples use a fixed initial height and allow independent navigation, so a taller modified control may need a higher iframe or a scrolling container.

## Model-specific styling

The collection provides several real visual editors:
- Ink Stamp renders circle/rectangle SVG geometry and plain text, driven by shape/color inputs.
- Color Swatch Mixer calculates the RGB midpoint between the first two colors; the third is an accent swatch.
- Geometric Pattern builds rotated SVG diamonds with a count and color.
- Photo Crop Frame clips scaled art in a configurable aspect-ratio frame.
- Lighting Still Life sets CSS brightness and sepia.
- Tile Mosaic assigns numeric marker states, with optional horizontal mirror.

Use their source-specific interaction fields as examples of separating design tokens from model state. Change CSS presentation without altering underlying state variables unless the interaction itself is intended to change. If a renderer constructs a color or geometry attribute programmatically, modify the relevant function and add a test rather than assuming a global CSS variable will override it.

## Preserve accessible states

Native labels identify controls. Focus styles should remain visible, especially after moving the page into a host app with its own CSS. Dynamic grid buttons update accessible names such as Cell 1 yes or Tile 1 teal. Do not remove those names just because the visual symbol is understandable. Likewise the hero selection uses aria-pressed and a visible name, not only a colored border.

Disabled controls intentionally prevent out-of-range actions in several components (e.g. Undo with no history, Reserve when full). Do not make disabled controls look exactly like active controls. Do not replace native buttons with clickable divs; that would lose standard keyboard activation and require additional accessibility implementation.

Shared reduced-motion rules disable transitions and animation when requested. Keep them when adding subtle effects. This project has no audio tracks or sound effects.

## Safe customization procedure

1. Choose one component and read its USAGE and API documents.
2. Copy its folder or edit its own stylesheet in the local checkout. Do not alter an unrelated panel.
3. Identify which properties are controlled by JavaScript and which are appearance defaults.
4. Add a style change in a single meaningful path commit.
5. Run the targeted scenario at 930/390/320 widths, including its actual input operation.
6. Open its example iframe and verify the layout inside an independent host.
7. Measure contrast for changed selected, disabled and focus states.
8. If public fields or model behavior change, update the component contract, docs and scenario in their own commits.

For changing the underlying image, use your own art or a permitted asset; original fan illustration and anime IP are not relicensed by MIT. For the proposed strict original-code-only package, no artwork or HTML is included, including neutral placeholders. Consumers supply compatible markup and own permitted art. See [Artwork](ARTWORK.md) and [Accessibility evaluation](ACCESSIBILITY_EVALUATION.md) for evidence and remaining manual checks.
