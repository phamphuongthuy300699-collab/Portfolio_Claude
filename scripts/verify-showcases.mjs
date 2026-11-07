import fs from "node:fs";
// Vercel preview deployments built from the public repository do not have the
// owner-only packages. Let them build so design branches can be reviewed;
// production and local builds stay strict.
const preview = process.env.VERCEL_ENV === "preview";
const missing = ["crm", "rehab", "lessons", "menu"].filter(
  (id) =>
    !fs.existsSync(
      new URL("../public/showcase/" + id + "/index.html", import.meta.url),
    ),
);
if (missing.length && !preview)
  throw new Error(
    "Missing showcase " +
      missing.join(", ") +
      ". Restore the owner-only presentation artifacts; see docs/design/implementation.md.",
  );
if (missing.length)
  console.warn(
    "Preview build without owner-only showcases: " +
      missing.join(", ") +
      ". These applications will not open in this preview.",
  );
else console.log("Four presentation packages present.");
