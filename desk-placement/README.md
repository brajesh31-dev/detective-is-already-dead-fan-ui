# Desk Placement

<img src="assets/desk-placement.webp" alt="Original unofficial illustration for Desk Placement" width="440">

**Category:** School · **Version:** 0.1.0 · **Runtime dependencies:** none

Assign fictional students to six illustrated desk positions, ensuring a student occupies at most one desk.

## What the demonstration actually does

Assign sample student names to six classroom desk positions, moving a previously assigned student rather than duplicating them.

A reassignment moves the existing student instead of duplicating them. Selecting Empty clears the selected desk.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Assign Nagisa to desk A, then select desk C and Assign again. C contains Nagisa and A becomes Empty, while 1/6 DESKS remains.
3. A reassignment moves the existing student instead of duplicating them. Selecting Empty clears the selected desk.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-desk-placement-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-desk-placement-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

A selected sample name can occupy at most one desk: assigning it clears its previous position, replacing the target occupant without moving that occupant elsewhere. Choosing Empty clears target only. Code reads native values, with no hardcoded names in JS; existing illustrated markup records are excluded from new code-only package.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `desk-placement.js` — browser-local model and interactions.
- `desk-placement.css` — independent illustrated styling, responsiveness and focus.
- `assets/desk-placement.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
