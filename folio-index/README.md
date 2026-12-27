# Folio Index

<img src="assets/folio-index.webp" alt="Original unofficial illustration for Folio Index" width="440">

**Category:** Puzzle Archive · **Version:** 0.1.0 · **Runtime dependencies:** none

Demonstrate a tiny searchable library catalog with category and reference filters that work together.

## What the demonstration actually does

Search fictional puzzle folios by category and reference.

The list is regenerated from the original dataset rather than mutating catalog rows; #summary reports the result count.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Select Colors; the list shows A01 Amber riddle and A04 Rose pattern. Type rose into Search; one record remains. Clear text and choose All to restore the full collection.
3. The list is regenerated from the original dataset rather than mutating catalog rows; #summary reports the result count.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-folio-index-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-folio-index-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Search lowercases and trims then matches joined title/code and category, not title only. Group and search combine with AND. All leaves search untouched; fixed four records preserve array order. Zero matches valid.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `folio-index.js` — browser-local model and interactions.
- `folio-index.css` — independent illustrated styling, responsiveness and focus.
- `assets/folio-index.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
