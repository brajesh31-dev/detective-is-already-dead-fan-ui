# Maintenance and version-change guide

This repository prioritizes genuine independent interactions, explicit file-level history and a single main branch. A maintainer should be able to identify what changed in a component, run its exact local scenario, and know whether a package or Pages artifact was actually produced. Routine maintenance should not introduce extra branches, meaningless changes, additional packages, or unrelated UI churn.

## Routine checks

The read-only security workflow runs on a scheduled basis and can be triggered manually. It checks the source dependency policy and the advisory status of the locked browser-test runtime. The repository configuration disables scheduled Dependabot version-update PRs for both configured ecosystems, preserving the user's main-only rule. The zero limit does not control separate security-update PRs; account settings must retain alerts while keeping automatic security PR creation off when maintaining strictly one branch. Actual advisory fixes should be reviewed and made as substantive file changes on main.

Static checks are useful on every meaningful code change:
- Verify the component contract and declared files.
- Verify zero runtime dependencies, private illustrated manifests and local-only runtime.
- Execute targeted component scenario and its embedding example.
- Audit locked development dependencies when changing the browser runtime.
- Run the full browser/embedding suite before a release or when a shared/gallery behavior changes.
- Verify offline archives and exact code-only staged candidates if manifest or package file structure changes.

A read-only audit result of zero vulnerabilities is point-in-time evidence, not a guarantee. When a new advisory appears, identify whether it affects production code, development-only tooling, GitHub Actions, or an underlying browser. If the locked tool version is affected, review a patched version and its lock integrity. Test the exact patched runtime where available; if network restrictions prevent local browser installation, report the limitation and verify CI rather than assuming an older browser is equivalent.

## Updating a component

Start with the component README, USAGE and API reference. For example, if the behavior of the cafe-ticket-queue changes, the queue's JS owns the waiting array, completed stack and counter. Changing priority semantics requires tests for ordering, completion and undo. It also requires updating the documentation and contract if controls or data fields change. A CSS-only visual correction should not modify unrelated logic.

One genuine file per commit means:
1. Update the relevant JS, HTML or CSS file and commit that path with a descriptive message.
2. Update the scenario test in its own commit.
3. Update actual usage/API documentation and contract in their own commits if needed.
4. Update package manifests only when package contents or version actually changes.
5. Run the targeted and full suite at suitable checkpoints.

Do not add a repeated identical file to count a commit or make a meaningless comment change. The history rule is about clear separately reviewable improvements, not quantity inflation.

## Updating the gallery catalog

The original 58 component IDs are stable link paths and package names. The gallery catalog in gallery.js uses those IDs to construct thumbnail, standalone and iframe references. The umbrella package files list declares which folders are included. Component contracts identify their own independent entrypoints. The root gallery test expects a count and specific search results. The static artifact builder expects exact index, art and example counts.

If adding or removing a component as an approved scope change, update all relevant counts and catalog lists alongside its real files. Do not simply change a number. Verify:
- each component has a working index and distinct art;
- per-component manifest and umbrella files;
- README catalog entry and guide links;
- independent test module with actual assertions;
- expected category count/search;
- static artifact entrypoint and image counts;
- offline archive count and exact code-only candidate count.

Removing a component is potentially consequential for existing links and packages. Prefer a documented deprecation or migration strategy rather than deleting a public resource without owner direction.

## Art and source-rights maintenance

Keep original generated fan-inspired images and their rights notices. Do not add official screenshots, logos, copyrighted frames or recordings. If refreshing illustration, ensure the output matches the intended scene and is genuinely distinct. Verify SHA256 uniqueness and image decoding. The hero asset's five-column sprite arrangement must remain aligned with readers. Other visuals often use decorative CSS background images; changes can affect cropping or shape. Inspect actual screenshots after replacing art.

Historical v0.1.0 staging used neutral SVG placeholders. Strict v0.1.1 staging excludes all artwork, HTML and examples; seven CSS-art modules remain source-only. Preserve exact eligible original code and verify installed runtime provenance instead of rewriting asset paths. If a new asset format appears, audit strict allowlist and source tests separately. Do not claim MIT transfers rights to fan imagery or anime IP.

## Versioning and published package integrity

A published version should be immutable. If functionality, manifest contents or documentation change after an actual package has been published, choose a new version after owner review. The publisher checks integrity and refuses a different archive at an existing package/version. A package version may differ from the source repository's newest commit if no release was authorized; do not imply they always match.

Original private source manifests share a version. Separate strict v0.1.1 candidate manifests retain eligible historical -code identities and use a new explicit version without changing source manifests or older release history. Release tags and GitHub Packages operations should be performed only via the approved manual workflows. They are not automatically invoked by a commit. See [Release runbook](RELEASE_RUNBOOK.md).

## Failure triage and reporting

When a run fails, record the exact failure and environment. A failed offline install often means a manifest path is wrong or a required file was omitted. A browser failure can be a selector mismatch, incorrect native input handling, missing image asset or real state regression. A registry lookup failure may mean authentication, visibility, rate limit or temporary connectivity. Do not bypass tests or retry a publish blindly.

For the Pages result, verify the final run and gallery at the intended SHA, including actual interaction. For registry publication, verify names/version/integrity. For a release, verify explicit attachments and release tag. Report completed and pending items separately. Keep exact status truthful; a local successful archive is not a public registry package.

See [Troubleshooting](TROUBLESHOOTING.md), [Security threat model](THREAT_MODEL.md) and [Contributor testing](CONTRIBUTOR_TESTING.md).
