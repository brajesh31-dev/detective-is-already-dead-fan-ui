# Cafe Ticket Queue

<img src="assets/cafe-ticket-queue.webp" alt="Original unofficial illustration for Cafe Ticket Queue" width="440">

**Category:** Cafe · **Version:** 0.1.0 · **Runtime dependencies:** none

Model an imaginary café order-card queue with a priority option and reversible completion.

## What the demonstration actually does

Manage sample order card tickets, promote a priority ticket and undo serving.

Each ticket has a unique incrementing number and item; count reports WAITING. Priority inserts at the head, regular entries at the tail.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Add Tea, choose Tart, tick Priority insertion, Add card: Tart appears first. Complete first removes it and Undo completion puts Tart back at the head.
3. Each ticket has a unique incrementing number and item; count reports WAITING. Priority inserts at the head, regular entries at the tail.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-cafe-ticket-queue-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-cafe-ticket-queue-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Normal Add appends, priority Add prepends, so consecutive priority tickets are last-in-first-out relative to each other. Serve shifts first item into history and Undo prepends the latest served item; it does not undo Add. Ticket IDs keep increasing.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `cafe-ticket-queue.js` — browser-local model and interactions.
- `cafe-ticket-queue.css` — independent illustrated styling, responsiveness and focus.
- `assets/cafe-ticket-queue.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
