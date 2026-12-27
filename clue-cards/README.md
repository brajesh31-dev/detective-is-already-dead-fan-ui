# Clue Cards

<img src="assets/clue-cards.webp" alt="Original unofficial illustration for Clue Cards" width="440">

**Category:** Puzzle Archive · **Version:** 0.1.0 · **Runtime dependencies:** none

Introduce three short original number, color and geometry riddles as a self-paced study exercise.

## What the demonstration actually does

Reveal three original fictional riddle answers one at a time, select cards, and count revealed answers.

The clue text, answer visibility, count and navigation button enabled states change; no saved data or timing logic is involved.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. On the first clue, choose Reveal answer; it shows Green. Next card displays the second riddle, Reveal shows 8, and the count reaches 2/3 REVEALED. Previous returns to an already revealed answer.
3. The clue text, answer visibility, count and navigation button enabled states change; no saved data or timing logic is involved.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-clue-cards-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-clue-cards-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Each of three fixed elementary question cards can be revealed once into a Set; repeated Reveal does not increment count. Prev/Next move index within disabled boundaries. Revisited cards remain revealed; no score, timer or hidden evidence search.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `clue-cards.js` — browser-local model and interactions.
- `clue-cards.css` — independent illustrated styling, responsiveness and focus.
- `assets/clue-cards.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
