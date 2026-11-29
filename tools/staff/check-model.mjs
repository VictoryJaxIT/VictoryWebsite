/** @edit-guide Validate untrusted imported page drafts before preview or publication. */
import assert from "node:assert/strict";
import {
  parseCopy,
  safeLink,
  safeImage,
} from "../../features/editor/lib/model.ts";
assert.equal(safeLink("javascript:alert(1)"), false);
assert.equal(safeLink("//example.com"), false);
assert.equal(safeLink("https://user:password@example.com"), false);
assert.equal(safeImage("data:image/svg+xml;base64,PHN2Zz4="), false);
assert.equal(safeLink("/calendar/"), true);
assert.equal(safeLink("mailto:office@example.com"), true);
const valid = {
  version: 1,
  pages: {
    "/": {
      edits: {},
      additions: [
        {
          id: "a",
          heading: "Announcement",
          text: "Hello",
          buttonLabel: "",
          href: "",
          tone: "white",
        },
      ],
    },
  },
};
assert.ok(parseCopy(valid));
for (const additions of [
  "bad",
  [null],
  [{ ...valid.pages["/"].additions[0], href: "javascript:alert(1)" }],
  [...valid.pages["/"].additions, ...valid.pages["/"].additions],
]) {
  assert.equal(
    parseCopy({ version: 1, pages: { "/": { edits: {}, additions } } }),
    null,
  );
}
assert.equal(
  parseCopy({
    version: 1,
    pages: {
      "/": {
        edits: {
          "main>1": {
            baseline: "x",
            src: "data:image/png;base64,YQ==",
            alt: "",
          },
        },
      },
    },
  }),
  null,
);
console.log(
  "PASS: draft schema, section shapes, duplicate IDs, unsafe links/images and photo descriptions",
);
