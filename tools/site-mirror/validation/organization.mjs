/**
 * @edit-guide
 * Route ownership and editing-guide audit. Extend these checks when changing the
 * feature-folder conventions; do not generate or overwrite developer components here.
 */
import { readFile, readdir, access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const pages = JSON.parse(
  await readFile("content/generated/pages.json", "utf8"),
);
const failures = [];
const counts = {};
const normalize = (route) => route.replace(/\/$/, "") || "/";
const appFiles = (await readdir("app", { recursive: true })).map((file) =>
  file.replaceAll("\\", "/"),
);
const routes = new Map();
for (const file of appFiles.filter((file) => /(^|\/)page\.tsx$/.test(file))) {
  const route =
    "/" +
    file
      .split("/")
      .filter((segment) => !segment.startsWith("(") && segment !== "page.tsx")
      .join("/");
  if (routes.has(route)) failures.push("Duplicate route ownership: " + route);
  routes.set(route, file);
}
// ROUTE OWNERSHIP: every imported public page must have a real, feature-owned route.
for (const page of pages) {
  const file = routes.get(normalize(page.route));
  if (!file) {
    failures.push("Missing route: " + page.route);
    continue;
  }
  const source = await readFile("app/" + file, "utf8");
  const match = source.match(/@\/(features\/([^/]+)\/pages\/([^";]+))/);
  if (!match) {
    failures.push("Missing feature delegation: " + file);
    continue;
  }
  const [, folder, feature] = match;
  const name = path.basename(folder);
  for (const child of ["index.ts", name + ".tsx"])
    try {
      await access(folder + "/" + child);
    } catch {
      failures.push("Missing component file: " + folder + "/" + child);
    }
  counts[feature] = (counts[feature] || 0) + 1;
}
// EDIT GUIDES: code comments point to ownership; generated JSON/CSS use notices instead.
const roots = [
  "app",
  "features",
  "components",
  "config",
  "lib",
  "types",
  "styles",
  "tools",
];
const code = ["next.config.ts", "eslint.config.mjs", "postcss.config.mjs"];
for (const root of roots)
  for (const file of await readdir(root, { recursive: true })) {
    const name = root + "/" + file.replaceAll("\\", "/");
    if (/\.(tsx?|mts|mjs|css)$/.test(name) && !name.includes("/generated/"))
      code.push(name);
  }
for (const file of code) {
  const source = await readFile(file, "utf8");
  if (!source.includes("@edit-guide"))
    failures.push("Missing editing guide: " + file);
  if (
    (file.startsWith("components/") || file.startsWith("features/")) &&
    file.endsWith(".tsx") &&
    path.basename(file, ".tsx") !== path.basename(path.dirname(file))
  )
    failures.push("Component must own a matching folder: " + file);
}
const report = {
  pages: pages.length,
  routes: routes.size,
  features: counts,
  commentedCodeFiles: code.length,
  failures,
};
await mkdir("docs/migration/validation", { recursive: true });
await writeFile(
  "docs/migration/validation/organization.json",
  JSON.stringify(report, null, 2),
);
console.log(report);
if (failures.length) process.exitCode = 1;
