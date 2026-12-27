# Performance and responsive behavior

The application is a finite static collection, not a large server-rendered service. Its normal runtime consists of HTML, CSS, JavaScript and local images, with no production dependencies. This guide documents the observed design choices and how to measure changes. It intentionally does not claim a Lighthouse score, download timing, memory ceiling or mobile network benchmark that was not actually measured.

## Assets and initial navigation

There are 59 distinct original WebP files: one gallery cover, one hero portrait strip, and one original illustration for each of the other 57 controls. At the verified baseline they totaled 6,783,104 bytes. Those are on-disk art bytes, not a measurement of network response size or total page payload. The hero image is wide because it represents five distinct portrait panels. The standard component art is cropped from original themed contact sheets and stored as individual WebPs.

The root gallery uses lazy-loaded component-card images; the browser test forces eager decoding to verify every image exists. A real first visit may not load every lower-page thumbnail immediately, depending on browser behavior. The selected standalone iframe loads one real app and its own art. This is not a dynamically fetched package bundle; all files are static.

Individual standalone panels have no gallery dependency. Serving a single component folder reduces what is needed for that integration. Do not link directly to the full root gallery if you only need the crop or receipt interaction. The independent embedding example demonstrates a single iframe path.

## Rendering cost and bounded models

The components redraw small DOM sections using replaceChildren and native elements. This allows a straightforward implementation and avoids a framework runtime, but rebuilding a subtree has a cost and can affect focus. The shipped data sets are intentionally small:
- 5 reader assignments for the hero;
- 9 cells in Logic Grid;
- 16 cells in Tile Mosaic;
- 8 memory cards;
- 3 ledger records;
- limited numeric inputs for packaging/shelf label generation;
- small SVG shapes controlled by range inputs.

This is appropriate for local demonstrations. It does not imply the same approach will scale efficiently to tens of thousands of rows or a complex shared state application. If expanding a model, measure the update cost and memory usage; consider incremental keyed rendering instead of replacing the whole subtree. Preserve keyboard focus when elements are recreated.

Several controls allow adding notes, receipts, queue tickets or history snapshots. The implementations do not impose a global lifetime memory limit. For the intended small fictional session this is manageable, but an unbounded long-running session could grow. A production adaptation should specify data constraints, expiration or persistence and appropriate security handling. Do not advertise durable storage or large-data performance based on these demos.

## Responsive design strategy

The standalone layout uses grid regions with minmax(0,...) columns, wrapping action areas, fixed local padding and breakpoints that collapse the work area on narrow screens. The gallery cards reflow at common breakpoints and filters wrap. Most images use intrinsic dimensions or fixed aspect ratios and contain their own bounds. Flexible CSS units and viewport-aware sizing preserve readable layout.

The actual regression matrix uses 930, 390 and 320 CSS-pixel widths. Each standalone test checks document scroll width <= viewport after loading. The gallery also checks width and tests the real filtered results and iframe height fitting. It forces image decode in the test to catch missing/corrupt assets. Reduced motion is requested for 320 width. This is a concrete tested matrix, not an assertion for every device, zoom setting or text length.

When changing the layout:
1. Open a narrow browser context and use the longest valid input text.
2. Observe the live model as it grows; verify text wraps and no control becomes unreachable.
3. Repeat in the actual gallery preview and standalone page.
4. Check both pointer and keyboard behavior.
5. Run the targeted scenario and then full gallery suite.
6. Avoid fixed widths that override minmax or force horizontal scrolling.

## Media and transitions

The project has no audio, no background video or third-party fonts loaded by runtime. The illustrations are local and decorative. The styles include a reduced-motion media rule and the browser contextualizes one narrow-width case with that preference. If adding motion, prefer short CSS transitions that do not hide feedback or delay validation, and honor the media preference.

For art changes, preserve aspect ratio and relative paths, check WebP decoding and compare file sizes before committing. Do not replace original artwork with copied official images. Historical v0.1.0 used neutral SVG placeholders. Strict v0.1.1 excludes art and HTML altogether and holds seven fixed-asset controls. Its archive size and consumer-host performance must be measured independently.

## Measuring rather than guessing

Use browser developer tools locally:
- Network panel: disable cache for a cold load, inspect actual transferred bytes and waterfall for the root versus a standalone component.
- Performance panel: record a real interaction (e.g. assigning a folio, filtering a list, editing a crop) and inspect scripting, rendering and layout.
- Responsive viewport: set 930, 390, 320 and custom widths; observe scrolling without relying solely on screenshots.
- Memory panel: if testing long sessions, create a representative sequence of additions and resets and inspect whether retained objects grow unexpectedly.

Record date, browser/runtime version, viewport, device and scenario in a performance report. Do not report a synthetic number as representative of all devices. The existing test harness screenshots each component width for visual review and checks no page errors, but does not enforce arbitrary timing thresholds.

## Static build and release artifact

The Pages builder copies only approved package files excluding tools/CI browser dependencies, and verifies 59 index HTML entrypoints, 59 original WebPs and 58 embedding examples. This prevents accidentally publishing a large local browser installation in the site. Historical neutral archive staging substituted SVGs. Strict candidate excludes all artwork, HTML and fixtures and preserves original eligible runtime bytes. The offline archive checks use isolated temporary directories and files, not a persistent runtime environment.

If improving page-build performance, ensure the artifact whitelist remains explicit and verify counts after changes. Avoid adding a bundler purely to improve a superficial metric; this project intentionally serves independent files. For a real large application, benchmark the target environment and decide on packaging, compression and caching based on measured requirements.

See [Testing](TESTING.md), [Theme customization](THEME_CUSTOMIZATION.md) and [Accessibility evaluation](ACCESSIBILITY_EVALUATION.md).
