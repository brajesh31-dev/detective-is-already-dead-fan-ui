# Using Library Memory

## Workflow

Play a small 4-pair decorative library motif matching game using keyboard or pointer.

Press Enter on Card 1, then click Card 6; both Folio and match. Summary 1/4 PAIRS · 1 MOVES. Restart resets deck.

**Expected visible result:** The opened cards reveal motif text and matched cards become disabled; moves count pairs attempted.

If you are testing the application yourself, follow the steps in order and compare the visible model after each input. The file [test.cjs](test.cjs) implements a concrete repeatable regression scenario for this control. It exercises observable values rather than assuming a click worked.

## Input and action reference

| Selector | Visible label | Element | Type | Initial value / choices |
| --- | --- | --- | --- | --- |
| `#reset` | Restart | button | button | native action |

The table comes from the actual standalone controls. Text, numeric and selection fields use the browser's native control semantics. In particular, the internal value of an option may differ from its visible label; automation should select exact values when necessary. Dynamic native buttons created in the model are not listed in this static form table; their accessible names and behavior are described in [API.md](API.md).

## Feedback and edge cases

An incorrect pair stays visible until the next activation; same-card repeat does nothing. Restart clears matched/open state. No random shuffle or persistence.

The visible live model and status regions are `#cards`, `#summary`, `#status`. Where the JS writes explicit validation feedback, inspect `#status`; the summary is a separate model value. A visually unchanged model after a rejected operation is expected when the validation intentionally leaves state untouched. Use the visible reset, clear or undo controls only if they exist in the table; otherwise reload the page.

## Local state and exports

a is fixed deck order, open is the current revealed list, done the matched Set, moves counts completed two-card turns.

All current session values are in browser memory. Do not assume data persists across reload or another iframe. A download is available only where the actual control offers it; it uses local JSON via a browser Blob and never makes a network request. The browser scenario exercises actual downloaded content where supported.

## Keyboard and narrow screens

Tab proceeds through native input and button controls in document order. Activate buttons with Enter/Space; use native arrow keys for select/range input and normal text editing for other fields. Dynamic model elements are exposed as named controls where the implementation creates buttons. The original scenario harness targets 930, 390 and 320 CSS-pixel widths; the 320-pixel run requests reduced motion. Run independently before claiming current browser results. Scenario success does not establish formal assistive-technology conformance. If focus moves after a redraw, Tab back to the next visible control.

## Specific keyboard and state checks

Card names include visible motif when revealed; matched buttons disabled. Redraw attempts focus on clicked replacement, but matching may disable it and browser may refuse focus. Review keyboard progression, especially after match. No export.

A fixed eight-card deck has four pairs. A repeat click on single open index is ignored; two unmatched remain revealed until next enabled card click clears them and begins a new attempt. Correct pairs disable both buttons. Moves count completed pair attempts, not clicks. Reset restores identical deck. No shuffle, external scoring or saved progress.

## Customize and troubleshoot

If randomizing, use deterministic seeded test setup or update tests to locate matching pairs without relying on position. Preserve accessible card labels.

If the original art is blank, verify the adjacent assets folder and relative path; do not silently fetch external assets. If a control has no visible effect, return to the defaults and repeat the documented flow, inspect the summary/status, and run the targeted scenario from the umbrella checkout. For the historical illustrated v0.1.0 archive, verify its sibling source files after installation. For the proposed exact code-only v0.1.1 artifact, HTML and artwork are omitted; verify compatible independently authorized host DOM and the original JS/CSS separately.

See [API.md](API.md) for developer/testing details.
