# Migration issues and manual review

Reference capture: 2026-09-28T12:36:41.886Z. See site-inventory.md for every affected URL and external destination.

## Launch blocker register

Status as of 2026-12-03. The church-facing version, with owners and the exact asks, is in [church-handoff.md](church-handoff.md).

| ID | Blocker | Status | Notes |
| --- | --- | --- | --- |
| B-1 | DNS is delegated to ShareFaith; church email runs on the same records | 🔴 Blocking | Domain cannot move until registrar/nameserver access exists and mail records are exported |
| B-2 | `/starting-point/` registration links to the old production page | 🔴 Blocking | Needs a standalone form URL with tested delivery |
| B-3 | `/worship/` connection card is the legacy Forminator form | 🔴 Blocking | Same as B-2 |
| B-4 | Podcast RSS feed and Castos backend are not reproduced | 🔴 Blocking | Needs feed URL and provider access; preserve GUIDs and the Apple Podcasts listing |
| B-5 | Giving is a ShareFaith-hosted form | 🔴 Blocking | Confirm it survives hosting cancellation or supply a replacement |
| B-6 | Staff editing: Free plan has one Netlify seat and the pilot stores edits in localStorage | 🔴 Blocking (staff editing) | Site launch is unaffected; staff publishing needs a paid seat or a CMS decision |
| B-7 | Ownership of Google calendars/forms, SignupGenius and MinistryForms is unverified | 🟡 Confirm | Must not depend on a personal account |
| B-8 | Three live post URLs had no route | 🟢 Resolved | Captured and routed on 2026-12-03: `/abc-2026/`, `/litter-pickup-nov-2026/`, `/the-beginning-of-the-end-worship-series/` |
| B-9 | 337 MB of sermon MP3s are served from the site | 🟡 Confirm | Netlify Free includes 100 GB/month; monitor or move audio to the podcast host |
| B-10 | Preschool facts need director sign-off | 🟡 Confirm | Tuition, hours, contact details, staff, calendar year, tour form owner |
| B-11 | Preschool imagery includes children | 🟡 Confirm | Release coverage must be confirmed before publication |
| B-12 | Draft copy with source conflicts | 🟡 Confirm | Listed under the content checklist in the handoff document |
| B-13 | Contact is mailto/tel only | 🟢 Optional | A real form needs a delivery service and spam handling |
| B-14 | No analytics or consent tooling installed | 🟢 Optional | Requires a property and a consent decision |

Our-side follow-ups: upgrade Next 16.4.2 to 16.5.0 (security advisory), add `robots.ts`/`sitemap.ts`/`metadataBase`, commit `netlify.toml`, add legacy redirects once the domain cutover is scheduled, and run the browser regression suite over the preschool routes.


## Confirmed missing public resources

- HTTP 404: https://victorylutheran.org/wp-content/uploads/2026/02/YrA-Lent-ExactlyWhatINeed-English-TitleSlide-16x9-1.jpg
  - Referenced by: https://victorylutheran.org/worship-series-exactly-what-i-need/
- HTTP 404: https://victorylutheran.org/wp-content/uploads/ssp/css/ssp-dynamic-style.css?ver=1790594131
  - Referenced by: https://victorylutheran.org/podcast/continue-to-confess-jesus-as-lord-sermon/
- HTTP 404: https://victorylutheran.org/wp-content/uploads/ssp/css/ssp-dynamic-style.css?ver=1790594133
  - Referenced by: https://victorylutheran.org/podcast/living-free-in-jesus-free-from-the-love-of-money-sermon/
- HTTP 404: https://victorylutheran.org/wp-content/uploads/ssp/css/ssp-dynamic-style.css?ver=1790594135
  - Referenced by: https://victorylutheran.org/podcast/your-suffering-is-not-for-naught-sermon/
- HTTP 404: https://victorylutheran.org/wp-content/uploads/ssp/css/ssp-dynamic-style.css?ver=1790594137
  - Referenced by: https://victorylutheran.org/podcast/living-free-in-jesus-free-from-self-will-sermon/
