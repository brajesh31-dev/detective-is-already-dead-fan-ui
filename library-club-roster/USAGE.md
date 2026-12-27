# Using Library Club Roster

## Workflow

Assign fictional members to unique creative library-club roles without double-booking the role.

Assign Kimihiko to Folio editor. Select Nagisa and try same role; it is rejected. Select Reader and assign; 2 ASSIGNED.

**Expected visible result:** The roster contains one current role per member and a removal button; attempts to duplicate another member’s role leave state unchanged.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#person` | Member | select | select | initial: Kimihiko; choices: Kimihiko, Nagisa, Aki, Ren |
| `#role` | Role | select | select | initial: Folio editor; choices: Folio editor, Reader, Poster designer, Book arranger |
| `#assign` | Assign role | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

A current member can be reassigned to an available role; one role cannot be held by two people. Remove deletes that member assignment.

The visible live model and status regions are `#roster`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a maps member names to role names; uniqueness is checked against all other entries before assigning.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Assign and Remove buttons operate local object; removals recreate rows and no explicit focus restoration exists. Status may be stale, so compare current summary. Existing illustrated source markup/scenario names stay outside the proposed archive.

Person and role are exact host-owned select values, not franchise labels embedded in JS. A member can change role if no other already owns it; rejected duplicate role writes status while success/removal redraws without clearing that old message. Actual count and rows are authoritative. Provide neutral fictional labels in compatible authorized host; no external membership, real people, access control or record export.

## Customize and troubleshoot

Update fictional member and role selects; maintain unique labels and test collision versus legitimate reassignment. This is not an actual personnel directory.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the verified exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
