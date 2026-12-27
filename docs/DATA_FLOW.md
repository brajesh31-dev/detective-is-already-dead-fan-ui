# Architecture and data-flow reference

This is a browser-only component collection. It has no database, server application, API service, sign-in, analytics collector or cross-component state service. The static server supplies files. The browser creates local state in its own tab. The package formats distribute files; they do not install a runtime dependency graph.

## Layered model

```text
Root gallery index.html
  -> gallery.js (fixed catalog, filter, selection)
  -> iframe src = selected component/index.html
  -> isolated standalone document
       own CSS + own JS closure + one local art image
       native inputs/actions -> validation -> state update -> redraw
       status/summary/model text and optional local Blob download
```

The root gallery contains the exact ordered catalog of 58 component IDs, titles, descriptions and categories. It builds each card locally, computes the intersection of search and category filters, updates the count, and sets a selected iframe source. A direct standalone link navigates to the independent entrypoint. The gallery height fitting responds to the iframe content being loaded or resized. This relies on same-origin access; a cross-origin embed is possible as a browser iframe but cannot use that height-measurement mechanism without a separate contract.

The standalone HTML is a semantic shell: a header, illustration/title, live model, controls, status and footer. A local script executes after the HTML is parsed. The closure keeps private state and its event listeners. Components need no shared runtime, so opening only one folder does not load the other 57. The CSS supplies the common archive layout with component-specific model visuals.

## State update patterns

### Derived values without stored model

Chapter Progress reads numeric inputs, validates bounds and computes clamped completed chapters and a percentage. Packaging Slots computes ceiling division and spare slots. Label Typography reads text and style inputs and writes a preview. These controls derive the result from the current input values on every draw; a separate saved array is unnecessary.

This approach is appropriate when the visible model is completely determined by inputs. Keep the validation adjacent to the transformation, and avoid creating duplicate sources of truth. For example, the Chapter Progress input may exceed a reduced total, but the displayed result clamps the calculated read value. It does not silently mutate the input; this distinction is documented and tested.

### Sets and maps

Reading List, Contact Sheet, Assignment Checklist and Folio Checklist use Sets to represent completion or selection. Filtering out completed entries changes the derived display but leaves the Set unchanged. Archive Tag Labels uses a Set to prevent duplicate selections. Bookmark Ribbon uses a Map keyed by page; saving the same page replaces its label/color rather than duplicating it. Token Receipt maps item names to counts and computes totals through a fixed sample price map.

The uniqueness rule comes from the chosen model. If duplicate records are meaningful, use an array rather than a Set or object keyed by label. Do not switch representations without reconsidering semantics and tests.

### Arrays, stacks and snapshots

Book Shelf Order and Paper Panel Order maintain an ordered array of titles. Before an insertion, they copy the previous array onto a history stack. Undo pops a snapshot. Cafe Ticket Queue keeps separate waiting and completed arrays, preserving an identity for each ticket through completion and undo. Tile Mosaic stores a complete grid snapshot before drawing changes. Library Memory uses a fixed deck, currently open indices, a matched Set, and attempted move count.

Snapshots should copy the relevant state before mutating it. A shallow copy of a numeric array is sufficient because the values are primitives; an array of mutable objects may need a deeper copy. These controls are small, so the straightforward snapshot strategy is acceptable for a fictional demo. It is not designed for unbounded editing sessions or concurrent collaboration.

### Constraint validation

The hero Folio Logic Desk stores one pair per reader; an assignment is allowed only if neither the desk nor folio is already owned by another reader. It validates before saving the prior state or changing the assignment. The expected solution is a second map, separate from the uniqueness invariant. An incorrect but unique assignment can be accepted and evaluated later with Check clues. The visible feedback differentiates validation rejection from a logically incorrect puzzle answer.

Class Timetable and Puzzle Calendar validate a single-day interval using native time strings and reject overlaps. Adjacent intervals are allowed, blank values and reversed intervals are rejected. The examples contain no date/timezone computation or calendar synchronization. A multi-day version would need an explicit date model and different validation.

## Rendering and event flow

The small utility layer in each JS closure uses querySelector and querySelectorAll; constructs elements with textContent, createElement and SVG createElementNS; and adds event listeners to native controls. Rendering by replaceChildren keeps the local model and DOM synchronized after small state changes. State changes are explicit in event handlers; no virtual DOM or framework abstraction is needed.

When a model rebuild replaces the focused element, some components explicitly restore focus to the new equivalent button. This is essential for the portrait grid or tile sequence. Row deletions may remove the target entirely; not every focus path has a dedicated regression. Keyboard behavior remains a distinct area for manual review.

User-provided captions, labels and notes are never concatenated into HTML to be executed; textContent produces text nodes. SVG generation uses a finite set of known tags and attributes. Native color input yields a color string and numeric ranges constrain many geometric values. The static security check scans runtime source for selected dangerous sinks, but cannot substitute for manual security review of future changes.

## Local downloads

Some components offer an explicitly labelled JSON export. The utility creates a Blob from serialized data, assigns a local object URL to a temporary anchor, clicks it and revokes the URL after a short timeout. This is a browser download, not an upload or HTTP API call. The export tests use the Playwright download event and inspect the actual file bytes. In journal models, the source data array is exported rather than only the filtered display.

No component imports or restores downloaded JSON automatically. Reloading a standalone page or reopening a gallery iframe creates its initial model. A host integration must not assume persistence, messaging, or shared state between frames.

## Contract and package layers

Every component.json describes entrypoint, script, stylesheet, artwork, example, scenario, actual static form controls and model selectors. It is a lightweight integration contract, not a full JSON API schema. Dynamic buttons are created in the live model and are described by per-component API.md and test assertions. The per-component manifests list the files necessary for a local archive. The umbrella manifest includes all component folders and root guides.

The illustrated manifests remain private. Historical v0.1.0 candidate staging substituted neutral SVGs for fan WebP references and used -code identities; its browser checks exercised the neutral HTML edition. Strict v0.1.1 keeps the eligible original JS/CSS bytes and same identities, excludes all HTML and artwork, and holds seven fixed image-linked controls. New source types are not archive payload. Installed generic runtimes require compatible consumer DOM and synthetic fixture values; verify actual installed response URLs and bytes, not source fallback. See [Package inventory](PACKAGES.md).

See [Package integration](PACKAGE_INTEGRATION.md) for exact archive operations, [Threat model](THREAT_MODEL.md) for trust boundaries, and [Contributor testing](CONTRIBUTOR_TESTING.md) for how to add a scenario.
