# Quickstart: run, inspect and integrate the real component library

This tutorial starts from a clean checkout of the public repository. It does not require an npm account, package registry login, database, API key or build step to use the illustrated UI. It uses ordinary static files. Publication and release workflows are separate maintainer operations, not prerequisites for a reader.

## 1. Get a local working copy

Clone the repository or download its source archive from the GitHub repository page. The owner maintains the `main` branch only.

```sh
git clone https://github.com/brajesh31-dev/detective-is-already-dead-fan-ui.git
cd detective-is-already-dead-fan-ui
python -m http.server 8000
```

Visit `http://localhost:8000/` while the server is running. This command serves the current directory; start it from the repository root, not a parent directory containing unrelated files. Stop it with Ctrl+C when finished. If you need a loopback-only server, use `python -m http.server 8000 --bind 127.0.0.1`. A local server is useful because the gallery loads an actual same-origin iframe and measures its content height. A standalone component can also be opened directly from its folder without a server.

The gallery directory contains 58 interactive controls grouped into ten categories. It shows real preview links and actual live models, not a rendered image mockup. Use the Search panels input to search names, categories and descriptions, or select a category filter. Clearing the search and choosing All restores the full gallery. The visible count changes as filters apply. Opening a standalone component is a separate navigation path; trying the component in the gallery changes the iframe.

## 2. Complete the illustrated hero puzzle

Select Try Folio Logic Desk. The original five-reader portrait strip is used twice: as the illustrative hero art and as individual selectable portrait backgrounds. The text labels beneath each portrait identify readers independently of the picture. The assignment model begins with five unassigned rows.

Select Siesta with the keyboard (Tab to her button and Enter). Choose Iris in Desk and silver in Folio color, then Assign pair. The live summary should show 1/5 PAIRS. Select Kimihiko and attempt to assign the same desk and color. The status reports that the desk or folio already has an assignment; no duplicate row is created.

Now assign Cedar/amber to Kimihiko, Lotus/teal to Nagisa, Moon/rose to Aki, and Maple/ivory to Ren. Use Check clues. The displayed result should be All five pairs solved! Undo edit once to see the previous four-assignment model. Reset puzzle clears the pairs; undo restores the last saved model. The five choices and answer map are fictional; this is a logic activity and not an actual investigation or a mechanism for following people.

For the exact selector names, constraints and regression assertion, read the [hero usage guide](../folio-logic-desk/USAGE.md) and [developer API reference](../folio-logic-desk/API.md). The [contract](../folio-logic-desk/component.json) is machine-readable.

## 3. Try other interaction types

- [Photo Crop Frame](../photo-crop-frame/index.html): choose Portrait, move Zoom to 150 and Shift to 20. The picture is visibly transformed and clipped by a frame. Export settings downloads JSON containing ratio, zoom and shift; it does not create a raster image.
- [Puzzle Calendar](../puzzle-calendar/index.html): add the initial 15:00–15:30 session, attempt a second at the same time, and observe the overlap rejection. Add a non-overlapping session at 16:00–16:30. These are sample local intervals, not an external calendar.
- [Library Memory](../library-memory/index.html): reveal Card 1 and Card 6 in the fixed demonstration deck. Both are Folio; one pair and one attempted move are recorded.
- [Token Receipt](../token-receipt/index.html): add Tea twice and export a local receipt. The visible total is four imaginary tokens and the JSON shows two items. There is no checkout, financial transfer or real price.
- [Color Swatch Mixer](../color-swatch-mixer/index.html): set Ink A to black and B to white, leaving any color in C. The displayed midpoint is #808080. This is digital RGB channel mixing, not actual pigment mixing.

These components exercise different models: a constraint puzzle, visual CSS style, interval validator, game state, quantity aggregate and numeric transformation. Each has an independent folder.

## 4. Embed one panel in another application

Copy the complete component folder into a location your static server will serve, including the local `assets` directory. For example, if you copy the Photo Border component to `widgets/photo-border/` under your web root, use:

```html
<iframe
  src="widgets/photo-border/index.html"
  title="Photo border controls"
  width="100%"
  height="850"
  style="border: 0"
  referrerpolicy="no-referrer">
</iframe>
```

The iframe loads the working component. It does not import any remote script or recreate the underlying image. Adjust the height to your surrounding layout and provide an additional standalone link for small screens or users who prefer direct navigation. If the host app is cross-origin, normal browser same-origin restrictions apply; the component has no cross-origin messaging bridge. It is not a JavaScript library that exposes a public constructor.

For a runnable example, open [Photo Border embedding example](../photo-border/example.html). Every component has its own example. The same examples are loaded in the browser verification suite, with actual image decoding and nonempty model output.

## 5. Install from a local package archive

The illustrated package manifests are private to prevent accidental registry publication. Local archives can be packed and installed without contacting a registry. From inside a component folder:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
```

Then from your consumer project, install the produced archive with its actual path:

```sh
npm install --offline --ignore-scripts --no-audit --no-fund \
  /path/to/brajesh31-dev-detective-is-already-dead-photo-border-0.1.0.tgz
```

The HTML, CSS, JavaScript, local art, example, manifest and guides remain together. An npm install places the package in a package directory; it does not automatically copy a static component into your host's public web root. Copy the bundle into the appropriate static path or configure your server to serve it explicitly. Do not expose an entire node_modules folder on a public server.

Historical v0.1.0 -code packages used neutral SVG placeholders with HTML. Verified GitHub strict v0.1.1 retains eligible -code identities but has no HTML/art/examples or new source-side types; seven fixed CSS art controls remain source-only. Supply compatible consumer markup and own authorized art. Public npm staging is deferred; GitHub publication verified, public npm submission deferred. See [Packaging integration](PACKAGE_INTEGRATION.md).

## 6. Verify a change before using it

For a source-only check, run:

```sh
node tools/verify-contracts.cjs
node tools/verify-security.cjs
```

For interactions, install the pinned development-only browser runtime documented in [Testing](TESTING.md). A targeted check for the hero is:

```sh
TEST_ONLY=folio-logic-desk node tools/test-components.cjs
```

Set PLAYWRIGHT_MODULE to the installed locked module if it is not available directly. The existing full suite covers 58 components across 930/390/320 widths plus the gallery, with 177 responsive cases. Additional examples are separately checked. The [Contributor testing guide](CONTRIBUTOR_TESTING.md) explains exactly how those counts are derived and how to add a test.

## 7. Know the interaction boundary

This is an unofficial original software demonstration. No component is connected to a real person's account, messaging service, investigation system or payment processor. Current page state disappears on reload, except for the local downloaded data where a component explicitly provides export. Do not enter personal or sensitive data. Artwork and franchise IP are excluded from the original-code MIT license. See [Threat model](THREAT_MODEL.md) and [Artwork](ARTWORK.md).
