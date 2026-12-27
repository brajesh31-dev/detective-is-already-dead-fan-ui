# Integration recipes: choose the right interactive model

The following recipes are based on working components in the catalogue. They are designed for a developer deciding which independent file set to use. The recipes describe actual browser-local behavior, not proposed features. Each component has an exact DOM contract, an executable example and a real test scenario. All examples use fictional paper, café and archive data.

## Recipe A: combine a searchable list with a category filter

Use [Folio Index](../folio-index/index.html) if you want a compact catalog. Its data is a fixed list of tuples. The second entry is a category label, and the search checks case-insensitive text across the row. A category is an exact match. The product is the intersection of search and category, not a union.

For a demonstration: choose Colors, then enter rose. Two color records become one rose record. Clear the search and choose All to reset results. A zero-result list is valid state.

Adaptation points:
1. Copy the complete folio-index folder, including original or appropriately licensed local art.
2. Edit the fictional `data` array in folio-index.js and the matching group options in index.html. Keep the group field consistent.
3. Keep plain-text rendering of values and avoid inserting HTML strings.
4. Update [component.json](../folio-index/component.json), the usage guide, and the exact search assertions in [test.cjs](../folio-index/test.cjs).

This is appropriate for small local sample lists. It is not an indexed database, fuzzy search library or data synchronization layer. For a second category-based model, see [Record Filter](../record-filter/USAGE.md), whose fictional records include reference labels. For numeric ordering, use [Ledger Sort](../ledger-sort/USAGE.md).

## Recipe B: design a constrained assignment UI

[Folio Logic Desk](../folio-logic-desk/index.html) is the most comprehensive example. It represents each reader as a stable index and each assignment as a desk/color pair. It validates both uniqueness rules before modifying the array. The visible status explains a rejection; invalid operations do not partly update the state.

Follow the example in [Quickstart](QUICKSTART.md) to complete all five pairs. Reuse the pattern in another purely fictional matching exercise by defining:
- an ordered list of unique participants;
- an ordered set of permitted desk labels;
- an ordered set of permitted color labels;
- an expected pair for each participant;
- one current assignment slot per participant;
- a snapshot stack for undo.

The constraints belong in the event handler before a write, not merely in the CSS. A selected participant may legitimately update its own value; collision detection excludes that participant's existing entry while checking all others. The solution check is separate from assignment validation: a pair can be unique yet not the expected answer. This distinction allows users to explore the puzzle.

For a simpler one-color matching exercise, [Folio Match](../folio-match/API.md) stores label-to-binding choices and rejects duplicate bindings. [Library Club Roster](../library-club-roster/API.md) uses a member-to-role map and unique roles. [Desk Placement](../desk-placement/API.md) moves a prior occupant instead of creating two copies. Each differs in replacement semantics; choose the one matching your intended rule rather than claiming they are interchangeable.

## Recipe C: local queue or receipt model

Use [Cafe Ticket Queue](../cafe-ticket-queue/index.html) for ordered work tickets. Add Tea, then add Tart while Priority insertion is selected. Tart appears first. Complete first and undo; the same ticket returns to the front. Tickets have unique increasing local IDs even when the item name is the same. The waiting array and completed stack produce deterministic FIFO behavior with a special priority insertion.

Use [Token Receipt](../token-receipt/index.html) if repeated item names should aggregate into counts rather than separate tickets. Add Tea twice: the amount is 4 imaginary tokens. Removing one item changes the count, not a numbered order. The full data export contains item, count and token subtotal values.

The two designs illustrate a common architectural choice:
- a queue preserves identity and order, including duplicate labels;
- a receipt groups repeated labels into quantities;
- neither initiates financial transactions, restaurant orders or external actions.

For a bounded reserve control use [Exhibit Ticket Counter](../exhibit-ticket-counter/API.md), an integer counter with reserve disabled at full capacity and release disabled at zero. For per-item stock use [Stationery Stock](../stationery-stock/API.md), which preserves each item's original maximum.

## Recipe D: edit a local visual preview without touching original art

The [Photo Crop Frame](../photo-crop-frame/index.html) uses a CSS frame and clipped background. It sets aspect ratio, transform scale and transform origin from native controls. The exported JSON represents configuration. It is not a cropped image file.

[Lighting Still Life](../lighting-still-life/index.html) applies brightness and sepia filters to the preview. The original image bytes remain unchanged. [Photo Border](../photo-border/index.html) updates border color, width and radius. [Caption Card](../caption-card/index.html) overlays plain caption text below the print.

