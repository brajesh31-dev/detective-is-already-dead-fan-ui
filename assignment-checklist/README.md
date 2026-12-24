# Assignment Checklist

<img src="assets/assignment-checklist.webp" alt="Original unofficial illustration for Assignment Checklist" width="440">

**Category:** School · **Version:** 0.1.0 · **Runtime dependencies:** none

Track completion of five fictional school assignment tasks and display only unfinished tasks when requested.

## What the demonstration actually does

Track imaginary classroom assignment completion and hide completed tasks.

Progress meter, count and visible checklist reflect the same Set. Filtering hides completed tasks but does not delete them.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Mark Read chapter and enable Show remaining only; four labels remain and 1/5 DONE is visible. Reset list clears all tasks.
3. Progress meter, count and visible checklist reflect the same Set. Filtering hides completed tasks but does not delete them.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-assignment-checklist-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. A separate code-only GitHub Packages candidate, with neutral placeholders, is prepared by the umbrella release workflow. After that specific version is actually published and access is granted, its install target is `@brajesh31-dev/detective-is-already-dead-assignment-checklist-code@0.1.0` at `https://npm.pkg.github.com`, not the public npm registry.

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## File map

- `index.html` — standalone app and semantic form controls.
- `assignment-checklist.js` — browser-local model and interactions.
- `assignment-checklist.css` — independent illustrated styling, responsiveness and focus.
- `assets/assignment-checklist.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
