# Methodridge remediation roadmap

The baseline was reviewed on `design-system-v2` at `224c36d`, including the working stylesheet. Methodridge is a single-page, quote-based services site. Keep the existing App Router page, visual identity, and commercial positioning.

**Commercial launch is blocked.** The configured inquiry address is pending. The launch owner must approve a monitored channel and verify receipt and reply end to end before making it actionable or publishing the site commercially.

## Work package 02

Work started from clean local and remote `main` at `8589780`. That commit already contains the accessibility, mobile navigation, semantic HTML, and clean-checkout improvements. This package updates tooling and adds CI. The homepage, visual design, commercial copy, prices, and pending contact configuration are preserved.

### Tooling security

| Check | Before | After |
| --- | --- | --- |
| `cross-spawn` resolved by ESLint 9.39.5 | 7.0.6 | 7.1.0 |
| `pnpm audit --json` | One critical advisory, GHSA-ghv9-86vm-4v8m | Zero reported advisories |
| `pnpm audit --prod --json` | Zero reported advisories | Zero reported advisories |

The maintainer lists `7.0.0` through `7.0.6` as affected on Windows when unsafe arguments reach certain batch-file invocations. Version `7.1.0` is the patched 7.x release and satisfies ESLint’s existing range. `pnpm why cross-spawn` traced the affected lockfile entry to development tooling through ESLint. `pnpm why --prod cross-spawn` returned no path, and the homepage and server build traces contained no `cross-spawn` references. Audits describe the declared dependency graph at the time of execution. [Maintainer advisory](https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-ghv9-86vm-4v8m)

The [workspace override](../../pnpm-workspace.yaml) targets the ESLint dependency edge only. `pnpm install --lockfile-only --no-frozen-lockfile` with pnpm `12.16.1` regenerated the [lockfile](../../pnpm-lock.yaml), and inspection confirmed that the other resolutions stayed the same.

### CI and acceptance results

The [Validate workflow](../../.github/workflows/validate.yml) runs on pull requests and pushes to `main`. It uses Ubuntu 24.04, Node.js 24 LTS, and the pnpm version declared in `package.json`. It installs with the frozen lockfile and runs the existing lint, typecheck, build, and test scripts. The workflow installs Chromium, WebKit, and their Linux system libraries. Individual steps provide logs and Playwright retains traces from failed tests for artifact upload. The pull request’s Checks tab records the hosted result.

| Validation | Executed result |
| --- | --- |
| `pnpm install --frozen-lockfile` in a fresh local copy | Passed with pnpm `12.16.1` |
| `pnpm validate` in that copy | ESLint passed with zero warnings, route generation and strict TypeScript passed, and Next.js 16.4.6 built successfully. All 16 Chromium and WebKit regressions passed against `next start`. |
| Baseline and patched production build comparison | Both builds prerendered `/` as a complete static response. The rendered homepage body matched byte for byte after removing framework scripts. Full-page Chromium screenshots matched exactly at 390px and 1280px. Browser regressions covered keyboard focus, landmarks, contrast, and mobile navigation. |
| Pending contact in both production builds | The contact card and footer showed their pending messages. All 23 rendered links pointed to existing in-page anchors. The page exposed zero forms and zero actionable inquiry links. |

## Findings and acceptance criteria

