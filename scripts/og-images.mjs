// Generates the 1200×630 share images in public/og from the content files.
// Run with: node scripts/og-images.mjs  (needs the sharp devDependency)
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const { work } = await import("../content/work.ts");
const { services } = await import("../content/services.ts");

const W = 1200, H = 630;
const C = { deep: "#0A3B2A", em: "#0E5138", lit: "#146848", mint: "#8EE3B1", hams: "#0F1311", ink: "#0C110E", paper: "#F6F5F0", paper2: "#ECEAE2", bone: "#F4F3EC", gold: "#D4B062" };
const chapterBg = { "c-deep": [C.deep, C.bone, C.mint], "c-em": [C.em, C.bone, C.mint], "c-ink": [C.ink, C.bone, C.mint], "c-paper": [C.paper, C.ink, C.em], "c-paper2": [C.paper2, C.ink, C.em] };
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const font = `font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800"`;

function wrap(text, max) {
  const out = []; let line = "";
  for (const w of text.split(" ")) {
    if ((line + " " + w).trim().length > max && line) { out.push(line); line = w; } else line = (line + " " + w).trim();
  }
  if (line) out.push(line);
  return out;
}

function card({ bg, fg, accent, lines, size = 112, sub, x = 72, maxW = 1056 }) {
  const lh = size * 0.95;
  const top = 160 + (3 - lines.length) * lh * 0.4;
  const t = lines.map((l, i) => `<text x="${x}" y="${top + i * lh}" ${font} font-size="${size}" letter-spacing="-${size * 0.04}" fill="${i === 0 ? accent : fg}">${esc(l)}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${bg}"/>
  ${t}
  <rect x="${x}" y="${H - 104}" width="${maxW}" height="2" fill="${fg}" opacity=".18"/>
  <circle cx="${x + 9}" cy="${H - 60}" r="9" fill="${C.gold}"/>
  <text x="${x + 30}" y="${H - 50}" ${font} font-size="30" letter-spacing="-1" fill="${fg}">WUSLA</text>
  <text x="${x + 150}" y="${H - 50}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" fill="${fg}" opacity=".75">${esc(sub)}</text></svg>`;
}

await mkdir("public/og", { recursive: true });
const out = (name, input) => input.png({ compressionLevel: 9 }).toFile(`public/og/${name}.png`).then(() => console.log("og/" + name));

await out("default", sharp(Buffer.from(card({ bg: C.deep, fg: C.bone, accent: C.mint, lines: ["Made to", "be used."], size: 168, sub: "Software studio in Kerala, India" }))));

// Hams: dark ground, the real app icon, the tagline.
const icon = await sharp("public/assets/hams-icon.png").resize(150, 150).toBuffer();
await out("hams", sharp(Buffer.from(card({ bg: C.hams, fg: C.bone, accent: C.mint, lines: ["You talk.", "Hams types."], size: 132, sub: "Hams · Free voice typing for Mac and Android" })))
  .composite([{ input: icon, left: W - 72 - 150, top: 72 }]));

// Home: the launch.
// Run again on launch day: the chip reads "Out now" once isLaunched() is true. `npm run build` doesn't run this script.
const { launch, isLaunched } = await import("../content/products.ts");
const chip = isLaunched() ? `Out now · ${launch.what}` : `Launching ${launch.short} · ${launch.what}`;
const launchCard = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${C.hams}"/>
  <rect x="72" y="72" width="${chip.length * 12.4 + 64}" height="48" fill="${C.mint}" opacity=".14"/>
  <circle cx="96" cy="96" r="8" fill="${C.mint}"/>
  <text x="116" y="105" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="500" font-size="24" fill="${C.mint}">${esc(chip)}</text>
  <text x="72" y="280" ${font} font-size="140" letter-spacing="-6" fill="${C.mint}">You talk.</text>
  <text x="72" y="410" ${font} font-size="140" letter-spacing="-6" fill="${C.bone}">Hams types.</text>
  <rect x="72" y="${H - 104}" width="1056" height="2" fill="${C.bone}" opacity=".18"/>
  <circle cx="81" cy="${H - 60}" r="9" fill="${C.gold}"/>
  <text x="102" y="${H - 50}" ${font} font-size="30" letter-spacing="-1" fill="${C.bone}">WUSLA</text>
  <text x="222" y="${H - 50}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" fill="${C.bone}" opacity=".75">Free voice typing · hams.wusla.co</text></svg>`;
await out("launch", sharp(Buffer.from(launchCard)).composite([{ input: icon, left: W - 72 - 150, top: 220 }]));

for (const s of services) {
  const [bg, fg, accent] = chapterBg[s.chapter];
  await out(`service-${s.slug}`, sharp(Buffer.from(card({ bg, fg, accent, lines: wrap(s.h1, 22), size: 96, sub: `${s.name} · Kerala, India` }))));
}

// Case studies: the real screenshot in a browser frame on paper.
for (const w of work.filter(w => w.image)) {
  const shot = await sharp(`public${w.image}`).resize(560, 389, { fit: "cover", position: "top" }).toBuffer();
  const host = w.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const frame = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${C.paper}"/>
  <rect x="568" y="96" width="560" height="38" fill="${C.paper2}"/><circle cx="588" cy="115" r="6" fill="#c9c6bb"/><circle cx="606" cy="115" r="6" fill="#c9c6bb"/><circle cx="624" cy="115" r="6" fill="#c9c6bb"/>
  <rect x="646" y="104" width="466" height="22" fill="#fff"/><text x="656" y="121" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="15" fill="${C.ink}">${esc(host)}</text>
  ${wrap(w.name, 11).map((l, i) => `<text x="72" y="${190 + i * 84}" ${font} font-size="88" letter-spacing="-3.5" fill="${i === 0 ? C.em : C.ink}">${esc(l)}</text>`).join("")}
  <text x="72" y="${H - 168}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" fill="${C.ink}" opacity=".75">${esc(w.category.replace(" · ", ", "))}</text>
  <circle cx="81" cy="${H - 60}" r="9" fill="${C.gold}"/><text x="102" y="${H - 50}" ${font} font-size="30" letter-spacing="-1" fill="${C.ink}">WUSLA</text>
  <text x="222" y="${H - 50}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" fill="${C.ink}" opacity=".75">Case study</text></svg>`;
  await out(`work-${w.slug}`, sharp(Buffer.from(frame)).composite([{ input: shot, left: 568, top: 134 }]));
}
