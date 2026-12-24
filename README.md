# The Detective Is Already Dead — Unofficial Fan UI

<p align="center"><img src="art/diary-cover.webp" width="850" alt="Original illustrated library café friends arranging puzzle cards"></p>

**58 independent interactive paper-puzzle, library, café, school and editorial controls.** Every component is a real local UI with its own HTML, stylesheet, script, original WebP, contract, executable embedding example, interaction scenario, usage guide, package manifest and code-only license. No framework or runtime dependency is required.

Inspired by *The Detective Is Already Dead* Season 2, featured in [Anime Corner Fall 2026 rankings](https://animecorner.me/fall-2026-anime-rankings-week-11/). This is an unofficial, non-endorsed fan project using original art, not official series images, logos, copied frames or scripts. All scenes and puzzles are fictional and peaceful; this is not a tool for real investigation, surveillance, or crime instruction.

## Table of contents

- [Live or local preview](#live-or-local-preview)
- [Design and hero](#design-and-hero)
- [Component catalogue](#component-catalogue)
- [Embed independently](#embed-independently)
- [Local archives and code-only release](#local-archives-and-code-only-release)
- [Verification](#verification)
- [Security and accessibility](#security-and-accessibility)
- [Contributing and support](#contributing-and-support)
- [License](#license)

## Live or local preview

**Gallery:** https://brajesh31-dev.github.io/detective-is-already-dead-fan-ui/

Open the [gallery](index.html) from a local HTTP server, e.g. `python -m http.server 8000`, and visit localhost:8000. Search by panel name or description, filter categories, try the actual iframe preview, or open each standalone panel. Each panel also opens directly from disk without a server.

## Design and hero

<p><img src="folio-logic-desk/assets/folio-logic-desk.webp" width="800" alt="Five original illustrated folio readers"></p>

Cream paper, silver and teal ink, amber archive seals, and warm café scenes frame a fictional puzzle collection. The **[Folio Logic Desk](folio-logic-desk/)** is an actual five-reader constraint puzzle: each reader needs a unique desk and color folio, duplicate assignments are rejected, written clues can be checked, and edits can be undone. The character selection uses keyboard-friendly native buttons; the model changes when an assignment changes.

## Component catalogue

Each row links to the standalone control, example and its exact DOM contract. All galleries use original fan-inspired illustrations.

### Puzzle Archive

<img src="folio-logic-desk/assets/folio-logic-desk.webp" width="240" alt="Original puzzle archive illustration">

- **[Folio Logic Desk](folio-logic-desk/)** — Match five fictional puzzle-book readers to distinct library desks and colored folios. Both assignments must remain unique. Check the written clues, undo and reset. · [Embed example](folio-logic-desk/example.html) · [Usage](folio-logic-desk/USAGE.md) · [Contract](folio-logic-desk/component.json)
- **[Clue Cards](clue-cards/)** — Reveal three original fictional riddle answers one at a time, select cards, and count revealed answers. · [Embed example](clue-cards/example.html) · [Usage](clue-cards/USAGE.md) · [Contract](clue-cards/component.json)
- **[Folio Index](folio-index/)** — Search fictional puzzle folios by category and reference. · [Embed example](folio-index/example.html) · [Usage](folio-index/USAGE.md) · [Contract](folio-index/component.json)
- **[Logic Grid](logic-grid/)** — Mark a three-by-three fictional puzzle grid with unknown, yes and no symbols; reset all assumptions. · [Embed example](logic-grid/example.html) · [Usage](logic-grid/USAGE.md) · [Contract](logic-grid/component.json)
- **[Color Token Sort](color-token-sort/)** — Classify six decorative color tokens into warm or cool bins with an on-demand score. · [Embed example](color-token-sort/example.html) · [Usage](color-token-sort/USAGE.md) · [Contract](color-token-sort/component.json)
- **[Puzzle Calendar](puzzle-calendar/)** — Schedule fictional puzzle-book sessions, rejecting overlapping entries. · [Embed example](puzzle-calendar/example.html) · [Usage](puzzle-calendar/USAGE.md) · [Contract](puzzle-calendar/component.json)
- **[Book Shelf Order](book-shelf-order/)** — Reorder imaginary numbered puzzle books along a shelf and undo the last insertion. · [Embed example](book-shelf-order/example.html) · [Usage](book-shelf-order/USAGE.md) · [Contract](book-shelf-order/component.json)

### Library

<img src="reading-list/assets/reading-list.webp" width="240" alt="Original library illustration">

- **[Reading List](reading-list/)** — Track completion of fictional reading selections and filter remaining titles. · [Embed example](reading-list/example.html) · [Usage](reading-list/USAGE.md) · [Contract](reading-list/component.json)
- **[Bookmark Ribbon](bookmark-ribbon/)** — Create numbered bookmarks with customizable ribbon color and optional label, preserving one per page. · [Embed example](bookmark-ribbon/example.html) · [Usage](bookmark-ribbon/USAGE.md) · [Contract](bookmark-ribbon/component.json)
- **[Shelf Label Generator](shelf-label-generator/)** — Generate a range of sequential paper shelf labels with custom prefix and starting number. · [Embed example](shelf-label-generator/example.html) · [Usage](shelf-label-generator/USAGE.md) · [Contract](shelf-label-generator/component.json)
- **[Book Loan Desk](book-loan-desk/)** — Loan fictional books to sample readers and return them with one-copy availability. · [Embed example](book-loan-desk/example.html) · [Usage](book-loan-desk/USAGE.md) · [Contract](book-loan-desk/component.json)
- **[Chapter Progress](chapter-progress/)** — Preview reading progress with chapter count and completed chapters, automatically clamping completion to the available total. · [Embed example](chapter-progress/example.html) · [Usage](chapter-progress/USAGE.md) · [Contract](chapter-progress/component.json)
- **[Reading Journal](reading-journal/)** — Log dated fictional reading impressions and export entries locally. · [Embed example](reading-journal/example.html) · [Usage](reading-journal/USAGE.md) · [Contract](reading-journal/component.json)

### Cafe

<img src="pastry-swatch/assets/pastry-swatch.webp" width="240" alt="Original cafe illustration">

- **[Pastry Swatch](pastry-swatch/)** — Preview a decorative dessert photo crop with a choice of mat color and corner size. · [Embed example](pastry-swatch/example.html) · [Usage](pastry-swatch/USAGE.md) · [Contract](pastry-swatch/component.json)
- **[Cafe Menu](cafe-menu/)** — Filter fictional café menu cards by category and name; no dietary guidance. · [Embed example](cafe-menu/example.html) · [Usage](cafe-menu/USAGE.md) · [Contract](cafe-menu/component.json)
- **[Tea Tray Layout](tea-tray-layout/)** — Place decorative cup markers on six fictional tray positions and track total occupied tiles. · [Embed example](tea-tray-layout/example.html) · [Usage](tea-tray-layout/USAGE.md) · [Contract](tea-tray-layout/component.json)
- **[Cafe Ticket Queue](cafe-ticket-queue/)** — Manage sample order card tickets, promote a priority ticket and undo serving. · [Embed example](cafe-ticket-queue/example.html) · [Usage](cafe-ticket-queue/USAGE.md) · [Contract](cafe-ticket-queue/component.json)
- **[Token Receipt](token-receipt/)** — Build a fictional token receipt with count adjustment and downloadable line totals. No payment. · [Embed example](token-receipt/example.html) · [Usage](token-receipt/USAGE.md) · [Contract](token-receipt/component.json)
- **[Packaging Slots](packaging-slots/)** — Calculate imaginary paper packaging capacity and spare slots for photo tokens. · [Embed example](packaging-slots/example.html) · [Usage](packaging-slots/USAGE.md) · [Contract](packaging-slots/component.json)

### Stationery

<img src="ink-stamp/assets/ink-stamp.webp" width="240" alt="Original stationery illustration">

- **[Ink Stamp](ink-stamp/)** — Preview a fictional archive stamp with original monogram, shape and ink color. · [Embed example](ink-stamp/example.html) · [Usage](ink-stamp/USAGE.md) · [Contract](ink-stamp/component.json)
- **[Label Typography](label-typography/)** — Preview a printable library label with live typography, alignment and size. · [Embed example](label-typography/example.html) · [Usage](label-typography/USAGE.md) · [Contract](label-typography/component.json)
- **[Notebook Cover](notebook-cover/)** — Design an original notebook cover with title, spine color and paper motif. · [Embed example](notebook-cover/example.html) · [Usage](notebook-cover/USAGE.md) · [Contract](notebook-cover/component.json)
- **[Envelope Layout](envelope-layout/)** — Preview a fictional unposted envelope with recipient label, seal color and front/back display. · [Embed example](envelope-layout/example.html) · [Usage](envelope-layout/USAGE.md) · [Contract](envelope-layout/component.json)
- **[Color Swatch Mixer](color-swatch-mixer/)** — Preview three user-selected ink swatches and blend a midpoint color between the first two. · [Embed example](color-swatch-mixer/example.html) · [Usage](color-swatch-mixer/USAGE.md) · [Contract](color-swatch-mixer/component.json)
- **[Paper Ribbon](paper-ribbon/)** — Design a decorative ribbon with adjustable width, pattern and color for a paper folio. · [Embed example](paper-ribbon/example.html) · [Usage](paper-ribbon/USAGE.md) · [Contract](paper-ribbon/component.json)

### School

<img src="library-club-roster/assets/library-club-roster.webp" width="240" alt="Original school illustration">

- **[Library Club Roster](library-club-roster/)** — Allocate unique fictional club roles and display a roster with removable assignments. · [Embed example](library-club-roster/example.html) · [Usage](library-club-roster/USAGE.md) · [Contract](library-club-roster/component.json)
- **[Class Timetable](class-timetable/)** — Build a sample school class timetable with independent time windows and duplicate interval rejection. · [Embed example](class-timetable/example.html) · [Usage](class-timetable/USAGE.md) · [Contract](class-timetable/component.json)
- **[Assignment Checklist](assignment-checklist/)** — Track imaginary classroom assignment completion and hide completed tasks. · [Embed example](assignment-checklist/example.html) · [Usage](assignment-checklist/USAGE.md) · [Contract](assignment-checklist/component.json)
- **[Desk Placement](desk-placement/)** — Assign sample student names to six classroom desk positions, moving a previously assigned student rather than duplicating them. · [Embed example](desk-placement/example.html) · [Usage](desk-placement/USAGE.md) · [Contract](desk-placement/component.json)
- **[Club Noticeboard](club-noticeboard/)** — Compose a fictional club notification on a paper noticeboard, without publishing. · [Embed example](club-noticeboard/example.html) · [Usage](club-noticeboard/USAGE.md) · [Contract](club-noticeboard/component.json)
- **[Stationery Stock](stationery-stock/)** — Track fictional classroom stationery stock and local reservations within item limits. · [Embed example](stationery-stock/example.html) · [Usage](stationery-stock/USAGE.md) · [Contract](stationery-stock/component.json)

### Editorial

<img src="article-headline/assets/article-headline.webp" width="240" alt="Original editorial illustration">

- **[Article Headline](article-headline/)** — Compose a fictional puzzle-book editorial headline and short preview text. · [Embed example](article-headline/example.html) · [Usage](article-headline/USAGE.md) · [Contract](article-headline/component.json)
- **[Photo Crop Frame](photo-crop-frame/)** — Preview a real crop of original still-life illustration with frame aspect ratio, zoom and horizontal shift. · [Embed example](photo-crop-frame/example.html) · [Usage](photo-crop-frame/USAGE.md) · [Contract](photo-crop-frame/component.json)
- **[Lighting Still Life](lighting-still-life/)** — Adjust brightness and warm-tone effect on the original illustrated still life, with reset. · [Embed example](lighting-still-life/example.html) · [Usage](lighting-still-life/USAGE.md) · [Contract](lighting-still-life/component.json)
- **[Contact Sheet](contact-sheet/)** — Mark selected fictional photo proof titles and filter remaining images. · [Embed example](contact-sheet/example.html) · [Usage](contact-sheet/USAGE.md) · [Contract](contact-sheet/component.json)
- **[Caption Card](caption-card/)** — Place a live original caption beneath a fictional photo card and change alignment. · [Embed example](caption-card/example.html) · [Usage](caption-card/USAGE.md) · [Contract](caption-card/component.json)
- **[Photo Border](photo-border/)** — Change color, width and radius of a frame surrounding original fan-art still life. · [Embed example](photo-border/example.html) · [Usage](photo-border/USAGE.md) · [Contract](photo-border/component.json)

### Puzzle Craft

<img src="tile-mosaic/assets/tile-mosaic.webp" width="240" alt="Original puzzle craft illustration">

- **[Tile Mosaic](tile-mosaic/)** — Draw a 4×4 decorative mosaic with mirrored columns and undo. · [Embed example](tile-mosaic/example.html) · [Usage](tile-mosaic/USAGE.md) · [Contract](tile-mosaic/component.json)
- **[Geometric Pattern](geometric-pattern/)** — Generate an original geometrical motif of alternating rotated diamonds with a size and color control. · [Embed example](geometric-pattern/example.html) · [Usage](geometric-pattern/USAGE.md) · [Contract](geometric-pattern/component.json)
- **[Missing Symbol](missing-symbol/)** — Solve an original repeating symbol puzzle with immediate correctness feedback and a second sequence. · [Embed example](missing-symbol/example.html) · [Usage](missing-symbol/USAGE.md) · [Contract](missing-symbol/component.json)
- **[Library Memory](library-memory/)** — Match four pairs of decorative fictional archive motifs with attempt count and reset. · [Embed example](library-memory/example.html) · [Usage](library-memory/USAGE.md) · [Contract](library-memory/component.json)
- **[Folio Match](folio-match/)** — Match four fictional folio labels to colored bindings; each binding can be used once. · [Embed example](folio-match/example.html) · [Usage](folio-match/USAGE.md) · [Contract](folio-match/component.json)
- **[Paper Panel Order](paper-panel-order/)** — Arrange four original labeled paper illustration panels in reading order and undo edits. · [Embed example](paper-panel-order/example.html) · [Usage](paper-panel-order/USAGE.md) · [Contract](paper-panel-order/component.json)

### Archive Data

<img src="archive-tag-labels/assets/archive-tag-labels.webp" width="240" alt="Original archive data illustration">

- **[Archive Tag Labels](archive-tag-labels/)** — Build a unique collection of fictional folio categories and export selected tags. · [Embed example](archive-tag-labels/example.html) · [Usage](archive-tag-labels/USAGE.md) · [Contract](archive-tag-labels/component.json)
- **[Ledger Sort](ledger-sort/)** — Sort fictional ledger records by title, number or count, optionally reversing direction. · [Embed example](ledger-sort/example.html) · [Usage](ledger-sort/USAGE.md) · [Contract](ledger-sort/component.json)
- **[Record Filter](record-filter/)** — Filter sample archive entries by category and text. · [Embed example](record-filter/example.html) · [Usage](record-filter/USAGE.md) · [Contract](record-filter/component.json)
- **[Chart Tally](chart-tally/)** — Adjust three fictional exhibit token counts and visualize relative totals as proportional bars. · [Embed example](chart-tally/example.html) · [Usage](chart-tally/USAGE.md) · [Contract](chart-tally/component.json)
- **[Timestamp Journal](timestamp-journal/)** — Save dated fictional archive journal records, sort and export them locally. · [Embed example](timestamp-journal/example.html) · [Usage](timestamp-journal/USAGE.md) · [Contract](timestamp-journal/component.json)
- **[Sequence Cards](sequence-cards/)** — Build a local ordered sequence of distinct symbolic cards, delete and export the sequence. · [Embed example](sequence-cards/example.html) · [Usage](sequence-cards/USAGE.md) · [Contract](sequence-cards/component.json)

### Exhibition

<img src="exhibit-poster/assets/exhibit-poster.webp" width="240" alt="Original exhibition illustration">

- **[Exhibit Poster](exhibit-poster/)** — Compose an original fictional archive exhibit poster with headline and theme. · [Embed example](exhibit-poster/example.html) · [Usage](exhibit-poster/USAGE.md) · [Contract](exhibit-poster/component.json)
- **[Bulletin Layout](bulletin-layout/)** — Preview a two-column or stacked arrangement of three fictional exhibit announcement cards with selectable spacing. · [Embed example](bulletin-layout/example.html) · [Usage](bulletin-layout/USAGE.md) · [Contract](bulletin-layout/component.json)
- **[Gallery Frames](gallery-frames/)** — Arrange four decorative gallery frames with individually chosen mat colors and position swaps. · [Embed example](gallery-frames/example.html) · [Usage](gallery-frames/USAGE.md) · [Contract](gallery-frames/component.json)
- **[Exhibit Ticket Counter](exhibit-ticket-counter/)** — Reserve sample fictional exhibit ticket slots within a fixed capacity and release one at a time. No booking or payment. · [Embed example](exhibit-ticket-counter/example.html) · [Usage](exhibit-ticket-counter/USAGE.md) · [Contract](exhibit-ticket-counter/component.json)
- **[Paper Bunting](paper-bunting/)** — Draw original decorative paper pennants with alternating colors and adjustable count. · [Embed example](paper-bunting/example.html) · [Usage](paper-bunting/USAGE.md) · [Contract](paper-bunting/component.json)
- **[Museum Sign](museum-sign/)** — Preview a fictional museum exhibit sign with room label and descriptive line. · [Embed example](museum-sign/example.html) · [Usage](museum-sign/USAGE.md) · [Contract](museum-sign/component.json)

### Summary

<img src="folio-checklist/assets/folio-checklist.webp" width="240" alt="Original summary illustration">

- **[Folio Checklist](folio-checklist/)** — Check off a fictional archive book assembly checklist and filter remaining paper tasks. · [Embed example](folio-checklist/example.html) · [Usage](folio-checklist/USAGE.md) · [Contract](folio-checklist/component.json)
- **[Archive Summary Booklet](archive-summary-booklet/)** — Calculate fictional booklet sheet counts from selected pages and signatures; validate whole numbers and show blank spaces. · [Embed example](archive-summary-booklet/example.html) · [Usage](archive-summary-booklet/USAGE.md) · [Contract](archive-summary-booklet/component.json)
- **[Export Reading Notes](export-reading-notes/)** — Collect dated sample reading notes, search independently and download the complete fictional archive. · [Embed example](export-reading-notes/example.html) · [Usage](export-reading-notes/USAGE.md) · [Contract](export-reading-notes/component.json)

## Embed independently

Use the component folder as a standalone static site or embed its actual entrypoint:

```html
<iframe src="folio-logic-desk/index.html" title="Folio logic puzzle"></iframe>
```

The [embedding example](folio-logic-desk/example.html) is runnable, not a mockup. The [architecture guide](docs/ARCHITECTURE.md) describes local state, DOM contracts, source separation, and extension patterns. Each component has its own explicit scenario and usage instructions.

## Local archives and code-only release

The illustrated source and its individual component manifests are marked private to prevent accidental registry publishing. Dependency-free archives can be packed and installed explicitly offline:

```sh
npm pack --offline --ignore-scripts
npm install --offline --ignore-scripts ./brajesh31-dev-detective-is-already-dead-fan-ui-0.1.0.tgz
```

No npm public registry publication is intended. Run `bash tools/verify-code-release.sh` to independently stage, pack and install a code-only GitHub Packages candidate in temporary storage, with generated neutral placeholders rather than fan art. The ordinary code-only dry run retains the private guard. An explicit release workflow prepares distinct publishable code-only archives with verified checksums in temporary storage. A separate manually confirmed package workflow publishes only the chosen code-only scope to GitHub Packages, never the public npm registry. See [release guide](docs/RELEASE.md).

## Verification

- `node tools/verify-contracts.cjs` — verify independent manifests, files, IDs and scenario exports.
- `node tools/verify-security.cjs` — static dependency and unsafe-runtime checks.
- `node tools/verify-all.cjs` — pinned Playwright browser and gallery interactions at 930, 390 and 320 CSS pixels, including actual exports, keyboard, image loading and overflow.
- `bash tools/verify-pack.sh` — 59 clean independent local archive installations, explicitly offline with lifecycle scripts, audit, fund and update notifier disabled.
- `bash tools/verify-code-release.sh` — private code-only candidate dry run.
- `node tools/prepare-code-archives.cjs /tmp/empty-release-dir` — prepare and clean-install the exact 59 publishable code-only archives entirely offline, without publication.

See [testing](docs/TESTING.md) and [accessibility](docs/ACCESSIBILITY.md). The Pages workflow runs the full suite before building and deploying the static gallery. GitHub workflow uses pinned checkout/deploy actions and pinned Playwright Chromium shell; all runtime dependencies remain zero.

## Security and accessibility

All input is rendered as text, with no user-entered code execution, authentication, real investigations, personal data collection, analytics or external service calls. All controls use native labels/buttons/selects and visible keyboard focus; reduced-motion preferences are respected. Please report security concerns privately per [SECURITY.md](SECURITY.md). Static checks are not a comprehensive security audit.

## Contributing and support

See [CONTRIBUTING.md](CONTRIBUTING.md), [SUPPORT.md](SUPPORT.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [docs/](docs/) and the issue forms. Every independent change should include a meaningful interaction test and preserve component separation. No official artwork, copied scripts or harmful real-world investigation functionality.

## License

MIT covers original source code and associated original software documentation only. Fan artwork, anime character designs, series names and trademarks are not relicensed. Underlying rights remain with the respective rights holders. See [LICENSE](LICENSE).
