/**
 * @edit-guide
 * Drizzle Kit settings. Migrations must stay in netlify/database/migrations so Netlify applies them on deploy.
 */
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema.ts",
  out: "netlify/database/migrations",
});
