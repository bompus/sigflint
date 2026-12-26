<!-- What changes, and why. For a signing change, which request was signed wrongly or rejected and how you checked it against botocore or the AWS SDK. -->

## Verification

- [ ] `bun run check` passes.
- [ ] A bug fix has a test that fails before the fix.
- [ ] `Unreleased` in `CHANGELOG.md` says what is different for users since the last release, or, before the first one, what the project does.
- [ ] A change to `src/` that could affect speed, memory or size says so, with the measurement (`bench/`).
- [ ] Nothing names a private project or repository, a local path, a home directory or a credential.

<!-- Add "## Known limits" when the change leaves a gap that a reviewer would ask about. -->
