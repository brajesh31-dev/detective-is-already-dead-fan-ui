# Lighting Still Life

<img src="assets/lighting-still-life.webp" alt="Original unofficial illustration for Lighting Still Life" width="440">

**Category:** Editorial · **Version:** 0.1.0 · **Runtime dependencies:** none

Preview actual CSS brightness and warm-tone effects on original decorative café art.

## What the demonstration actually does

Adjust brightness and warm-tone effect on the original illustrated still life, with reset.

The filter is a browser effect, not an operation on the underlying WebP; summary reports both percentages.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Set Brightness 125 and Warmth 25; computed inline filter is brightness(125%) sepia(25%). Reset restores 100% brightness and 0% warmth.
3. The filter is a browser effect, not an operation on the underlying WebP; summary reports both percentages.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-lighting-still-life-0.1.0.tgz
```

The illustrated v0.1.0 source and historical neutral-placeholder/HTML distribution records remain unchanged. This component is held out of the separately reviewed strict v0.1.1 code-only release because exact original CSS includes a fixed source WebP reference. Removing artwork alone would leave a broken or dependent runtime. No new registry install is offered. Public npm submissions remain deferred. Historical package identity: `@brajesh31-dev/detective-is-already-dead-lighting-still-life-code@0.1.0` (neutral-placeholder/HTML edition, not the strict new artifact).

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Important source behavior

Brightness and warmth are CSS brightness and sepia percentages on the original photo element; these do not measure camera exposure, color temperature or actual illumination. Reset sets 100 and 0. Exact original CSS contains a fixed WebP URL, so the v0.1.1 component is held from code-only distribution. No altered image output or download.

[Source-only TypeScript selector contract](types/component.d.ts) describes actual native IDs, without runtime exports. Art and original source remain unchanged.

## File map

- `index.html` — standalone app and semantic form controls.
- `lighting-still-life.js` — browser-local model and interactions.
- `lighting-still-life.css` — independent illustrated styling, responsiveness and focus.
- `assets/lighting-still-life.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
