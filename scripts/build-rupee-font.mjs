/**
 * Builds src/fonts/rupee-*.ttf: the ₹ sign from Anek Latin, on its own.
 *
 * Google serves ₹ in the `latin-ext` slice, so one character on a page costs an
 * 82 KB download (plus 15 KB for the mono slice) on every first visit. These
 * three files carry the same glyph in the styles the site uses, about 1 KB each.
 *
 *   npm run build && node scripts/build-rupee-font.mjs
 *
 * Only needs re-running if the typeface changes. Reads the font `next build`
 * already fetched, using the font reader that ships inside Next.
 * Anek Latin is licensed under the SIL OFL 1.1; see src/fonts/OFL.txt.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const {
  default: create,
} = require("next/dist/compiled/@next/font/dist/fontkit");

const RUPEE = 0x20b9;
const MEDIA = ".next/static/media/";
const STYLES = [
  { file: "rupee-regular", wght: 400, wdth: 100 },
  { file: "rupee-bold", wght: 600, wdth: 100 },
  { file: "rupee-narrow", wght: 600, wdth: 78 },
];

const slice = readdirSync(MEDIA)
  .filter((f) => f.endsWith(".woff2"))
  .map((f) => readFileSync(MEDIA + f))
  .find((bytes) => {
    const f = create(bytes);
    return f.familyName.startsWith("Anek") && f.hasGlyphForCodePoint(RUPEE);
  });
if (!slice) throw new Error("No Anek Latin slice with ₹; run a build first.");
const source = create(slice);

const u16 = (...v) => Buffer.from(v.flatMap((n) => [(n >> 8) & 255, n & 255]));
const u32 = (...v) => Buffer.concat(v.map((n) => u16(n >>> 16, n & 0xffff)));
const pad = (b) => Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4)]);

/**
 * The glyph's points at one weight and width. The reader skips variation data
 * for WOFF2 files, so its variation step is applied here by hand.
 */
function outline({ wght, wdth }) {
  const glyph = source.glyphForCodePoint(RUPEE);
  const font = create(slice);
  const axes = { wght, wdth };
  font.variationCoords = font.fvar.axis.map((a) => axes[a.axisTag.trim()]);
  const raw = glyph._decode().points.map((p) => p.copy());
  const Point = raw[0].constructor;
  // Two of the four trailing "phantom" points carry the advance width.
  const phantom = [0, glyph.advanceWidth, 0, 0].map(
    (x) => new Point(false, true, x, 0),
  );
  const points = [...raw, ...phantom];
  font._variationProcessor.transformPoints(glyph.id, points);
  const shapes = [[]];
  for (const p of points.slice(0, raw.length)) {
    shapes
      .at(-1)
      .push({ x: Math.round(p.x), y: Math.round(p.y), on: +p.onCurve });
    if (p.endContour) shapes.push([]);
  }
  const advance = Math.round(points.at(-3).x - points.at(-4).x);
  return { advance, shapes: shapes.filter((c) => c.length > 0) };
}

function build({ file, wght, wdth }) {
  const { shapes, advance } = outline({ wght, wdth });
  const pts = shapes.flat();
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const box = [
    Math.min(...xs),
    Math.min(...ys),
    Math.max(...xs),
    Math.max(...ys),
  ];
  let end = -1;
  const deltas = (k) => pts.map((p, i) => p[k] - (i ? pts[i - 1][k] : 0));
  const glyf = pad(
    Buffer.concat([
      u16(shapes.length, ...box),
      u16(...shapes.map((s) => (end += s.length))),
      u16(0),
      Buffer.from(pts.map((p) => p.on)),
      u16(...deltas("x")),
      u16(...deltas("y")),
    ]),
  );

  const { ascent, descent, unitsPerEm } = source;
  const names = [
    [0, source.copyright],
    [1, "Orgofin Rupee"],
    [2, "Regular"],
    [4, `Orgofin Rupee ${file}`],
    [6, `Orgofin-${file}`],
    [13, "SIL Open Font License, Version 1.1"],
  ].map(([id, s]) => [id, Buffer.from(s, "utf16le").swap16()]);
  let at = 0;
  const name = Buffer.concat([
    u16(0, names.length, 6 + 12 * names.length),
    ...names.map(([id, s]) => {
      const row = u16(3, 1, 0x409, id, s.length, at);
      at += s.length;
      return row;
    }),
    ...names.map(([, s]) => s),
  ]);

  const tables = {
    "OS/2": Buffer.concat([
      u16(
        4,
        advance,
        wght,
        5,
        0,
        650,
        600,
        0,
        75,
        650,
        600,
        0,
        350,
        50,
        300,
        0,
      ),
      Buffer.alloc(10),
      u32(0, 0, 0, 0),
      Buffer.from("ORGO"),
      u16(64, RUPEE, RUPEE, ascent, descent, 0, ascent, -descent),
      u32(0, 0),
      u16(500, 700, 0, 32, 1),
    ]),
    cmap: Buffer.concat([
      u16(0, 1, 3, 1),
      u32(12),
      u16(4, 32, 0, 4, 4, 1, 0, RUPEE, 0xffff, 0, RUPEE, 0xffff),
      u16(1 - RUPEE, 1, 0, 0),
    ]),
    glyf,
    head: Buffer.concat([
      u32(0x10000, 0x10000, 0, 0x5f0f3cf5),
      u16(3, unitsPerEm),
      Buffer.alloc(16),
      u16(...box, 0, 8, 2, 1, 0),
    ]),
    hhea: Buffer.concat([
      u32(0x10000),
      u16(ascent, descent, 0, advance, box[0], advance - box[2], box[2], 1),
      Buffer.alloc(14),
      u16(2),
    ]),
    hmtx: u16(advance, 0, advance, box[0]),
    loca: u32(0, 0, glyf.length),
    maxp: Buffer.concat([
      u32(0x10000),
      u16(2, pts.length, shapes.length, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0),
    ]),
    name,
    post: Buffer.concat([u32(0x30000), Buffer.alloc(28)]),
  };

  const tags = Object.keys(tables).sort();
  let offset = 12 + 16 * tags.length;
  const sum = (b) => {
    let s = 0;
    for (let i = 0; i < b.length; i += 4) s = (s + b.readUInt32BE(i)) >>> 0;
    return s;
  };
  const directory = tags.map((tag) => {
    const row = Buffer.concat([
      Buffer.from(tag),
      u32(sum(pad(tables[tag])), offset, tables[tag].length),
    ]);
    offset += pad(tables[tag]).length;
    return row;
  });
  const font = Buffer.concat([
    u32(0x10000),
    u16(tags.length, 128, 3, tags.length * 16 - 128),
    ...directory,
    ...tags.map((tag) => pad(tables[tag])),
  ]);
  // checkSumAdjustment, at byte 8 of `head`.
  const headAt = directory[tags.indexOf("head")].readUInt32BE(8);
  font.writeUInt32BE((0xb1b0afba - sum(font)) >>> 0, headAt + 8);
  writeFileSync(`src/fonts/${file}.ttf`, font);
  console.log(file, font.length, "bytes", box, "advance", advance);
}

STYLES.forEach(build);
console.log(source.copyright);
