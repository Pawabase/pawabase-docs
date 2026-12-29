// Builds the static site into dist/ for Cloudflare: `mint export` writes a zip, which is unpacked here,
// with the local-server helpers it ships removed and a 404 page added.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { notFound } from "./404.mjs";

const ZIP = "export.zip";
const OUT = "dist";

rmSync(OUT, { recursive: true, force: true });
rmSync(ZIP, { force: true });
execFileSync("npx", ["mint", "export", "--output", ZIP], { stdio: "inherit" });

try {
  execFileSync("unzip", ["-q", ZIP, "-d", OUT], { stdio: "inherit" });
} catch {
  execFileSync("python3", ["-m", "zipfile", "-e", ZIP, OUT], { stdio: "inherit" });
}
rmSync(ZIP, { force: true });

for (const name of ["serve.js", "Start Docs.bat", "Start Docs.command", "bun.lock", "package.json", ".gitignore", ".mintignore"]) {
  rmSync(`${OUT}/${name}`, { force: true });
}

writeFileSync(`${OUT}/404.html`, notFound);
// Mintlify applies docs.json redirects itself; a static host needs them as a _redirects file.
// A source that is also a real page is left alone, so a redirect never hides it.
const exists = (path) => existsSync(`${OUT}${path}.html`) || existsSync(`${OUT}${path}/index.html`);
const exact = [];
const wildcard = [];
for (const { source, destination, permanent } of JSON.parse(readFileSync("docs.json", "utf8")).redirects ?? []) {
  const code = permanent === false ? 307 : 308;
  const base = source.replace(/\/:[A-Za-z]+\*$/, "");
  if (base !== destination && !exists(base)) {
    exact.push(`${base} ${destination} ${code}`, `${base}/ ${destination} ${code}`);
  }
  if (base !== source) wildcard.push(`${base}/* ${destination} ${code}`);
}
writeFileSync(`${OUT}/_redirects`, [...exact, ...wildcard].join("\n") + "\n");
console.log(`Static site written to ${OUT}/ with ${exact.length + wildcard.length} redirect rules`);
