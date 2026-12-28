// Draws the pictures and icons of the docs into images/art and icons, each in a light and a dark version.
//   node scripts/art/make.mjs [folder of pawabase-website]
// The blocks, the colours and the icons come from the website, so the two can never look different. Needs that repository beside this one,
// with its packages installed.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url)), docs = resolve(here, "../.."), site = resolve(process.argv[2] ?? `${docs}/../pawabase-website`);
const need = createRequire(`${site}/package.json`);
const load = (name) => import(pathToFileURL(need.resolve(name)));
const vite = await (await import(pathToFileURL(resolve(dirname(need.resolve("vite/package.json")), "dist/node/index.js")))).createServer({
  // our scenes live outside the website, and must draw with the website's copy of React
  plugins: [{ name: "one-react", enforce: "pre", resolveId: (id) => (/^(react|react-dom|iconsax-react)(\/|$)/.test(id) ? { id: pathToFileURL(need.resolve(id)).href, external: true } : null) }],
  root: site, configFile: false, logLevel: "error", appType: "custom", server: { middlewareMode: true, fs: { strict: false }, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true },
  resolve: { alias: { "@": `${site}/src` } }, esbuild: { jsx: "automatic" },
});
const { renderToStaticMarkup } = (await load("react-dom/server")).default, { createElement } = (await load("react")).default;
const from = (file) => vite.ssrLoadModule(file);
const [{ ART_DARK, ART_LIGHT }, own, bento, outcome] = [await from(`${site}/src/components/dev/artColours.ts`), await from(`${here}/scenes.tsx`), await from(`${site}/src/components/dev/BentoArt.tsx`), await from(`${site}/src/components/dev/OutcomeArt.tsx`)];

const face = process.env.ART_FONT ? `@font-face{font-family:Timeless;src:url(data:font/woff2;base64,${readFileSync(process.env.ART_FONT).toString("base64")})}` : "";
const style = `<style>${face}text{font-family:Timeless,"Helvetica Neue",Helvetica,Arial,sans-serif}.bn-back{transform:translateY(-22px)}.bn-ring,.bn-scan,.bn-hop{opacity:0}</style>`;
const scenes = { request: own.RequestPath, rules: own.OwnRows, "sign-in": own.WaysIn, webhooks: own.BothWays, agents: own.AskFirst, teams: own.Teams, schedule: own.EveryMonday, mail: own.Letters, server: own.YourServer,
  database: bento.ArtData, functions: bento.ArtWork, files: bento.ArtFiles, realtime: bento.ArtLive, stack: outcome.ArtLayers, retries: outcome.ArtTries, versions: outcome.ArtVersions, found: outcome.ArtFound };
mkdirSync(`${docs}/images/art`, { recursive: true });
for (const [name, Scene] of Object.entries(scenes)) for (const [look, colours] of [["light", ART_LIGHT], ["dark", ART_DARK]]) {
  let svg = renderToStaticMarkup(createElement(Scene)).replace(/var\((--[\w-]+)\)/g, (all, key) => colours[key] ?? all);
  svg = svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/^(<svg[^>]*>)/, `$1${style}`).replace(/ (preserveAspectRatio)="xMidYMid slice"/, "");
  if (/var\(/.test(svg)) console.log(name, look, "still has", svg.match(/var\([^)]*\)/)[0]);
  writeFileSync(`${docs}/images/art/${name}-${look}.svg`, svg);
}

const iconsax = (await load("iconsax-react")).default;
const ICONS = { start: "Flash", concepts: "Hierarchy", studio: "Category", apps: "Mobile", rules: "ShieldTick", "sign-in": "User", files: "Folder2", functions: "Code1", realtime: "Radar2", webhooks: "Routing2", mail: "Sms",
  monitor: "Chart2", agents: "MagicStar", server: "Driver", cloud: "Cloud", reference: "Book1", guides: "Map1", settings: "Setting4", keys: "Key", table: "Grid2", search: "SearchNormal1", sql: "Command", teams: "People", schedule: "Calendar1", queue: "Timer1", import: "ArrangeHorizontal", check: "TickCircle", price: "Receipt21" };
mkdirSync(`${docs}/icons`, { recursive: true });
for (const [name, key] of Object.entries(ICONS)) {
  const Icon = iconsax[key];
  if (!Icon) { console.log("no icon", key); continue; }
  writeFileSync(`${docs}/icons/${name}.svg`, renderToStaticMarkup(createElement(Icon, { variant: "TwoTone", color: "currentColor", size: 24 })));
}
await vite.close();
console.log("drawn");