| Priority | Verified finding | Implementation dependencies | Acceptance and validation |
| --- | --- | --- | --- |
| P0 · Launch gate | Eight links led to the contact section, which rendered zero email links and zero forms. Enabling `emailConfigured` in memory produced an email link while the footer still announced pending setup. [Contact and footer](../../src/app/page.tsx) · [Configuration](../../src/lib/site.ts) | Owner approval of the contact channel and provisioning and monitoring of the approved inbox. | Contact and footer reflect the same live state. Verify a real external inquiry arrives and receives a reply. Preserve the pending state until verification. |
| P1 · Accessibility | Axe flagged 32 contrast failures at 390px and 1280px. Sage headings measured 2.50:1 on white, muted pricing text 3.45:1, and the blue focus outline 2.53:1. Mobile pricing qualifiers reached 8px. [Stylesheet](../../src/app/globals.css) | Existing brand palette and WCAG 2.2 AA contrast targets. | Text meets 4.5:1, large text meets 3:1, and interactive state indicators meet 3:1 against adjacent colors. Pricing qualifiers and contact instructions stay legible at 320px. Check light and dark surfaces, hover, focus, and disclosure states. |
| P1 · Mobile navigation | At 390px the open menu covered the Services heading after selection. At 568×320 the panel extended below the viewport. [Homepage](../../src/app/page.tsx) · [Responsive styles](../../src/app/globals.css) | Existing fragment links and sticky header. | Tapping or pressing Enter on a mobile nav link closes the menu, preserves the hash and browser history, and focuses its destination below the sticky header. Escape closes the menu and restores focus to its toggle. All menu links remain reachable in short viewports. Native disclosure and anchor links remain usable without scripts. |
| P1 · Semantics | Header and footer were nested inside `main`, suppressing their page landmarks. There was no skip link. The named desktop illustration was hidden at mobile widths, where the visible SVG was `aria-hidden`. [Homepage](../../src/app/page.tsx) | Page structure and existing illustration text. | Expose one banner, one main, and one content-information landmark. The skip link is first in link tab order and focuses main on activation. Expose one equivalent illustration description at mobile and desktop sizes. Verify the native FAQ retains keyboard behavior. |
| P1 · Clean checkout | Local strict TypeScript passed using existing generated files. With them omitted, `LayoutProps` failed with `TS2304`. No repository smoke test or CI workflow was present. The starter README used the wrong page path. [Layout](../../src/app/layout.tsx) · [TypeScript configuration](../../tsconfig.json) · [Scripts](../../package.json) · [README](../../README.md) | Supported Node, pinned pnpm, frozen dependencies, and build-time access to the existing Google Fonts integration. Browser regression tests require a local browser. | Start without generated route types or build artifacts. Run lint, `next typegen`, strict typecheck, production build, and browser tests against `next start`. Verify the route still prerenders, the mobile menu works, and the contact state matches the release gate. |
| P1 · Tooling security | ESLint resolved `cross-spawn@7.0.6`, which is affected by a Windows command-injection advisory under the maintainer’s stated conditions. The baseline npm audit returned zero matches for resolutions reachable from declared production dependencies. [Lockfile](../../pnpm-lock.yaml) · [Maintainer advisory](https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-ghv9-86vm-4v8m) | Compatible ESLint resolution or a targeted version override and a fresh advisory check. | Resolve the affected development dependency to the patched 7.x release or later. Re-run lint and the lockfile advisory check. |
| P1 · Public identity | The page has a title, description and social text. The site origin is empty. Canonical URL, `og:url`, share image, and branded favicon were absent from rendered HTML. [Metadata](../../src/app/layout.tsx) · [Site identity](../../src/lib/site.ts) | Approved production origin, share artwork, favicon, and indexing policy. | Confirm one public origin and inspect canonical and social tags, favicon and a real link preview from the approved host. |
| P1 · Hosting readiness | The generated route manifest had no custom headers. The repository supplied no host configuration, so deployed policy was unverified. [Next configuration](../../next.config.ts) | Approval of host, deployment configuration and ownership. | Verify HTTPS, redirect and rollback behavior, and effective HSTS, content-type and framing protections on the approved environment. |
| P2 · Performance | Geist Mono was preloaded without a homepage consumer (23,108 bytes). The two hero SVGs occupied 10,068 bytes of raw HTML and were also represented in the embedded React payload. The five modern JavaScript files totaled about 132 KiB gzipped in the baseline artifact. Cache Components and partial prefetching were enabled for one statically prerendered route with only same-document navigation. [Layout](../../src/app/layout.tsx) · [Hero](../../src/app/page.tsx) · [Next configuration](../../next.config.ts) | Measure against a production build and retain the approved artwork. | Confirm unused font requests are gone when addressed. Compare transferred assets and the appearance of both hero variants. Revisit cache flags only with a measured benefit or when the routing requirements change. |
| P2 · Content maintainability | The icon renderer accepted any string and a misspelling compiled. Workflow Automation selected the support icon, service deliverables were stored but unused, the support allowance appeared twice, and displayed prices had no currency code. The hero SVG and long section markup increased editing friction. [Content](../../src/lib/site.ts) · [Homepage](../../src/app/page.tsx) | Approval for service icon or content changes, visible currency, examples and commercial terms. | Type-check icon identifiers, source pricing terms in one place, and confirm all visible claims against approved copy. Extract focused components when editing those areas. |

## Validation procedures

- Run the repository validation commands documented in the [README](../../README.md) from a clean checkout. Verify `/` still prerenders and exercise the production server on loopback.
- Check keyboard Tab and Escape, mobile selection and hash history, visible focus, landmarks, the hero description, and native FAQ behavior. Include 320px, 390px, 568×320 landscape, both sides of the 700px breakpoint, and 1280px. Check reduced motion and page reflow.
- Compare computed contrast and production payload sizes with the baseline. Inspect the pending contact state in rendered HTML. Live delivery, deployed headers, link previews, and field Core Web Vitals require an approved environment.

## Remediation measurements

The comparison used the production artifacts and both Chromium and WebKit. Axe ran at 390px and 1280px with the FAQ answers expanded. Production JavaScript sizes use the same gzip settings and exclude the `nomodule` fallback.

| Check | Baseline | Remediated |
| --- | --- | --- |
| Axe color-contrast failures per viewport | 32 | 0 |
| Sage heading, muted text, and focus outline on white | 2.50:1, 3.45:1, 2.53:1 | 5.83:1, 5.36:1, 6.04:1 |
| Pricing qualifier size at 390px and 1280px | 8px and 9px | 14px at both widths |
| Selecting Services at 390px | Menu stays open, section gets no focus | Menu closes and Services receives focus, with `#services` preserved |
| Menu panel bottom at 568×320 | 331.19px | 309px |
| Horizontal page overflow at 14 widths from 320px through 1440px | None | None |
| Modern JavaScript, gzip | 135,336 bytes | 135,899 bytes |

## External decisions and deferred work

- **Approval required** for the inquiry channel, corporate identity assets, public domain and indexing policy, deployment configuration and provider, and any commercial terms or service copy changes.
- **Completed** are accessibility, mobile navigation, landmarks, clean-checkout validation, the ESLint dependency fix, and GitHub Actions workflow implementation.
- **Deferred** are hosting and header work, canonical and social assets, illustration payload optimization, font cleanup, caching changes, and service, pricing, and positioning updates. These can be reviewed independently. A CMS, checkout, customer accounts, and a custom inquiry backend are outside the current quote-based site requirements.
- **Recommended next package** is the contact launch gate, pending founder approval of the monitored channel. Verify external delivery and reply, then use the same verified state in the contact card and footer and update the production smoke test. Domain and deployment decisions remain separate approvals.
