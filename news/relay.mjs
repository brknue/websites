// node news/relay.mjs <folder>   writes en.json and other.json there, and falls back on the ones already in it
// Most outlets don't let a web page read their feed, so .github/workflows/news.yml runs this and the page reads the result.
import { readFile, writeFile } from 'node:fs/promises';
import { SOURCES, isForeign, parseFeed } from './sources.mjs';

const DAYS = 2, PER_FEED = 12, AT_ONCE = 40;
const folder = process.argv[2], FILES = ['en', 'other'];
const last = await Promise.all(FILES.map(f => readFile(`${folder}/${f}.json`, 'utf8').then(JSON.parse).catch(() => ({}))));
const old = Object.assign({}, ...last.map(f => f.feeds));
const all = SOURCES.filter(s => s.at.startsWith('https:')), queue = [...all], feeds = {}, failed = [], why = [];
const now = Date.now(), recent = items => items.filter(i => now - i[3] < DAYS * 864e5).slice(0, PER_FEED);

async function read(source) {
  const r = await fetch(source.at, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; news headline reader)', Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*' },
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) throw new Error(r.status);
  const bytes = new Uint8Array(await r.arrayBuffer());
  const declared = /encoding=["']([\w-]+)/i.exec(new TextDecoder('latin1').decode(bytes.slice(0, 200))) || /charset=([\w-]+)/i.exec(r.headers.get('content-type') || '');
  const items = parseFeed(new TextDecoder(declared?.[1] || 'utf-8').decode(bytes), source, now);
  if (!items.length) throw new Error('no stories');
  return items.sort((a, b) => b.time - a.time).map(s => [s.title, s.sub.slice(0, 140), s.link, s.time]);
}

await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  for (let s; s = queue.pop();) {
    try { feeds[s.at] = recent(await read(s)); }
    catch (e) { feeds[s.at] = recent(old[s.at] || []); failed.push(s.at); why.push(`${s.name}: ${e.message}`); }
  }
}));
console.log(`${all.length - failed.length} of ${all.length} feeds read, ${Object.values(feeds).flat().length} stories\n${why.sort().join('\n')}`);
if (failed.length > all.length / 2) throw new Error('Most feeds failed, so the last good file stays up');
for (const f of FILES) {
  const mine = all.filter(s => isForeign(s) === (f === 'other')).map(s => s.at);
  await writeFile(`${folder}/${f}.json`, JSON.stringify({ at: now, failed: failed.filter(u => mine.includes(u)), feeds: Object.fromEntries(mine.map(u => [u, feeds[u]])) }));
}
