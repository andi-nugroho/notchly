# Publishing `notchly` to npm

The published package lives in [`packages/notchly`](./packages/notchly). The
repository root is a private Next.js site and is never published.

## Prerequisites

- Node.js 20 or later and pnpm 10 (see `packageManager` in `package.json`).
- An npm account that owns the `notchly` package. The first publish claims the
  name.
- Two-factor authentication enabled on the npm account.

## One-time local setup

```bash
npm login
npm whoami        # must print your npm username, not an E401 error
```

The registry token lives in your user `.npmrc`, never in this repository.

## Release checklist

1. **Bump the version** in `packages/notchly/package.json` following semver.
2. **Sync the site copy:** the version badge in
   `components/landing/hero-section.tsx` and the entry in
   `app/changelog/page.tsx` must match the package version.
3. **Run the quality gates from the repository root:**

   ```bash
   pnpm install
   pnpm lint
   pnpm typecheck
   pnpm test:package
   ```

4. **Preview the tarball.** This builds `dist` through the `prepack` script and
   lists every file that will be uploaded:

   ```bash
   pnpm pack:package
   ```

   Expect only `LICENSE`, `README.md`, `SKILL.md`, `bin/`, `dist/`, and
   `package.json` (9 files).

5. **Publish:**

   ```bash
   pnpm publish:package
   ```

   `prepublishOnly` runs the unit tests and `prepack` rebuilds `dist` before the
   upload, so a stale build cannot be shipped.

6. **Verify the release:**

   ```bash
   npm view notchly version
   npm view notchly versions --json
   npm view notchly dist-tags
   ```

   `latest` must point at the version you just published.

7. **Tag the release and push it:**

   ```bash
   git tag notchly-v0.2.0
   git push origin notchly-v0.2.0
   ```

## Plain publish vs staged publish

`npm publish` is a single step: build, upload, done. That is the default for this
repository (`pnpm publish:package`).

npm 11.19+ also ships **staged publishing**, which uploads a package for review
and defers the 2FA proof to an approval step:

```bash
npm stage publish
npm stage list
npm stage approve <stage-id>
npm stage reject <stage-id>
```

While a staged publish is pending, the registry shows a placeholder version
called `0.0.0-stage` with the description "Temporary package placeholder for
staged publishing". It is normal, it belongs to the package owner, and it should
be removed once the real version is live:

```bash
npm unpublish notchly@0.0.0-stage
```

Use one flow per release. Do not mix `npm stage publish` with
`pnpm publish:package` for the same version.

## Removing a version published by mistake

Unpublishing is allowed for 72 hours when the version is not depended upon by
other packages:

```bash
npm unpublish notchly@<version>
npm view notchly versions --json
```

If the version was `latest`, npm moves the tag to the highest remaining version.
Force the tag back if needed:

```bash
npm dist-tag add notchly@<version> latest
```

Never unpublish the only published version of a package people may already use;
publish a fix instead.

## Publishing through GitHub Actions

`.github/workflows/publish-package.yml` publishes on `notchly-v*` tags or from a
manual `workflow_dispatch` run.

1. Create an npm **automation** access token (bypasses 2FA prompts).
2. Add it to the repository as the `NPM_TOKEN` secret
   (`Settings → Secrets and variables → Actions`).
3. Push a tag or run the workflow manually.

The workflow runs lint, typecheck, package tests, and the tarball check, then
skips the upload when that exact version already exists on npm. Publishing uses
`npm publish --provenance`, which links the release to the commit; provenance
needs the public repository and the `id-token: write` permission already set in
the workflow.

Never commit an npm token. There is no `.npmrc` in this repository on purpose.

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `E401 Unauthorized` | Not signed in or expired token | `npm login`, then `npm whoami` |
| `E403 Forbidden` | Token lacks publish rights | Use an automation token with read/write |
| `E409 Conflict` | Version already on npm | Bump the version in `packages/notchly/package.json` |
| `prepublishOnly` fails | Unit tests fail | Fix the tests; do not bypass the hook |
| Tarball missing `dist` | Build did not run | `pnpm --filter ./packages/notchly run build` |
| `latest` points to `0.0.0-stage` | A staged publish was never approved | `npm stage approve <id>` or `npm unpublish notchly@0.0.0-stage` |
| `--provenance` error | Publishing outside GitHub Actions | Drop the flag for local publishes |
