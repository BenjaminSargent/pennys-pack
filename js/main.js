// Penny's Pack: walks, talks, cheers up critters. The chapters themselves are in data.js, market.js and the story files.
import { T, DOGS, DOORS, GEMS, START, STEPS, CRITTERS, SIZE, CH, CHAPTERS, BOOKS, FRIENDS, WIDE, UNDERFOOT, DEFAULTS, bookOf, useChapter } from './data.js';
import { img, canvas, loadArt, drawDog, portrait, buildFloor, drawDoor, drawSea, isFloor, doorAt, decorArt, dimmed } from './art.js';
import { sfx, hear, wake } from './sound.js';
import { playSplash } from './splash.js';

const $ = s => document.querySelector(s), view = $('#view'), g = view.getContext('2d');
const SPEED = +new URLSearchParams(location.search).get('speed') || 1; // ?speed=4 to test quickly
const mid = ([x, y]) => [x * T + T / 2, y * T + T / 2 + 6];
const wait = ms => new Promise(r => timers.push({ t: ms / 1000, r }));
let timers = [], time = 0, floor, penny, dogs, trail, trailLen, friends, crowd = [], critter, chapter = 1, clues = [], step, open, lit, gems, gemCount, treats, busy, playing = false, fight = null, idle = 0, paws = [], fx = [], cam = [0, 0], zoom = 3, shake = 0, session = 0;

function reset(save) {
  session++; timers = []; // anything still waiting from an earlier game never wakes up
  step = save?.step || 0; open = new Set(); lit = new Set(); for (const s of STEPS.slice(0, step)) { open.add(s.id); lit.add(s.id); }
  // Walk the route from the start on paper, so the pack lines up behind Penny wherever she left off.
  const was = STEPS[step - 1], to = step ? (was.stand || was.at).map(Math.floor) : START, [x0, y0] = mid(START);
  trail = Array.from({ length: 171 }, (_, i) => [x0 - 170 + i, y0]);
  for (const [a, b] of findPath(START, to)) { const [c, d] = trail[trail.length - 1], n = Math.ceil(Math.hypot(a - c, b - d)); for (let i = 1; i <= n; i++) trail.push([c + (a - c) * i / n, d + (b - d) * i / n]); }
  const [x, y] = trail[trail.length - 1]; penny = { x, y, dir: 2, walk: 0, path: [], act: null }; trailLen = 0; announced = guideStep = -1; route = null;
  dogs = DOGS.map((d, i) => ({ ...d, x: trail[trail.length - 1 - (i + 1) * 21][0], y: trail[trail.length - 1 - (i + 1) * 21][1], dir: 2, walk: 0, still: 0, mode: 'follow', nap: 0, hop: 0 }));
  friends = CH.friendly.map((id, i) => ({ id, ...FRIENDS[id], x: trail[trail.length - 1 - (i + 6) * 21][0], y: trail[trail.length - 1 - (i + 6) * 21][1], dir: 2, walk: 0, hop: 0, happy: true })); crowd = []; gems = (save?.gems || GEMS).map(p => [...p]); gemCount = GEMS.length - gems.length; treats = save?.treats ?? 2; clues = save?.clues || []; busy = false; fight = null; fx = []; paws = []; critter = null; idle = 0;
  for (const s of STEPS.slice(0, step)) if (s.fight) { placeCritter(s); critter.happy = true; if (critter.home) [critter.x, critter.y] = mid(critter.home); if (!critter.gone) (critter.joins ? friends : crowd).push(critter); critter = null; }
  placeCritter(); hud(); $('#page').hidden = $('#book').hidden = $('#say').hidden = true; $('#gems span').textContent = gemCount; $('#mood').hidden = true; $('#dice').hidden = true;
}
function placeCritter(s = STEPS[step]) { if (s?.fight) { const [x, y] = mid(s.at); critter = { id: s.fight, ...CRITTERS[s.fight], x, y, walk: 0, hop: 0, happy: false }; } }

// ---- getting around -------------------------------------------------------
// The place is kept after every step, so closing the game never loses the story.
const loadSave = () => { try { const s = JSON.parse(localStorage.getItem(CH.key)); return s?.step > 0 && s.step < STEPS.length ? s : null; } catch { return null; } };
function store(on = true) { try { on ? localStorage.setItem(CH.key, JSON.stringify({ step, gems, treats, clues })) : localStorage.removeItem(CH.key); } catch { /* private mode */ } }
function advance() { step++; placeCritter(); store(step < STEPS.length); }

const inside = ([a, b, c, d], x, y) => x >= a && y >= b && x <= c && y <= d;
const shaded = (x, y) => CH.dark && !lit.has(CH.dark.id) && inside(CH.dark.box, x, y);
const blocked = (x, y) => CH.decor.some(({ kind, at: [a, b] }) => UNDERFOOT.includes(kind) ? false : kind === 'stairs' ? inside([a - 1, b - 1, a + 1, b + 1], x, y) : y === b && Math.abs(x - a) <= (WIDE.includes(kind) ? 1 : 0));
const walkable = (x, y) => { if (!isFloor(x, y)) return false; const d = doorAt(x, y); if (d && !open.has(d.id)) return false; return !shaded(x, y) && !blocked(x, y); };
const cell = o => [Math.floor(o.x / T), Math.floor((o.y - 6) / T)];
// Room for Penny's feet at this spot? Walls are tested one direction at a time, so she slides along them.
// Lanterns and a happy bear are solid too, but only from the outside, so nobody can ever get stuck in one.
const lampOn = l => l.on || lit.has(l.id), GLOWS = ['shroom', 'crystal'];
const here = n => !(n.gone && lit.has(n.gone)) && !(n.from && !lit.has(n.from)) && (!n.until || STEPS.findIndex(s => s.id === n.until) >= step);
const solids = () => [...CH.lamps.map(l => [...mid(l.at), l.k]), ...crowd.map(c => [c.x, c.y, c.scale]), ...CH.npcs.filter(here).map(n => [...mid(n.at), 1])];
const bumps = (x, y) => solids().some(([a, b, k]) => { const far = (p, q) => Math.hypot((p - a) / (13 * k + 6), (q - b) / (7 * k + 4)), now = far(x, y); return now < 1 && now < far(penny.x, penny.y); });
const fits = (x, y) => !bumps(x, y) && [-6, 6].every(a => [-10, 4].every(b => walkable(Math.floor((x + a) / T), Math.floor((y + b) / T))));
// If a cheer-up ever leaves her standing somewhere tight, this is the way out.
function freeSpot(x, y) { let best = [x, y], bd = 1e9; for (let j = 0; j < SIZE[1]; j++) for (let i = 0; i < SIZE[0]; i++) if (walkable(i, j)) { const m = mid([i, j]), d = Math.hypot(m[0] - x, m[1] - y); if (d < bd) { bd = d; best = m; } } return best; }
// Caught on the edge of a doorway: if there is room just beside her, ease her over to it.
function slip(o, ux, uy, d) { const side = Math.abs(ux) > Math.abs(uy), sx = side ? Math.sign(ux) * 4 : 0, sy = side ? 0 : Math.sign(uy) * 4; for (let k = 2; k <= 14; k += 2) for (const e of [-k, k]) { const ax = side ? 0 : e, ay = side ? e : 0; if (!fits(o.x + sx + ax, o.y + sy + ay)) continue; const mx = Math.sign(ax) * d, my = Math.sign(ay) * d; if (fits(o.x + mx, o.y + my)) { o.x += mx; o.y += my; return; } } }
function walk(o, [ux, uy, push], v, dt) { const x = o.x + ux * push * v * dt, y = o.y + uy * push * v * dt, x0 = o.x, y0 = o.y; if (fits(x, o.y)) o.x = x; if (fits(o.x, y)) o.y = y; if (Math.hypot(o.x - x0, o.y - y0) < v * dt * .5) slip(o, ux, uy, v * push * dt); o.dir = facing(ux, uy); if (!fits(x0, y0) && !bumps(x0, y0)) { const [a, b] = freeSpot(x0, y0); toward(o, a, b, v, dt); } const went = Math.hypot(o.x - x0, o.y - y0); o.walk += went / 5; return went > .05; }
function findPath(from, to, strict = false) {
  const key = (x, y) => y * SIZE[0] + x, seen = new Map([[key(...from), null]]), q = [from]; let best = from, bd = 1e9;
  for (let i = 0; i < q.length; i++) {
    const [x, y] = q[i], d = Math.hypot(x - to[0], y - to[1]); if (d < bd) { bd = d; best = q[i]; } if (!d) break;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const n = [x + a, y + b]; if (seen.has(key(...n)) || !walkable(...n) || (a && b && !(walkable(x + a, y) && walkable(x, y + b)))) continue; seen.set(key(...n), q[i]); q.push(n); }
  }
  if (strict && bd > 0) return null;
  const out = []; for (let c = best; c; c = seen.get(key(...c))) out.unshift(mid(c)); return out.slice(1);
}
const DIRS = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]];
const facing = (dx, dy) => { const a = Math.atan2(dx, dy); return (Math.round(a / (Math.PI / 4)) + 8) % 8; };
function toward(o, x, y, v, dt) { const dx = x - o.x, dy = y - o.y, d = Math.hypot(dx, dy); if (d < .5) return true; const m = Math.min(d, v * dt); o.x += dx / d * m; o.y += dy / d * m; o.walk += m / 5; if (d > 2) o.dir = facing(dx, dy); return d <= m + .01; }
function runTo(o, x, y, v = 130) { return new Promise(r => { o.mode = 'go'; o.goal = { path: [[x, y]], v, r }; }); }
function runPath(o, to, v = 150) { return new Promise(r => { o.mode = 'go'; o.goal = { path: findPath(cell(o), to), v, r }; }); }

