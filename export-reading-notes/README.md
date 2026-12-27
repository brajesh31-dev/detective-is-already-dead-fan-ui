# Export Reading Notes

<img src="assets/export-reading-notes.webp" alt="Original unofficial illustration for Export Reading Notes" width="440">

**Category:** Summary · **Version:** 0.1.0 · **Runtime dependencies:** none

Record dated fictional puzzle notebook reflections and download the complete local note archive.

## What the demonstration actually does

Collect dated sample reading notes, search independently and download the complete fictional archive.

The filtered view is separate from the complete export data; record rows are date-ordered and individually removable.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Save Puzzle notebook reflection. Search nonexistent to show 0/1 ENTRIES, then Export entries and verify the original note remains in JSON.
3. The filtered view is separate from the complete export data; record rows are date-ordered and individually removable.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-export-reading-notes-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-export-reading-notes-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Save requires date plus trimmed nonempty note, sorts by date and clears note only. Search lowercases but does not trim; duplicate entries allowed and Remove targets exact object. Export writes every record to reading-notes.json, including hidden matches and enabled by total count. Prior invalid status may persist after a successful save.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `export-reading-notes.js` — browser-local model and interactions.
- `export-reading-notes.css` — independent illustrated styling, responsiveness and focus.
- `assets/export-reading-notes.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
