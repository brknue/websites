// node news/test.mjs
import assert from 'node:assert/strict';
import { SOURCES, TOPICS, fromPost, linkKey, topicsFor } from './sources.mjs';

const ids = TOPICS.map(t => t[0]);
assert.equal(new Set(ids).size, ids.length, 'tab ids are unique');
assert.equal(new Set(SOURCES.map(s => s.at)).size, SOURCES.length, 'no source is listed twice');
for (const s of SOURCES) {
  assert.match(s.at, /^(did:plc:[a-z2-7]{24}|did:web:\S+|https:\/\/\S+)$/, s.name);
  for (const t of s.topics) assert.ok(ids.includes(t), `${s.name}: unknown tab ${t}`);
}
for (const id of ids) if (id !== 'all' && id !== 'breaking') assert.ok(SOURCES.some(s => s.topics.includes(id)), `${id} has no source`);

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
console.log(`${SOURCES.length} sources, ${TOPICS.length} tabs, all checks passed`);