// ---- words ----------------------------------------------------------------
// Lines stay up long enough to read slowly. tell() waits for the ▶ button; tapping a word says just that word.
// {dragon} and friends stand for what Penny has chosen; a lone / starts a new line of a poem; ___ is a gap for a word tile.
let mine = {}; try { mine = JSON.parse(localStorage.getItem('pack-mine')) || {}; } catch { /* private mode */ }
const keep = set => { Object.assign(mine, set); try { localStorage.setItem('pack-mine', JSON.stringify(mine)); } catch { /* private mode */ } };
const fill = text => text.replace(/\{(\w+)\}/g, (all, k) => mine[k] ?? DEFAULTS[k] ?? all);
const words = text => fill(text).split(' ').flatMap((w, i) => { if (w === '/') return [document.createElement('br')]; const s = document.createElement('span'), gap = w.split('___'); s.textContent = w; if (gap.length > 1) { const e = document.createElement('i'); e.className = 'gap'; e.textContent = '\u00a0'; s.replaceChildren(gap[0], e, gap[1]); return [' ', s]; } s.onclick = () => { idle = 0; s.classList.add('heard'); hear(w.replace(/’/g, "'").replace(/[^\w'-]/g, '')); }; return i ? [' ', s] : [s]; });
const para = text => { const p = document.createElement('p'); p.append(...words(text)); return p; };
// The back button: everything she has read is remembered, and can be paged through without disturbing what is waiting now.
let past = [], pastAt = 0;
const remember = p => { past.push(p); if (past.length > 60) past.shift(); };
function lookBack(i) {
  idle = 0; sfx.tap(); if (i >= past.length) { $('#past').hidden = true; return; } if (i < 0) return;
  const p = past[pastAt = i], d = DOGS.find(d => d.id === p.who), h = $('#past h2'); h.textContent = fill(p.title || (d ? d.name : p.who === 'penny' ? 'Penny' : p.who)); h.style.color = d ? d.color : ''; $('#past .text').replaceChildren(...p.text.map(para)); $('#past .paper').scrollTop = 0; $('#past .prev').disabled = !i; $('#past').hidden = false;
}
$('#say .prev').onclick = $('#page .prev').onclick = () => { wake(); lookBack(past.length - 1); }; $('#past .prev').onclick = () => lookBack(pastAt - 1); $('#past .go').onclick = () => lookBack(pastAt + 1);
let sayTimer = 0, sayAge = 0, onNext = null;
function say(who, text, hold = 4 + text.split(' ').length * 1.3) {
  const d = DOGS.find(d => d.id === who), b = $('#say b'), old = onNext; onNext = null; old?.();
  b.textContent = d ? d.name : who === 'penny' ? 'Penny' : fill(who); b.style.color = d ? d.color : '#8a4fc0';
  $('#say p').replaceChildren(...words(text));
  $('#next').hidden = true; $('#say .prev').hidden = !past.length; $('#say').hidden = false; sayTimer = hold; sayAge = 0;
}
const tell = (who, text) => new Promise(r => { say(who, text, Infinity); onNext = () => { remember({ who, text: [text] }); r(); }; $('#next').hidden = false; });
$('#next').onclick = () => { const r = onNext; if (!r) return; onNext = null; wake(); sfx.tap(); $('#say').hidden = true; sayTimer = 0; r(); };
// A sheet of paper: a story page, a note, or a puzzle whose answer is in the words.
// With `order` the options are steps to tap one after another; with `choice` every answer is right. It gives back the option that was picked.
// `any` means tap every right one, in any order. `no` marks a tile that never fits. `ink` stays invisible until the dragon glows.
function page({ title, text, options = [], book = false, order = false, any = false, choice = false, ink = false, hint, done }) {
  const el = $('#page'), go = el.querySelector('.go'), why = el.querySelector('.why'), opts = el.querySelector('.options'), txt = el.querySelector('.text'), multi = order || any, seq = options.filter(o => !o.no); el.querySelector('h2').textContent = fill(title); txt.replaceChildren(...text.map(para)); txt.className = ink ? 'text ink' : 'text';
  el.querySelector('.prev').hidden = !past.length; why.hidden = true; go.hidden = options.length > 0 || ink; el.querySelector('.look').hidden = !book; $('#say').hidden = true; el.hidden = false; el.firstElementChild.scrollTop = 0; idle = 0;
  const gaps = [...txt.querySelectorAll('.gap')]; gaps[0]?.classList.add('now');
  let next = 0, picked; const mixed = options.map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(([, o]) => o); if (order && mixed[0] === options[0]) mixed.push(mixed.shift()); // never dealt already in order
  return new Promise(r => {
    const press = (o, b) => {
      if (!go.hidden || b.classList.contains('yes')) return; let ok = o.ok || choice, note = o.why, bad = !ok;
      if (multi) { const right = any ? !o.no : o === seq[next]; bad = !right; ok = false; if (right) { b.classList.add('yes'); if (gaps[next]) { gaps[next].textContent = fill(o.say); gaps[next].classList.remove('now'); gaps[next + 1]?.classList.add('now'); } b.dataset.n = ++next; sfx.gem(); ok = next === seq.length; } else if (o.no) b.classList.add('no'); note = ok ? done : right ? (any ? 'Yes! Keep looking.' : 'Good! What comes next?') : o.why || hint; }
      else b.classList.add(ok ? 'yes' : 'no');
      why.replaceChildren(...words(note)); why.hidden = false; picked = o; if (ok) { go.hidden = false; sfx.win(); } else if (bad) sfx.bark(1.4); why.scrollIntoView({ block: 'nearest' });
    };
    opts.className = 'options' + (order ? ' order' : any ? ' order any' : choice ? ' choice' : ink ? ' glow' : '');
    opts.replaceChildren(...mixed.map(o => { const b = document.createElement('button'); b.textContent = fill(o.say); b.dataset.i = options.indexOf(o); if (multi) b.dataset.seq = seq.indexOf(o); else if (o.ok || choice) b.dataset.ok = 1; b.onclick = () => press(o, b); return b; }));
    if (ink) { const b = document.createElement('button'); b.dataset.ok = 1; b.textContent = fill('Ask {dragon} to glow'); b.onclick = () => { wake(); sfx.magic(); txt.classList.add('lit'); opts.replaceChildren(); go.hidden = false; }; opts.append(b); }
    go.onclick = () => { el.hidden = true; sfx.tap(); idle = 0; if (picked?.set) keep(picked.set); let n = 0; const read = text.map(t => t.replace(/___/g, () => seq[n++]?.say ?? '___')); remember({ title, text: picked && !multi ? [...read, picked.say] : read }); r(picked); };
  });
}
async function clue(id) { sfx.gem(); await page(CH.CLUES[id]); if (!clues.includes(id)) clues.push(id); const b = $('#clues'); b.classList.remove('new'); void b.offsetWidth; b.classList.add('new'); hud(); }
const entry = c => { const h = document.createElement('h3'); h.textContent = c.title; return [h, ...c.text.map(para)]; };
function openBook() { // this chapter's clues first, then the ones from earlier chapters
  $('#book h2').textContent = 'Clue Book'; const old = CHAPTERS.slice(0, chapter - 1).filter(c => bookOf(c) === bookOf(CH)).flatMap(c => { const h = document.createElement('h2'); h.textContent = c.CHAPTER.title; return [h, ...Object.values(c.CLUES).flatMap(entry)]; });
  $('#book .text').replaceChildren(...(clues.length ? clues.flatMap(id => entry(CH.CLUES[id])) : [para('No new clues yet. Keep your eyes open!')]), ...old); $('#book').hidden = false; $('#book .text').scrollTop = 0; sfx.tap();
}
$('#clues').onclick = $('#page .look').onclick = () => { if (playing) openBook(); }; $('#book .go').onclick = () => { $('#book').hidden = true; idle = 0; };
async function lines(list = []) { for (const l of list) await tell(...l); }
const ask = async id => { const o = await page(CH.PUZZLES[id]); if (o?.tale) await page(o.tale); };
const readBook = async () => { for (const [title, text] of CH.BOOK || []) await page({ title, text }); };
async function hatch(s) { // the last decision, and what comes of it
  await ask(s.choice); if (s.then) await ask(s.then); for (const p of CH.HATCH) await page(p);
  lit.add(s.id); sfx.magic(); sfx.win(); shake = .4; const [x, y] = mid(s.at); for (let i = 0; i < 4; i++) { burst(x, y - 20, ['#ffd84a', '#fff', '#ffb52e', '#f07fc0'], 40, 150); [...dogs, ...crowd].forEach(hopOnce); await wait(450); }
}
async function readNote(s) { busy = true; penny.path = []; if (s.talk) penny.dir = facing(mid(s.at)[0] - penny.x, mid(s.at)[1] - penny.y); await lines(s.before); if (s.note) await clue(s.note); await lines(s.after); if (s.choice) await hatch(s); for (const p of s.puzzles || []) await ask(p); if (s.note2) await clue(s.note2); await lines(s.end); if (s.choice) await readBook(); open.add(s.id); lit.add(s.id); advance(); busy = false; idle = 0; hud(); if (step === STEPS.length) finish(); else nextUp(); }
function hud() {
  $('#clues em').textContent = clues.length || '';
  const s = STEPS[step]; $('#goal span').textContent = fill(s ? s.goal : CH.allDone);
  $('#bar').querySelectorAll('button').forEach(b => {
    const d = dogs.find(d => d.id === b.dataset.id), tag = b.querySelector('em'); let off = false, note = '';
    if (d && fight) { off = !fight.turn || d.nap > 0 || fight.last === d.id; note = d.nap > 0 ? 'nap 💤' : fight.last === d.id ? 'resting' : ''; }
    if (!d) { note = '×' + treats; off = !treats || (fight && !fight.turn); }
    b.classList.toggle('off', !!off); tag.textContent = note;
    const best = fight ? fight.turn && idle > 18 && !off && b.dataset.id === fight.tip() : s?.need && Math.max(idle, lost) > 22 && nearStep() && DOGS.find(d => d.for === s.need).id === b.dataset.id && !busy;
    b.classList.toggle('pick', !!best);
  });
}
function mood() { const c = critter; $('#mood').hidden = !fight; if (fight) { $('#mood strong').textContent = `Cheer up ${c.name}!`; $('#mood div').textContent = '💛'.repeat(fight.mood) + '🤍'.repeat(c.mood - fight.mood); } }

// ---- effects --------------------------------------------------------------
function burst(x, y, colors, n = 14, v = 50, char = '') { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = v * (.4 + Math.random() * .8); fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, t: .9 + Math.random() * .4, c: colors[i % colors.length], char }); } }
const hopOnce = o => { o.hop = 1; };

// ---- finding the way -------------------------------------------------------
// A gold mark always floats over the next thing: ! for somebody to talk to, an arrow for something to look at.
// `lost` counts the seconds without getting any closer, even while she is walking. First an arrow appears beside Penny, then paw prints and a hint to read.
const LOST = { arrow: 8, words: 20, again: 25 };
let lost = 0, hinted = 0, best = Infinity, guideStep = -1, fresh = 0, tick = 0, route = null;
const person = s => s.who && CH.npcs.find(n => n.id === s.who);
function target() { // where the mark goes
  const s = STEPS[step]; if (!s) return null; if (s.fight) return critter && { x: critter.x, y: critter.y, up: (critter.flat ? img[critter.id + '_grumpy'].height : critter.size * critter.scale) + 10, talk: true };
  const n = person(s) || (s.talk && !s.board && CH.npcs.find(n => here(n) && Math.hypot(n.at[0] - s.at[0], n.at[1] - s.at[1]) < 1)), [x, y] = mid(n ? n.at : s.at); return { x, y, up: n ? img[n.id + '_iso'].height + (n.up || 0) + 8 : s.board ? 48 : s.need ? 44 : 28, talk: !!n || (s.talk && !s.board) };
}
// Could she walk there in a straight line? The arrow only ever points somewhere she can really go.
function openWay(x, y) { const n = Math.ceil(Math.hypot(x - penny.x, y - penny.y) / 5); for (let i = 1; i <= n; i++) if (!fits(penny.x + (x - penny.x) * i / n, penny.y + (y - penny.y) * i / n)) return false; return true; }
function measure() { // the real way there, around the walls
  const s = STEPS[step], n = person(s), to = (n ? [n.at[0], n.at[1] + 1] : s.stand || s.at).map(Math.floor), pts = [[penny.x, penny.y], ...findPath(cell(penny), to)]; let far = 0, aim = pts[1] || pts[0], clear = true;
  for (let i = 1; i < pts.length; i++) { far += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (clear && i > 1) { if (far < T * 6 && openWay(...pts[i])) aim = pts[i]; else clear = false; } }
  const t = target(); if (far < T * 1.2 && t) aim = [t.x, t.y]; route = { far, angle: Math.atan2(aim[1] - penny.y, aim[0] - penny.x), turn: facing(aim[0] - penny.x, aim[1] - penny.y) };
}
const WAYS = ['down', 'down and to the right', 'to the right', 'up and to the right', 'up', 'up and to the left', 'to the left', 'down and to the left'];
function guide(dt) {
  if (step !== guideStep) { guideStep = step; lost = hinted = tick = 0; best = Infinity; fresh = 6; } if (busy || fight || !STEPS[step]) { route = null; return; }
  if (!$('#book').hidden || !$('#past').hidden) return; // reading is never wandering
  if ((tick -= dt) <= 0) { tick = .2; measure(); if (route.far < best - T * 1.5) { best = route.far; lost = hinted = 0; } } lost += dt; fresh -= dt;
  if (lost < (hinted ? hinted + LOST.again : LOST.words) || (!$('#say').hidden && sayAge < 6)) return; hinted = lost; const s = STEPS[step];
  if (s.ask && nearStep()) return say('penny', s.ask, Infinity); showWay(); say('penny', `${s.goal}. ${route.far < T * 5 ? 'It’s very close! Walk right up to the gold mark.' : `Let’s try going ${WAYS[route.turn]}. Follow the gold arrow!`}`, 14);
}
const arrowOn = () => !!route && !busy && playing && route.far > T * 2.2 && (fresh > 0 || lost > LOST.arrow);
const nextUp = () => { const s = STEPS[step]; if (s && $('#say').hidden && !nearStep()) say('penny', `What’s next? ${s.goal}.`); };
function drawGuide() {
  const t = !busy && playing && target(), gold = (fillIt, w = 3) => { g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = '#4a2a10'; g.stroke(fillIt); g.fillStyle = '#ffd02e'; g.fill(fillIt); };
  if (t) {
    const y = Math.round(t.y - t.up + Math.sin(time * 4) * 3), p = new Path2D(); g.save(); g.translate(Math.round(t.x), y);
    if (t.talk) { p.rect(-3, -18, 6, 12); p.rect(-3, -3, 6, 5); } else { p.moveTo(-3, -16); p.lineTo(3, -16); p.lineTo(3, -7); p.lineTo(8, -7); p.lineTo(0, 2); p.lineTo(-8, -7); p.lineTo(-3, -7); p.closePath(); } gold(p, 4); g.restore();
  }
  if (arrowOn()) { const p = new Path2D(), out = 34 + Math.sin(time * 6) * 3; p.moveTo(-9, -4); p.lineTo(1, -4); p.lineTo(1, -10); p.lineTo(13, 0); p.lineTo(1, 10); p.lineTo(1, 4); p.lineTo(-9, 4); p.closePath(); g.save(); g.translate(penny.x + Math.cos(route.angle) * out, penny.y - 14 + Math.sin(route.angle) * out); g.rotate(route.angle); gold(p); g.restore(); }
}

// ---- exploring ------------------------------------------------------------
const nearStep = () => { const s = STEPS[step]; if (!s) return false; const [x, y] = mid(s.stand || s.at); return Math.hypot(penny.x - x, penny.y - y) < T * 6.2; };
let announced = -1;
function look() { const s = STEPS[step]; if (s?.see && announced !== step && nearStep() && ($('#say').hidden || sayAge > 5)) { announced = step; say('penny', s.see, Infinity); idle = lost = hinted = 0; } }

async function command(id) {
  wake(); idle = 0; if (!playing) return; if (fight) return fight.turn && fight.choose(id); if (busy) return;
  if (id === 'treat') { if (!treats) return; say('penny', 'Good dogs! Treats are best for grumpy critters.'); dogs.forEach(hopOnce); sfx.bark(1.3); return; }
  const d = dogs.find(d => d.id === id), s = STEPS[step];
  if (!s?.need || !nearStep()) { hopOnce(d); sfx.bark(d.id === 'virgil' ? .7 : 1.1); say(id, d.chat); if (id === 'virgil' && s) showWay(); return; }
  if (d.for !== s.need) { hopOnce(d); sfx.bark(1.2); return say('penny', `Good try, ${d.name}! ${s.ask}`); }
  busy = true; penny.path = []; hud();
  await runPath(d, s.stand); const [tx, ty] = mid(s.at); d.dir = facing(tx - d.x, ty - d.y); await wait(250);
  if (s.soft) { sfx.click(); await runTo(d, d.x + 7, d.y, 14); await wait(500); }
  else if (s.need === 'smash') { say(id, 'Here I go!'); await runTo(d, d.x - 34, d.y, 70); await wait(350); d.dir = 2; await runTo(d, tx - 16, d.y, 330); sfx.smash(); shake = .5; burst(tx, ty - 6, ['#94785f', '#c0a283', '#6d5b4a'], 34, 95); }
  if (s.need === 'magic') { sfx.magic(); burst(tx, ty - 16, ['#ffd84a', '#9a7bf5', '#fff'], 26, 45); }
  if (s.need === 'light') { sfx.magic(); burst(d.x, d.y - 14, ['#fff', '#ffe89a', '#9ad0ff'], 34, 90); }
  if (s.need === 'lock') { sfx.click(); await wait(400); sfx.click(); burst(tx, ty, ['#ffd84a', '#fff'], 14, 40); }
  if (s.need === 'song') hopOnce(d);
  if (s.puzzle) await page(CH.PUZZLES[s.puzzle]);
  if (s.need === 'song') singing(d); open.add(s.id); lit.add(s.id); hopOnce(d); d.mode = 'follow'; await lines([s.win]); if (s.clue) await clue(s.clue); await lines(s.after); advance(); busy = false; idle = 0; hud();
  if (step === STEPS.length) finish(); else nextUp();
}
async function singing(d) { sfx.song(); for (let i = 0; i < 5; i++) { fx.push({ x: d.x - 6, y: d.y - 24, vx: -26, vy: -16 - i * 3, t: 1.4, c: ['#f07fc0', '#ffd84a'][i % 2], char: '♪' }); await wait(200); } }
function showWay() { const s = STEPS[step]; if (!s) return; const p = findPath(cell(penny), (s.stand || s.at).map(Math.floor)); paws = []; let last = [penny.x, penny.y], k = 0; for (const q of p) { paws.push({ x: (last[0] + q[0]) / 2, y: (last[1] + q[1]) / 2, d: k++ * .09, a: facing(q[0] - last[0], q[1] - last[1]), t: 5 }); last = q; } }
async function finish() {
  const me = session; busy = true; sfx.win(); penny.act = 'cheer'; penny.actT = 0; for (let i = 0; i < 6; i++) { dogs.forEach(hopOnce); burst(penny.x, penny.y - 30, ['#ffd84a', '#f07fc0', '#9ad0ff', '#6fdc8c'], 16, 100); await wait(500); }
  if (me !== session) return; playing = false; const more = chapter < CHAPTERS.length, found = `You found ${clues.length} clues, ${gemCount} of ${GEMS.length} gems and ${CH.friends} new friend${CH.friends > 1 ? 's' : ''}.<br>${CH.outro}`, title = CH.theEnd ? 'The End' : CH.CHAPTER.title.split(':')[0] + ' is done!';
  try { localStorage.setItem('pack-done', Math.max(chapter, +localStorage.getItem('pack-done') || 0)); } catch { /* private mode */ } locks();
  if (more) { const end = CH.theEnd; openChapter(chapter + 1); $('#play').textContent = end ? 'Start Book Two' : 'Next chapter'; } else { $('#play').textContent = 'Play again'; $('#over').hidden = true; } $('#chapter').textContent = title; $('#cardtext').innerHTML = found; storyButton(); $('#card').hidden = false;
}

// ---- cheering up critters --------------------------------------------------
async function startFight() {
  const c = critter, side = c.side || (penny.x < c.x ? -1 : 1), gap = c.scale > 1 ? 92 : 74; busy = true; penny.path = [];
  fight = { turn: false, mood: 0, last: null, shield: false, boost: 0, dizzy: false, solved: false, round: 0, tip: () => { const can = i => fight.last !== i && !dogs.find(d => d.id === i).nap; return !fight.solved && can(c.need) ? c.need : dogs.some(d => d.nap) && can('zero') ? 'zero' : ['sally', 'virgil', 'disa', 'jack', 'zero'].find(can); } };
  hud(); mood(); sfx.grump(); shake = .3; c.dir = side < 0 ? 6 : 2; $('#say').hidden = true;
  await Promise.all([runTo(penny, c.x + side * (gap + 46), c.y, 90).then(() => { penny.dir = side < 0 ? 2 : 6; }), ...dogs.map((d, i) => { d.home = [c.x + side * (gap + (i % 2) * 24 - 12), c.y + (i - 2) * 23 + 4]; return runTo(d, ...d.home, 150).then(() => { d.dir = side < 0 ? 2 : 6; }); })]);
  await tell(c.name, c.hello); say('penny', c.hint, Infinity); fight.choose = choose; fight.turn = true; idle = 0; hud();
}
const roll = () => new Promise(done => { // she taps the die; every number helps
  const el = $('#dice'), txt = $('#die text'), out = $('#diceout'), n = 1 + Math.floor(Math.random() * 20); let state = 0; el.className = ''; el.hidden = false; txt.textContent = 20; out.textContent = 'Tap to roll!';
  $('#die').onclick = async () => { if (state) return; state = 1; wake(); sfx.dice(); el.className = 'roll'; out.textContent = '\u00a0'; for (let i = 0; i < 9; i++) { txt.textContent = 1 + Math.floor(Math.random() * 20); await wait(90); } const total = Math.min(20, n + fight.boost); txt.textContent = total; el.className = 'done'; const level = total >= 16 ? 3 : total >= 8 ? 2 : 1; out.textContent = (fight.boost ? `${n} + ${fight.boost} from the song! ` : '') + ['', 'Oops! Silly, but it helps.', 'Nice one!', 'WOW! Amazing!'][level]; fight.boost = 0; [null, sfx.tap, sfx.gem, sfx.win][level](); await wait(1500); el.hidden = true; done(level); };
});
async function choose(id) {
  const c = critter, me = session;
  if (id === 'treat') { if (!treats) return; treats--; fight.turn = false; dogs.forEach(d => { d.nap = 0; hopOnce(d); }); hopOnce(c); sfx.gem(); burst(c.x, c.y - 26, ['#ffd84a'], 8, 40, '♥'); await cheer(2); await tell('penny', 'Treats for everyone! Even grumpy critters love a snack.'); return after(); }
  const d = dogs.find(d => d.id === id); if (d.nap) return say('penny', `${d.name} is napping. Pick a friend!`); if (fight.last === id) return say('penny', `${d.name} just went. Pick a friend!`);
  fight.turn = false; hud(); $('#dicewhat').textContent = `${d.name}: ${d.move}`; const level = await roll(), side = d.x < c.x ? -1 : 1, near = c.scale > 1 ? 44 : 28; let hearts = level, quip; $('#say').hidden = true;
  if (id === 'virgil') { sfx.magic(); for (let i = 0; i < 3; i++) { burst(c.x, c.y - 20, ['#9a7bf5', '#ffd84a', '#fff'], 10 * level, 55); await wait(260); } quip = [id, ['', 'Ah. Bubbles. Close enough.', 'Twinkle and shine!', 'The BIG spell! Ta-da!'][level]]; }
  if (id === 'zero') { sfx.magic(); fight.shield = true; dogs.forEach(o => { if (o.nap) { o.nap = 0; hopOnce(o); } }); burst(d.x, d.y - 12, ['#9ad0ff', '#fff'], 24, 80); hearts = Math.max(1, level - 1); quip = [id, 'My shield will keep us all safe!']; }
  if (id === 'sally') { for (let i = 0; i < 2 + level; i++) { await runTo(d, c.x - side * near, c.y - 20 + (i % 2) * 30, 330); await runTo(d, c.x + side * near, c.y + 12 - (i % 2) * 30, 330); } sfx.smash(); hopOnce(c); fight.dizzy = level > 1; quip = [id, level > 1 ? 'ZOOMIES! Now it is dizzy!' : 'ZOOM... oops, I fell over!']; }
  if (id === 'jack') { await runTo(d, c.x + side * near, c.y + 6, 80); sfx.click(); burst(c.x, c.y - 14, ['#6fdc8c', '#fff'], 10 * level, 45); quip = [id, ['', 'I sneezed. Still sneaky!', 'Snip, snap, got it!', 'Too fast to see!'][level]]; }
  if (id === 'disa') { sfx.song(); for (let i = 0; i < 4 + level; i++) { fx.push({ x: d.x, y: d.y - 24, vx: -side * 50, vy: -14 + (i % 3) * 8, t: 1.5, c: ['#f07fc0', '#ffd84a'][i % 2], char: '♪' }); await wait(170); } fight.boost = 4; hearts = Math.max(1, level - 1); quip = [id, 'Aroo! The next roll gets 4 extra!']; }
  if (me !== session) return;
  const won = id === c.need && !fight.solved; if (won) { fight.solved = true; hearts += 2; burst(c.x, c.y - 30, ['#ffd84a', '#fff'], 24, 80); }
  await Promise.all([runTo(d, ...d.home, 170), cheer(hearts)]); d.dir = side < 0 ? 2 : 6; await tell(...quip); if (won) await tell('penny', c.solved); fight.last = id; after();
}
async function cheer(n) { for (let i = 0; i < n && fight.mood < critter.mood; i++) { fight.mood++; mood(); sfx.gem(); fx.push({ x: critter.x + (i % 3 - 1) * 12, y: critter.y - critter.size * critter.scale * .8, vx: 0, vy: -26, t: 1.2, c: '#ffcf3a', char: '♥' }); await wait(330); } }
async function after() {
  const c = critter; hud(); await wait(300); if (!fight) return; if (fight.mood >= c.mood) return calm();
  dogs.forEach(d => { if (d.nap && !--d.nap) hopOnce(d); });
  if (fight.dizzy) { fight.dizzy = false; hopOnce(c); await tell(c.name, 'Whoa. I am too dizzy to be grumpy.'); }
  else { sfx.grump(); shake = .45; hopOnce(c); await wait(600);
    if (fight.shield) { fight.shield = false; burst(dogs[2].x, dogs[2].y - 14, ['#9ad0ff', '#fff'], 30, 90); await tell('zero', `${c.grump} But my shield held, so we are all safe.`); }
    else { const up = dogs.filter(d => !d.nap && d.id !== c.need); if (up.length > 3) { const d = up[Math.floor(Math.random() * up.length)]; d.nap = 2; hud(); await tell('penny', `${c.grump} All that noise made ${d.name} sleepy. Time for a little nap.`); } else await tell('penny', `${c.grump} Stay close, pack!`); } }
  if (fight.round++ > 6) await cheer(1); // never drags on
  if (fight.mood >= c.mood) return calm(); say('penny', fight.solved ? 'It is working! Who should go next?' : c.hint, Infinity); fight.turn = true; idle = 0; hud();
}
async function calm() {
  const c = critter; sfx.win(); c.happy = true; hopOnce(c); burst(c.x, c.y - 26, ['#ffd84a', '#f07fc0', '#9ad0ff', '#6fdc8c'], 50, 110); dogs.forEach(d => { d.nap = 0; hopOnce(d); }); penny.act = 'cheer'; penny.actT = 0;
  await wait(1200); await tell(c.name, c.bye); penny.act = null; fight = null; mood(); const s = STEPS[step]; await clue(s.clue); await lines(s.after); for (const p of s.puzzles || []) await ask(p); open.add(s.id); lit.add(s.id); open.add(c.id); if (c.gone) burst(c.x, c.y - 24, ['#3b2a4a', '#8d87a2', '#fff'], 60, 120); else if (c.joins) { treats++; friends.push(c); } else { crowd.push(c); if (c.home) { const [x, y] = mid(c.home); runTo(c, x, y, 80).then(() => { c.dir = 1; }); } }
  say('penny', c.then); critter = null; advance(); dogs.forEach(d => { d.mode = 'follow'; }); busy = false; idle = 0; hud();
}

// ---- every frame -----------------------------------------------------------
function update(dt) {
  time += dt; for (const t of [...timers]) if ((t.t -= dt) <= 0) { timers.splice(timers.indexOf(t), 1); t.r(); }
  sayAge += dt; if (sayTimer > 0 && (sayTimer -= dt) <= 0) $('#say').hidden = true;
  shake = Math.max(0, shake - dt); if (penny.act) penny.actT += dt;
  const all = [penny, ...dogs, ...friends, ...crowd, ...(critter ? [critter] : [])]; for (const o of all) o.hop = Math.max(0, (o.hop || 0) - dt * 2.2);
  const px = penny.x, py = penny.y; penny.moving = false;
  for (const o of [penny, ...dogs, ...crowd]) if (o.goal) { const q = o.goal; o.moving = true; o.still = 0; if (!q.path.length || toward(o, ...q.path[0], q.v, dt)) { q.path.shift(); if (!q.path.length) { o.goal = null; o.moving = false; q.r(); } } }
  const push = !busy && playing && !penny.goal && steer(); if (push) { idle = 0; penny.path = []; penny.moving = walk(penny, push, 100, dt); }
  else if (!busy && penny.path.length) { // only the self-playing test walks by path
    penny.moving = true; if (toward(penny, ...penny.path[0], 88, dt)) penny.path.shift(); }
  const moved = Math.hypot(penny.x - px, penny.y - py); trailLen += moved; while (trailLen >= 1) { trailLen--; trail.push([penny.x, penny.y]); } if (trail.length > 400) trail.splice(0, trail.length - 400);
  [...dogs, ...friends].forEach((d, i) => { if (d.goal || (d.mode === 'go' && busy)) return; const [x, y] = trail[Math.max(0, trail.length - 1 - (i + 1) * 21)], far = Math.hypot(x - d.x, y - d.y); d.moving = far > 3 && !fight; if (d.moving) { toward(d, x, y, far > 30 ? 165 : 92, dt); d.still = 0; } });
  dogs.forEach(d => { if (!d.moving) d.still = (d.still || 0) + dt; });
  for (const f of fx) { f.t -= dt; f.x += f.vx * dt; f.y += f.vy * dt; if (!f.char) f.vy += 90 * dt; } fx = fx.filter(f => f.t > 0);
  for (const p of paws) p.t -= dt; paws = paws.filter(p => p.t > 0);
  if (!playing) return;
  gems = gems.filter(p => { const [x, y] = mid(p); if (![penny, ...dogs].some(o => Math.hypot(o.x - x, o.y - y) < 17)) return true; gemCount++; $('#gems span').textContent = gemCount; sfx.gem(); burst(x, y - 6, ['#ff6f9f', '#fff'], 8, 40); return false; });
  if (!busy) { look(); const s = STEPS[step]; if ((s?.note || s?.choice || s?.talk) && [s.at, person(s)?.at].some(a => a && Math.hypot(penny.x - mid(a)[0], penny.y - mid(a)[1]) < (s.talk ? 46 : 32))) readNote(s); if (s?.fight && Math.hypot(penny.x - critter.x, penny.y - critter.y) < T * (critter.scale > 1 ? 6 : 4.4)) startFight(); }
  const was = idle; const wasLost = lost; idle += dt; guide(dt); if (Math.floor(was) !== Math.floor(idle) || Math.floor(wasLost) !== Math.floor(lost)) hud();
}

let W = 0, H = 0, dpr = 1, dark, dg;
function resize() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; view.width = W * dpr; view.height = H * dpr; zoom = Math.max(1.75, Math.round(Math.min(W / 330, H / 265) * 4) / 4); [dark, dg] = canvas(Math.ceil(W / 8), Math.ceil(H / 8)); }
function glow(x, y, r, c, a = 1) { const k = zoom / 8, X = (x - cam[0]) * k + dark.width / 2, Y = (y - cam[1]) * k + dark.height * .46, R = r * k, q = dg.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.45, `rgba(${c},${a * .55})`); q.addColorStop(1, `rgba(${c},0)`); dg.fillStyle = q; dg.fillRect(X - R, Y - R, R * 2, R * 2); }
function sprite(im, size, col, row, x, y, feet, scale = 1) { g.drawImage(im, col * size, row * size, size, size, Math.round(x) - size / 2 * scale, Math.round(y) - feet * scale, size * scale, size * scale); }
const shadow = (x, y, w) => { g.fillStyle = '#1c102a50'; g.beginPath(); g.ellipse(x, y, w, w * .4, 0, 0, 7); g.fill(); };
const lift = o => Math.round(Math.sin((o.hop || 0) * Math.PI) * 11);

// Follow Penny, but lean toward the thing she needs to see so the buttons never hide it.
function peek() { const s = STEPS[step], x = penny.x, y = penny.y - 14; if (!s?.need || !nearStep()) return [x, y]; const [a, b] = mid(s.at); return [x + (a - x) * .4, y + (b - y) * .75]; }
function draw() {
  const focus = fight && critter ? [critter.x + (penny.x < critter.x ? -52 : 52), critter.y - 6] : peek(), ease = playing ? .09 : 1; cam[0] += (focus[0] - cam[0]) * ease; cam[1] += (focus[1] - cam[1]) * ease;
  const jx = shake ? Math.sin(time * 70) * 3 * shake : 0, z = zoom * dpr; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = CH.look.void || '#1c152c'; g.fillRect(0, 0, view.width, view.height); g.imageSmoothingEnabled = false;
  g.setTransform(z, 0, 0, z, Math.round(view.width / 2 - (cam[0] + jx) * z), Math.round(view.height * .46 - cam[1] * z));
  g.drawImage(floor, 0, 0); if (CH.look.sea) drawSea(g, cam, W / zoom, H / zoom, time);
  for (const p of paws) if (5 - p.t > p.d) { g.save(); g.translate(p.x, p.y); g.rotate(Math.PI - p.a * Math.PI / 4); g.globalAlpha = Math.min(1, p.t); g.fillStyle = '#fff2a8'; for (const [a, b, r] of [[0, 1.5, 3], [-3.6, -2, 1.5], [-1.2, -4, 1.5], [1.6, -4, 1.5], [3.8, -2, 1.5]]) { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); } g.restore(); }
  const list = [];
  for (const d of DOORS) if (!open.has(d.id) && d.kind) list.push([(d.box[3] + 1) * T - 4, () => drawDoor(g, d, time)]);
  for (const { id, at, k, on } of CH.lamps) { const [x, y] = mid(at); list.push([y, () => { shadow(x, y, 11 * k); g.drawImage(on || lit.has(id) ? img.lantern : img.lantern_off, x - 16 * k, y - 38 * k, 32 * k, 40 * k); }]); }
  for (const d of CH.decor) if (d.kind !== 'stairs') { const [x, y] = mid(d.at), im = decorArt(d), low = UNDERFOOT.includes(d.kind); list.push([low ? -1 : y + 4, () => { if (!low) shadow(x, y + 3, im.width * .42); g.drawImage(GLOWS.includes(d.kind) && !lit.has(CH.brightBy) ? dimmed(im) : im, Math.round(x - im.width / 2), Math.round(y + 6 - im.height)); }]); }
  STEPS.forEach((s, i) => { if (i > step && s.fight && !s.late) { const [x, y] = mid(s.at), c = CRITTERS[s.fight], im = img[s.fight + '_grumpy']; list.push([y, () => { shadow(x, y, 10 * c.scale); if (c.flat) g.drawImage(im, Math.round(x - im.width / 2), Math.round(y + 2 - im.height)); else sprite(im, c.size, 0, c.dir, x, y, c.feet, c.scale); }]); } });
  for (const n of CH.npcs.filter(here)) { const [x, y] = mid(n.at), asleep = n.sleeps && !lit.has(n.sleeps), c = CRITTERS[n.id]; list.push([y, () => { shadow(x, y, 12); const up = Math.sin(time * 2 + x) > .3 ? 1 : 0; if (c && !c.flat) sprite(img[n.id + (n.grumpy ? '_grumpy' : '_iso')], c.size, 0, n.dir, x, y - up, c.feet); else { const im = img[n.id + (asleep ? '_sleep' : '_iso')]; g.drawImage(im, Math.round(x - im.width / 2), Math.round(y + 2 - im.height) - (n.up || 0) - (asleep ? 0 : up)); } if (asleep) { g.fillStyle = '#fff'; g.font = '600 10px Fredoka'; g.fillText('z', x - 6, y - 26 - time * 6 % 8); g.fillText('Z', x, y - 33 - time * 6 % 8); } }]); }
  if (STEPS[step]?.board || CH.steps.some(s => s.board)) { const s = STEPS.find(s => s.board), [x, y] = mid(s.at); list.push([y - 9, () => { shadow(x, y - 8, 13); g.fillStyle = '#5b3a20'; g.fillRect(x - 11, y - 24, 3, 17); g.fillRect(x + 8, y - 24, 3, 17); g.fillStyle = '#3b2414'; g.fillRect(x - 16, y - 41, 32, 22); g.fillStyle = '#a86b3c'; g.fillRect(x - 15, y - 40, 30, 20); g.fillStyle = '#fff3d6'; g.fillRect(x - 11, y - 38, 13, 15); g.fillRect(x + 4, y - 37, 8, 9); g.fillStyle = '#8b6f9c'; for (let i = 0; i < 4; i++) g.fillRect(x - 9, y - 35 + i * 3, 9, 1); }]); }
  if (STEPS[step]?.note && !STEPS[step].board && !STEPS[step].talk) { const [x, y] = mid(STEPS[step].at), b = Math.round(Math.sin(time * 3) * 1.5); list.push([y - 8, () => { shadow(x, y, 8); g.fillStyle = '#3b2a4a'; g.fillRect(x - 7, y - 17 + b, 14, 16); g.fillStyle = '#fff3d6'; g.fillRect(x - 6, y - 16 + b, 12, 14); g.fillStyle = '#8b6f9c'; for (let i = 0; i < 4; i++) g.fillRect(x - 4, y - 14 + i * 3 + b, i === 3 ? 4 : 8, 1); }]); }
  for (const [x, y] of gems.map(mid)) if (!shaded(Math.floor(x / T), Math.floor((y - 6) / T))) list.push([y, () => { shadow(x, y, 5); g.drawImage(img.gem, Math.round(x) - 8, Math.round(y - 15 + Math.sin(time * 3 + x) * 2)); }]);
  for (const c of [...friends, ...crowd, ...(critter ? [critter] : [])]) list.push([c.y, () => { shadow(c.x, c.y, 10 * c.scale); if (c.flat) { const im = img[c.id + (c.happy ? '_iso' : '_grumpy')]; g.drawImage(im, Math.round(c.x - im.width / 2), Math.round(c.y + 2 - im.height - lift(c) - (c.fly ? c.fly + Math.round(Math.sin(time * 4) * 2) : 0) - (Math.sin(time * 2.4) > .3 ? 1 : 0) - (c.moving ? Math.abs(Math.sin(c.walk)) * 6 : 0))); } const breathe = c.moving ? 1 + Math.floor(c.walk) % 6 : 0; if (!c.flat) sprite(img[c.id + (c.happy ? '_iso' : '_grumpy')], c.size, breathe, c.dir, c.x, c.y - lift(c) - (!c.moving && Math.sin(time * 2.4) > .3 ? 1 : 0), c.feet, c.scale); if (!c.happy && Math.sin(time * 3) > -.2) { g.fillStyle = '#ff8c7a'; g.font = `700 ${11 * c.scale}px Fredoka`; g.fillText('✦', c.x + 9 * c.scale, c.y - c.size * c.scale * .8); } }]);
  for (const d of dogs) list.push([d.y, () => { shadow(d.x, d.y, 10); const sit = d.nap > 0 || (!fight && !d.moving && d.still > 1.6 && !busy); if (sit) drawDog(g, d.id, d.x, d.y, 0, Math.min(8, d.nap ? 8 : Math.floor((d.still - 1.6) * 12)), true); else drawDog(g, d.id, d.x, d.y - lift(d), d.dir, d.moving ? 1 + Math.floor(d.walk) % 6 : 0); if (d.nap) { g.fillStyle = '#fff'; g.font = '600 10px Fredoka'; g.fillText('z', d.x + 12, d.y - 26 - time * 6 % 8); g.fillText('Z', d.x + 17, d.y - 33 - time * 6 % 8); } if (fight?.shield) { g.strokeStyle = `rgba(154,208,255,${.55 + Math.sin(time * 5) * .25})`; g.lineWidth = 1.5; g.beginPath(); g.arc(d.x, d.y - 13, 19, 0, 7); g.stroke(); } }]);
  list.push([penny.y, () => { shadow(penny.x, penny.y, 9); if (penny.act) { const f = Math.floor(penny.actT * 10); sprite(img.penny_cheer, 52, f < 9 ? f : 3 + (f - 3) % 6, 0, penny.x, penny.y, 43); } else if (penny.moving) sprite(img.penny_iso, 44, 1 + Math.floor(penny.walk * .8) % 6, penny.dir, penny.x, penny.y, 39); else sprite(img.penny_iso, 44, 0, penny.dir, penny.x, penny.y - (Math.sin(time * 2.2) > .5 ? 1 : 0), 39); }]);
  list.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
  // light: a dim purple room, warmed by lanterns, Penny and (later) Zero
  dg.globalCompositeOperation = 'source-over'; dg.fillStyle = lit.has(CH.brightBy) ? CH.bright : CH.dim; dg.fillRect(0, 0, dark.width, dark.height);
  if (CH.dark && !lit.has(CH.dark.id)) { const k = zoom / 8, [a, b, c, d] = CH.dark.box; dg.fillStyle = '#0a0716'; dg.fillRect((a * T - cam[0]) * k + dark.width / 2, (b * T - cam[1]) * k + dark.height * .46, (c - a + 1) * T * k, (d - b + 1) * T * k); }
  dg.globalCompositeOperation = 'lighter'; const f = 1 + Math.sin(time * 7) * .02; glow(penny.x, penny.y - 12, 105, '255,214,160', .55);
  for (const l of CH.lamps) if (lampOn(l)) glow(...mid([l.at[0], l.at[1] - l.k]), l.r * f, l.k > 1 ? '255,196,120' : '255,190,110', .8);
  for (const d of CH.decor) if (d.kind === 'candle') { const [x, y] = mid(d.at); glow(x, y - 22, 85 * f, '255,200,120', .6); } else if (GLOWS.includes(d.kind) && lit.has(CH.brightBy)) { const [x, y] = mid(d.at); glow(x, y - 16 * d.k, (50 + 50 * d.k) * f, { pink: '255,150,215', blue: '130,200,255', gold: '255,205,120' }[d.color], .6); }
  for (const c of friends) if (c.fly) glow(c.x, c.y - 18, 62 * f, '255,205,110', .5);
  if (CH.dark && lit.has('dark')) { const z0 = dogs[1]; glow(z0.x, z0.y - 12, 95, '190,220,255', .55); const [a, b, c, d] = CH.dark.box; glow((a + c + 1) / 2 * T, (b + d + 1) / 2 * T, 190, '220,225,255', .5); }
  for (const d of DOORS) if (d.kind === 'song' && !open.has(d.id)) glow(...mid([d.box[2], d.box[1]]), 60, '190,130,255', .7); if (STEPS[step]?.note) glow(...mid(STEPS[step].at), 60, '255,240,190', .9); if (critter) glow(critter.x, critter.y - 14, 70 * critter.scale, critter.happy ? '255,220,170' : '210,150,220', .45);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.imageSmoothingEnabled = true; g.drawImage(dark, 0, 0, view.width, view.height); g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false;
  g.setTransform(z, 0, 0, z, Math.round(view.width / 2 - cam[0] * z), Math.round(view.height * .46 - cam[1] * z));
  for (const p of fx) { g.globalAlpha = Math.min(1, p.t * 2); g.fillStyle = p.c; if (p.char) { g.font = '700 15px Fredoka'; g.fillText(p.char, p.x - 5, p.y); } else g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); } g.globalAlpha = 1; drawGuide();
}

