import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cssPath = join(root, "assets", "styles.css");
const scriptPath = join(root, "src", "main.js");
const htmlPath = join(root, "index.html");

const versionOf = (filePath) =>
  createHash("sha256").update(readFileSync(filePath)).digest("hex").slice(0, 8);

const cssVersion = versionOf(cssPath);
const scriptVersion = versionOf(scriptPath);

const stylesheetPattern =
  /(<link rel="stylesheet" href=")\.\/assets\/styles\.css(?:\?v=[a-f0-9]+)?(")/;
const scriptPattern =
  /(<script type="module" src=")\.\/src\/main\.js(?:\?v=[a-f0-9]+)?(")/;

let html = readFileSync(htmlPath, "utf8");

if (!stylesheetPattern.test(html)) {
  console.error("cache-bust-css: stylesheet link not found in index.html");
  process.exit(1);
}

if (!scriptPattern.test(html)) {
  console.error("cache-bust-css: script tag not found in index.html");
  process.exit(1);
}

html = html.replace(
  stylesheetPattern,
  `$1./assets/styles.css?v=${cssVersion}$2`,
);

html = html.replace(
  scriptPattern,
  `$1./src/main.js?v=${scriptVersion}$2`,
);

writeFileSync(htmlPath, html);
console.log(`cache-bust-css: set stylesheet version to ${cssVersion}`);
console.log(`cache-bust-css: set script version to ${scriptVersion}`);
