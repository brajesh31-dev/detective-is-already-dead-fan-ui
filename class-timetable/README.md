# Class Timetable

<img src="assets/class-timetable.webp" alt="Original unofficial illustration for Class Timetable" width="440">

**Category:** School · **Version:** 0.1.0 · **Runtime dependencies:** none

Create a fictional single-day class timetable with chronological ordering and interval collision validation.

## What the demonstration actually does

Build a sample school class timetable with independent time windows and duplicate interval rejection.

Session rows list times and titles sorted by start; overlap checks use strict comparisons so adjacent sessions can coexist.

This is a real working local interface, not a static illustration. The artwork sets the fictional library-and-café setting; input and output remain separate DOM elements, readable without the image. The source is independent of the umbrella gallery.

## Try the actual component

1. Open [standalone demo](index.html) in a browser or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
2. Add Literature lesson 15:00–15:30. Change name to Second session, keep same interval, add: overlapping interval rejected. Change it to 16:00–16:30; count 2 SESSIONS.
3. Session rows list times and titles sorted by start; overlap checks use strict comparisons so adjacent sessions can coexist.
4. Reload to reset the local demo or use the component's applicable clear/reset/undo controls described in [USAGE.md](USAGE.md).

The sample values are fictional; no real record, account, payment, surveillance or investigation is involved.

## Install or embed

Pack this local folder without contacting a registry, then install the generated archive into a separate project:

```sh
# From this component folder
npm pack --offline --ignore-scripts --no-audit --no-fund
# From the consuming project, point to that local archive:
npm install --offline --ignore-scripts /path/to/brajesh31-dev-detective-is-already-dead-class-timetable-0.1.0.tgz
```

The manifest is private to guard against accidental illustrated-package publication. The planned original-only v0.1.1 edition contains exact JS/CSS with package metadata and software license, not HTML, source or neutral artwork, examples or type files. It requires compatible, appropriately authorized host markup. Historical v0.1.0 neutral-art/HTML artifacts remain unchanged. Public npm submission is deferred. Only after actual v0.1.1 publication, visibility and authentication are verified, its intended install coordinate is:

```sh
npm install @brajesh31-dev/detective-is-already-dead-class-timetable-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

Run [example.html](example.html) for the executable iframe embed. See [USAGE.md](USAGE.md) for controls and [API.md](API.md) for state, boundary conditions and exact regression checks. [component.json](component.json) identifies the actual files and DOM selectors.

## Actual state boundary

Name trims nonempty; times must exist, start strictly before end, with overlap test start<existing.end and end>existing.start. Touching endpoints are allowed, overnight intervals rejected. Rows sort chronologically. Valid Add leaves earlier invalid status and input fields intact.

[Native DOM type map](types/component.d.ts) is source-only and describes actual selectors, not a runtime API.

## File map

- `index.html` — standalone app and semantic form controls.
- `class-timetable.js` — browser-local model and interactions.
- `class-timetable.css` — independent illustrated styling, responsiveness and focus.
- `assets/class-timetable.webp` — distinct original unofficial illustration.
- `test.cjs` — executable scenario used by the umbrella Playwright suite.

Original software MIT; the fan illustration and underlying anime IP are excluded. See [LICENSE](LICENSE).
