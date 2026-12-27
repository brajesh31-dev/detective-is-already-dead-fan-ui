# Photo Crop Frame

<img src="assets/photo-crop-frame.webp" alt="Original unofficial illustration for Photo Crop Frame" width="440">

**Category:** Editorial · **Version:** 0.1.0 · **Runtime dependencies:** none

Explore a real CSS crop preview of the original fictional still-life illustration with ratio, zoom and horizontal position.

## What the demonstration actually does

Preview a real crop of original still-life illustration with frame aspect ratio, zoom and horizontal shift.

The crop clips a scaled image inside an aspect-ratio frame; export contains ratio, zoom and shift settings, not a raster image.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Set Zoom 150 and Shift 20. Export settings; JSON shift is 20 and #photo transform is scale(1.5). Choose portrait ratio to adjust frame shape.
3. The crop clips a scaled image inside an aspect-ratio frame; export contains ratio, zoom and shift settings, not a raster image.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-photo-crop-frame-0.1.0.tgz
```

The illustrated v0.1.0 source and historical neutral-placeholder/HTML distribution records remain unchanged. This component is held out of the separately reviewed strict v0.1.1 code-only release because exact original CSS includes a fixed source WebP reference. Removing artwork alone would leave a broken or dependent runtime. No new registry install is offered. Public npm submissions remain deferred. Historical package identity: `@brajesh31-dev/detective-is-already-dead-photo-crop-frame-code@0.1.0` (neutral-placeholder/HTML edition, not the strict new artifact).

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Important source behavior

Frame aspect ratio assigned from select, image transform scale zoom/100 and transform-origin shift percent with vertical center. This is CSS preview, not pixel crop. Export writes only ratio, numeric zoom, shift as local JSON, no image bytes. Exact CSS references original WebP, so component is held from proposed new code-only release.

[Source-only TypeScript selector contract](types/component.d.ts) describes actual native IDs, without runtime exports. Art and original source remain unchanged.

## File map

- `index.html` — standalone app and semantic form controls.
- `photo-crop-frame.js` — browser-local model and interactions.
- `photo-crop-frame.css` — independent illustrated styling, responsiveness and focus.
- `assets/photo-crop-frame.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
