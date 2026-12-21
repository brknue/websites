import { GROUPS, LANGS, SOURCES, TOPICS, fromPost, isForeign, linkKey, parseFeed, topStories, topicsFor } from './sources.mjs';

const $ = id => document.getElementById(id);
const STARTED = Date.now(), PAGE = 100, KEEP = 12000;
const isStream = s => s.at.startsWith('did:');
const byDid = new Map(SOURCES.filter(isStream).map(s => [s.at, s]));
const byFeed = new Map(SOURCES.filter(s => !isStream(s)).map(s => [s.at, s]));
const outlets = new Set(SOURCES.map(s => s.name));
const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

let stories = [];               // newest first
const seen = new Map();         // link and outlet+headline -> story
const unread = {};              // tab -> stories that landed since it was last open
let tab = 'all', only = '', words = [], limit = PAGE, held = 0, away = 0, alerts = false;

/* ---------- stories ---------- */

function add(batch) {
  let changed = false;
  for (const s of batch) {
    if (!s.title || !s.time || !/^https?:\/\//i.test(s.link)) continue;
    let keys;
    try { keys = [linkKey(s.link), s.source.name + s.title.toLowerCase()]; } catch { continue; }
    const old = keys.map(k => seen.get(k)).find(Boolean);
    s.topics ??= topicsFor(s.source, s.title);
    if (old) { for (const t of s.topics) if (!old.topics.has(t)) { old.topics.add(t); changed = true; } continue; }
    for (const k of keys) seen.set(k, s);
    s.keys = keys;
    s.hay = `${s.title} ${s.sub} ${s.source.name}`.toLowerCase();
    s.fresh = s.time >= STARTED;
    stories.push(s);
    changed = true;
    if (s.fresh) arrived(s);
  }
  if (changed) stories.sort((a, b) => b.time - a.time);
  for (const s of stories.splice(KEEP)) for (const k of s.keys) seen.delete(k);
  if (changed) drawSoon();
}

const matches = s => (only ? s.source.name === only : s.topics.has(tab)) && words.every(w => s.hay.includes(w));

function arrived(s) {
  for (const t of s.topics) if (t !== tab) unread[t] = (unread[t] || 0) + 1;
  if (!matches(s)) return;
  held++;
  if (!document.hidden) return;
  document.title = `(${++away}) Live news — CRB`;
  if (!alerts) return;
  // one tag: a newer alert replaces the last instead of piling up
  const n = new Notification(s.title, { body: s.source.name, tag: 'crb-news', renotify: true });
  n.onclick = () => { window.open(s.link, '_blank', 'noopener'); n.close(); };
}

/* ---------- live stream: outlets' Bluesky posts, pushed as they happen ---------- */

const HOSTS = ['jetstream2.us-east', 'jetstream1.us-east', 'jetstream2.us-west', 'jetstream1.us-west'];
let cursor = (STARTED - 36e5) * 1000, tries = 0, heard = 0, socket;

function connect() {
  // the cursor replays whatever was posted while we were away, so a dropped connection loses nothing
  socket = new WebSocket(`wss://${HOSTS[tries % HOSTS.length]}.bsky.network/subscribe?requireHello=true&cursor=${cursor - 5e6}`);
  heard = Date.now();
  socket.onopen = () => {
    socket.send(JSON.stringify({ type: 'options_update', payload: { wantedCollections: ['app.bsky.feed.post'], wantedDids: [...byDid.keys()] } }));
    status(true);
  };
  socket.onmessage = e => {
    const m = JSON.parse(e.data), c = m.commit, source = byDid.get(m.did);
    heard = Date.now(); tries = 0; cursor = m.time_us;
    if (source && c?.operation === 'create' && c.record && !c.record.reply) add([fromPost(source, c.rkey, c.record)]);
  };
  socket.onclose = () => { status(false); setTimeout(connect, Math.min(30, 2 ** tries++) * 1000); };
}

function status(live) {
  $('status').dataset.live = live;
  $('status').textContent = live ? `Live from ${outlets.size.toLocaleString('en')} outlets` : 'Reconnecting';
}

/** Recent posts from one outlet, so a quiet tab isn't empty when you open it. */
async function backfill(source) {
  if (source.filled) return;
  source.filled = true;
  try {
    const r = await fetch(`https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?filter=posts_no_replies&limit=20&actor=${source.at}`);
    if (!r.ok) throw r.status;
    add((await r.json()).feed.filter(x => !x.reason).map(x => fromPost(source, x.post.uri.split('/').pop(), x.post.record)));
  } catch { source.filled = false; }
}

/* ---------- feeds: outlets that aren't on the stream. relay.mjs reads them all; the few that allow it are also read from here ---------- */

async function poll(source) {
  source.asked = Date.now();
  try {
    const r = await fetch(source.at, { signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw r.status;
    add(parseFeed(await r.text(), source));
    source.down = false;
  } catch { source.down = true; }
}

const relay = { en: {}, other: {} };
async function pollRelay(file) {
  const state = relay[file];
  if (Date.now() - (state.asked || 0) < 3e5) return;
  state.asked = Date.now();
  try {
    const r = await fetch(`https://raw.githubusercontent.com/brknue/websites/news-data/${file}.json`, { signal: AbortSignal.timeout(60000) });
    if (!r.ok) throw r.status;
    const { at, failed, feeds } = await r.json();
    if (at === state.at) return;
    state.at = at;
    const found = Object.entries(feeds).filter(([url]) => byFeed.has(url));
    for (let i = 0; i < found.length; i += 40) {
      add(found.slice(i, i + 40).flatMap(([url, items]) => items.map(([title, sub, link, time]) => ({ source: byFeed.get(url), title, sub, link, time }))));
      await new Promise(done => setTimeout(done)); // let the page breathe between batches
    }
    topDrawn = 0;
    drawSoon();
    for (const [url] of found) if (!byFeed.get(url).direct) byFeed.get(url).down = failed.includes(url);
  } catch { state.asked = Date.now() - 24e4; } // again in a minute
}

const home = () => (['all', 'top', 'breaking'].includes(tab) ? 'world' : tab);
const isOpen = s => (only ? s.name === only : s.topics.includes(home()));
const pollDue = () => {
  for (const f of byFeed.values()) if (f.direct && Date.now() - (f.asked || 0) > (isOpen(f) ? 6e4 : 6e5)) poll(f);
  pollRelay('en');
  if (SOURCES.some(s => isOpen(s) && isForeign(s))) pollRelay('other');
};

/* ---------- page ---------- */

const age = ms => { const s = Math.max(0, ms / 1000 | 0); return s < 5 ? 'now' : s < 60 ? s + 's' : s < 3600 ? (s / 60 | 0) + 'm' : s < 86400 ? (s / 3600 | 0) + 'h' : (s / 86400 | 0) + 'd'; };

const langOf = tab => ({ ua: 'uk', nordic: '', more: '' })[tab] ?? tab ?? 'en';
const headline = s => el('a', { className: 'head', href: s.link, target: '_blank', rel: 'noopener noreferrer', dir: 'auto', textContent: s.title });
const outlet = name => el('a', { className: 'from', href: '#from:' + encodeURIComponent(name), title: `Only ${name}`, textContent: name });

function row(s) {
  if (s.li) return s.li;
  const when = new Date(s.time);
  s.when = el('time', { dateTime: when.toISOString(), title: when.toLocaleString() });
  const body = el('div', {}, headline(s), el('p', {}, outlet(s.source.name)));
  if (s.sub) body.append(el('p', { dir: 'auto', textContent: s.sub }));
  if (s.others) body.append(el('details', {}, el('summary', { textContent: `Compare with ${s.others.length} more` }), ...s.others.map(o => el('p', {}, outlet(o.source.name), ' ', headline(o)))));
  s.li = el('li', { className: s.fresh ? 'fresh' : '', lang: langOf(s.source.topics.find(t => LANGS.includes(t))) }, s.when, body);
  s.li.onanimationend = () => { s.li.className = ''; };
  return s.li;
}

let shown = [], timer, topDrawn = 0;
const drawSoon = () => { timer ??= setTimeout(() => { timer = null; draw(); }, 200); };

function draw(force) {
  for (const [id] of TOPICS) {
    const a = tabLinks[id], n = unread[id] || 0;
    a.lastChild.textContent = n > 99 ? '99+' : n || '';
    a.lastChild.title = n ? `${n} new` : '';
  }
  // the ranking would jump around with every arrival, and close what you have open
  if (tab === 'top' && !force && shown.length && (Date.now() - topDrawn < 3e4 || $('list').querySelector('details[open]'))) return;
  // don't move the list under someone who is reading further down
  if (!force && scrollY > $('list').offsetTop + 200 && shown.length) {
    $('jump').hidden = !held;
    $('jump').textContent = `Show ${held} new`;
    return;
  }
  held = 0;
  $('jump').hidden = true;
  const hits = tab === 'top' ? mostCovered() : stories.filter(matches);
  shown = hits.slice(0, limit);
  const list = $('list'), keep = new Set(shown.map(row));
  for (const li of [...list.children]) if (!keep.has(li)) li.remove();
  shown.forEach((s, i) => { if (list.children[i] !== s.li) list.insertBefore(s.li, list.children[i] || null); });
  $('more').hidden = hits.length <= limit;
  $('empty').hidden = hits.length > 0;
  $('empty').textContent = words.length ? 'No headlines with that word yet. Leave this open and matches will appear here.'
    : Date.now() - STARTED < 8000 ? 'Loading headlines' : 'Nothing here yet. New stories appear the moment they come in.';
  tick();
}

function mostCovered() {
  topDrawn = Date.now();
  return topStories(stories).filter(g => words.every(w => g.some(s => s.hay.includes(w)))).map(([lead, ...others]) => ({ ...lead, others, li: null, fresh: false, heat: null }));
}

function tick() {
  const now = Date.now();
  for (const s of shown) {
    const text = age(now - s.time);
    if (s.when.textContent !== text) s.when.textContent = text;
    const heat = Math.max(0, Math.round(100 - (now - s.time) / 6000)) + '%';
    if (s.heat !== heat) s.when.style.setProperty('--heat', s.heat = heat);
  }
}

const tabLinks = {};
for (const [name, topics] of GROUPS) {
  $('tabs').append(el('section', {}, ...(name ? [el('h2', { textContent: name })] : []), ...topics.map(([id, label]) =>
    tabLinks[id] = el('a', { href: '#' + id, lang: langOf(LANGS.includes(id) ? id : undefined) }, label, el('b')))));
}

function openTab() {
  const id = location.hash.slice(1);
  try { only = id.startsWith('from:') ? decodeURIComponent(id.slice(5)) : ''; } catch { only = ''; }
  if (!outlets.has(only)) only = '';
  tab = only ? '' : tabLinks[id] ? id : 'all';
  $('view').hidden = !only && tab !== 'top';
  $('view').replaceChildren(...(only ? [`Only ${only}. `, el('a', { href: '#all', textContent: 'Show every outlet' })]
    : ['Stories that at least three outlets ran in the last 12 hours, most outlets first. Open one to compare the headlines.']));
  for (const [t, a] of Object.entries(tabLinks)) t === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  const bar = $('tabs'), a = tabLinks[tab];
  if (a && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2;
  unread[tab] = 0; limit = PAGE;
  if (scrollY > bar.parentElement.offsetTop) scrollTo(0, bar.parentElement.offsetTop);
  draw(true);
  pollDue();
  // shortcut: 25 outlets per visit to a tab, to stay inside Bluesky's request limit; opening the tab again fetches the next 25
  for (const s of [...byDid.values()].filter(s => isOpen(s) && !s.filled).slice(0, 25)) backfill(s);
}

function note(text) { $('note').hidden = !text; $('note').textContent = text; }

$('q').oninput = () => { words = $('q').value.toLowerCase().split(/\s+/).filter(Boolean); limit = PAGE; draw(true); };
$('more').onclick = () => { limit += PAGE; draw(true); };
$('jump').onclick = () => { scrollTo(0, 0); draw(true); };
$('alerts').onclick = async () => {
  if (alerts) alerts = false;
  else {
    // phones have no page notifications: Android Chrome has the API but throws when it's used
    if (!('Notification' in window) || /Android/i.test(navigator.userAgent)) return note('This browser can’t show alerts from a web page. A desktop browser can.');
    alerts = await Notification.requestPermission() === 'granted';
    if (!alerts) return note('Alerts are blocked for this site. Allow notifications in your browser’s site settings, then try again.');
  }
  $('alerts').setAttribute('aria-pressed', alerts);
  $('alerts').textContent = alerts ? 'Alerts on' : 'Alert me';
  note(alerts ? 'While this tab is in the background, you’ll get an alert for each new story in the topic and filter you have open.' : '');
};
$('where').ontoggle = () => {
  const names = new Map();
  for (const s of SOURCES) {
    const o = names.get(s.name) || names.set(s.name, {}).get(s.name), { at } = relay[isForeign(s) ? 'other' : 'en'];
    o.live ||= isStream(s);
    o.down ||= s.down || !isStream(s) && !s.direct && Date.now() - at > 108e5; // no relay run for 3 hours
  }
  $('sources').replaceChildren(...[...names].sort((a, b) => a[0].localeCompare(b[0])).map(([name, o]) =>
    el('li', { className: o.down && !o.live ? 'down' : '' }, outlet(name), o.live ? ', live' : o.down ? ', not responding' : '')));
};
addEventListener('hashchange', openTab);
addEventListener('scroll', () => { if (held && scrollY <= $('list').offsetTop + 200) draw(true); }, { passive: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { away = 0; document.title = 'Live news — CRB'; } });

openTab();
connect();
setInterval(tick, 1000);
setInterval(() => {
  pollDue();
  // a sleeping laptop can leave the socket open but dead
  if (socket.readyState === WebSocket.OPEN && Date.now() - heard > 12e4) socket.close();
}, 5000);
