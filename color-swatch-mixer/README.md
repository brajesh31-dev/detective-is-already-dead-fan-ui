# Color Swatch Mixer

<img src="assets/color-swatch-mixer.webp" alt="Original unofficial illustration for Color Swatch Mixer" width="440">

**Category:** Stationery · **Version:** 0.1.0 · **Runtime dependencies:** none

Experiment with decorative digital RGB mixing using three independent ink swatches and a midpoint of colors A and B.

## What the demonstration actually does

Preview three user-selected ink swatches and blend a midpoint color between the first two.

RGB channels are parsed from each hex pair and rounded after averaging A/B. C is an independent accent swatch.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Set A to black and B to white; midpoint text is #808080. Change C to see its swatch update without affecting the midpoint.
3. RGB channels are parsed from each hex pair and rounded after averaging A/B. C is an independent accent swatch.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-color-swatch-mixer-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-color-swatch-mixer-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Each channel is independently rounded from arithmetic RGB midpoint (Math.round), not perceptual or physical paint mixing. Output text lowercases hexadecimal while summary uppercases. This is a decorative local display, not contrast certification.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `color-swatch-mixer.js` — browser-local model and interactions.
- `color-swatch-mixer.css` — independent illustrated styling, responsiveness and focus.
- `assets/color-swatch-mixer.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
