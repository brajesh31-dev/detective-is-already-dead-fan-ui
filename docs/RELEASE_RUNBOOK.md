# Maintainer release runbook

This runbook distinguishes three operations: Pages deployment of the public illustrated source, GitHub Release creation with explicitly code-only attachments, and GitHub Packages publication of separately named code-only distributions. They each have different effects, permissions, verification and visibility. Local preparation is reversible; remote creation or publication may become visible to other users and must be deliberate.

## Preconditions

Confirm the current intended main commit and working tree. The owner requires a single main branch and one genuinely changed file per commit. Do not create empty commits, rewrite the verified history, or create arbitrary branches to increase contribution counts. Ensure all requested source, docs, examples and scenario changes are on main and the package version is the intended release version.

Check the artwork boundary: original generated fan-inspired images can remain in the public illustrated project, but they are not granted under the source-code MIT license. The code-only release candidate must not include fan WebP bytes. The staging tool creates neutral SVG placeholders and preserves local source functionality. A separate explicit owner decision is needed for publishing to a registry and any allowed visibility or billing. This document is not approval to dispatch.

## Local preflight

From the root checkout:

```sh
node tools/verify-contracts.cjs
node tools/verify-security.cjs
npm audit --prefix tools/test-runtime --package-lock-only --ignore-scripts --audit-level=low
```

The static checks verify expected component contracts and distinct art, zero production dependencies, private illustrated manifests, selected unsafe runtime primitive absence and the integrity-locked test runtime. The advisory audit is read-only; it checks the locked development dependency graph and requires access to the advisory service. A zero finding result is a point-in-time result, not a promise that future vulnerabilities cannot arise.

Install the locked development-only browser runtime as documented in TESTING.md. Run the actual illustrated browser and embedding suites and offline archive checks:

```sh
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
node tools/verify-all.cjs
node tools/test-examples.cjs
bash tools/verify-pack.sh
bash tools/verify-code-release.sh
```

If the browser shell cannot download in a local restricted environment, a verified existing browser runtime can be used for local testing with PLAYWRIGHT_MODULE and PLAYWRIGHT_BROWSERS_PATH; record the actual runtime version you used rather than claiming it was the locked CI version. The CI workflow must still use the locked version.

Prepare and inspect exact publishable artifacts without publication:

```sh
OUT="$(mktemp -d)"
node tools/prepare-code-archives.cjs "$OUT"
(cd "$OUT/archives" && sha256sum -c SHA256SUMS)
COMPONENT_ROOT="$OUT/staged" GALLERY_ROOT="$OUT/staged" node tools/verify-all.cjs
EXAMPLE_ROOT="$OUT/staged" node tools/test-examples.cjs
```

The final preparation step verifies the exact 59 generated tarballs with offline installation. The staged browser suite ensures neutral-placeholder assets and original controls still operate. Treat a failure as a blocker. Do not publish a partially tested candidate.

## Pages deployment

The Pages workflow runs on main pushes, pull requests and manual dispatch, with a deploy job restricted to main outside pull requests. It first runs contracts/security checks, advisory audit, locked Chromium shell-only install, original browser and embed tests, offline archive checks, and exact code-only candidate/staged UI verification. It builds a static artifact, excluding test runtime directories, and checks the expected index, WebP and embedding entries. A successful verification job is required for deployment.

Inspect the current run and verify the published page, not just the commit. If an earlier push triggered a stale run while later one-file changes were still being added, the concurrency group cancels older in-progress Pages runs. Check the final run at the final main commit. Verify live gallery result count and the representative component interaction. A successful check at a different SHA is not proof of the latest artifact.

## GitHub Release (manual)

After explicit owner authorization, choose the workflow named Publish verified code-only GitHub Release on main. Its typed confirmation input is `release-code-only`. It refuses other confirmation values and performs source checks, browser tests, offline archive verification and staged candidate interaction tests before creating the release.

The release is created for the package version (for example v0.1.0) at the current verified SHA. It must not overwrite an existing release. Explicit attachments are the exact 59 verified code-only tarballs, SHA256SUMS and packages.json. The workflow queries the created release's asset list and verifies it matches the intended filenames. GitHub automatically offers ZIP/tar source archives of the tagged repository; those automatic archives reflect the public illustrated repository and may include its existing art. The explicit attachments are the code-only distributions.

If release creation fails, inspect whether a release or tag exists before retrying. Do not repeatedly invoke create on an uncertain result. If the release exists and attachments are missing, report that condition and obtain permission before repairing the existing release. Do not silently replace an existing asset or version.

## GitHub Packages (manual)

Confirm owner-approved scope and account-level package visibility/billing before dispatch. Choose the workflow Publish verified code-only GitHub Packages on main. Enter `publish-github-packages` and choose the precise scope: umbrella-only, components-only or all-code-only. The workflow uses only the GitHub Packages registry, not public npm publication. It gives the publication job packages: write and contents: read, and uses the GitHub job token through a temporary npm config that is deleted at the end. The GitHub token is never saved in the repository.

The publisher computes SHA256 and SHA512 of each archive, checks exact package name/version and registry configuration, and validates the absence of fan image files. For each selected package it queries dist.integrity:
- identical existing version: skip as an idempotent result;
- differing existing version: stop without overwrite;
- absent version (recognized 404): attempt publish;
- other authentication/network/lookup failure: stop without publication.

After publishing it reads the version's integrity and verifies a match. The selected scope can contain multiple packages; a failure may occur after earlier versions were published. If a run is interrupted, inspect which versions actually exist and their integrity before retrying. Do not assume a failed run had no effect. Account visibility and billing settings are outside of the workflow; the owner controls those separately.

## Reporting completion

A meaningful release report records the main SHA, version tag or package version, exact successful run link, verified release asset names/count or verified registry names/integrities, and live gallery link where applicable. If an operation is blocked by account permissions, billing, authentication or an unresolved test, say what succeeded and what is still pending. Never claim publication from local archive preparation.

The current project has a separate manual dry-run workflow that prepares/tests private code-only candidates without publication, and a scheduled read-only security workflow. Keep these available for routine verification. See [Maintenance](MAINTENANCE.md) and [Packaging integration](PACKAGE_INTEGRATION.md).
