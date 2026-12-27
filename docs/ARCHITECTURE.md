# Architecture

The root gallery contains an ordered catalog, category buttons, search and a same-origin iframe rendering the selected component. Each component is a folder: index.html, its own stylesheet, its own JavaScript closure, one original WebP under assets, independent package manifest and software-only license.

The component.json contract names the real controls, choices, DOM selectors, entrypoint, scenario and artwork. USAGE explains the actual public DOM interface. example.html embeds the actual standalone page; it is not a screenshot. test.cjs exports the named async scenario loaded by the umbrella browser runner. No shared runtime library is necessary. The utility helpers create DOM nodes and write untrusted input as text.

State is in the component closure and disappears on reload. Downloads are local Blob URLs, revoked after use. The project collects no telemetry or identifying data. The fictional logic models do not operate on real records.

## Source isolation versus strict installed runtime

The document-global native selectors and immediate closures are not a callable framework API. The proposed strict v0.1.1 package contains no complete page, gallery, art or example. Each consumer supplies compatible native markup in its own isolated document. Library Club Roster reads generic host-provided selection values; original named source markup is not included. Seven fixed CSS-art modules remain source-only; the 51 eligible JS/CSS pairs are compared byte-for-byte with the source and loaded from actual installed single/umbrella paths. No existing type declarations were present at baseline; any new source-side types are not packaged. Read [Package inventory](PACKAGES.md) and [Privacy](PRIVACY.md).
