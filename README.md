# Methodridge

Methodridge is a single-page Next.js App Router site for a quote-based business operations and technology service. The homepage is in `src/app/page.tsx`, and service and pricing content is in `src/lib/site.ts`.

## Local development

Use Node.js 20.9 or later and the pnpm version pinned in `package.json`. The existing `next/font/google` integration needs network access to download font assets during a fresh build. Browsers receive the self-hosted assets.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

## Validate a clean checkout

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium webkit
pnpm validate
```

On a Linux runner without browser system libraries, use `pnpm exec playwright install --with-deps chromium webkit` in the runner setup.

`pnpm validate` runs lint, generates Next.js route types before strict TypeScript checking, builds the production site, and runs the browser tests. The tests start and stop a local production server on port 32123. After a build, run just the browser tests with `pnpm test`, or use `pnpm test --project chromium` for a single engine.

## Launch status

Commercial launch is blocked until the approved, monitored contact channel passes an external inquiry and reply test. See the [engineering roadmap](docs/engineering/remediation-roadmap.md) for release gates and outstanding approvals.
