// The 404 page: "404" built from isometric blocks, drawn straight on the page. One block of the 0 has
// come loose; the dashed outline is where it belongs.
const W = 34, H = 19.6, D = 40; // half width and half height of a cube's top, and its side height
const glyphs = {
  4: ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  0: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
};
const loose = { x: 10, z: 4 }; // the right side of the 0

// x runs along the word, z upwards; the wall of blocks faces left and front.
const point = (x, y, z) => [(x - y) * W, (x + y) * H - z * D];
const face = (cls, pts) => `<path class="${cls}" d="M${pts.map((p) => point(...p).map((n) => n.toFixed(1)).join(" ")).join("L")}Z"/>`;
const cube = (x, y, z) =>
  face("l", [[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]]) +
  face("r", [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]]) +
  face("t", [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]]);

const cells = [..."404"].flatMap((c, i) =>
  glyphs[c].flatMap((row, r) => [...row].flatMap((v, col) => (v === "#" ? [{ x: i * 6 + col, z: 6 - r }] : []))),
);
// Back to front: further along the word is nearer, and lower blocks are drawn first.
cells.sort((a, b) => a.x - b.x || a.z - b.z);
const blocks = cells
  .map(({ x, z }, i) => {
    const out = x === loose.x && z === loose.z;
    const block = out ? `<g class="loose">${cube(x, 2.6, z)}</g>` : cube(x, 0, z);
    return `<g class="b" style="animation-delay:${i * 18}ms">${block}</g>`;
  })
  .join("");
const gap = `<g class="gap">${cube(loose.x, 0, loose.z)}</g>`;

// The floor the word stands on: faint lines that fade out before they reach any edge.
let floor = "";
for (let x = -3; x <= 20; x++) floor += `M${point(x, -4, 0).join(" ")}L${point(x, 6, 0).join(" ")}`;
for (let y = -4; y <= 6; y++) floor += `M${point(-3, y, 0).join(" ")}L${point(20, y, 0).join(" ")}`;

const [x0, x1, y0, y1] = [-260, 760, -250, 450];

export const notFound = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found | Pawabase docs</title><meta name="robots" content="noindex"><link rel="icon" href="/favicon.svg">
<style>
:root{--page:#fff;--ink:#16181d;--soft:#626873;--line:#e3e5ea;--t:#eff2fa;--l:#c9d3f0;--r:#9fb0e4;--edge:#3f5bb5}
@media(prefers-color-scheme:dark){:root{--page:#08090a;--ink:#ededef;--soft:#979ca4;--line:#202225;--t:#252c45;--l:#171c2e;--r:#10131f;--edge:#a5c0ff}}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--page);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;text-align:center;overflow-x:hidden}
svg{width:min(860px,100%);height:auto;overflow:visible}
path{stroke:var(--edge);stroke-width:1;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.t{fill:var(--t)}.l{fill:var(--l)}.r{fill:var(--r)}
.floor{fill:none;stroke:var(--line)}
.gap path{fill:none;stroke-dasharray:3 4}
.b{animation:drop .6s cubic-bezier(.2,.8,.2,1) both}
@keyframes drop{from{opacity:0;transform:translateY(-60px)}}
@media(prefers-reduced-motion:reduce){.b{animation:none}}
h1{font-size:28px;font-weight:350;letter-spacing:-.03em;margin:0 24px}
p{color:var(--soft);margin:8px 24px 22px}
nav{display:flex;gap:22px;flex-wrap:wrap;justify-content:center;margin-bottom:32px}
a{color:var(--ink);text-decoration:none;border-bottom:1px solid var(--soft)}a:hover{border-color:var(--ink)}
</style></head><body>
<svg viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" role="img" aria-label="404 built from blocks, with one block out of place">
<defs><radialGradient id="f"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
<mask id="m" maskUnits="userSpaceOnUse" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"><ellipse cx="260" cy="150" rx="520" ry="300" fill="url(#f)"/></mask></defs>
<g mask="url(#m)"><path class="floor" d="${floor}"/></g>${gap}${blocks}</svg>
<h1>This page is not here</h1>
<p>It may have moved, or the address has a typo.</p>
<nav><a href="/">Docs home</a><a href="/quickstart/react">Quick start</a><a href="/cli/overview">CLI</a></nav>
</body></html>
`;
