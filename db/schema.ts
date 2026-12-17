/**
 * @edit-guide
 * Netlify Database tables for the staff dashboard. After changing a table, run
 * `npx drizzle-kit generate --name <change>` so a migration is created in
 * netlify/database/migrations/. Content shapes live in lib/site-content/.
 */
import {
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/** Photos uploaded by staff. The file itself lives in Netlify Blobs under `blobKey`. */
export const media = pgTable("media", {
  id: serial().primaryKey(),
  blobKey: text("blob_key").notNull().unique(),
  filename: text().notNull(),
  altText: text("alt_text").notNull().default(""),
  contentType: text("content_type").notNull(),
  width: integer(),
  height: integer(),
  sizeBytes: integer("size_bytes").notNull(),
  uploadedBy: text("uploaded_by"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** Editable site sections such as the homepage slideshow and announcement banner, keyed by section. */
export const siteContent = pgTable("site_content", {
  key: text().primaryKey(),
  data: jsonb().notNull(),
  updatedBy: text("updated_by"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** A short history of staff changes shown on the dashboard. */
export const activityLog = pgTable("activity_log", {
  id: serial().primaryKey(),
  actor: text().notNull(),
  action: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
