# Folio Match

<img src="assets/folio-match.webp" alt="Original unofficial illustration for Folio Match" width="440">

**Category:** Puzzle Craft · **Version:** 0.1.0 · **Runtime dependencies:** none

Match four fictional labels to four unique binding colors with a reference answer map.

## What the demonstration actually does

Match four fictional folio labels to colored bindings; each binding can be used once.

Each label has at most one current binding and bindings cannot be shared across labels.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Match Moon to Silver. Select Garden and try same Silver; rejected, 1/4 MATCHED. Pick Teal, Match folio, Check all: 2/4 correct.
3. Each label has at most one current binding and bindings cannot be shared across labels.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-folio-match-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-folio-match-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Match selection enforces unique binding across distinct label keys; changing a key can replace its old binding. Summary counts assigned labels, not correctness; Check compares fixed answers and status may remain stale after changing an assignment. No external search or leaderboard.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `folio-match.js` — browser-local model and interactions.
- `folio-match.css` — independent illustrated styling, responsiveness and focus.
- `assets/folio-match.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
