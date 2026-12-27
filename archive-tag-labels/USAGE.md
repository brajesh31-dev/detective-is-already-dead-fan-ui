# Using Archive Tag Labels

## Workflow

Create a collection of distinct local tags for fictional archive folios.

Add Tea twice; count remains 1 TAGS. Export tags downloads JSON [Tea]. Remove Tea and the list empties.

**Expected visible result:** Unique tags are stored and can be removed. Export is enabled only when the set is nonempty.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#tag` | Tag | select | select | initial: Tea; choices: Tea, Folio, Garden, School |
| `#add` | Add tag | button | button | native action |
| `#export` | Export tags | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

There is no free-text tag input, all tags are fictional predefined categories. Duplicate add is idempotent.

The visible live model and status regions are `#tags`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

### Clarify the native state boundary

Add stores the selected tag in a Set; adding an existing tag does not duplicate it or change insertion order. Removing and adding again puts that tag at the end. Export disabled until at least one tag; archive-tags.json is an array of strings in current insertion order.

## Local state and exports

a is the Set of selected tags; draw creates remove buttons and count; export downloads archive-tags.json.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The verified scenario runs at 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. That is evidence of tested interactions, not formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

### Control-specific keyboard review

Generated Remove labels identify literal tags; removing recreates the row list, so re-check focus. Export is user-initiated only. Verify 930, 390 and 320 CSS-pixel layouts, visible focus, text output and reduced motion, including redraws. These checks are review criteria, not new hosted evidence.

## Customize and troubleshoot

Adjust option labels if changing categories; preserve unique values and test duplicate and export behavior.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. If installed through the illustrated local source tarball, verify its HTML, JS, CSS, assets and manifest. The new strict code-only candidate (where eligible) deliberately omits HTML, art and examples; supply compatible authorized markup. Historical v0.1.0 artifacts are unchanged.

See [API.md](API.md) for developer/testing details.
