# Baseline validation

After the live mirror audit, lint and build passed again. All 47 URLs are explicit static routes grouped under their owning feature, including the newly captured author archive page 2. Browser navigation and all-page checks were repeated against port 3004. See [mirror-audit.md](mirror-audit.md) for discovery scope and newly captured assets.

Validated on 2026-09-28 on the existing `main` branch with Node 24.18, Next.js 16.3.6 and Microsoft Edge through Playwright. The optimized production build was served at `http://127.0.0.1:3004`.

| Check                   | Result                                                                                             |
| ----------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run lint`          | PASS, no ESLint errors or warnings                                                                 |
| `npm run build`         | PASS, compilation, TypeScript and static generation complete                                       |
| `npm run check:content` | PASS, 47 routes, 120 referenced local resources and 27 internal link targets checked               |
| `npm run check:browser` | PASS, all 47 inventoried routes return 200; unknown route returns 404                              |
| `npm run check:pages`   | PASS, 47 pages render; no empty pages, hydration errors or horizontal overflow at 1440px and 390px |
| Homepage images         | All image elements loaded successfully                                                             |
| Desktop navigation      | About → Our Staff works                                                                            |
| Mobile navigation       | Open/close, Escape, Next Steps and nested Bible Studies link work                                  |
| External links          | Giving and preschool destinations remain external                                                  |
| Browser errors          | No application page errors or hydration errors observed                                            |

All-page rendering and desktop/mobile width measurements are recorded in [pages.json](validation/pages.json). Route results are in [routes.json](validation/routes.json). View the [desktop homepage](validation/home-desktop.png), [mobile homepage](validation/home-mobile.png), and [browser error log](validation/browser-errors.json).

Organization checks also pass: 47 route-to-feature mappings and 203 hand-authored code files with editing guides. Run `npm run check:organization` to repeat them.

## Repeat checks

Start the application in one terminal, then run these in another:

```powershell
$env:SITE_URL = 'http://127.0.0.1:3000'
npm run check:content
npm run check:browser
npm run check:pages
```

The browser checks require installed Microsoft Edge. They read pages and operate navigation; they never submit forms or donations. Validation artifacts are overwritten on each run.

## Scope and limits

This is functional baseline validation, not a pixel-perfect certification or a third-party service audit. Production reference screenshots remain in ignored `mirror/screenshots/`. Original public content, imagery, section order and visual values are retained, with documented differences in native media/PDF controls, icons, scroll effects and some spacing. Mobile adaptations keep the hero readable, allow worship buttons and study rows to wrap, and stack the preschool contact card on narrow screens.

The legacy Forminator forms cannot function independently after domain cutover without replacement handling. External calendars, giving, registration providers, podcast subscriptions and email delivery require owner verification. See [issues.md](issues.md) before deployment. No authentication, database, CMS or admin system was introduced. The baseline is intended for version control; deployment to the live domain is a separate step.