To incorporate this behavior:
- preserve the image as an independently licensed local source;
- keep user-supplied caption text in textContent rather than HTML;
- use the CSS preview element as the output surface;
- retain a textual summary of the chosen settings;
- test computed style or data attributes instead of visually inspecting only screenshots.

In a host application, do not claim JSON settings are raster exports. If true raster rendering is needed, that must be a separate feature with appropriate image rights, explicit output format, tested canvas behavior and accessibility review. The historical v0.1.0 neutral edition swapped original images. Verified GitHub strict v0.1.1 excludes all art and HTML and holds fixed-asset photo editing controls source-only; use the original source for these examples. Generic code candidates require compatible authorized host documents.

## Recipe E: implement a journal with export and filtered display

[Reading Journal](../reading-journal/index.html), [Timestamp Journal](../timestamp-journal/index.html), and [Export Reading Notes](../export-reading-notes/index.html) are three distinct sample contexts sharing a transparent local record structure: date and note. Save the default value, enter an unrelated search query, and observe that the visible list can be empty while the full archive remains exportable.

A journal has two separate data concerns:
- source array: every current saved record;
- derived display: filtered records based on query.

Export operates on the source array, not the filtered display. This prevents accidental partial export. The date and nonblank note must be present before insertion. A removal button deletes the specific record. Duplicates are accepted because two entries can have identical text; the implementation does not assign a persistent database ID.

This model is not durable storage. Reload clears the source array. If a user wants to preserve the session they must explicitly download the local JSON. Avoid sensitive content because this fictional application has no authentication, encryption or storage guarantees. See [Threat model](THREAT_MODEL.md).

## Recipe F: use an independent geometric or pattern renderer

[Geometric Pattern](../geometric-pattern/index.html) generates SVG rectangles with rotation transforms and alternating colors. Change count to eight and check that eight rectangles are present. [Paper Bunting](../paper-bunting/index.html) generates polygon shapes along a decorative curve. [Ink Stamp](../ink-stamp/index.html) switches circle/rectangle shapes and updates an SVG text label. These examples create SVG DOM elements directly with the SVG namespace and write labels as text.

Use CSS when the visual result is simple styling on an existing element. Use SVG when the model needs multiple geometric elements with individual attributes. In either case, define a meaningful range and validate where necessary. The geometry examples use fixed small ranges to avoid pathological element counts. Do not accept arbitrary SVG markup from an input or inject user-provided event handlers.

## Recipe G: adapt a compact grid with keyboard interaction

[Tile Mosaic](../tile-mosaic/index.html) stores 16 cell values in a simple array, supports optional column reflection, and records complete snapshots for undo. [Logic Grid](../logic-grid/index.html) cycles each of nine cells through unknown, yes and no. [Tea Tray Layout](../tea-tray-layout/index.html) selects a color marker and writes to one of six slots.

The examples rebuild buttons after each edit. The tile/cell handlers restore focus to the replaced button so keyboard interaction is preserved. If you increase the grid dimensions, update DOM order, CSS repeat count, index arithmetic, visible denominator and tests together. Retain text labels that expose the state independently of the decorative symbol or color.

## Recipe H: assemble a finite sequential reading flow

[Clue Cards](../clue-cards/index.html) implements previous, next and reveal. The edge navigation buttons are disabled. Revealed cards are tracked in a Set, so repeated reveals do not inflate progress. [Book Shelf Order](../book-shelf-order/index.html) allows arbitrary insertion and undo. [Paper Panel Order](../paper-panel-order/index.html) is the reading-oriented arrangement counterpart. [Sequence Cards](../sequence-cards/index.html) constructs a new sequence with uniqueness and remove-last semantics.

Pick the model that matches the user need: browsing, changing order or assembling a set. Their controls look similar but the state transitions differ. Keep unique labels and explicit undo scope. If you add persistence, a drag interaction, randomization or multi-user synchronization, write separate tests that prove those behaviors rather than claiming them from the existing code.

## Recipe I: maintain a component without the gallery

Serve one folder directly or use its example iframe. The component does not depend on gallery.js, global CSS, or a shared runtime. If extracting a component, retain the image, README, USAGE, API, contract and its test module, even if your host does not serve documentation files. The test harness lives in the umbrella: an independent scenario can be run by a harness that navigates to the same standalone page and supplies the download helper.

Use [Data flow](DATA_FLOW.md) for the rendering flow and [Theme customization](THEME_CUSTOMIZATION.md) for safe visual changes. For a release containing no fan art, follow the code-only package path in [Packaging integration](PACKAGE_INTEGRATION.md).
