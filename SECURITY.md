# Security policy

## Supported code

Version 0.1.x is the current original-source demonstration. The illustrated project has no runtime dependencies, no accounts, no backend and no real-world investigation functions. Browser data is local; exported files contain only the user-entered fictional sample data. Do not enter personal or confidential information.

## Reporting vulnerabilities

For a suspected security problem, use GitHub's private vulnerability reporting if enabled for this repository. Otherwise contact the repository owner through a private channel. Do not publish exploit details in a public issue. Include the affected component, exact browser/version, steps and expected behavior; omit real personal data or secrets.

## Security checks

Run `node tools/verify-security.cjs` to validate private manifests, production-dependency absence, forbidden runtime network/script primitives, local script references and the locked browser test dependency. This is a focused static check, not a complete audit. A new runtime dependency requires security review; do not bypass the zero-dependency gate. GitHub Actions dependencies are pinned. Dependabot version-update pull requests are disabled with the documented zero open-PR limit for both ecosystems to preserve the owner’s main-only branch policy. Security alerts must remain enabled; the separate automatic security-update PR option is not controlled by that limit and should remain disabled under the main-only policy. Read-only scheduled advisory audits and manual security reviews remain active. For a genuine advisory, validate a patched locked dependency or action pin locally, run the suite, and commit each genuinely changed file to main after owner review. See [GitHub’s Dependabot options](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference).

The historic neutral-art/HTML v0.1.0 gate rejected fan WebP files but included neutral replacements. Strict proposed v0.1.1 requires an explicit allowlist excluding any HTML, artwork, replacements, examples, named data beyond identity, media and new source-side types. Seven CSS-coupled controls excluded; 51 code pairs and umbrella with -code identities. Verify original bytes, exact exports, archive digest, offline install and actual installed JS/CSS response provenance. Keep source manifests private and preserve old versions. Only separately authorized exact-SHA publication to approved destination may follow; no historical publisher, stored credentials or public npm staging now.

If a vulnerability concerns a prepared archive, include exact candidate name, version, digest and source SHA without uploading proprietary material or credentials. Distinguish historical neutral archive, strict candidate, and actual installed browser runtime. Report security scan date and result; no blanket certification. Local fictional controls do not handle real investigating or surveillance, and host applications are responsible for separate privacy review. For actual local downloads use synthetic data only. See [Threat model](docs/THREAT_MODEL.md) and [Privacy](docs/PRIVACY.md).
