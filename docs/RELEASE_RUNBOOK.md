
# Maintainer release runbook

Three independent operations require different evidence: source Pages deployment, named GitHub releases and GitHub Packages publication. Offline archive prep is not any of these. Public npm staging is deferred.

## Preconditions and historical record

Verify exact intended main SHA and clean scope. Preserve 58 source controls, 59 existing illustrations, private source manifests and one-real-path-per-commit rule. Do not rewrite history or create artificial work. Historical v0.1.0 -code package names and existing versions are preserved, including umbrella release with 61 attachments at d68ea213b9a01e08ecdcec740247b957f1bc22a0. The original neutral-art/HTML stage and older workflow documentation are historical, not authority to publish the proposed strict version.

Review [Package inventory](PACKAGES.md): 51 generic JS/CSS controls plus umbrella, seven fixed CSS WebP controls held (one additionally contains franchise names). Exact source baseline has no preexisting types; new source-side types excluded. Approved code-focused docs/license and necessary metadata only, plus exact original JS/CSS. No HTML, source/neutral art, examples, named fan values, music/audio or media. Library Club Roster source host values stay separate.

## Local and hosted verification matrix

| Gate | Expected evidence |
|---|---|
| Original static | contracts, local links, manifest guards, 58 controls / 59 source art hashes |
| Original browser | 177 source responsive cases and 58 iframe examples defined |
| Historical local archive | 59 illustrated private-source installs; historical 59 neutral -code archives separate |
| Strict offline archive | exact 52 candidates per destination/scope, 156 independently verified; allowlist, byte/hash/export identity, clean explicit offline install |
| Strict installed browser | real native model verification for 51 eligible controls in individual and umbrella forms; response paths and exact bytes, not source fallback |
| Pages | exact main SHA successful verify/deploy and live route/source asset observations |
| Security | exact observed static and hosted checks, locked dependency advisory result and unverified restrictions |
| External artifacts | specific authorized GitHub release tag target, attachment list/digests and separately verified package names, versions, integrity, visibility |

The existing local source commands remain valuable:

    node tools/verify-contracts.cjs
    node tools/verify-doc-links.cjs
    node tools/verify-security.cjs
    node tools/verify-all.cjs
    node tools/test-examples.cjs
    bash tools/verify-pack.sh

Use locally available pinned browser runtime; if managed download unavailable, document actual existing compatible version and note that the managed runtime was not verified. Hosted CI is separate. The historical verify-code-release.sh and prepare-code-archives.cjs verify neutral HTML/SVG shape, not the strict candidate. Never invoke the legacy publisher for new prep.

For strict archives use the reviewed separate builder and verifier, in fresh output. Inspect archive actual files, names, versions, digests and explicit export allowlist, no lifecycle scripts or dependencies. Verify original script/style bytes against source commit. Native browser tests load exact installed JS/CSS separate from authorized local source markup/art fixture, which is not archive content. Require actual browser response path and content equivalence before claiming installed evidence.

## Pages

Pages serves source only; preserve original gallery URLs and artwork. Verify actual deployed run SHA, not stale prior success or older cancelled workflow. Open exact live gallery and actual representative interaction/standalone routes, verify assets. Archive and package preparation are separate.

## Named GitHub release and packages

Do not treat this text as approval to dispatch a workflow. Only after separately authorized scope and verified exact candidate, use reviewed exact-SHA gate for GitHub-only publication. Confirm account permissions, quota and visibility before any irreversible or paid action. No public npm staging now. For release, verify tag target, actual per-component and umbrella asset identities, checksums and manifest. Do not confuse automatic GitHub source archives, which can include public source artwork, with explicit strict assets.

For packages, distinguish absent version from auth/network error; matching prior digest is not proof a new version exists. Differing existing digest is a blocker. Do not overwrite, recreate prior version or use alternate credential/destination to avoid reviewer/platform restrictions. An interrupted run can have partial effects; inspect actual versions and integrity before any authorized retry.

## Report completion

Record verified source SHA, run links, package/release version and digest, eligible and held counts, actual archive/install/browser evidence, package availability/visibility, live Pages results and unverified restrictions. No count or availability claim based solely on local preparation. Keep failures and pending items explicit. See [Maintenance](MAINTENANCE.md), [Package integration](PACKAGE_INTEGRATION.md), [Security](../SECURITY.md).
