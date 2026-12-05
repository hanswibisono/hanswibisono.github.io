// Looks up a cover image for each book in src/content/reading/ on Open Library
// and writes src/data/covers.json ({ [bookId]: coverUrl }). Runs before every build.
// To pick a specific cover for a book, add `cover: <url>` to its front matter instead.
// If Open Library can't be reached, the site still builds and shows placeholder covers.
import fs from 'node:fs/promises';
import path from 'node:path';

const dir = 'src/content/reading';
const out = 'src/data/covers.json';
const UA = 'personal-site-cover-lookup/1.0 (static site build)';

const field = (src, name) => {
  const m = src.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'));
  if (!m) return undefined;
  const v = m[1].trim();
  try { return JSON.parse(v); } catch { return v.replace(/^['"]|['"]$/g, ''); }
};

async function search(params) {
  const url = `https://openlibrary.org/search.json?${new URLSearchParams({ ...params, limit: '5', fields: 'title,cover_i' })}`;
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { docs = [] } = await res.json();
  return docs.find((d) => d.cover_i)?.cover_i;
}

async function lookup(title, author) {
  const t = title.replace(/\s*\(.*?\)\s*/g, ' ').trim(); // "Bumi Manusia (This Earth...)" -> "Bumi Manusia"
  const short = t.split(':')[0].trim(); // drop subtitles
  const a = author.split(/,|&| and /)[0].trim();
  const last = a.split(' ').pop();
  const id =
    (await search({ title: t, author: a })) ??
    (await search({ title: short, author: last })) ??
    (await search({ q: `${short} ${a}` }));
  return id ? `https://covers.openlibrary.org/b/id/${id}-M.jpg` : null;
}

const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.md'));
const covers = {};
let found = 0, failed = 0;
const queue = [...files];
async function worker() {
  for (let f; (f = queue.shift()); ) {
    const src = await fs.readFile(path.join(dir, f), 'utf8');
    if (field(src, 'cover')) continue; // manual override wins
    const id = f.replace(/\.md$/, '');
    try {
      const url = await lookup(field(src, 'title'), field(src, 'author'));
      if (url) { covers[id] = url; found++; }
      console.log(`${url ? '✓' : '·'} ${field(src, 'title')}${url ? '' : ' (no cover found)'}`);
    } catch (e) {
      failed++;
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
await fs.mkdir(path.dirname(out), { recursive: true });
await fs.writeFile(out, JSON.stringify(covers, null, 2) + '\n');
console.log(`Covers: ${found} found, ${failed} lookups failed, ${files.length} books.`);
