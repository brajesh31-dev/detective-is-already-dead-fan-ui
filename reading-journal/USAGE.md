# Using Reading Journal

## Workflow

Keep a fictional dated reading-note archive that can be searched and exported in local JSON.

Save the default Silver folio notes with its date. Search nonexistent; view becomes 0/1 ENTRIES. Export entries: the JSON still contains the saved full note.

**Expected visible result:** The visible search result may be empty, while the export includes all saved records; entries sort by date and the note box clears on save.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#date` | Date | input | date | initial: 2026-12-24 |
| `#note` | Entry | textarea | textarea | initial: Silver folio notes; maxlength: 150 |
| `#save` | Save entry | button | button | native action |
| `#search` | Search entries | input | search | native action |
| `#export` | Export entries | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

Date and nonblank note are required. Remove deletes the exact record; duplicate notes are allowed. Reload resets everything; export is the only persistence mechanism.

The visible live model and status regions are `#list`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is an array of {date,note}, and draw filters by case-insensitive note. Export downloads reading-journal.json using a Blob.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Customize and troubleshoot

Change default note or filename for your own fictional use, update tests and manifest. Do not insert sensitive notes; this demo is not private storage.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through an offline tarball, verify that HTML, JS, CSS, assets and the manifest were present after installation.

See [API.md](API.md) for developer/testing details.
