# Pastry Swatch

<img src="assets/pastry-swatch.webp" alt="Original unofficial illustration for Pastry Swatch" width="440">

**Category:** Cafe · **Version:** 0.1.0 · **Runtime dependencies:** none

Preview decorative mat styling around one original café pastry illustration.

## What the demonstration actually does

Preview a decorative dessert photo crop with a choice of mat color and corner size.

The illustration stays the same; only the visual border changes. Summary reports the current corner radius.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Adjust Corner radius to 25; the CSS borderRadius becomes 25px. Pick a different Mat color to see the border update live.
3. The illustration stays the same; only the visual border changes. Summary reports the current corner radius.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-pastry-swatch-0.1.0.tgz
```

The illustrated v0.1.0 source and historical neutral-placeholder/HTML distribution records remain unchanged. This component is held out of the separately reviewed strict v0.1.1 code-only release because exact original CSS includes a fixed source WebP reference. Removing artwork alone would leave a broken or dependent runtime. No new registry install is offered. Public npm submissions remain deferred. Historical package identity: `@brajesh31-dev/detective-is-already-dead-pastry-swatch-code@0.1.0` (neutral-placeholder/HTML edition, not the strict new artifact).

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Important source behavior

Chosen color modifies borderColor and range sets borderRadius CSS pixels. Summary reports corner radius only. Pixels are decorative host styles, no physical product measurements or alteration of raster. Exact original CSS references its WebP; held from proposed new code-only distribution.

[Source-only TypeScript selector contract](types/component.d.ts) describes actual native IDs, without runtime exports. Art and original source remain unchanged.

## File map

- `index.html` — standalone app and semantic form controls.
- `pastry-swatch.js` — browser-local model and interactions.
- `pastry-swatch.css` — independent illustrated styling, responsiveness and focus.
- `assets/pastry-swatch.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
