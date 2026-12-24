# Architecture

The root gallery contains an ordered catalog, category buttons, search and a same-origin iframe rendering the selected component. Each component is a folder: index.html, its own stylesheet, its own JavaScript closure, one original WebP under assets, independent package manifest and software-only license.

The component.json contract names the real controls, choices, DOM selectors, entrypoint, scenario and artwork. USAGE explains the actual public DOM interface. example.html embeds the actual standalone page; it is not a screenshot. test.cjs exports the named async scenario loaded by the umbrella browser runner. No shared runtime library is necessary. The utility helpers create DOM nodes and write untrusted input as text.

State is in the component closure and disappears on reload. Downloads are local Blob URLs, revoked after use. The project collects no telemetry or identifying data. The fictional logic models do not operate on real records.
