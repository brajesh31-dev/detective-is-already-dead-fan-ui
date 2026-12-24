# Contact Sheet

<img src="assets/contact-sheet.webp" alt="Original unofficial illustration for Contact Sheet" width="440">

**Category:** Editorial · **Version:** 0.1.0 · **Runtime dependencies:** none

Mark six fictional café photo-proof names as selected, then hide selected proofs to work on the remaining list.

## What the demonstration actually does

Mark selected fictional photo proof titles and filter remaining images.

The progress model tracks selected proof names; the remaining filter hides selected proofs but does not change count.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Check Folio table and select Show remaining only. The summary reaches 1/6 SELECTED and five unselected cards remain. Reset list restores all.
3. The progress model tracks selected proof names; the remaining filter hides selected proofs but does not change count.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-contact-sheet-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. A separate code-only GitHub Packages candidate, with neutral placeholders, is prepared by the umbrella release workflow. After that specific version is actually published and access is granted, its install target is `@brajesh31-dev/detective-is-already-dead-contact-sheet-code@0.1.0` at `https://npm.pkg.github.com`, not the public npm registry.

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## File map

- `index.html` — standalone app and semantic form controls.
- `contact-sheet.js` — browser-local model and interactions.
- `contact-sheet.css` — independent illustrated styling, responsiveness and focus.
- `assets/contact-sheet.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
