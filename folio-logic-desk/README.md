# Folio Logic Desk

<img src="assets/folio-logic-desk.webp" alt="Original unofficial illustration for Folio Logic Desk" width="440">

**Category:** Puzzle Archive · **Version:** 0.1.0 · **Runtime dependencies:** none

Build an illustrated puzzle-book activity in which five fictional readers each need one desk and one folio color. This is a matching exercise, not a detective tracking system.

## What the demonstration actually does

Match five fictional puzzle-book readers to distinct library desks and colored folios. Both assignments must remain unique. Check the written clues, undo and reset.

All five pairs solved! Undo returns to 4/5 PAIRS. The reader portraits remain fixed while the live assignments and color swatches change.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Start at 0/5 PAIRS. Select Siesta, choose Iris and silver, Assign pair. Select Kimihiko and try Assign without changing the choices: the duplicate is rejected. Set Cedar/amber, then Nagisa Lotus/teal, Aki Moon/rose, Ren Maple/ivory; Check clues.
3. All five pairs solved! Undo returns to 4/5 PAIRS. The reader portraits remain fixed while the live assignments and color swatches change.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-folio-logic-desk-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. This chapter is held source-only in the new edition due to fixed artwork and/or franchise-data coupling. No v0.1.1 registry installation is offered; use the authorized illustrated source. Historical v0.1.0 neutral-art/HTML release artifacts remain unchanged. Public npm submission is deferred.

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Assignment pairs require distinct desk and color across readers; assigning to same reader replaces their old pair. Snapshot precedes valid edits, clear and reset. Check evaluates the current fixed puzzle only; later edit clears checked styling but may leave status stale. Choosing an already-assigned reader loads stored values, while unassigned selection leaves current input choices unchanged. Held source-only because fixed named franchise records and CSS art coupling.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `folio-logic-desk.js` — browser-local model and interactions.
- `folio-logic-desk.css` — independent illustrated styling, responsiveness and focus.
- `assets/folio-logic-desk.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
