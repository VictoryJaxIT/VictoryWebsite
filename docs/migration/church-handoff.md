# Launch handoff: what we need from Victory

Prepared December 3, 2026. This is the church-facing list: the decisions, access and
approvals only Victory can supply, and the blockers they unblock. Technical work on our
side is tracked separately in `issues.md`.

**Status legend**

- 🔴 **Blocking** — the domain cannot be switched until this is resolved.
- 🟡 **Confirm** — the site can launch, but content or ownership needs a named person.
- 🟢 **No action** — already handled or optional.

**Where things stand today**

- The new site is built and deployed to the development app. 61 pages, including a
  rebuilt Victory Preschool section (12 pages) that replaces the old external link.
- The current public site at victorylutheran.org is untouched. Nothing changes publicly
  until the domain is moved.
- Both Netlify apps are behind a login, so the public cannot reach the draft.

---

## The one decision that gates everything: the domain

Current setup, as observed December 3:

| Record          | Current value                                                      |
| --------------- | ------------------------------------------------------------------ |
| Nameservers     | `sfname1.sharefaithwebsites.net`, `sfname2.sharefaithwebsites.net` |
| Website address | `34.136.210.169` (ShareFaith hosting)                              |
| Church email    | `smtp.google.com` — Google Workspace                               |

The domain's DNS is delegated to **ShareFaith**, and the church's email runs on Google
through those same records. That makes this the highest-risk item in the whole project:
if ShareFaith hosting is cancelled before DNS is moved, the website and church email can
both stop working.

**What we need**

1. Registrar access, or a person who can approve and perform the nameserver change.
2. A copy of every current DNS record — MX, SPF, DKIM, DMARC, verification TXT — captured
   **before** anything changes. We can read the public records, but only the DNS panel
   shows everything.
3. Confirmation that Google Workspace admin access is available on cutover night.
4. Approval of a cutover window. Recommendation: a weekday evening, 30–60 minutes, with
   the office informed that email may be briefly delayed.

**How we de-risk it**: lower the DNS TTL 24 hours ahead, move nameservers to a zone the
church controls, recreate the Google mail records first and verify mail flow, then point
the website. Keep the ShareFaith hosting paid for 30 days as a rollback.

---

## Blocker register

| ID   | Blocker                                                                    | Status               | Who unblocks                | What is needed                                                                                                                               |
| ---- | -------------------------------------------------------------------------- | -------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| B-1  | Domain and DNS are controlled by ShareFaith                                | 🔴                   | Church + us                 | Registrar or nameserver access, full DNS export, cutover approval                                                                            |
| B-2  | Starting Point registration links back to the old site                     | 🔴                   | Church office               | A standalone form URL (Google Form is fine) with delivery tested to a real inbox                                                             |
| B-3  | Worship connection card is the old Forminator form                         | 🔴                   | Church office               | Same as B-2, or confirmation the card can live on a standalone page                                                                          |
| B-4  | Sermon podcast feed continuity                                             | 🔴                   | Whoever manages the podcast | The subscribed RSS feed URL and Castos/ShareFaith access; preserve the feed address and Apple Podcasts listing (id 1884065561)               |
| B-5  | Giving form lives on ShareFaith                                            | 🔴                   | Treasurer / office          | Written confirmation the giving form keeps working if hosting is cancelled, or a replacement giving link                                     |
| B-6  | Staff cannot edit the site                                                 | 🔴 for staff editing | Leadership                  | Netlify Free allows one member seat. A paid plan or an agreed alternative (see "Staff editing" below)                                        |
| B-7  | Google calendars, forms and MinistryForms may be tied to personal accounts | 🟡                   | Office admin                | Confirm the six calendars, the Google Forms, SignupGenius and the preschool tour form are church-owned and will outlive staff changes        |
| B-8  | Three live post URLs have no page                                          | 🟡                   | Communications              | Decide restore, redirect to a related page, or retire: `/abc-2026/`, `/litter-pickup-nov-2026/`, `/the-beginning-of-the-end-worship-series/` |
| B-9  | 337 MB of sermon audio sits inside the site                                | 🟡                   | Leadership                  | Decide keep as-is, or serve audio from the podcast host. Netlify Free includes 100 GB/month; a busy month could exceed it                    |
| B-10 | Preschool details need the director's sign-off                             | 🟡                   | Preschool director          | Tuition, hours, phone, email, staff list, calendar year, tour-form ownership                                                                 |
| B-11 | Preschool photos show children                                             | 🟡                   | Preschool director          | Confirm photo releases cover website use for the images carried over from the old preschool site                                             |
| B-12 | Draft copy with open questions                                             | 🟡                   | Staff named per item        | See the content checklist below                                                                                                              |
| B-13 | Contact is email-only (`mailto:`)                                          | 🟢                   | Optional                    | A real contact form needs an email delivery service; say the word and we scope it                                                            |
| B-14 | No analytics installed                                                     | 🟢                   | Optional                    | If numbers are wanted, a Google Analytics property is needed and a consent notice may apply                                                  |

