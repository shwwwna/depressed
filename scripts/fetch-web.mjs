// Fetches the World English Bible (public domain) text for the readings page into src/data/web.json.
// Run: node scripts/fetch-web.mjs
import { readFile, writeFile } from 'node:fs/promises';

const content = await readFile(new URL('../src/data/content.ts', import.meta.url), 'utf8');
const refs = [...content.matchAll(/\{ ref: '([^']+)'/g)].map((m) => m[1]);
const out = {};
for (const ref of refs) {
  const url = `https://bible-api.com/${encodeURIComponent(ref.replace('–', '-'))}?translation=web`;
  let res = await fetch(url);
  while (res.status === 429) {
    await new Promise((r) => setTimeout(r, 10_000));
    res = await fetch(url);
  }
  if (!res.ok) throw new Error(`${ref}: HTTP ${res.status}`);
  const { verses } = await res.json();
  out[ref] = verses.map((v) => ({ n: v.verse, text: v.text.replace(/\s+/g, ' ').trim() }));
  console.log(ref, out[ref].length);
}
await writeFile(new URL('../src/data/web.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
