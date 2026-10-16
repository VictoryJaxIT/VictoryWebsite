# Dependencies and integration readiness

Integration review: October 4, 2026. Dependency checks rerun October 16, 2026 on `brendan`, using Node 24.18.0 and npm 11.16.0. This is a code/dependency audit, not a live submission or provider-account access test.

## Remediation completed October 16, 2026

- Updated `next` and `eslint-config-next` together from 16.3.6 to 16.4.2.
- Lockfile now resolves `sharp` 0.35.5 and `source-map-js` 1.2.2. No forced overrides or major tooling upgrades were introduced.
- Production audit after updates: **0 vulnerabilities reported**. Full audit: **5 high-severity package reports remaining in the development-only braces/lint chain** described below.
- `npm ls --depth=0`, `npm run lint`, and `npm run build` passed; TypeScript passed and all 50 build outputs were generated.
- Against the updated production server, `check:browser` passed all 47 public routes, desktop/mobile navigation and homepage images; `check:hero` passed slideshow controls, swipe, reduced motion and lazy video.
- `check:modernization` passed all 47 pages, FAQ interactions, responsive calendars, audio playback/speed/seeking/copying, and sampled Firefox/WebKit checks. The first Edge launch exited before tests began; retry passed. External providers use fixtures in this suite, so this does not verify their live services.
- npm reported an old Windows SWC binary was locked during cleanup, but installation and the new production build succeeded. Restart any previously running development server to load the updated packages.

The security results and available-version table later in this document record the **pre-update audit**, retained for context. They are superseded by these post-update results. Integration launch gaps remain open.

## Current requirements

The current public site needs **no API keys or environment variables**. No application API routes or runtime API fetches were found. Existing integrations use external links, public iframes and local media. `.env*` files are ignored by Git. No database, authentication, CMS or payment SDK is required.

Use Node.js 24 and `npm ci` with the committed lockfile. Build with development dependencies installed; Tailwind/PostCSS and TypeScript are build tools even though they are not production runtime dependencies.

| Packages | Purpose | Finding |
| --- | --- | --- |
| Next 16.4.2, React/React DOM 19.2.8 | Application runtime | Installed; no missing or invalid direct dependencies |
| Tailwind 4, @tailwindcss/postcss, PostCSS | Compile TSX utility classes and shared CSS | Keep all three |
| TypeScript, React/Node types | Compilation and editor checking | Node types are major 20 while runtime is 24; align in a separately validated maintenance change |
| ESLint, eslint-config-next, Prettier | Developer checks and formatting | Keep; security finding below |
| Cheerio | Reference mirror and content extraction | Development tooling only |
| @playwright/test | Browser validation | Browser binaries are a separate developer/CI installation where required |

## Services and API needs

| Feature | Current implementation | Required before launch / future work |
| --- | --- | --- |
| Worship video | Click-to-load YouTube playlist iframe and channel streams link | No key now. Automatic live-first/latest-completed selection needs server code and YouTube Data API v3 access; a key alone does not enable it |
| Calendar | Public Google Calendar iframes, month/agenda variants | No API key in current implementation; verify church ownership and public visibility of every configured calendar |
| Maps/directions | Google Maps iframe, Google/Apple Maps links | No key in current implementation; verify location and production embed behavior |
| Connection card / Mornings with Mommy | External Google Forms/forms.gle | No SDK/key; confirm form owners, permissions, recipients and current questions |
| Event signups | External SignupGenius | No SDK/key; confirm event is current and church retains account access |
| Starting Point registration | Link to the original victorylutheran.org page | **Launch blocker:** replace with an approved standalone form URL. The existing link will return to this same page after domain cutover; legacy Forminator processing is not migrated |
| Historical golf registration | Legacy Forminator functionality not reproduced | Keep archived; reopening requires a separately configured working form |
| Giving | External ShareFaith giving form | No local payment SDK/key. Confirm the form/account survives any ShareFaith hosting cancellation |
| Podcasts | Local audio plus Apple Podcasts embed and external directories | **Launch blocker:** identify the subscribed RSS feed and preserve it or arrange its redirect. The WordPress feed/Castos backend is not recreated by the audio player |
| Meetings | External Zoom links | No Zoom SDK/key; confirm links, meeting owners and schedules |
| Documents | Local PDFs and an external Google Drive document | No API; confirm public sharing and replace stale documents manually |
| Preschool, WELS, social accounts | External links | No API; verify URLs and account ownership |
| Contact | mailto/tel links | No email delivery service currently; a future local submission form would require delivery and spam handling |
| Photos, fonts, sermon MP3s | Local public assets | No storage API. Hosting must accommodate the media footprint and support audio seeking/range requests |