### Our-side blockers (no church input needed)

| ID  | Item                                                                                  | Status    |
| --- | ------------------------------------------------------------------------------------- | --------- |
| O-1 | Next.js 16.4.2 has a published security advisory; upgrade to 16.5.0 and re-run checks | Open      |
| O-2 | `robots.txt` and `sitemap.xml` are not generated yet                                  | Open      |
| O-3 | Build settings currently exist only in the Netlify UI; add `netlify.toml` to the repo | Open      |
| O-4 | Redirects for the three retired posts (waits on B-8)                                  | Waiting   |
| O-5 | Full browser regression run on the 12 new preschool pages                             | Open      |
| O-6 | Preschool tour form embeds a live MinistryForms endpoint owned by the preschool       | Monitored |

---

## Staff editing

The original goal was for staff to update content without a developer. Right now that is
the least-finished part of the project, for two reasons:

1. **Seats.** Netlify Free includes a single member seat, which is already used. Letting
   office staff publish requires a paid plan (roughly $19 per person per month) or a
   different approach.
2. **No real storage yet.** The pilot editor that exists stores changes in the staff
   member's own browser. It proves the interface, not the workflow — edits are not visible
   to visitors and are lost on another device.

**Decision needed**: pick one direction.

- **A. Pay for Netlify seats** — smallest change, staff edit in the browser, but each
  editor costs a seat and the pilot still needs real storage.
- **B. Add a small content system** (a hosted CMS or a lightweight database) — staff get
  proper accounts and history; more setup and a monthly cost.
- **C. Keep edits with the web team** — no new cost, but every bulletin or event change
  still goes through us.

Our recommendation: **B**, scoped to the handful of things that actually change weekly
(announcements, bulletins, calendar notes, preschool newsletter). It is the only option
that gives staff control without paying per seat for the whole site.

---

## Content checklist

These are places where the old site was contradictory, empty or out of date. Someone at
Victory needs to rule on each. Nothing here blocks the build — it blocks final polish.

| Page                      | Question                                                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/connect/` and `/study/` | St. Johns Bible study is listed as first/fourth Wednesday at 6:30 p.m. on one page and 7:00 p.m. weekly on another. Which is right?                                 |
| `/connect/`               | Ladies of Victory and Choir/Handbells descriptions were placeholder "Lorem ipsum" text on the old site. Supply real descriptions and age ranges, or we remove them. |
| `/connect/`               | Catechism "Learn More/Register" pointed nowhere. It now says "contact us" — confirm that is acceptable.                                                             |
| `/beliefs/`               | The old page cites "Matthew 29:19". Matthew has 28 chapters; this is almost certainly 28:19. Confirm the correction.                                                |
| `/calendar/`              | Six Google calendars are embedded. Confirm all six are still in use and public.                                                                                     |
| `/resources/`             | The old page says "Coming Soon". Is there content for it, or should it stay hidden?                                                                                 |
| Podcast pages             | Testimonials page on the old preschool site was empty, so we link to Facebook reviews instead. Fine?                                                                |
| Historical events         | VBS 2026, golf tournament, trunk-or-treat, Easter egg hunt and similar are shown as archive. Confirm the archive policy.                                            |
| Preschool                 | Zip is 32224 (one old page said 32232). Tuition starts at $90/week; VPK is free; extended care is capped at $50/day. Confirm all figures.                           |
| Preschool                 | The 2025–26 calendar image is posted. Replace it when the 2026–27 calendar exists.                                                                                  |
| Preschool                 | Tour requests go to the existing MinistryForms form. Confirm the preschool still owns that account and receives those emails.                                       |

---

## Suggested next steps

1. **A 45-minute review** with pastor, preschool director and office administrator. Bring
   this document. Goal: sign off the content checklist and name one decision owner.
2. **Access handoff** for registrar/DNS, Google Workspace admin, podcast hosting,
   ShareFaith and Netlify. Use a shared password manager — not email or text.
3. **Pick a cutover date** and a rollback window. We do the technical move; the church
   confirms email is flowing afterward.

## What does not block launch

Worth saying plainly, so nobody waits on it:

- The preschool section is finished and mirrors the old site's content.
- Sermons, bulletins and the calendar already work on the new site.
- Giving can stay on ShareFaith indefinitely if the account is kept.
- Analytics and a contact form are optional additions, not prerequisites.
