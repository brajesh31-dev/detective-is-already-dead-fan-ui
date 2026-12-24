# Color Token Sort

<img src="assets/color-token-sort.webp" alt="Original unofficial illustration for Color Token Sort" width="440">

**Category:** Puzzle Archive · **Version:** 0.1.0 · **Runtime dependencies:** none

Practice classifying fictional teal, silver, amber and rose tokens into warm/cool bins and checking answers.

## What the demonstration actually does

Classify six decorative color tokens into warm or cool bins with an on-demand score.

The displayed token rows reflect the assigned bin; the count is the number assigned and the check score is the number agreeing with the sample answer map.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. First sort Amber into Warm. Select Teal and Cool, then Sort token. Check bins; 2/6 match. Try moving an assigned token to the other bin and observe its score change.
3. The displayed token rows reflect the assigned bin; the count is the number assigned and the check score is the number agreeing with the sample answer map.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-color-token-sort-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. A separate code-only GitHub Packages candidate, with neutral placeholders, is prepared by the umbrella release workflow. After that specific version is actually published and access is granted, its install target is `@brajesh31-dev/detective-is-already-dead-color-token-sort-code@0.1.0` at `https://npm.pkg.github.com`, not the public npm registry.

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## File map

- `index.html` — standalone app and semantic form controls.
- `color-token-sort.js` — browser-local model and interactions.
- `color-token-sort.css` — independent illustrated styling, responsiveness and focus.
- `assets/color-token-sort.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
