// Regenerates public/og.png (1200x630). Run with `node scripts/make-og.mjs`
// after the brand mark changes. Kept in the repo so the card is reproducible
// rather than an unexplained binary.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const W = 1200;
const H = 630;
const MARK_W = 360;

const svg = await readFile('public/logo/koma_mark.svg', 'utf8');
const mark = await sharp(Buffer.from(svg), { density: 600 }).resize({ width: MARK_W }).png().toBuffer();
const { height: markH } = await sharp(mark).metadata();

const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="50%" cy="50%" r="52%">
      <stop offset="0%" stop-color="#7C4DFF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#7C4DFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#050505"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="26" y="26" width="${W - 52}" height="${H - 52}" fill="none" stroke="#F7F2EF" stroke-opacity="0.07"/>
</svg>`);

await sharp(background)
  .composite([
    {
      input: mark,
      left: Math.round((W - MARK_W) / 2),
      top: Math.round((H - markH) / 2),
    },
  ])
  .png()
  .toFile('public/og.png');

console.log(`public/og.png written (${W}x${H})`);
