# Gallery Frames

<img src="assets/gallery-frames.webp" alt="Original unofficial illustration for Gallery Frames" width="440">

**Category:** Exhibition · **Version:** 0.1.0 · **Runtime dependencies:** none

Arrange four decorative original café-library frame labels and change each mat color.

## What the demonstration actually does

Arrange four decorative gallery frames with individually chosen mat colors and position swaps.

The ordered frame objects keep their own mat property when swapped, so styling follows the frame rather than cell.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Choose Amber mat for frame A and Apply mat; first frame data-mat=amber. Swap next; Folio is now second.
3. The ordered frame objects keep their own mat property when swapped, so styling follows the frame rather than cell.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-gallery-frames-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. This chapter is held source-only in the new edition due to fixed artwork and/or franchise-data coupling. No v0.1.1 registry installation is offered; use the authorized illustrated source. Historical v0.1.0 neutral-art/HTML release artifacts remain unchanged. Public npm submission is deferred.

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Apply changes selected slot’s mat, Swap exchanges with following slot and disables at fourth position. Selection is a zero-based slot, not a frame identity; after swapping, selected slot and mat input remain unchanged while the frame and its stored mat travel together. Selecting a frame does not load its stored mat. Held source-only due fixed CSS art URL.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `gallery-frames.js` — browser-local model and interactions.
- `gallery-frames.css` — independent illustrated styling, responsiveness and focus.
- `assets/gallery-frames.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