// ---- starting up -----------------------------------------------------------
// The joystick: put a finger down anywhere on the floor and slide. It appears under the finger and trails along if she slides far.
// A quick tap on the thing she is stuck on repeats the question. Arrow keys and WASD work too.
const REACH = 54, stick = { id: null, x: 0, y: 0, dx: 0, dy: 0 }, keys = new Set(), pad = $('#stick'), knob = pad.firstElementChild;
function showStick() { const on = stick.id !== null; pad.classList.toggle('on', on); pad.style.left = on ? stick.x + 'px' : ''; pad.style.top = on ? stick.y + 'px' : ''; knob.style.transform = `translate(${stick.dx}px, ${stick.dy}px)`; }
function letGo() { stick.id = null; stick.dx = stick.dy = 0; showStick(); }
view.addEventListener('pointerdown', e => { wake(); idle = 0; if (!playing || stick.id !== null) return; try { view.setPointerCapture(e.pointerId); } catch { /* finger already gone */ } Object.assign(stick, { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, far: 0, at: e.timeStamp }); showStick(); });
view.addEventListener('pointermove', e => { if (e.pointerId !== stick.id) return; let dx = e.clientX - stick.x, dy = e.clientY - stick.y; const d = Math.hypot(dx, dy); stick.far = Math.max(stick.far, d); if (d > REACH) { const over = 1 - REACH / d; stick.x += dx * over; stick.y += dy * over; dx -= dx * over; dy -= dy * over; } stick.dx = dx; stick.dy = dy; showStick(); });
view.addEventListener('pointerup', e => {
  if (e.pointerId !== stick.id) return; const tap = stick.far < 10 && e.timeStamp - stick.at < 350; letGo(); if (!tap || !playing || busy) return;
  const x = (e.clientX - W / 2) / zoom + cam[0], y = (e.clientY - H * .46) / zoom + cam[1], s = STEPS[step];
  if (s?.need && nearStep()) { const [a, b] = mid(s.at); if (Math.hypot(a - x, b - 14 - y) < 34) say('penny', s.ask); }
});
for (const ev of ['pointercancel', 'lostpointercapture']) view.addEventListener(ev, e => { if (e.pointerId === stick.id) letGo(); });
const KEYS = { ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0], ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1] }, keyOf = e => e.key.length === 1 ? e.key.toLowerCase() : e.key;
addEventListener('keydown', e => { if (KEYS[keyOf(e)] && !e.metaKey && !e.ctrlKey) { keys.add(keyOf(e)); e.preventDefault(); } }); addEventListener('keyup', e => keys.delete(keyOf(e))); addEventListener('blur', () => { keys.clear(); letGo(); });
function steer() { // which way, and how hard, from 0 to 1
  let x = stick.dx / REACH, y = stick.dy / REACH; for (const k of keys) { x += KEYS[k][0]; y += KEYS[k][1]; }
  const d = Math.hypot(x, y); return d < .16 ? null : [x / d, y / d, Math.min(1, .35 + d * .65)];
}
for (const ev of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(ev, e => e.preventDefault());
addEventListener('resize', resize);
$('#goal').onclick = () => { wake(); idle = 0; if (!playing || busy) return; showWay(); if (STEPS[step]) say('penny', STEPS[step].goal + '.'); };
async function begin(save) { wake(); reset(save); $('#card').hidden = true; past = []; playing = true; if (save) return say('penny', `Now, where were we? ${STEPS[step].goal}.`); busy = true; for (const p of CH.INTRO) await page(p); busy = false; say('penny', 'Come on, pack! Slide your finger to walk.'); }
$('#play').onclick = () => begin(loadSave()); $('#over').onclick = () => { store(false); begin(); };

// The title card. Every chapter can be opened from here; the last one played is picked first.
function openChapter(n) {
  chapter = n; useChapter(n); try { localStorage.setItem('pack-chapter', n); } catch { /* private mode */ } const saved = loadSave();
  $('#chapter').textContent = CH.CHAPTER.title; $('#cardtext').innerHTML = CH.CHAPTER.blurb; $('#play').textContent = saved ? 'Keep going' : 'Play'; $('#play').hidden = false; $('#over').hidden = !saved; showBook(bookOf(CH)); [...$('#chapters').children].forEach((b, i) => b.classList.toggle('on', i === n - 1));
  if (ready) { floor = buildFloor(); reset(saved); }
}
let ready = false;
// Two books share the title card: the chosen one shows its six chapters. A finished Book Two leaves a real story behind to read again.
const numberOf = i => CHAPTERS.slice(0, i + 1).filter(c => bookOf(c) === bookOf(CHAPTERS[i])).length;
function showBook(n) { [...$('#chapters').children].forEach((b, i) => { b.hidden = bookOf(CHAPTERS[i]) !== n; }); [...$('#books').children].forEach((b, i) => b.classList.toggle('on', i === n - 1)); }
BOOKS.forEach((k, i) => { const b = document.createElement('button'), s = document.createElement('small'); s.textContent = k.title; b.append(k.name, s); b.onclick = () => { wake(); sfx.tap(); const all = CHAPTERS.map((c, j) => j + 1).filter(j => bookOf(CHAPTERS[j - 1]) === i + 1), can = all.filter(unlocked); if (can.length) return openChapter(can.at(-1)); showBook(i + 1); $('#play').hidden = $('#over').hidden = true; $('#chapter').textContent = k.title; $('#cardtext').textContent = 'Finish Book One first. No peeking!'; }; $('#books').append(b); });
function storyButton() { let done = 0; try { done = +localStorage.getItem('pack-done') || 0; } catch { /* private mode */ } $('#story').hidden = done < CHAPTERS.length; $('#story').textContent = '📖 ' + fill('{title}'); }
$('#story').onclick = () => { sfx.tap(); $('#book h2').textContent = fill('{title}'); $('#book .text').replaceChildren(...CHAPTERS.at(-1).BOOK.flatMap(([title, text]) => entry({ title, text }))); $('#book').hidden = false; $('#book .text').scrollTop = 0; };
// Chapters open one by one, so nobody sees the ending early. One and two were always open.
function unlocked(n) { if (n < 3) return true; try { return n <= (+localStorage.getItem('pack-done') || 0) + 1; } catch { return true; } }
function locks() { [...$('#chapters').children].forEach((b, i) => b.classList.toggle('locked', !unlocked(i + 1))); } CHAPTERS.forEach((c, i) => { const b = document.createElement('button'); b.textContent = numberOf(i); b.setAttribute('aria-label', c.CHAPTER.title); let hold; b.onclick = () => { wake(); if (!unlocked(i + 1)) { sfx.bark(1.2); $('#cardtext').textContent = `Finish ${numberOf(i) === 1 ? 'Book One' : 'chapter ' + (numberOf(i) - 1)} first. No peeking!`; return; } sfx.tap(); openChapter(i + 1); }; $('#chapters').append(b);
  // for grown-ups: hold a locked chapter for three seconds to open it anyway
  b.onpointerdown = () => { hold = setTimeout(() => { try { localStorage.setItem('pack-done', Math.max(i, +localStorage.getItem('pack-done') || 0)); } catch { /* private mode */ } locks(); openChapter(i + 1); }, 3000); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(hold); });
locks(); storyButton();
let first = 1; try { first = Math.min(CHAPTERS.length, +localStorage.getItem('pack-chapter') || 1); } catch { /* private mode */ } openChapter(first);
const art = Promise.all([loadArt(), document.fonts.load('600 16px Fredoka')]), splash = playSplash(art); await art; ready = true; floor = buildFloor(); resize();
for (const d of [...DOGS, { id: 'treat', name: 'Treats', cls: 'Cheer up!', color: '#d99a2b' }]) {
  const b = document.createElement('button'); b.dataset.id = d.id; b.style.setProperty('--c', d.color);
  let pic; if (d.id === 'treat') { [pic] = canvas(36, 33); const q = pic.getContext('2d'); q.fillStyle = '#5b3412'; q.fillRect(9, 12, 18, 10); for (const [x, y] of [[5, 8], [5, 17], [23, 8], [23, 17]]) q.fillRect(x, y, 8, 9); q.fillStyle = '#e3aa5b'; q.fillRect(9, 13, 18, 8); for (const [x, y] of [[6, 9], [6, 18], [24, 9], [24, 18]]) q.fillRect(x, y, 6, 7); } else pic = portrait(d.id);
  b.append(pic, d.name); const c = document.createElement('small'); c.textContent = d.cls; b.append(c, document.createElement('em')); b.onclick = () => command(d.id); $('#bar').append(b);
  if (d.id !== 'treat') { const l = document.createElement('div'), n = document.createElement('small'); n.textContent = d.cls; l.append(portrait(d.id), d.name, n); $('#lineup').append(l); }
}
reset(loadSave()); let last = performance.now();
(function frame(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; for (let i = 0; i < SPEED; i++) update(dt); draw(); requestAnimationFrame(frame); })(last);
await splash;
if (location.search.includes('speed')) window.game = { update, draw, get s() { return { step, chapter, friends, crowd, busy, fight, penny, dogs, critter, gemCount, treats, playing, paws, zoom, cam, lost, route, target: target(), arrow: arrowOn() }; }, command, tapTile: (x, y) => { idle = 0; if (!busy) penny.path = findPath(cell(penny), [x, y]); } };
