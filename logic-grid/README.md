# Logic Grid

<img src="assets/logic-grid.webp" alt="Original unofficial illustration for Logic Grid" width="440">

**Category:** Puzzle Archive · **Version:** 0.1.0 · **Runtime dependencies:** none

Use a nine-cell paper logic-grid prototype that cycles through unknown, yes and no without automatically judging the puzzle.

## What the demonstration actually does

Mark a three-by-three fictional puzzle grid with unknown, yes and no symbols; reset all assumptions.

Each cell label and color marker changes through three states. The count includes both yes and no, meaning explicitly marked cells.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Press Enter on Cell 1 unknown; it becomes yes. Activate it again to mark no, observe 1/9 MARKED, then Reset grid to clear everything.
3. Each cell label and color marker changes through three states. The count includes both yes and no, meaning explicitly marked cells.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-logic-grid-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. A separate code-only GitHub Packages candidate, with neutral placeholders, is prepared by the umbrella release workflow. After that specific version is actually published and access is granted, its install target is `@brajesh31-dev/detective-is-already-dead-logic-grid-code@0.1.0` at `https://npm.pkg.github.com`, not the public npm registry.

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## File map

- `index.html` — standalone app and semantic form controls.
- `logic-grid.js` — browser-local model and interactions.
- `logic-grid.css` — independent illustrated styling, responsiveness and focus.
- `assets/logic-grid.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