Provider availability and successful submissions/donations were not tested. Calendar entries, bulletins, staff details and archived prices/dates still need church review; there is no automatic bulletin or event-content synchronization.

## Optional automatic YouTube selection

Follow [the existing streaming plan](../../features/home/streaming.md). Create a church-owned Google Cloud project, enable YouTube Data API v3, and keep `YOUTUBE_API_KEY` server-only in ignored `.env.local` and hosting environment settings. Never expose it through `NEXT_PUBLIC_`. A verified channel ID and a cached server resolver are also needed. No environment variable is consumed for this feature today.

The resolver should verify live/completed status and embed availability, respect quota, and retain the current playlist fallback when requests fail. Native server `fetch` can do this without an additional SDK. Public-data API access uses an API key; private account operations would require OAuth, which is outside this scope. See [Google's credentials documentation](https://developers.google.com/youtube/registering_an_application).

## Podcast cutover

Obtain the actual subscriber feed URL and access to its hosting/provider and podcast directory accounts. Preserve the existing feed URL or implement a deliberate migration, retaining episode GUIDs. Apple documents redirects and migration requirements in [Change the RSS feed URL](https://podcasters.apple.com/support/837-change-the-rss-feed-url). Do not retire the legacy feed merely because the new sermon pages play audio.

## Pre-update dependency security results (October 16)

- `npm ls --depth=0`: passed; no missing/invalid direct packages.
- `npm audit --omit=dev --json`: **3 high-severity package reports**: `next`, `sharp`, and `source-map-js`. This supersedes the October 4 result of zero.
- `npm audit --json`: **8 high-severity package reports**, including the three production packages and five reports in one development lint dependency chain: `eslint-config-next` -> `@next/eslint-plugin-next` -> `fast-glob` -> `micromatch` -> `braces`. No critical reports. Package counts are not counts of independent advisories.
- Next 16.3.6 has six reported advisories covering cache behavior, development-server disclosure, metadata routes and image optimization. The returned affected ranges end before 16.3.8; npm proposes 16.4.2. Update Next and its matching lint configuration together, then validate. Actual exposure depends on enabled features and deployment; this audit does not demonstrate exploitation.
- `sharp` requires a patched version at least 0.35.5 for [its librsvg advisory](https://github.com/advisories/GHSA-wq5f-xc86-pv6w); `source-map-js` requires at least 1.2.2 for [its source-map denial-of-service advisory](https://github.com/advisories/GHSA-68fv-2mgg-jv7q). npm reports fixes available for both; confirm the resolved dependency tree after updating.
- The underlying [braces advisory](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm) concerns deeply nested patterns exhausting the stack. The advisory lists no patched version at audit time. These five reports are not five independent vulnerabilities.
- npm suggests downgrading `eslint-config-next` to 14.2.35 for the lint chain. Do not run `npm audit fix --force`: that would break alignment with Next 16. Track an upstream compatible fix and validate lint/build when updating. No dependency versions were changed during this audit.

`npm outdated --json` also completed. Available versions reported by the registry:

| Direct package | Installed | Latest reported |
| --- | --- | --- |
| next / eslint-config-next | 16.3.6 | 16.4.2 |
| react / react-dom | 19.2.8 | 19.3.1 |
| @playwright/test | 1.63.0 | 1.64.1 |
| postcss | 8.5.28 | 8.5.30 |
| prettier | 3.9.9 | 3.9.10 |
| eslint | 9.39.5 | 10.12.0 |
| typescript | 5.9.3 | 7.0.2 |
| @types/node | 20.19.43 | 26.6.5 |

Latest does not mean compatible or required. In particular, align Node types with runtime major 24 rather than blindly choosing latest, and review major ESLint/TypeScript upgrades separately. Prioritize security fixes before adding the maintenance GUI. No lint/build rerun was needed for this documentation-only audit; run both after dependency changes.

These are registry results at the audit date, not a guarantee that the application has no vulnerabilities.

## Next actions

1. Supply a standalone Starting Point form and verify its delivery with the church.
2. Confirm podcast RSS ownership and a feed continuity plan before changing DNS.
3. Confirm giving, forms and calendar accounts remain active independently of the old host.
4. Decide whether to implement automatic YouTube selection; it is optional for the current playlist-based launch.
5. Production dependency fixes and audit rerun are complete. Track the remaining lint dependency advisory and align Node type definitions during maintenance.

See [migration issues](../migration/issues.md) for source-specific gaps. The follow-up remediation changed package versions and the lockfile; no credentials or production hosting settings were changed.
