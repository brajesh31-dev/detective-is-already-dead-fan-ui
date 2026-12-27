# Troubleshooting and FAQ

Start by identifying the exact entrypoint (root gallery, standalone component, embedding example, local archive, code-only candidate or remote release). They are intentionally separate. Use the component's own README and USAGE guide to reproduce the default flow before changing code.

## The gallery loads but a card preview does not change

Confirm you are opening the root index from the repository directory. Use a local HTTP server such as `python -m http.server 8000 --bind 127.0.0.1` and visit the loopback URL. The gallery uses relative folder paths; copying only index.html and gallery.js without component folders leaves broken destinations.

Click Try panel for a known visible result. The preview title and iframe source should change, and opening the standalone link should navigate to the independent index.html. If the iframe displays a blank page, use browser developer tools to check the missing path or page error. Confirm that the selected folder contains index.html, its own JS/CSS and local assets. Do not replace the iframe with a screenshot; the gallery is intended to load the live app.

If the preview works standalone but not inside your cross-origin host, remember the gallery height adjustment uses same-origin access. A simple external iframe may still display the app but cannot expose its DOM to a cross-origin host without explicit messaging. The component does not include a cross-origin protocol.

## The illustration is blank or shows a placeholder

In illustrated source, the component asset is a local WebP under assets. Check the exact filename and relative path in its HTML and CSS. The browser test decodes the primary image; a broken filename should fail the scenario. Do not fetch official or external art to mask the problem.

In the historical v0.1.0 neutral package a neutral SVG placeholder was intentional. Verified GitHub strict v0.1.1 archives contain no artwork or HTML, and fixed-art controls are source-only rather than rewritten. If an installed host is blank, compare actual DOM selectors, JS/CSS paths and response bytes, and supply compatible independently cleared host markup; do not add placeholder art into the archive.

## The summary doesn't change after a click

Look at the component's usage guide and confirm the selected state permits the action. Some buttons are deliberately disabled at boundaries. For example, Undo edit is disabled if there is no history. Exhibit Ticket Counter disables Reserve when full. A rejected duplicate assignment in Folio Logic Desk leaves the existing model unchanged, with explicit status. Puzzle Calendar rejects overlapping intervals. These are expected constraints.

The summary and status have different roles. The summary reports live count or model state; the status may report validation feedback. Some actions update only one. Check the model's displayed rows or geometry as well as textual summary. If both remain unchanged in a valid operation, reload and reproduce the documented flow, then inspect the exact JS errors and scenario.

If the click target is dynamically rebuilt, use a fresh native button or model locator. Do not rely on a stale DOM element after redraw.

## A selection moves to an unexpected position

Native select options sometimes have numeric internal values and different visible labels. For automated tests, use selectOption with an explicit {value:'...'} object when the visible text is ambiguous. A one-based visible position can map to zero-based array indices. For example, a desk labelled C can have value 2. Inspect the actual input value rather than changing model logic to accommodate an incorrect test locator.

For reordering actions, review the model's semantics: Book Shelf Order inserts at the selected position, Desk Placement moves a student and may replace a target, and Cafe Ticket Queue completes the front item with optional priority insertion. They are different patterns, not a shared drag-and-drop system.

## My notes disappeared when I reopened a page

This is expected. The components store session state in JavaScript memory, not durable local storage or a database. Reloading resets the demonstration. The journal components offer explicit JSON downloads; save the file before closing if you need the example record. No automatic re-import is implemented. Do not enter private information: this is a fictional sample application and downloaded data may be accessible to others with access to your filesystem.

For journal search, export is based on the full data array rather than only the filtered view. A visible result count of zero does not mean every saved record was removed. Read the API guide for the specific journal model.

## npm pack or install says a file is missing

Run from the intended component folder or repository root. An archive is not a registry publication. Use the exact local tarball path and explicit offline options. Check its manifest file list and unpacked contents. The available source includes individual README, USAGE, API, component contract, executable example and scenario in addition to HTML/CSS/JS/art.

The private manifest guard does not prevent local npm pack. It prevents accidental registry publication. The application has zero runtime dependencies, so a missing external dependency during an offline install suggests the wrong package, a modified manifest, or a tool installed outside the component. Do not unset offline mode just to hide the issue. Run `bash tools/verify-pack.sh` from the umbrella and examine the specific target error.

## The browser runner cannot find Playwright

The app does not need Playwright to run; it is a development test tool. Install the locked test runtime in tools/test-runtime and download the Chromium shell as described in [Testing](TESTING.md). Set PLAYWRIGHT_MODULE to the installed package path. If your local environment has a compatible pre-provisioned browser, use its module/browser path and explicitly record the version tested.

A restricted network may block a browser installation. The correct response is to report the missing runtime and use an already verified compatible local browser where available, or rely on the locked CI environment. Never report a browser suite as passed if it couldn't launch. Static contract and security checks can still be run without browser installation.

## Registry package or release is not visible

Check if the exact version was actually published and whether the relevant account can access it. Local dry-run artifacts and GitHub source code are not the same thing as a GitHub Packages registry version. The historical and proposed strict package suffix is -code. For any separately authorized GitHub publication use its verified identity and explicit GitHub registry. Public npm scope variants are offline only, staging deferred; do not switch destinations to troubleshoot.

For a remote workflow run, inspect its actual status and version/integrity verification. If a package action fails midway, some earlier packages may exist. Reconcile all selected names and versions before restarting. An existing different integrity is a blocker, not a reason to overwrite. For a release, inspect the tag and asset list; GitHub's automatic source ZIP/tar archives are distinct from the verified code-only attachments.

## Does this collect data, track people or include official media?

No. The original app controls are browser-local fictional archive, stationery, puzzle and café demonstrations. They have no real investigation, stalking, surveillance or crime instruction, and no analytics or remote API. The original illustrations are generated fan-inspired art, not official frames, scripts or copied logos. The original software MIT license excludes fan artwork and underlying anime rights. The historical neutral edition used placeholders; new strict code-only candidates omit artwork and HTML. No original music or sound effects are included.

## How should I report a problem?

Include the component ID, exact entrypoint, browser and viewport, input sequence using fictional values, expected state, actual state, and any error message. Attach a local screenshot if useful, but do not include personal information. If it is a security issue, report privately per [SECURITY.md](../SECURITY.md). If it is a reproducible UI regression, use the issue form and add an actual state assertion to the component test. See [Contributor testing](CONTRIBUTOR_TESTING.md).
