# Security threat model and actual verification limits

This document describes the boundaries of the original fictional browser-only UI and the release workflows. It is a practical threat model, not an independent professional penetration test, assurance report or guarantee. Security behavior changes over time as browsers and dependencies change, so maintainers should continue read-only audits and evaluate new features explicitly.

## Assets requiring protection

The main application distributes source code, demonstrations and original fan-inspired illustrations. Important assets include:
- the integrity of the independent HTML/CSS/JS interactions, scenario tests and release artifacts;
- the owner’s GitHub repository, release and package credentials;
- correctness of the strict packaging boundary, including no original or neutral artwork, HTML, named fixture values or media in explicit candidate registry/release assets;
- user-entered sample values in a current browser session;
- the single-main-branch history and reproducibility of a verified release.

The application does not provide a secure storage system for personal data. Users must not enter actual investigation records, passwords, confidential documents, identifiers or other sensitive information. Even purely local browser values may be visible to other scripts or browser extensions under applicable browser permissions, to anyone with access to the tab, or in downloaded files.

## Trust boundaries

The root gallery and standalone app are static files served by a web origin or loaded from disk. One component’s JS closure holds data for that instance. The host origin controls what code and assets are served. The embed example is an ordinary iframe, not a sandboxed trust boundary for untrusted applications. The gallery can access same-origin content for sizing. A host that embeds externally must apply its own browser security policy and avoid assuming a cross-origin messaging contract.

The component code accepts input values via native form controls and turns them into DOM text, numeric values, style attributes or known SVG geometry. Those inputs are untrusted, even when they are fictional. Current render helpers create known elements with textContent instead of inserting arbitrary HTML. User-generated data in a journal remains local until explicitly exported as a Blob download. The app does not receive remote messages, perform server requests, or upload records.

The package/release layer is a separate trust boundary. Illustrated manifests are private. Historical v0.1.0 staging replaced images with neutral placeholders and included HTML. Strict candidate temporary output contains only eligible exact original runtime bytes and approved code docs/license/metadata; seven fixed CSS-art modules excluded. The separate manifests retain -code identities. Manual publication workflows run with limited GitHub permissions and use a short-lived job token; normal static verification is read-only.

## Threats and mitigations

| Threat | Current mitigation | Remaining limitation |
| --- | --- | --- |
| User-entered script injection through captions, labels or notes | Runtime renders plain text through DOM nodes; static check flags selected eval/HTML-writing sinks. | Static scans are incomplete; future code changes require manual review and tests. |
| Unintended network requests or real tracking | No runtime dependencies, telemetry, fetch/XHR/WebSocket patterns or service integration in the shipped controls. | Hosting infrastructure, browser extensions and the browser itself are outside the component code’s control. |
| Invalid local state such as duplicate assignments or overlapping intervals | Explicit hero uniqueness checks, interval validation and independent interaction assertions. | Other components intentionally have simpler semantics; not a general validation library. |
| Unintentional package publication | Private illustrated manifests, separate temporary code-only candidates and typed manual workflows. | An authorized repository user could alter code/workflows; review final main commit and permissions. |
| Leaked registry credentials | Job-scoped token, temporary config referencing environment value, cleanup trap; no stored token in source. | External account or workflow configuration can still be compromised; avoid printing secrets and rotate compromised credentials. |
| Tampered code-only archive | Expected names/versions, exact manifest checks, SHA256/SHA512 checks, strict no HTML, art, neutral replacements, named fixtures or media, exact eligible bytes, offline install and actual installed-browser provenance. | Checks establish local consistency, not a signed provenance system or protection from malicious trusted maintainer changes. |
| Existing version overwritten | Publisher checks registry integrity, skips identical version, refuses differing existing version, stops on uncertain lookup. | Partial multi-package publication can occur if a later package fails; reconcile actual registry state before retry. |
| Stale/dependency advisory | Locked integrity metadata, scheduled read-only audit, pinned Actions, manual reviewed upgrades. | Advisories can appear after a successful audit; zero findings is point-in-time. |
| Unwanted extra branches | Main-only instructions, zero scheduled version-update PR limit; read-only security check. | Automatic security-PR setting is separate from version limit and must remain off while alerts remain enabled. |
| Artwork rights leakage | Strict candidate excludes all art/HTML, neutral replacement assets, named source fixtures and seven coupled modules; explicit rights notice. | GitHub automatically exposes repository source archives for releases; they may contain already-public repository art and are not code-only attachments. |

## Input validation scope

The app validates constraints that are meaningful to each fictional control:
- the hero rejects duplicate desk or color assignment;
- interval planners reject blank, reversed or overlapping same-day windows;
- integer calculators validate bounded integer inputs;
- selected-tag and sequence models avoid duplicates;
- queue actions and counters disable invalid operations;
- journal exports use text records and do not interpret user strings as HTML.

Not all controls share the same constraints. Decorative previews may intentionally display blank text, while a poster requires title/subtitle for a ready summary. The JSON contracts and component guides explain actual behavior. Do not assume the browser’s HTML attributes alone provide security for a future server; server-side validation would be required in any new server architecture.

The shipped application provides no real crime instruction, stalking, surveillance, real-person investigation or external contact functionality. The detective title is a thematic inspiration for fictional paper riddles. Avoid extending it toward real investigative use, personal-data aggregation or covert tracking.

## What the verification actually covers

The security checker inspects 59 production manifests for private status, zero production dependencies, absence of automatic package lifecycle scripts, and selected runtime script/network primitives. The contract checker verifies 58 standalone contracts, declared paths, scenario modules, and distinct WebP hashes including cover. A read-only advisory audit checks the locked development dependencies. Any historical zero-finding result is point-in-time; new online advisory results must be separately verified. Future findings are possible.

The original and code-only browser suites exercise actual local UI actions, downloads and image decoding at three widths, with errors and overflow checks. This is functional regression testing. It does not test malicious browser extensions, hostile host origins, arbitrary third-party scripts, all XSS payloads, server infrastructure, account compromise or formal application security compliance. No penetration test, SAST certification or threat-model sign-off by an independent auditor is claimed.

## Incident and change response

For a possible vulnerability, follow [SECURITY.md](../SECURITY.md): report privately, include affected component, browser version, reproducible fictional steps and the expected/observed behavior. Avoid disclosing real private data or exploit details publicly. For dependency advisories, inspect the locked version and affected scope, review the patched version/integrity, test, then make the minimal meaningful changes on main.

If a credential is suspected compromised, do not paste it into an issue. The owner should revoke/rotate it in the corresponding service and review recent activity. The local tools do not need or store such credentials. Before resuming a failed registry action, query actual package versions and integrity; before recreating a release inspect existing tags/assets. Never treat a failed tool exit as proof that no external effect occurred.

See [Release runbook](RELEASE_RUNBOOK.md), [Maintenance](MAINTENANCE.md) and the per-component API references for state boundaries.

The current strict candidate has no included types: new source-side types remain excluded. Host DOM input values, including Library Club Roster people and roles, are synthetic and not identity data. Package provenance requires actual installed JS/CSS HTTP responses and byte equality, not merely source fallback or an offline tarball hash. Public npm staging remains deferred. Existing release v0.1.0 stays immutable.
