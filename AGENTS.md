# Sigflint repository guidance

This file adds to your own rules for work on this repository. The checks are
in CONTRIBUTING.md; run `bun run check` before landing.

## Landing

The maintainer lands pull requests; contributors' commits keep their author (see CONTRIBUTING.md).

When you land for the maintainer, open a pull request for the record. Once its checks pass and the review of its exact
head is clean, fast-forward `main` to that head and delete the branch, with the maintainer's landing script where there
is one. When that script refuses, fix the cause; do not push around it.

GitHub's merge buttons and any command that merges through GitHub (`gh pr merge`, the merge API) are off limits, because
they write the account's profile name into the public history.

Commits you write on the maintainer's behalf, on any branch, carry `bompus <bompus@users.noreply.github.com>` as author
and committer, because the push keeps them as they are. Set it per commit with
`git -c user.name=bompus -c user.email=bompus@users.noreply.github.com commit`. To land an outside contributor's pull
request, rebase it onto `main` with that committer identity and push the result to its branch. If you cannot push there,
close the pull request with a comment naming the landing commit.

## Releases

`CHANGELOG.md` says what is different for users since the last release. A change they will notice gets an entry under
`Unreleased` in the same commit, or changes the entry it belongs to. Before the first release, the changelog only lists
what the project does, under `### Added`, and a fix or a speed-up gets no entry.
Entries describe completed changes.

Before a release benchmark run, check root, `bench/` and `conformance/streams/`
dependencies (`bun outdated`, `bun audit` and open Dependabot PRs) so the
comparison cohort and lockfiles are current before measuring.

For a release whose build differs from the measured one, once `src/` is final and
committed, follow the release run in `bench/README.md`: measure, set the version, re-run the screens, regenerate
the charts and tables, correct every README and CHANGELOG number, and record.
The publish workflow stops when the recorded version, `src/` tree or build
differs from what is being tagged, so a change to the code, the build script or
the pinned Bun version after the run needs a new one. When `bun run build` still
gives the measured files, as after a change to comments only, skip the
measurement: set the version, run `bench/sizes.mjs` and `bench/tiers.mjs`,
regenerate the charts and tables, and record. A change between releases needs no
run.

All of that is one release commit, which also moves the `Unreleased` entries
into a dated version section.
Once that commit is verified on `main`, tag it `v<version>`; the tag starts
the publish workflow (npm trusted publishing, no stored token). Publishing,
tagging and announcing wait for the maintainer's go.

## Public repository

Write nothing that names a private project, private repository, local path, home directory, customer data or credential.
