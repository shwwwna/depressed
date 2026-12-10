// Renders the app icons and the share image into public/icons. Run: `node scripts/icons.mjs`.
// The mark: night over a low horizon, one window still lit.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const NIGHT = '#070c16', LAND = '#03060d', HILL = '#1a2234', WINDOW = '#f0cf96'; // the app mark
const out = new URL('../public/icons/', import.meta.url);
await mkdir(out, { recursive: true });

const mark = (size, pad = 0) => {
  const s = size, p = pad;
  const inner = s - p * 2;
  const y = p + inner * 0.66;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" width="${s}" height="${s}">
  <rect width="${s}" height="${s}" rx="${pad ? 0 : s * 0.22}" fill="${NIGHT}"/>
  <path d="M0 ${y} Q ${s * 0.5} ${y - inner * 0.07} ${s} ${y} V ${s} H 0 Z" fill="${LAND}"/>
  <path d="M0 ${y} Q ${s * 0.5} ${y - inner * 0.07} ${s} ${y}" fill="none" stroke="${HILL}" stroke-width="${s * 0.012}"/>
  <rect x="${p + inner * 0.6}" y="${y - inner * 0.17}" width="${inner * 0.07}" height="${inner * 0.07}" rx="${inner * 0.008}" fill="${WINDOW}"/>
</svg>`;
};

await writeFile(new URL('icon.svg', out), mark(512));
for (const [name, size, pad] of [['icon-192.png', 192, 0], ['icon-512.png', 512, 0], ['apple-touch-icon.png', 180, 0], ['icon-maskable-512.png', 512, 80]]) {
  const svg = pad ? mark(size, pad).replace(/rx="0"/, '') : mark(size).replace(/rx="[^"]+"/, ''); // PNGs are square; the OS rounds them
  await sharp(Buffer.from(svg)).png().toFile(new URL(name, out).pathname.replace(/^\/(\w:)/, '$1'));
}

// Share image: the dawn photo from the top of every page, under the same light haze, with the
// headline in the page's ink. Colours are the light-theme tokens in src/styles/tokens.css, as hex.
const C = { wash: '#f9f6f0', ink: '#13110f', ink2: '#33302c' };
const W = 1200, H = 630;

// librsvg ignores @font-face, so the text is set by sharp from the font file and layered on top.
const toPath = (url) => url.pathname.replace(/^\/(\w:)/, '$1');
const fontfile = toPath(new URL('./atkinson-400.ttf', import.meta.url));
const text = async (str, { size, color, tracking = 0, spacing = 0 }) => sharp({ text: {
  text: `<span foreground="${color}" letter_spacing="${Math.round(tracking * size * 1024)}">${str}</span>`,
  font: `Atkinson Hyperlegible Next ${size}`, fontfile, rgba: true, dpi: 72, spacing,
} }).png().toBuffer();

// Fill the card with the photo, cropped high enough that the ridge and the cloud sea sit below the text.
const photo = await sharp(toPath(new URL('../src/assets/sky-dawn.jpg', import.meta.url))).resize({ width: W }).toBuffer();
const sky = await sharp(photo).extract({ left: 0, top: 40, width: W, height: H }).toBuffer();
// The page's haze: an even wash, stronger on the left where the text sits (--sky-wash, --sky-side).
const haze = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="side" x1="0" x2="1"><stop offset="0" stop-color="${C.wash}" stop-opacity="0.5"/><stop offset="0.7" stop-color="${C.wash}" stop-opacity="0"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="${C.wash}" opacity="0.42"/>
  <rect width="${W}" height="${H}" fill="url(#side)"/>
</svg>`;

await sharp(sky)
  .composite([
    { input: Buffer.from(haze) },
    { input: await text('One small step\nfor a heavy day.', { size: 104, color: C.ink, tracking: -0.035, spacing: -10 }), left: 74, top: 118 },
    { input: await text('Doable steps for depression and anxiety, one at a time.', { size: 30, color: C.ink2 }), left: 80, top: 384 },
  ])
  .png().toFile(toPath(new URL('og.png', out)));
console.log('Icons written.');
