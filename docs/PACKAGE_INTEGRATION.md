# Packaging and registry integration: illustrated source versus code-only distribution

There are two distinct delivery formats. The illustrated source and local archives contain original fan-inspired WebP images and have private package manifests to guard against accidental registry publication. Historical v0.1.0 -code packages contain original software and neutral SVG placeholders plus HTML. Verified GitHub strict v0.1.1 retains the -code identities, but excludes all HTML/art/neutral placeholders/examples and contains only eligible original JS/CSS, approved documentation, license and metadata. These formats have different artwork contents and rights. Do not conflate a local tarball with a published registry version.

## Illustrated standalone archive

Every component has its own manifest, with no production dependency. To pack a single folder from a local checkout:

```sh
cd folio-logic-desk
npm_config_offline=true npm_config_audit=false npm_config_fund=false \
  npm_config_update_notifier=false \
  npm pack --offline --ignore-scripts --no-audit --no-fund
```

The example filename is brajesh31-dev-detective-is-already-dead-folio-logic-desk-0.1.0.tgz. In a different consuming project, install that actual local tarball:

```sh
npm install --offline --ignore-scripts --no-audit --no-fund \
  /local/path/brajesh31-dev-detective-is-already-dead-folio-logic-desk-0.1.0.tgz
```

The --offline flag instructs npm not to reach the registry for missing resources. The application has no runtime dependencies, so the archive itself contains everything for its independent UI. --ignore-scripts prevents lifecycle scripts. Audit, fund and update notifications are disabled for the offline install to avoid unnecessary requests. This local pack and install does not publish anything.

The archive contains index.html, component CSS/JS, its art, README, LICENSE, USAGE, API reference, component.json, executable example and its scenario module. The package manifest lists the files. Verify the installed location under node_modules/@brajesh31-dev/detective-is-already-dead-folio-logic-desk. To integrate it in a static host, copy the permitted component folder to a public directory you explicitly control. Do not serve arbitrary node_modules paths to the web.

## Umbrella archive

From the repository root, use the same offline pack command. The umbrella archive filename is brajesh31-dev-detective-is-already-dead-fan-ui-0.1.0.tgz. It includes the root gallery and 58 independent component folders along with root documents and relevant source verification tools. It does not automatically install the 58 named component packages as separate npm dependencies: their folders are already included.

When choosing the umbrella, consider whether you need the full gallery or a single control. The standalone package is sufficient for one reference pattern and avoids copying the rest of the gallery. The local verification script checks all 59 archives separately in temporary directories.

```sh
bash tools/verify-pack.sh
```

This command creates a new local npm cache, packs individual targets, installs into clean directories, verifies manifest and file presence, and removes temporary data afterward. It does not test a remote registry version.


## Verified strict original-code v0.1.1

The exact inventory is in [Package inventory](PACKAGES.md): 51 eligible original generic runtimes and one umbrella; seven CSS WebP modules are entirely held source-only, including Folio Logic Desk which also contains named franchise data. No existing types were present at the baseline; new source-side types remain excluded. Historical v0.1.0 neutral archive and its prior releases remain intact. Historical tools/verify-code-release.sh and tools/prepare-code-archives.cjs are local verification of that older neutral-art/HTML shape, not current strict artifact preparation. Do not invoke the historical publisher.

Once a real strict archive exists, verify digest and exact package identity, then create a clean disposable consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Verified individual GitHub identity: @brajesh31-dev/detective-is-already-dead-bookmark-ribbon-code@0.1.1. Verified GitHub umbrella: @brajesh31-dev/detective-is-already-dead-fan-ui-code@0.1.1. The individual installed layout contains slug.js and slug.css; umbrella has slug/slug.js and slug/slug.css. Confirm the actual verified manifest exports. The personal and organization npm scope variants are offline preparation only; registry name alone is not availability.

Unlike the historical archive, strict package has no index.html, artwork, source gallery or executable examples. Provide compatible labeled native markup in a separate document and load actual installed script/style after the DOM is ready. These are IIFEs, not framework imports or callable exported initializers; querySelector operates on document-global IDs. Inspect [Bookmark Ribbon original source](../bookmark-ribbon/index.html) and [contract](../bookmark-ribbon/component.json) for its existing markup requirements. Use independently cleared art and synthetic inputs, not the original source art or named fixture values. Library Club Roster uses generic host member/role values and should not carry the source named markup into archives.

For installed verification use actual installed JS/CSS HTTP response paths and exact bytes. Authorized local source HTML/art may be used solely as detached test fixtures, not tar content. A source fallback cannot provide installed provenance. Compare archive contents to explicit allowlist, exact original byte hashes and approved metadata.

## Registry access is conditional

Only an exact separately authorized and verified visible new version may be installed from its approved registry. GitHub Packages may require read:packages permission and authenticated access; use the documented approved registry and local secret storage. Never hard-code or share credentials, switch destination to bypass an access error, or infer package availability from a working local archive. Existing historical -code versions retain their prior identities; no overwrite. Public npm staging remains deferred.

GitHub Release assets are a separate operation and must be independently verified. Automatic source ZIP/tar archives at release tags can include the existing public source imagery; do not mistake them for explicit strict code-only assets. See [Release runbook](RELEASE_RUNBOOK.md), [Threat model](THREAT_MODEL.md) and [Notice](../NOTICE.md).

## Verified umbrella installation

    npm install @brajesh31-dev/detective-is-already-dead-fan-ui-code@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

Use appropriate read authentication. [Verified scope inventory](STAGING-INVENTORY.md).
