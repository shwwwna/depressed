// Fetches the ESV wording of every verse the site quotes, through the verses app's deployed proxy,
// and writes src/data/esv.json. Run once after changing the list: `node scripts/fetch-esv.mjs`.
// The text is stored (not fetched live) so the site works offline. Crossway allows up to 500 verses
// quoted without written permission, with the notice shown on the About page; this list is far under that.
import { writeFile } from 'node:fs/promises';

const PROXY = 'https://verses-esv.sheenactuazon.workers.dev';
const REFS = [
  '1 Kings 19:7', 'Psalm 4:8', 'Psalm 13:1-2, 5','Psalm 34:18', 'Psalm 42:11', 'Psalm 56:8', 'Psalm 23:4',
  'Isaiah 42:3', 'Lamentations 3:22-23', 'Mark 6:31', 'Romans 8:26', '1 Peter 5:7', 'Deuteronomy 31:8',
  'Ecclesiastes 4:10', 'Galatians 6:2', 'Psalm 56:3', 'Matthew 6:34', 'Psalm 94:19', 'Isaiah 43:18-19',
  'Philippians 4:6-7', 'Psalm 8:3-4',
];
const PARAMS = {
  'include-passage-references': 'false', 'include-verse-numbers': 'false', 'include-first-verse-numbers': 'false',
  'include-footnotes': 'false', 'include-headings': 'false', 'include-short-copyright': 'false',
  'include-selahs': 'true', 'indent-poetry': 'false', 'indent-paragraphs': '0',
};

// Quoting part of a passage leaves loose edges; trim them without changing the wording.
function tidy(ref, text) {
  let t = text;
  if (ref.startsWith('Psalm 13:')) t = t.replace(/^To the choirmaster\. A Psalm of David\. /, ''); // superscription, not the verse
  const opens = (t.match(/“/g) || []).length, closes = (t.match(/”/g) || []).length;
  if (closes > opens) t = t.replace(/”$/, ''); // quote that opened in an earlier verse
  if (opens > closes) t = t.replace(/^“/, ''); // quote that closes in a later verse
  return t.replace(/[;,]$/, '…'); // sentence continues in the next verse
}

const out = {};
for (const ref of REFS) {
  const qs = new URLSearchParams({ q: ref, ...PARAMS });
  // The proxy only answers allowed origins; localhost is on its list for development.
  const res = await fetch(`${PROXY}?${qs}`, { headers: { Origin: 'http://localhost' } });
  if (!res.ok) throw new Error(`${ref}: ESV proxy ${res.status}`);
  const json = await res.json();
  // A reference with a gap (e.g. "1-2, 5") comes back as several passages; mark the gap with an ellipsis.
  const text = tidy(ref, (json.passages || []).map((p) => p.replace(/\s+/g, ' ').trim()).join(' … '));
  if (!text) throw new Error(`${ref}: no text returned`);
  out[ref] = text;
  console.log(`${ref}: ${text}`);
  await new Promise((r) => setTimeout(r, 400)); // stay gentle on the shared key
}
await writeFile(new URL('../src/data/esv.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote ${REFS.length} passages.`);
