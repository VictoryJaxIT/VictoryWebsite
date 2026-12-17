/**
 * @edit-guide
 * Shared Drizzle client for Netlify Database. Tables live in ./schema.ts.
 * The client is created on first use so pages can still build when no database is reachable.
 */
import { drizzle } from "drizzle-orm/netlify-db";
import * as schema from "./schema";

const createDb = () => drizzle({ schema });
let client: ReturnType<typeof createDb> | undefined;

export function getDb() {
  client ??= createDb();
  return client;
}

export { schema };
