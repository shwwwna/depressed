// Renders the app icons and the share image into public/icons. Run: `node scripts/icons.mjs`.
// The mark: a cream flower in bloom on the dawn-sky gradient from the top of every page.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const TOP = '#4d6f8f', MID = '#9b8aa8', LOW = '#eea58f', GLOW = '#ffd9b0', FACE = '#fff0d8', HEART = '#d98a73';
const out = new URL('../public/icons/', import.meta.url);
await mkdir(out, { recursive: true });

// pad > 0 is the maskable icon: square, with the art inside the safe zone. Otherwise rounded corners.
const mark = (s, pad = 0) => {
  const inner = s - pad * 2, cx = s / 2, cy = s / 2, u = inner / 125;
  const round = !pad;
  const petals = (n, len, wide, off = 0) => Array.from({ length: n }, (_, i) =>
    `<ellipse cx="${cx}" cy="${cy - len * 0.62}" rx="${wide}" ry="${len * 0.62}" fill="${FACE}" transform="rotate(${off + (360 / n) * i} ${cx} ${cy})"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" width="${s}" height="${s}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${TOP}"/><stop offset="0.396" stop-color="${MID}"/><stop offset="0.66" stop-color="${LOW}"/><stop offset="1" stop-color="${LOW}"/></linearGradient>
    <radialGradient id="glow" cx="${cx}" cy="${cy}" r="${inner * 0.55}" gradientUnits="userSpaceOnUse"><stop offset="0.3" stop-color="${GLOW}" stop-opacity="0.75"/><stop offset="1" stop-color="${GLOW}" stop-opacity="0"/></radialGradient>
    ${round ? `<clipPath id="c"><rect width="${s}" height="${s}" rx="${s * 0.22}"/></clipPath>` : ''}
  </defs>
  <g${round ? ' clip-path="url(#c)"' : ''}>
    <rect width="${s}" height="${s}" fill="url(#sky)"/>
    <rect width="${s}" height="${s}" fill="url(#glow)"/>
    <g opacity="0.55">${petals(8, 38 * u, 9.5 * u, 22.5)}</g>
    <g>${petals(8, 33 * u, 8.5 * u)}</g>
    <circle cx="${cx}" cy="${cy}" r="${8 * u}" fill="${HEART}"/>
  </g>
</svg>`;
};

await writeFile(new URL('icon.svg', out), mark(512));
for (const [name, size, pad] of [['icon-192.png', 192, 0], ['icon-512.png', 512, 0], ['apple-touch-icon.png', 180, 0], ['icon-maskable-512.png', 512, 80]]) {
  const svg = pad ? mark(size, pad) : mark(size).replace(/ clip-path="url\(#c\)"/, ''); // PNGs are square; the OS rounds them
  await sharp(Buffer.from(svg)).png().toFile(new URL(name, out).pathname.replace(/^\/(\w:)/, '$1'));
}

// Favicons at the site root: a new address from the old /icons/icon.svg, so browsers and the service
// worker don't keep showing a cached old mark, plus favicon.ico for browsers that ask for it by name.
const root = new URL('../public/', import.meta.url);
await writeFile(new URL('favicon.svg', root), mark(512));
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((z) => sharp(Buffer.from(mark(512))).resize(z, z).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4); // ICO header: type 1 (icon), image count
let offset = head.length;
sizes.forEach((z, i) => { // one directory entry per PNG: size, colour planes, bits per pixel, byte length, offset
  const e = 6 + 16 * i;
  head.writeUInt8(z, e); head.writeUInt8(z, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(pngs[i].length, e + 8); head.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
await writeFile(new URL('favicon.ico', root), Buffer.concat([head, ...pngs]));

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
