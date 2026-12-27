# Record Filter

<img src="assets/record-filter.webp" alt="Original unofficial illustration for Record Filter" width="440">

**Category:** Archive Data · **Version:** 0.1.0 · **Runtime dependencies:** none

Search a fictional archive ledger by category and text without editing records.

## What the demonstration actually does

Filter sample archive entries by category and text.

Result count derives from exact category and lowercased combined row text; no change to dataset.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Choose Paper, then type poster. The two Paper entries narrow to one matching row. Clear query and choose All to restore.
3. Result count derives from exact category and lowercased combined row text; no change to dataset.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-record-filter-0.1.0.tgz
```

The historical illustrated v0.1.0 source and neutral-placeholder/HTML code edition records remain unchanged. The verified strict v0.1.1 GitHub code-only edition contains exact original JS/CSS and necessary package metadata/license/notices only. Host HTML, raster and neutral SVG artwork, examples and new declaration/contract docs are excluded. Supply independently authorized compatible same-origin host markup. Verified browser script `.` or `./script.js`, stylesheet `./style.css`; umbrella `./record-filter` and `./record-filter/style.css` verified against the exact artifact. The source-only selector declarations are not packaged runtime API. Public npm submissions remain deferred. The verified GitHub Packages install target is `@brajesh31-dev/detective-is-already-dead-record-filter-code@0.1.1` at `https://npm.pkg.github.com`. The GitHub package version and named release are verified. Historical package identity: `@brajesh31-dev/detective-is-already-dead-record-filter-code@0.1.0` (neutral-placeholder/HTML edition, not the strict new artifact).

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Important source behavior

Four fixed fictional records; query is trimmed lowercased literal substring of joined record text and category, plus exact group selection or All. Filters intersect; summary is visible match count. Zero matches empty list. No external record search, private data, investigation or export.

[Source-only TypeScript selector contract](types/component.d.ts) describes actual native IDs, without runtime exports. Art and original source remain unchanged.

## File map

- `index.html` — standalone app and semantic form controls.
- `record-filter.js` — browser-local model and interactions.
- `record-filter.css` — independent illustrated styling, responsiveness and focus.
- `assets/record-filter.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).


## Verified GitHub Packages installation

    npm install @brajesh31-dev/detective-is-already-dead-record-filter-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

Use compatible host markup and appropriate GitHub registry authentication. The verified strict original-code payload excludes artwork, HTML, examples and newly documented source types. Public npm submission remains deferred. [Verified distribution evidence](../docs/STAGING-INVENTORY.md).
