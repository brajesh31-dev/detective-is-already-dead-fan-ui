# Caption Card

<img src="assets/caption-card.webp" alt="Original unofficial illustration for Caption Card" width="440">

**Category:** Editorial · **Version:** 0.1.0 · **Runtime dependencies:** none

Preview a text caption under an original library art print and adjust alignment.

## What the demonstration actually does

Place a live original caption beneath a fictional photo card and change alignment.

The picture remains an unchanged local CSS background; the caption is rendered as plain text.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Set caption Folio desk and Alignment right: #text updates and #print textAlign is right.
3. The picture remains an unchanged local CSS background; the caption is rendered as plain text.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-caption-card-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. This chapter is held source-only in the new edition due to fixed artwork and/or franchise-data coupling. No v0.1.1 registry installation is offered; use the authorized illustrated source. Historical v0.1.0 neutral-art/HTML release artifacts remain unchanged. Public npm submission is deferred.

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Caption is copied literally and text alignment uses selected CSS value. Readiness tests trimmed text only; blank caption is allowed and yields EMPTY. This illustrated source depends on a fixed art URL and remains source-only. No PDF or image export.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `caption-card.js` — browser-local model and interactions.
- `caption-card.css` — independent illustrated styling, responsiveness and focus.
- `assets/caption-card.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
