# The Detective Is Already Dead — Unofficial Fan UI

<p align="center"><img src="art/diary-cover.webp" width="850" alt="Original illustrated library café friends arranging puzzle cards"></p>

**58 independent interactive paper-puzzle, library, café, school and editorial controls.** Every component is a real local UI with its own HTML, stylesheet, script, original WebP, contract, executable embedding example, interaction scenario, usage guide, package manifest and code-only license. No framework or runtime dependency is required.

Inspired by *The Detective Is Already Dead* Season 2, featured in [Anime Corner Fall 2026 rankings](https://animecorner.me/fall-2026-anime-rankings-week-11/). This is an unofficial, non-endorsed fan project using original art, not official series images, logos, copied frames or scripts. All scenes and puzzles are fictional and peaceful; this is not a tool for real investigation, surveillance, or crime instruction.

## Table of contents

- [Live or local preview](#live-or-local-preview)
- [Design and hero](#design-and-hero)
- [Component showcase](#component-showcase)
- [Component catalogue](#component-catalogue)
- [Deep documentation library](#deep-documentation-library)
- [Embed independently](#embed-independently)
- [Local archives and code-only release](#local-archives-and-code-only-release)
- [Verified GitHub inventory](docs/PACKAGES.md)
- [Verification](#verification)
- [Security and accessibility](#security-and-accessibility)
- [Contributing and support](#contributing-and-support)
- [License](#license)

## Live or local preview

**Gallery:** https://brajesh31-dev.github.io/detective-is-already-dead-fan-ui/

Start from a checkout and run the gallery on your own machine. No framework, build command, API credentials or registry account are needed to use the original illustrated static pages.

```sh
git clone https://github.com/brajesh31-dev/detective-is-already-dead-fan-ui.git
cd detective-is-already-dead-fan-ui
python -m http.server 8000 --bind 127.0.0.1
```

Visit `http://localhost:8000/` while the server is running. Search by panel name or description, filter categories, try the actual iframe preview, or open each standalone panel. Each panel also opens directly from disk without a server. The gallery preview runs the real stateful standalone control and updates the preview title/link. Clearing filters and selecting All restores 58 controls. For a complete illustrated walkthrough with a working hero puzzle, see [Quickstart](docs/QUICKSTART.md).

## Design and hero

<p><img src="folio-logic-desk/assets/folio-logic-desk.webp" width="800" alt="Five original illustrated folio readers"></p>

Cream paper, silver and teal ink, amber archive seals, and warm café scenes frame a fictional puzzle collection. The **[Folio Logic Desk](folio-logic-desk/)** is an actual five-reader constraint puzzle: each reader needs a unique desk and color folio, duplicate assignments are rejected, written clues can be checked, and edits can be undone. The character selection uses keyboard-friendly native buttons; the model changes when an assignment changes.

## Component showcase

The original illustrated scenes are not decorative substitutes for controls. Each of these examples has observable state, native inputs and actual browser assertions. The gallery links to the full 58-item catalog immediately below.

| Illustrated scene | Working component | What to actually try |
| --- | --- | --- |
| <img src="folio-logic-desk/assets/folio-logic-desk.webp" width="170" alt="Five illustrated readers"> | [Folio Logic Desk](folio-logic-desk/) | Assign Siesta to Iris/silver, then try a duplicate desk or color with another reader. The UI rejects conflicting pairs. Complete all five, check clues and undo. |
| <img src="bookmark-ribbon/assets/bookmark-ribbon.webp" width="110" alt="Library paper bookmarks"> | [Bookmark Ribbon](bookmark-ribbon/) | Save page 12, then page 3. The visible list sorts numerically, and a second save on the same page replaces its label. |
| <img src="cafe-ticket-queue/assets/cafe-ticket-queue.webp" width="110" alt="Fictional café ticket table"> | [Cafe Ticket Queue](cafe-ticket-queue/) | Add two imaginary order tickets, promote a priority item, complete the first and undo its completion. |
| <img src="color-swatch-mixer/assets/color-swatch-mixer.webp" width="110" alt="Decorative color swatches"> | [Color Swatch Mixer](color-swatch-mixer/) | Set A black and B white. The digital RGB midpoint becomes #808080; the third swatch remains independent. |
| <img src="class-timetable/assets/class-timetable.webp" width="110" alt="Fictional class schedule"> | [Class Timetable](class-timetable/) | Add an interval, attempt another overlapping interval and observe rejection, then add an available time. |
| <img src="photo-crop-frame/assets/photo-crop-frame.webp" width="110" alt="Decorative photo crop frame"> | [Photo Crop Frame](photo-crop-frame/) | Change ratio, zoom and shift; export the configuration JSON, not an edited raster file. |
| <img src="tile-mosaic/assets/tile-mosaic.webp" width="110" alt="Decorative mosaic"> | [Tile Mosaic](tile-mosaic/) | Activate a tile with mirrored columns enabled, see two positions update, then undo. |
| <img src="chart-tally/assets/chart-tally.webp" width="110" alt="Fictional exhibit tally chart"> | [Chart Tally](chart-tally/) | Adjust fictional counts and compare relative bars with the explicit numeric total. |
| <img src="gallery-frames/assets/gallery-frames.webp" width="110" alt="Paper gallery frame composition"> | [Gallery Frames](gallery-frames/) | Apply a mat color to the first frame and swap it with the next. Styling follows the frame’s state. |
| <img src="archive-summary-booklet/assets/archive-summary-booklet.webp" width="110" alt="Fictional archive booklet"> | [Archive Summary Booklet](archive-summary-booklet/) | Change the page count; ceiling division updates signatures and blank page counts. |

## Component catalogue

Each row links to the standalone control, example and its exact DOM contract. All galleries use original fan-inspired illustrations.

### Puzzle Archive

<img src="folio-logic-desk/assets/folio-logic-desk.webp" width="240" alt="Original puzzle archive illustration">

- **[Folio Logic Desk](folio-logic-desk/)** — Match five fictional puzzle-book readers to distinct library desks and colored folios. Both assignments must remain unique. Check the written clues, undo and reset. · [Embed example](folio-logic-desk/example.html) · [Usage](folio-logic-desk/USAGE.md) · [API and QA](folio-logic-desk/API.md) · [Contract](folio-logic-desk/component.json)
- **[Clue Cards](clue-cards/)** — Reveal three original fictional riddle answers one at a time, select cards, and count revealed answers. · [Embed example](clue-cards/example.html) · [Usage](clue-cards/USAGE.md) · [API and QA](clue-cards/API.md) · [Contract](clue-cards/component.json)
- **[Folio Index](folio-index/)** — Search fictional puzzle folios by category and reference. · [Embed example](folio-index/example.html) · [Usage](folio-index/USAGE.md) · [API and QA](folio-index/API.md) · [Contract](folio-index/component.json)
- **[Logic Grid](logic-grid/)** — Mark a three-by-three fictional puzzle grid with unknown, yes and no symbols; reset all assumptions. · [Embed example](logic-grid/example.html) · [Usage](logic-grid/USAGE.md) · [API and QA](logic-grid/API.md) · [Contract](logic-grid/component.json)
- **[Color Token Sort](color-token-sort/)** — Classify six decorative color tokens into warm or cool bins with an on-demand score. · [Embed example](color-token-sort/example.html) · [Usage](color-token-sort/USAGE.md) · [API and QA](color-token-sort/API.md) · [Contract](color-token-sort/component.json)
- **[Puzzle Calendar](puzzle-calendar/)** — Schedule fictional puzzle-book sessions, rejecting overlapping entries. · [Embed example](puzzle-calendar/example.html) · [Usage](puzzle-calendar/USAGE.md) · [API and QA](puzzle-calendar/API.md) · [Contract](puzzle-calendar/component.json)
- **[Book Shelf Order](book-shelf-order/)** — Reorder imaginary numbered puzzle books along a shelf and undo the last insertion. · [Embed example](book-shelf-order/example.html) · [Usage](book-shelf-order/USAGE.md) · [API and QA](book-shelf-order/API.md) · [Contract](book-shelf-order/component.json)

### Library

<img src="reading-list/assets/reading-list.webp" width="240" alt="Original library illustration">

- **[Reading List](reading-list/)** — Track completion of fictional reading selections and filter remaining titles. · [Embed example](reading-list/example.html) · [Usage](reading-list/USAGE.md) · [API and QA](reading-list/API.md) · [Contract](reading-list/component.json)
- **[Bookmark Ribbon](bookmark-ribbon/)** — Create numbered bookmarks with customizable ribbon color and optional label, preserving one per page. · [Embed example](bookmark-ribbon/example.html) · [Usage](bookmark-ribbon/USAGE.md) · [API and QA](bookmark-ribbon/API.md) · [Contract](bookmark-ribbon/component.json)
- **[Shelf Label Generator](shelf-label-generator/)** — Generate a range of sequential paper shelf labels with custom prefix and starting number. · [Embed example](shelf-label-generator/example.html) · [Usage](shelf-label-generator/USAGE.md) · [API and QA](shelf-label-generator/API.md) · [Contract](shelf-label-generator/component.json)
- **[Book Loan Desk](book-loan-desk/)** — Loan fictional books to sample readers and return them with one-copy availability. · [Embed example](book-loan-desk/example.html) · [Usage](book-loan-desk/USAGE.md) · [API and QA](book-loan-desk/API.md) · [Contract](book-loan-desk/component.json)
- **[Chapter Progress](chapter-progress/)** — Preview reading progress with chapter count and completed chapters, automatically clamping completion to the available total. · [Embed example](chapter-progress/example.html) · [Usage](chapter-progress/USAGE.md) · [API and QA](chapter-progress/API.md) · [Contract](chapter-progress/component.json)
- **[Reading Journal](reading-journal/)** — Log dated fictional reading impressions and export entries locally. · [Embed example](reading-journal/example.html) · [Usage](reading-journal/USAGE.md) · [API and QA](reading-journal/API.md) · [Contract](reading-journal/component.json)

### Cafe

<img src="pastry-swatch/assets/pastry-swatch.webp" width="240" alt="Original cafe illustration">

- **[Pastry Swatch](pastry-swatch/)** — Preview a decorative dessert photo crop with a choice of mat color and corner size. · [Embed example](pastry-swatch/example.html) · [Usage](pastry-swatch/USAGE.md) · [API and QA](pastry-swatch/API.md) · [Contract](pastry-swatch/component.json)
- **[Cafe Menu](cafe-menu/)** — Filter fictional café menu cards by category and name; no dietary guidance. · [Embed example](cafe-menu/example.html) · [Usage](cafe-menu/USAGE.md) · [API and QA](cafe-menu/API.md) · [Contract](cafe-menu/component.json)
- **[Tea Tray Layout](tea-tray-layout/)** — Place decorative cup markers on six fictional tray positions and track total occupied tiles. · [Embed example](tea-tray-layout/example.html) · [Usage](tea-tray-layout/USAGE.md) · [API and QA](tea-tray-layout/API.md) · [Contract](tea-tray-layout/component.json)
- **[Cafe Ticket Queue](cafe-ticket-queue/)** — Manage sample order card tickets, promote a priority ticket and undo serving. · [Embed example](cafe-ticket-queue/example.html) · [Usage](cafe-ticket-queue/USAGE.md) · [API and QA](cafe-ticket-queue/API.md) · [Contract](cafe-ticket-queue/component.json)
- **[Token Receipt](token-receipt/)** — Build a fictional token receipt with count adjustment and downloadable line totals. No payment. · [Embed example](token-receipt/example.html) · [Usage](token-receipt/USAGE.md) · [API and QA](token-receipt/API.md) · [Contract](token-receipt/component.json)
- **[Packaging Slots](packaging-slots/)** — Calculate imaginary paper packaging capacity and spare slots for photo tokens. · [Embed example](packaging-slots/example.html) · [Usage](packaging-slots/USAGE.md) · [API and QA](packaging-slots/API.md) · [Contract](packaging-slots/component.json)

### Stationery

<img src="ink-stamp/assets/ink-stamp.webp" width="240" alt="Original stationery illustration">

- **[Ink Stamp](ink-stamp/)** — Preview a fictional archive stamp with original monogram, shape and ink color. · [Embed example](ink-stamp/example.html) · [Usage](ink-stamp/USAGE.md) · [API and QA](ink-stamp/API.md) · [Contract](ink-stamp/component.json)
- **[Label Typography](label-typography/)** — Preview a printable library label with live typography, alignment and size. · [Embed example](label-typography/example.html) · [Usage](label-typography/USAGE.md) · [API and QA](label-typography/API.md) · [Contract](label-typography/component.json)
- **[Notebook Cover](notebook-cover/)** — Design an original notebook cover with title, spine color and paper motif. · [Embed example](notebook-cover/example.html) · [Usage](notebook-cover/USAGE.md) · [API and QA](notebook-cover/API.md) · [Contract](notebook-cover/component.json)
- **[Envelope Layout](envelope-layout/)** — Preview a fictional unposted envelope with recipient label, seal color and front/back display. · [Embed example](envelope-layout/example.html) · [Usage](envelope-layout/USAGE.md) · [API and QA](envelope-layout/API.md) · [Contract](envelope-layout/component.json)
- **[Color Swatch Mixer](color-swatch-mixer/)** — Preview three user-selected ink swatches and blend a midpoint color between the first two. · [Embed example](color-swatch-mixer/example.html) · [Usage](color-swatch-mixer/USAGE.md) · [API and QA](color-swatch-mixer/API.md) · [Contract](color-swatch-mixer/component.json)
- **[Paper Ribbon](paper-ribbon/)** — Design a decorative ribbon with adjustable width, pattern and color for a paper folio. · [Embed example](paper-ribbon/example.html) · [Usage](paper-ribbon/USAGE.md) · [API and QA](paper-ribbon/API.md) · [Contract](paper-ribbon/component.json)

### School

<img src="library-club-roster/assets/library-club-roster.webp" width="240" alt="Original school illustration">

- **[Library Club Roster](library-club-roster/)** — Allocate unique fictional club roles and display a roster with removable assignments. · [Embed example](library-club-roster/example.html) · [Usage](library-club-roster/USAGE.md) · [API and QA](library-club-roster/API.md) · [Contract](library-club-roster/component.json)
- **[Class Timetable](class-timetable/)** — Build a sample school class timetable with independent time windows and duplicate interval rejection. · [Embed example](class-timetable/example.html) · [Usage](class-timetable/USAGE.md) · [API and QA](class-timetable/API.md) · [Contract](class-timetable/component.json)
- **[Assignment Checklist](assignment-checklist/)** — Track imaginary classroom assignment completion and hide completed tasks. · [Embed example](assignment-checklist/example.html) · [Usage](assignment-checklist/USAGE.md) · [API and QA](assignment-checklist/API.md) · [Contract](assignment-checklist/component.json)
- **[Desk Placement](desk-placement/)** — Assign sample student names to six classroom desk positions, moving a previously assigned student rather than duplicating them. · [Embed example](desk-placement/example.html) · [Usage](desk-placement/USAGE.md) · [API and QA](desk-placement/API.md) · [Contract](desk-placement/component.json)
- **[Club Noticeboard](club-noticeboard/)** — Compose a fictional club notification on a paper noticeboard, without publishing. · [Embed example](club-noticeboard/example.html) · [Usage](club-noticeboard/USAGE.md) · [API and QA](club-noticeboard/API.md) · [Contract](club-noticeboard/component.json)
- **[Stationery Stock](stationery-stock/)** — Track fictional classroom stationery stock and local reservations within item limits. · [Embed example](stationery-stock/example.html) · [Usage](stationery-stock/USAGE.md) · [API and QA](stationery-stock/API.md) · [Contract](stationery-stock/component.json)

### Editorial

<img src="article-headline/assets/article-headline.webp" width="240" alt="Original editorial illustration">

- **[Article Headline](article-headline/)** — Compose a fictional puzzle-book editorial headline and short preview text. · [Embed example](article-headline/example.html) · [Usage](article-headline/USAGE.md) · [API and QA](article-headline/API.md) · [Contract](article-headline/component.json)
- **[Photo Crop Frame](photo-crop-frame/)** — Preview a real crop of original still-life illustration with frame aspect ratio, zoom and horizontal shift. · [Embed example](photo-crop-frame/example.html) · [Usage](photo-crop-frame/USAGE.md) · [API and QA](photo-crop-frame/API.md) · [Contract](photo-crop-frame/component.json)
- **[Lighting Still Life](lighting-still-life/)** — Adjust brightness and warm-tone effect on the original illustrated still life, with reset. · [Embed example](lighting-still-life/example.html) · [Usage](lighting-still-life/USAGE.md) · [API and QA](lighting-still-life/API.md) · [Contract](lighting-still-life/component.json)
- **[Contact Sheet](contact-sheet/)** — Mark selected fictional photo proof titles and filter remaining images. · [Embed example](contact-sheet/example.html) · [Usage](contact-sheet/USAGE.md) · [API and QA](contact-sheet/API.md) · [Contract](contact-sheet/component.json)
- **[Caption Card](caption-card/)** — Place a live original caption beneath a fictional photo card and change alignment. · [Embed example](caption-card/example.html) · [Usage](caption-card/USAGE.md) · [API and QA](caption-card/API.md) · [Contract](caption-card/component.json)
- **[Photo Border](photo-border/)** — Change color, width and radius of a frame surrounding original fan-art still life. · [Embed example](photo-border/example.html) · [Usage](photo-border/USAGE.md) · [API and QA](photo-border/API.md) · [Contract](photo-border/component.json)

### Puzzle Craft

<img src="tile-mosaic/assets/tile-mosaic.webp" width="240" alt="Original puzzle craft illustration">

- **[Tile Mosaic](tile-mosaic/)** — Draw a 4×4 decorative mosaic with mirrored columns and undo. · [Embed example](tile-mosaic/example.html) · [Usage](tile-mosaic/USAGE.md) · [API and QA](tile-mosaic/API.md) · [Contract](tile-mosaic/component.json)
- **[Geometric Pattern](geometric-pattern/)** — Generate an original geometrical motif of alternating rotated diamonds with a size and color control. · [Embed example](geometric-pattern/example.html) · [Usage](geometric-pattern/USAGE.md) · [API and QA](geometric-pattern/API.md) · [Contract](geometric-pattern/component.json)
- **[Missing Symbol](missing-symbol/)** — Solve an original repeating symbol puzzle with immediate correctness feedback and a second sequence. · [Embed example](missing-symbol/example.html) · [Usage](missing-symbol/USAGE.md) · [API and QA](missing-symbol/API.md) · [Contract](missing-symbol/component.json)
- **[Library Memory](library-memory/)** — Match four pairs of decorative fictional archive motifs with attempt count and reset. · [Embed example](library-memory/example.html) · [Usage](library-memory/USAGE.md) · [API and QA](library-memory/API.md) · [Contract](library-memory/component.json)
- **[Folio Match](folio-match/)** — Match four fictional folio labels to colored bindings; each binding can be used once. · [Embed example](folio-match/example.html) · [Usage](folio-match/USAGE.md) · [API and QA](folio-match/API.md) · [Contract](folio-match/component.json)
- **[Paper Panel Order](paper-panel-order/)** — Arrange four original labeled paper illustration panels in reading order and undo edits. · [Embed example](paper-panel-order/example.html) · [Usage](paper-panel-order/USAGE.md) · [API and QA](paper-panel-order/API.md) · [Contract](paper-panel-order/component.json)

### Archive Data

<img src="archive-tag-labels/assets/archive-tag-labels.webp" width="240" alt="Original archive data illustration">

- **[Archive Tag Labels](archive-tag-labels/)** — Build a unique collection of fictional folio categories and export selected tags. · [Embed example](archive-tag-labels/example.html) · [Usage](archive-tag-labels/USAGE.md) · [API and QA](archive-tag-labels/API.md) · [Contract](archive-tag-labels/component.json)
- **[Ledger Sort](ledger-sort/)** — Sort fictional ledger records by title, number or count, optionally reversing direction. · [Embed example](ledger-sort/example.html) · [Usage](ledger-sort/USAGE.md) · [API and QA](ledger-sort/API.md) · [Contract](ledger-sort/component.json)
- **[Record Filter](record-filter/)** — Filter sample archive entries by category and text. · [Embed example](record-filter/example.html) · [Usage](record-filter/USAGE.md) · [API and QA](record-filter/API.md) · [Contract](record-filter/component.json)
- **[Chart Tally](chart-tally/)** — Adjust three fictional exhibit token counts and visualize relative totals as proportional bars. · [Embed example](chart-tally/example.html) · [Usage](chart-tally/USAGE.md) · [API and QA](chart-tally/API.md) · [Contract](chart-tally/component.json)
- **[Timestamp Journal](timestamp-journal/)** — Save dated fictional archive journal records, sort and export them locally. · [Embed example](timestamp-journal/example.html) · [Usage](timestamp-journal/USAGE.md) · [API and QA](timestamp-journal/API.md) · [Contract](timestamp-journal/component.json)
- **[Sequence Cards](sequence-cards/)** — Build a local ordered sequence of distinct symbolic cards, delete and export the sequence. · [Embed example](sequence-cards/example.html) · [Usage](sequence-cards/USAGE.md) · [API and QA](sequence-cards/API.md) · [Contract](sequence-cards/component.json)

### Exhibition

<img src="exhibit-poster/assets/exhibit-poster.webp" width="240" alt="Original exhibition illustration">

- **[Exhibit Poster](exhibit-poster/)** — Compose an original fictional archive exhibit poster with headline and theme. · [Embed example](exhibit-poster/example.html) · [Usage](exhibit-poster/USAGE.md) · [API and QA](exhibit-poster/API.md) · [Contract](exhibit-poster/component.json)
- **[Bulletin Layout](bulletin-layout/)** — Preview a two-column or stacked arrangement of three fictional exhibit announcement cards with selectable spacing. · [Embed example](bulletin-layout/example.html) · [Usage](bulletin-layout/USAGE.md) · [API and QA](bulletin-layout/API.md) · [Contract](bulletin-layout/component.json)
- **[Gallery Frames](gallery-frames/)** — Arrange four decorative gallery frames with individually chosen mat colors and position swaps. · [Embed example](gallery-frames/example.html) · [Usage](gallery-frames/USAGE.md) · [API and QA](gallery-frames/API.md) · [Contract](gallery-frames/component.json)
- **[Exhibit Ticket Counter](exhibit-ticket-counter/)** — Reserve sample fictional exhibit ticket slots within a fixed capacity and release one at a time. No booking or payment. · [Embed example](exhibit-ticket-counter/example.html) · [Usage](exhibit-ticket-counter/USAGE.md) · [API and QA](exhibit-ticket-counter/API.md) · [Contract](exhibit-ticket-counter/component.json)
- **[Paper Bunting](paper-bunting/)** — Draw original decorative paper pennants with alternating colors and adjustable count. · [Embed example](paper-bunting/example.html) · [Usage](paper-bunting/USAGE.md) · [API and QA](paper-bunting/API.md) · [Contract](paper-bunting/component.json)
- **[Museum Sign](museum-sign/)** — Preview a fictional museum exhibit sign with room label and descriptive line. · [Embed example](museum-sign/example.html) · [Usage](museum-sign/USAGE.md) · [API and QA](museum-sign/API.md) · [Contract](museum-sign/component.json)

### Summary

<img src="folio-checklist/assets/folio-checklist.webp" width="240" alt="Original summary illustration">

- **[Folio Checklist](folio-checklist/)** — Check off a fictional archive book assembly checklist and filter remaining paper tasks. · [Embed example](folio-checklist/example.html) · [Usage](folio-checklist/USAGE.md) · [API and QA](folio-checklist/API.md) · [Contract](folio-checklist/component.json)
- **[Archive Summary Booklet](archive-summary-booklet/)** — Calculate fictional booklet sheet counts from selected pages and signatures; validate whole numbers and show blank spaces. · [Embed example](archive-summary-booklet/example.html) · [Usage](archive-summary-booklet/USAGE.md) · [API and QA](archive-summary-booklet/API.md) · [Contract](archive-summary-booklet/component.json)
- **[Export Reading Notes](export-reading-notes/)** — Collect dated sample reading notes, search independently and download the complete fictional archive. · [Embed example](export-reading-notes/example.html) · [Usage](export-reading-notes/USAGE.md) · [API and QA](export-reading-notes/API.md) · [Contract](export-reading-notes/component.json)

## Deep documentation library

These documents cover system-wide patterns and real maintenance tasks; each component also has its own expanded README, concrete usage flow and API/QA reference.

| Guide | Contents |
| --- | --- |
| [Quickstart](docs/QUICKSTART.md) | Local setup, actual hero puzzle walkthrough, single-component embedding, offline install and targeted checks. |
| [Integration recipes](docs/RECIPES.md) | Choose the right real model: constrained assignments, filter, queue/receipt, crop, local journal, SVG and keyboard grid. |
| [Architecture and data flow](docs/DATA_FLOW.md) | Gallery iframe boundary, state structures, local downloads, constraints and package layers. |
| [Theme customization](docs/THEME_CUSTOMIZATION.md) | Actual palette tokens, art/sprite handling, CSS/JS boundary and safe visual modification. |
| [Accessibility evaluation](docs/ACCESSIBILITY_EVALUATION.md) | Evidence from browser/keyboard tests, remaining screen reader/contrast/zoom limitations. |
| [Performance and responsiveness](docs/PERFORMANCE.md) | Measured asset size, bounded models, responsive matrix, practical benchmark process. |
| [Package integration](docs/PACKAGE_INTEGRATION.md) | Exact offline source and strict installed-code integration, scope and integrity. |
| [Package inventory](docs/PACKAGES.md) | 51 eligible controls, seven source-only holds, distinct verified v0.1.1 gates. |
| [Privacy](docs/PRIVACY.md) | Local state, filtered and complete exports, no real investigation or external actions. |
| [Release runbook](docs/RELEASE_RUNBOOK.md) | Pages gate, manual code-only GitHub Release and Packages workflows, verification and recovery. |
| [Maintenance](docs/MAINTENANCE.md) | Main-only reviewed change process, dependency alert policy, versioning and catalog updates. |
| [Security threat model](docs/THREAT_MODEL.md) | Trust boundaries, threats, actual mitigations and remaining limitations. |
| [Contributor testing](docs/CONTRIBUTOR_TESTING.md) | Test architecture, exact test counts, native selectors, real downloadable JSON assertions and staged checks. |
| [Troubleshooting and FAQ](docs/TROUBLESHOOTING.md) | Concrete local gallery, art, state, package, browser runtime and remote release problems. |

## Embed independently

Use the component folder as a standalone static site or embed its actual entrypoint:

```html
<iframe src="folio-logic-desk/index.html" title="Folio logic puzzle"></iframe>
```

The [embedding example](folio-logic-desk/example.html) is runnable, not a mockup. For the authorized illustrated local source, use the component folder in its original checkout or a permitted local host. The independent CSS/JS and art must remain adjacent to the entrypoint; this software license is not a grant to redistribute fan art. For a strict candidate package, use consumer-owned compatible markup and independently cleared art, not the source-folder copy.

The [architecture guide](docs/ARCHITECTURE.md) and [data-flow reference](docs/DATA_FLOW.md) describe local state, DOM contracts, source separation and extension patterns. Each component has its own API guide and executable scenario; the [recipes](docs/RECIPES.md) explain how the models differ. The iframe is not a remote API. External hosts must manage their own layout, origin policy and access control.

For one component from disk, first pack its folder explicitly offline as described in [packaging integration](docs/PACKAGE_INTEGRATION.md); install the resulting local tarball to your consuming project. Do not automatically serve all node_modules files. Copy only the desired local widget folder or configure an explicit static route.

## Local archives and code-only release

The illustrated source and its individual component manifests are private against accidental registry publication. The historical v0.1.0 code edition used separate -code identities, complete HTML and neutral artwork replacement. Preserve its umbrella release (61 assets, tag target d68ea213b9a01e08ecdcec740247b957f1bc22a0) and prior package histories. Its contents are not the verified strict code-only distribution.

The verified **v0.1.1** GitHub package boundary is 51 generic original JS/CSS pairs plus one umbrella, with approved code-focused docs, license and necessary metadata. No HTML, fan art, generated neutral SVG replacements, example pages, named franchise data beyond required package identity, media or source-side new types are packaged. All 58 source gallery controls remain; these seven fixed-art CSS modules are source-only for the new version: Caption Card, Folio Logic Desk (also named franchise data), Gallery Frames, Lighting Still Life, Pastry Swatch, Photo Border and Photo Crop Frame.

The three destination/scope forms (GitHub organization, personal npm and organization npm) contain 52 names per form and 156 verified offline candidate archives; 612 exact original JS/CSS comparisons, 1,074 resolved exports and 315 deterministic replay files passed. Public npm staging remains deferred. Verified GitHub umbrella identity: @brajesh31-dev/detective-is-already-dead-fan-ui-code@0.1.1; verified per-component identities in [Package inventory](docs/PACKAGES.md). The 52 public GitHub package versions and 52 named prereleases are verified.

After validating a real local strict archive, install it in a disposable consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

These archives contain no usable full HTML or gallery. A host must provide compatible labelled native controls with the original DOM selectors and an isolated document. The existing runtime consists of browser IIFEs, not exported factories, CustomEvent APIs or framework components. Any newly created source-only type documents are not part of the strict archive. Read [Package integration](docs/PACKAGE_INTEGRATION.md) and [Release runbook](docs/RELEASE_RUNBOOK.md).

    Illustrated source gallery -> standalone iframe
                                       |
                            local native input/click
                                       |
                     constrained puzzle / local model
                                       |
                         text, SVG, CSS, local JSON

    Strict candidate -> exact installed JS/CSS response
                                       |
                         compatible synthetic host DOM
                                       |
                        native state verification

Library Club Roster reads generic person/role values supplied by the host; the source named markup and examples remain outside packages. These are peaceful fictional paper-puzzle controls only, without surveillance, real investigations, tracking, real bookings, audio or crime instruction.

## Verification

- `node tools/verify-contracts.cjs` — verify independent manifests, files, IDs and scenario exports.
- `node tools/verify-doc-links.cjs` — ensure local Markdown/HTML documentation destinations and component API files resolve.
- `node tools/verify-security.cjs` — static dependency and unsafe-runtime checks.
- `node tools/verify-all.cjs` — pinned Playwright browser and gallery interactions at 930, 390 and 320 CSS pixels, including actual exports, keyboard, image loading and overflow.
- `bash tools/verify-pack.sh` — 59 clean independent local archive installations, explicitly offline with lifecycle scripts, audit, fund and update notifier disabled.
- Historical `tools/verify-code-release.sh` and `tools/prepare-code-archives.cjs` concern v0.1.0 neutral-art/HTML archive shape, not the strict new candidate gate; never run the historical publisher for current preparation.
- Strict archive verification requires exact eligible runtime bytes, allowlists, isolated offline install and actual installed-runtime browser response provenance in individual and umbrella forms.

See [testing](docs/TESTING.md) and [accessibility](docs/ACCESSIBILITY.md). The Pages workflow runs the full suite before building and deploying the static gallery. The original suite defines 177 responsive cases and 58 iframe example checks; the historical neutral edition was separately exercised. These counts are not a new strict installed verification result. The [Accessibility evaluation](docs/ACCESSIBILITY_EVALUATION.md) distinguishes verified keyboard, width and state assertions from screen-reader, zoom and contrast evaluation still needed. GitHub workflow uses pinned checkout/deploy actions and pinned Playwright Chromium shell; all runtime dependencies remain zero.

## Security and accessibility

Text inputs are rendered through text nodes, with no user-entered code execution, authentication, real investigations, personal data collection, analytics or external service calls. All controls use native labels/buttons/selects and visible keyboard focus; reduced-motion preferences are respected. Please report security concerns privately per [SECURITY.md](SECURITY.md). Static checks are not a comprehensive security audit. The detailed [threat model](docs/THREAT_MODEL.md) covers edited-input boundaries, credential separation, archive integrity, advisory review and important limitations. The application has no secure data store or real-world investigation service.

## Contributing and support

See [CONTRIBUTING.md](CONTRIBUTING.md), [SUPPORT.md](SUPPORT.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [docs/](docs/) and the issue forms. Every independent change should include a meaningful interaction test and preserve component separation. No official artwork, copied scripts or harmful real-world investigation functionality.

## License

MIT covers original source code and associated original software documentation only. Fan artwork, anime character designs, series names and trademarks are not relicensed. Underlying rights remain with the respective rights holders. See [LICENSE](LICENSE) and [Notice](NOTICE.md).

## Verified release and archive inventory

The [distribution inventory](docs/STAGING-INVENTORY.md) records 52 new public GitHub package versions, 52 named prereleases and all 156 matching release attachments. All 59 historical v0.1.0 version histories and the 61-asset umbrella release remain intact. The 104 public npm scope archives are prepared offline only. All 117 canonical Pages routes plus robots.txt and the sitemap returned HTTP 200.

    npm install @brajesh31-dev/detective-is-already-dead-fan-ui-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
