# admin — staff dashboard

The staff dashboard at `/admin` lets church staff change website content without editing code or redeploying:

| Page                           | Route                 | Component                                                                         |
| ------------------------------ | --------------------- | --------------------------------------------------------------------------------- |
| Overview and recent changes    | `/admin`              | [AdminOverviewPage](pages/AdminOverviewPage/AdminOverviewPage.tsx)                |
| Homepage slideshow editor      | `/admin/homepage`     | [HomepageEditorPage](pages/HomepageEditorPage/HomepageEditorPage.tsx)             |
| Photo library                  | `/admin/photos`       | [PhotoLibraryPage](pages/PhotoLibraryPage/PhotoLibraryPage.tsx)                   |
| Announcement banner            | `/admin/announcement` | [AnnouncementEditorPage](pages/AnnouncementEditorPage/AnnouncementEditorPage.tsx) |
| Team (invite and remove staff) | `/admin/team`         | [TeamPage](pages/TeamPage/TeamPage.tsx)                                           |

## How it fits together

- **Sign-in:** Netlify Identity, invite-only. [AdminShell](components/AdminShell/AdminShell.tsx) handles sign-in, invite acceptance and password resets, then shows the sidebar. Every signed-in Identity user is staff; to require a role later, change `requireStaff` in `lib/admin/auth.ts` and the check in `netlify/functions/admin-staff.mts`.
- **Content:** editable sections (`hero`, `announcement`) are stored as JSON in Netlify Database (`db/schema.ts`, table `site_content`). Shapes live in `types/site-content.ts`, validation in `lib/site-content/normalize.ts` (shared by the browser and the server), and reads/writes in `lib/site-content/store.ts`. Saving clears the cached public pages so changes appear immediately.
- **Defaults:** until staff first publish a section, the site uses `features/home/config/hero.ts` and `config/announcement.ts`. They are also the fallback if the database can't be reached.
- **Photos:** files are stored in Netlify Blobs (store `site-media`) and details (description, size, uploader) in the `media` table. Photos are resized in the browser before upload (`lib/prepareImage.ts`) and served from `/media/<year>/<id>.<ext>` by `app/media/[...key]/route.ts` with long-lived caching. Photos used on the homepage can't be deleted.
- **APIs:** `app/api/admin/*` (Next.js route handlers) for content, photos and activity; `/api/admin/staff` is a Netlify Function because Identity admin access is only available there.
- **Deploy previews** use their own copy of the database, so edits made on a preview don't affect the live site. Deleting a photo on a preview never removes the file used by production.

Changing a table requires a migration: edit `db/schema.ts`, then run `npx drizzle-kit generate --name <change>`. Netlify applies migrations on deploy.
