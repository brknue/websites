// node news/test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SOURCES, TOPICS, fromPost, linkKey, parseFeed, topStories, topicsFor } from './sources.mjs';

const ids = TOPICS.map(t => t[0]);
assert.equal(new Set(ids).size, ids.length, 'tab ids are unique');
assert.equal(new Set(SOURCES.map(s => s.at)).size, SOURCES.length, 'no source is listed twice');
for (const s of SOURCES) {
  assert.match(s.at, /^(did:plc:[a-z2-7]{24}|did:web:\S+|https:\/\/\S+)$/, s.name);
  for (const t of s.topics) assert.ok(ids.includes(t), `${s.name}: unknown tab ${t}`);
  // EU broadcasting ban, Regulation 833/2014 annex XV: list at rtr.at/Paragraf_64_3a_AMD-G
  assert.doesNotMatch(s.at, /\b(rt\.com|rtarabic|sputnik\w*|ria\.ru|iz\.ru|rg\.ru|lenta\.ru|1tv\.\w+|vesti\.ru|ntv\.ru|ren\.tv|tsargrad|tvzvezda|eadaily|news-front|southfront|strategic-culture|rubaltic|fondsk|katehon|voiceofeurope)\b/i, `${s.name} is under the EU ban`);
}
for (const id of ids) if (!['all', 'top', 'breaking'].includes(id)) assert.ok(SOURCES.some(s => s.topics.includes(id)), `${id} has no source`);

const page = readFileSync(new URL('index.html', import.meta.url), 'utf8'), outlets = new Set(SOURCES.map(s => s.name)).size.toLocaleString('en');
assert.equal(page.split(`${outlets} outlets`).length, 3, `index.html should say ${outlets} outlets, twice`);
assert.ok(page.includes(`${ids.length} tabs`), `index.html should say ${ids.length} tabs`);

const wire = { name: 'Wire', at: 'did:plc:x', topics: ['world'] };
const tabs = (text, s = wire) => [...topicsFor(s, text)].sort().join(' ');
assert.equal(tabs('Storm delays rocket launch, NASA says'), 'all space world');
assert.equal(tabs('She said the plan aims high'), 'all world', '"said" and "aims" are not AI');
assert.equal(tabs('Tell us more'), 'all world', '"us" is not the US');
assert.equal(tabs('BREAKING: Senate passes the bill'), 'all breaking politics world');
assert.equal(tabs('Heartbreaking scenes at home'), 'all world');
assert.equal(tabs('M 6.4 - 20 km S of Hilo, Hawaii'), 'all breaking world');
assert.equal(tabs('Seven cryptococcal infections found'), 'all world', 'not crypto');
assert.equal([...topicsFor(wire, 'OpenAI halts agents', 'They wrote a song')].includes('music'), false, 'only the headline sorts');
assert.equal(tabs('Eilmeldung: NASA startet', { ...wire, topics: ['de'] }), 'breaking de', 'other languages stay in their own tab');

assert.equal(linkKey('https://www.a.com/x/?utm_source=b&smid=c'), 'a.com/x');
assert.notEqual(linkKey('https://youtube.com/watch?v=1'), linkKey('https://youtube.com/watch?v=2'));

const at = '2026-12-21T21:00:00Z', now = Date.parse('2026-12-21T21:05:00Z');
const card = fromPost(wire, 'k', { text: 'JUST IN: Vote passes\nreut.rs/4u6YXku', createdAt: at, embed: { external: { uri: 'https://a.com/v', title: 'House votes' } } }, now);
assert.deepEqual([card.title, card.sub, card.link, card.time], ['House votes', 'JUST IN: Vote passes', 'https://a.com/v', Date.parse(at)]);
assert.ok(card.topics.has('breaking'));
const plain = fromPost(wire, 'k', { text: 'Fire at the port\nTwo hurt', createdAt: '2030-01-01T00:00:00Z' }, now);
assert.deepEqual([plain.title, plain.sub, plain.link, plain.time], ['Fire at the port', 'Two hurt', 'https://bsky.app/profile/did:plc:x/post/k', now], 'future dates become now');
const sub = text => fromPost(wire, 'k', { text, createdAt: at, embed: { external: { uri: 'https://a.com', title: 'House votes politi.co/4AH3' } } }, now);
assert.equal(sub('House votes').title, 'House votes', 'short links leave the headline');
assert.equal(sub('JUST IN: House votes').sub, '', 'a post that only repeats the headline adds nothing');
assert.equal(sub('House votes — the bill now goes to the Senate.\n\nRead more: https://a.com').sub, 'the bill now goes to the Senate.');
assert.equal(fromPost(wire, 'k', { text: '', createdAt: at }, now).title, undefined, 'picture-only posts have no headline');
const feed = (xml, t = now) => parseFeed(xml, wire, t).map(s => [s.title, s.sub, s.link, s.time]);
assert.deepEqual(feed(`<rss><channel><title>Site</title><item><title><![CDATA[Fire &amp; <b>smoke</b>]]></title><link>https://a.com/1?a=1&amp;b=2</link><description>&lt;p&gt;Two hurt&#8217;s&lt;/p&gt;</description><pubDate>Mon, 21 Dec 2026 21:00:00 GMT</pubDate></item></channel></rss>`),
  [['Fire & smoke', 'Two hurt’s', 'https://a.com/1?a=1&b=2', Date.parse(at)]], 'RSS');
assert.deepEqual(feed(`<feed><entry><title type="html">Vote</title><link rel="self" href="https://a.com/self"/><link rel="alternate" href="https://a.com/2"/><summary>Vote</summary><updated>${at}</updated></entry></feed>`),
  [['Vote', '', 'https://a.com/2', Date.parse(at)]], 'Atom, and a summary that repeats the headline');
const item = (date, link = 'https://a.com/3') => `<item><title>T</title><link>${link}</link><pubDate>${date}</pubDate></item>`;
assert.equal(feed(item('2026-12-21T23:05:00Z')).length, 0, 'two hours in the future waits');
assert.equal(feed(item('2026-12-21T21:06:00Z'))[0][3], now, 'a clock a minute fast is fine');
assert.equal(feed(item(at, 'javascript:alert(1)')).length + feed(item('soon')).length + feed('<html>blocked</html>').length, 0, 'no bad links, dates or pages');
assert.equal(feed(`<entry><title>M 5.1 - Tonga</title><link href="https://a.com/q"/><summary>Time 2026-12-21 20:00:00 UTC 2026-12-21 09:00 at epicenter Location 1N 2E</summary><updated>${at}</updated></entry>`)[0][3], Date.parse('2026-12-21T20:00:00Z'), 'a quake is dated by when it struck');

const story = (outlet, title, hours = 1) => ({ source: { name: outlet }, title, topics: new Set(['all']), time: now - hours * 36e5 });
const chips = [story('A', 'US Congress passes chip export curbs on China'), story('B', 'Congress passes sweeping chip export controls targeting China'), story('C', 'Chip export limits on China pass Congress')];
const noise = Array.from({ length: 40 }, (_, i) => story('N' + i, `Unrelated${i} headline${i} number${i} China`));
const tops = extra => topStories([...chips, ...extra, ...noise], now).map(g => g.map(s => s.source.name).join(''));
assert.deepEqual(tops([]), ['ABC']);
assert.deepEqual(tops([story('A', 'Congress passes chip export bill on China'), story('D', chips[0].title), story('E', 'Congress passes chip export curbs, China angry', 20)]), ['ABC'], 'one per outlet, copies once, old ones out');
console.log(`${SOURCES.length} sources, ${TOPICS.length} tabs, all checks passed`);
