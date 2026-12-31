/**
 * Builds every brand image that has to be a PNG or ICO, from the kolam in
 * src/components/layout/logo-art.ts and the colours in globals.css.
 *
 *   node scripts/build-brand-icons.mjs
 *
 * Only needs re-running if the logo or its colours change. Needs the browser
 * from `npx playwright install chromium`. Run with Node 24, which reads .ts.
 */
import { readFileSync, writeFileSync } from "node:fs";

import { chromium } from "@playwright/test";

import {
  KOLAM_DOTS,
  KOLAM_LINE,
  WORDMARK,
} from "../src/components/layout/logo-art.ts";

const css = readFileSync("src/app/globals.css", "utf8");
const colour = (name) => css.match(new RegExp(`--${name}: (#\\w{6})`))[1];
const [WHITE, INK, BLUE] = ["white", "ink", "thread-blue"].map(colour);

const kolam = (line, dots, width = 7, dot = 4) =>
  `<path d="${KOLAM_LINE}" fill="none" stroke="${line}" stroke-width="${width}"/>` +
  KOLAM_DOTS.map(
    ([x, y]) => `<circle cx="${x}" cy="${y}" r="${dot}" fill="${dots}"/>`,
  ).join("");

/** White kolam on a blue tile. `fill` is how much of the tile it covers. */
const tile = (fill, corner, ...art) => {
  const side = 100 / fill;
  const at = (100 - side) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${at} ${at} ${side} ${side}"><rect x="${at}" y="${at}" width="${side}" height="${side}" rx="${side * corner}" fill="${BLUE}"/>${kolam(WHITE, WHITE, ...art)}</svg>`;
};

const browser = await chromium.launch();
const page = await browser.newPage();
async function render(svg, width, height = width) {
  await page.setViewportSize({ width, height });
  await page.setContent(
    `<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`,
  );
  return page.screenshot({ omitBackground: true });
}

// The dots close up below about 32px, so the tab sizes are the line alone.
const tab = tile(0.86, 0.2, 9, 0);
// Phones crop these to their own shape, so: square corners, and well inside
// the 80% circle that survives any crop.
const app = tile(0.62, 0);

writeFileSync("src/app/icon.png", await render(tile(0.8, 0.2), 512));
writeFileSync("src/app/apple-icon.png", await render(app, 180));
writeFileSync("public/brand/icon-192.png", await render(app, 192));
writeFileSync("public/brand/icon-512.png", await render(app, 512));
writeFileSync(
  "public/brand/logo.png",
  await render(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15 -15 130 130"><rect x="-15" y="-15" width="130" height="130" fill="${WHITE}"/>${kolam(INK, BLUE)}</svg>`,
    512,
  ),
);

// The share image is a photograph of the page with the logo laid over it.
const card = readFileSync("public/og/default.png").toString("base64");
writeFileSync(
  "public/og/default.png",
  await render(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><image href="data:image/png;base64,${card}" width="1200" height="630"/><rect x="56" y="44" width="260" height="84" fill="${WHITE}"/><g transform="translate(64 54) scale(.62)">${kolam(INK, BLUE)}</g><path transform="translate(140 94.5) scale(.42)" fill="${INK}" d="${WORDMARK}"/></svg>`,
    1200,
    630,
  ),
);

// An .ico is a small index followed by ordinary PNGs.
const sizes = [16, 32, 48];
const pngs = [];
for (const size of sizes) pngs.push(await render(tab, size));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((size, i) => {
  const at = 6 + 16 * i;
  head[at] = size;
  head[at + 1] = size;
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(pngs[i].length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += pngs[i].length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...pngs]));

await browser.close();
