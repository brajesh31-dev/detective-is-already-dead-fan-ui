# Missing Symbol

<img src="assets/missing-symbol.webp" alt="Original unofficial illustration for Missing Symbol" width="440">

**Category:** Puzzle Craft · **Version:** 0.1.0 · **Runtime dependencies:** none

Solve two original simple repeating symbol sequences and check the selected missing shape.

## What the demonstration actually does

Solve an original repeating symbol puzzle with immediate correctness feedback and a second sequence.

The display alternates between two deterministic patterns, and check gives textual correctness feedback.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. First sequence ○ □ △ ○ □ ? needs Triangle; choose and Check answer, status Correct! Next puzzle, choose Circle, check correct.
3. The display alternates between two deterministic patterns, and check gives textual correctness feedback.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-missing-symbol-0.1.0.tgz
```

The historical illustrated v0.1.0 source and neutral-placeholder/HTML code edition records remain unchanged. The verified strict v0.1.1 GitHub code-only edition contains exact original JS/CSS and necessary package metadata/license/notices only. Host HTML, raster and neutral SVG artwork, examples and new declaration/contract docs are excluded. Supply independently authorized compatible same-origin host markup. Verified browser script `.` or `./script.js`, stylesheet `./style.css`; umbrella `./missing-symbol` and `./missing-symbol/style.css` verified against the exact artifact. The source-only selector declarations are not packaged runtime API. Public npm submissions remain deferred. The verified GitHub Packages install target is `@brajesh31-dev/detective-is-already-dead-missing-symbol-code@0.1.1` at `https://npm.pkg.github.com`. The GitHub package version and named release are verified. Historical package identity: `@brajesh31-dev/detective-is-already-dead-missing-symbol-code@0.1.0` (neutral-placeholder/HTML edition, not the strict new artifact).

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Important source behavior

Two fixed decorative pattern sequences alternate on Next. Check compares current answer select text with exact stored answer and writes only status. Next redraws sequence and summary, changes status to New puzzle without selecting a fresh answer automatically. No count of correct answers, randomization or scoring service.

[Source-only TypeScript selector contract](types/component.d.ts) describes actual native IDs, without runtime exports. Art and original source remain unchanged.

## File map

- `index.html` — standalone app and semantic form controls.
- `missing-symbol.js` — browser-local model and interactions.
- `missing-symbol.css` — independent illustrated styling, responsiveness and focus.
- `assets/missing-symbol.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).


## Verified GitHub Packages installation

    npm install @brajesh31-dev/detective-is-already-dead-missing-symbol-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

Use compatible host markup and appropriate GitHub registry authentication. The verified strict original-code payload excludes artwork, HTML, examples and newly documented source types. Public npm submission remains deferred. [Verified distribution evidence](../docs/STAGING-INVENTORY.md).
