# Code-only release preparation

The illustrated umbrella and component packages are private. Never publish these to a registry. The code-only candidate is produced by tools/stage-code-release.cjs into an explicit empty temporary directory; it copies original software, contracts, documentation and scenarios, replaces local fan-art references with neutral SVG placeholders, and excludes every WebP. Underlying anime IP remains excluded from the original-code MIT grant.

Run bash tools/verify-code-release.sh. The verifier creates the candidate in a temporary directory, checks the named GitHub Packages registry, confirms the private guard, packs explicitly offline and installs into an isolated directory. It validates the umbrella and component entrypoints, no fan WebP art, and source files. The candidate's scope is @brajesh31-dev with publishConfig.registry set to https://npm.pkg.github.com. An owner separately reviews package contents and rights before allowing any publication; this repository does not automatically publish packages or create releases. The public npm registry is not a publication target.

For static Pages release, the gated workflow verifies all tests, assembles only approved package files and checks 59 HTML entrypoints and 59 WebP images before deploying.
