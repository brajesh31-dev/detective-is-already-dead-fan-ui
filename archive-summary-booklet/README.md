# Archive Summary Booklet

<img src="assets/archive-summary-booklet.webp" alt="Original unofficial illustration for Archive Summary Booklet" width="440">

**Category:** Summary · **Version:** 0.1.0 · **Runtime dependencies:** none

Calculate how many imaginary booklet signatures are needed for a page count and pages-per-signature.

## What the demonstration actually does

Calculate fictional booklet sheet counts from selected pages and signatures; validate whole numbers and show blank spaces.

Signature count is ceiling division, blank pages are signatures × capacity minus pages.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Default 25 pages, 8 pages/signature yields 4 signatures and seven blanks. Set pages 24; blanks become 0.
3. Signature count is ceiling division, blank pages are signatures × capacity minus pages.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-archive-summary-booklet-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-archive-summary-booklet-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Changing either number triggers input. Invalid values set summary INVALID and booklet to an em dash but do not update the blank-pages output; it can still display the previous valid calculation. Blank fields coerce to zero and fail the lower bounds. Treat blank count as meaningful only when summary VALID.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `archive-summary-booklet.js` — browser-local model and interactions.
- `archive-summary-booklet.css` — independent illustrated styling, responsiveness and focus.
- `assets/archive-summary-booklet.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