- HTTP 404: https://victorylutheran.org/wp-content/uploads/ssp/css/ssp-dynamic-style.css?ver=1790594139
  - Referenced by: https://victorylutheran.org/podcast/god-be-praised-you-can-see-sermon/
- HTTP 404: https://victorylutheran.org/wp-content/uploads/ssp/css/ssp-dynamic-style.css?ver=1790594141
  - Referenced by: https://victorylutheran.org/podcast/living-free-in-jesus-free-from-loneliness-sermon/
- HTTP 404: https://victorylutheran.org/wp-content/uploads/ssp/css/ssp-dynamic-style.css?ver=1790594143
  - Referenced by: https://victorylutheran.org/podcast/dont-doubt-the-lord-is-among-us-sermon/
- HTTP 404: https://victorylutheran.org/wp-content/uploads/ssp/css/ssp-dynamic-style.css?ver=1790594145
  - Referenced by: https://victorylutheran.org/podcast/living-free-in-jesus-free-from-fear/

These are 9 failed requests for 2 distinct resource paths: eight cache-key variants of a Seriously Simple Podcasting stylesheet and one missing Open Graph image for Exactly What I Need. No discovered HTML page returned an error. A JavaScript template expression was initially mistaken for a URL; the crawler now ignores template expressions, and it is not reported as a production broken link.

## Partial functionality / launch review

- **/starting-point/**: Forminator registration is server-backed. The initial public HTML exposes an empty form shell; backend field definitions, recipients, validation, spam protection and delivery cannot be recovered safely from public HTML. The baseline links to the original public form. This fallback must be replaced before repointing victorylutheran.org, or it will point back to itself. No form was submitted.
- **/worship/**: Same limitation for the Forminator connection card. Existing external Google Forms connection-card links elsewhere remain usable. The current bulletin PDF is local and downloadable; native PDF rendering replaces custom PDF.js pagination. PDF display depends on the browser; the download is always available.
- **/calendar/**: MIGRATED. Live Google Calendar retains its six public calendars and responsive month/agenda views. The original empty-event message condition is evaluated from captured event cards, avoiding contradictory content. Verify external provider availability on deployment; event cards are a snapshot.
- **/beliefs/**: Belief content and photographs are present, but the scroll-driven background transitions need manual visual review. No original script is shipped.
- **/resources/**: The source page is Under construction / Coming Soon. That state is preserved, and the inventory labels the route MANUAL REVIEW rather than inventing content.
- **Historical golf registration**: Forminator form 8155 is in a hidden source section; hidden state is preserved. Reopening registration requires backend work outside this task.
- **Time-sensitive content**: Historical festivals, studies, youth events, the current sermon series, announcement and bulletin remain as captured. Church staff should decide when to update/archive them.
- **Podcast feed continuity**: Public sermon pages and native audio/downloads work locally. The WordPress RSS feed endpoint and Castos analytics, AJAX controls, share-panel embed-code generation and subscriber backend are not replicated. Plan feed continuity before domain cutover. Apple Podcasts/Amazon/YouTube Music remain external.
- **External destination health**: URLs are preserved. No unrelated external service was crawled, no donation submitted, no signup sent, and no remote account configuration verified. Availability, embed policies and delivery require owner review.
- **Source mobile hero defect**: At 390px the production image covers only the top of a tall hero and its white heading falls into white space. The baseline keeps the same image/heading but uses mobile cover sizing for readability.
- **Visual fidelity**: Original copy, section nesting, photos, colors, typography, responsive breakpoints and visual declaration values are retained in an inert React model. Some iconography, archive cards, media controls and footer spacing differ. Source scroll-entry animations are omitted so content is visible immediately. This is a baseline, not a pixel-perfect certification.

## ShareFaith and legacy systems

- Giving goes to the original ShareFaith form: https://app.sharefaith.com/App/Form/57e696b1-79e7-4087-aa03-9db257b02218. Keep this external; payment processing and credentials are out of scope.
- ShareFaith hosting/branding uses a public footer-logo asset and mu-plugin path containing sfadmin/admin. This is a linked static stylesheet/image, not an admin endpoint. No admin UI or API was visited. Vendor branding/runtime is not included in the application.
- Elementor supplies layout, navigation, accordion, responsive visibility and animation behavior; these are React/CSS or native details/summary in the baseline. WordPress, Elementor, Forminator, Castos and PDF.js runtime scripts are not copied into the application. Their reference CSS/HTML remains only under ignored mirror/.
- Google Forms, Google Calendar, Google Maps/Apple Maps, Google Drive, YouTube, Apple Podcasts, Amazon Music, Facebook, Instagram, X share links, Zoom, SignUpGenius, WELS and Victory Preschool are documented external destinations.

## Crawl boundaries and reproducibility

- Seeds: homepage, robots.txt and the sitemap index named by robots.txt; six child indexes. Follow only discovered Victory links, document-level next/previous pagination and literal public asset references (including escaped JSON URLs). No brute force, admin access or credentials.
- Same-domain redirects are followed with an eight-hop limit. Off-domain redirects are logged and not downloaded. Requests are sequential and delayed at least 350ms by default (250ms minimum). Timeout: 30 seconds.
- URL deduplication and content-hash deduplication prevent repeated stored assets. Cached reruns reuse successful captures and retry failures. Use --refresh-pages for live discovery with cached media, or --refresh to refetch all resources.
- Feeds, trackbacks, scripts, unknown query navigation and dynamic calendar expansion are not crawled as visitor pages. JavaScript-generated links that are absent from initial HTML/sitemaps can require manual review.
- The mirror is raw source/reference material, not a functional offline WordPress installation. Application assets are local under public/assets/victory.

## Groups and Classes draft editorial review

- `/connect/`: St. Johns County Bible Study has conflicting captured schedules (first/fourth Wednesdays at 7pm versus weekly). Draft asks visitors to contact the church for times/location pending confirmation.
- Ladies of Victory and adult/kids Choir and Handbells descriptions were Lorem ipsum with placeholder images. Draft retains names and contact guidance; program copy and age eligibility need review.
- Catechism Learn More/Register destinations were `#`. Replaced by an explicitly labeled contact action; no registration workflow invented.
- Captured class times need staff confirmation before publication. Original anchors remain; tour action omitted as requested.

## Starting Point draft registration

`/starting-point/` is visually modernized but remains PARTIAL for registration. Captured Forminator module 5313 depends on WordPress AJAX. The new page retains the existing external production-page link plus Contact Us; no local form or submission backend was invented. Before replacing production on victorylutheran.org, supply an approved standalone form URL to prevent a self-link. Public source text exposes no class schedule; none was added.

## Bible Studies draft review

St. Johns scheduling conflicts across captured pages: `/study/` lists first/fourth Wednesdays at 6:30pm, `/connect/` lists 7pm and weekly in its body. Draft directs visitors to confirm with the church. Study topics, other schedules and public Zoom details are preserved from the capture and need staff confirmation before publication. Zoom meetings were not joined.

## Youth Group draft review

The captured page called an October 2025 Minute to Win It event upcoming and linked Sign Up to `#`. The draft labels it an archive and retains the event details/poster, with calendar/contact guidance for current activities. All three 2025 news articles remain linked with dates. No current event or signup destination was invented.

## Remaining site modernization review

A redesign pass once replaced the public pages with shared TSX/Tailwind layouts. That approach was retired: church pages now render the captured victorylutheran.org markup and generated reference stylesheet again, with only the homepage carousel hand-authored. The redesign is preserved in git history and on the `redesign-archive` branch. This is a presentation decision, not a verification that historical events, staff details, podcast feeds, provider forms or calendar data are current. Existing dated articles remain available as archive content. Source legal and doctrinal text is preserved, including source citations that should be reviewed by church staff (for example Matthew 29:19 in the beliefs capture). No form submissions, donations or live meeting joins were performed.

Original legacy form links still point at production and require a standalone destination before domain cutover. Placeholder `#` actions now lead to Contact Us rather than silently doing nothing. See the existing route-specific notes for incomplete integrations. The Resources page continues to say Coming Soon because no resources were provided in its captured body.
