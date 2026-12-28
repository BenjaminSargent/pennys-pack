// Penny's Pack, prototype: one floor, five tricks, two critters to cheer up.
import { T, DOGS, DOORS, ROOMS, GEMS, START, STEPS, CRITTERS, SIZE } from './data.js';
import { img, canvas, loadArt, drawDog, portrait, buildFloor, drawDoor, isFloor, doorAt } from './art.js';
import { sfx, speak, wake, opts, setVoice } from './sound.js';

const $ = s => document.querySelector(s), view = $('#view'), g = view.getContext('2d');
const SPEED = +new URLSearchParams(location.search).get('speed') || 1; // ?speed=4 to test quickly
const mid = ([x, y]) => [x * T + T / 2, y * T + T / 2 + 6];
const wait = ms => new Promise(r => timers.push({ t: ms / 1000, r }));
let timers = [], time = 0, floor, penny, dogs, trail, trailLen, friends, critter, step, open, lit, gems, gemCount, treats, busy, playing = false, fight = null, idle = 0, paws = [], fx = [], cam = [0, 0], zoom = 3, shake = 0, session = 0;

function reset() {
  session++; timers = []; // anything still waiting from an earlier game never wakes up
  const [x, y] = mid(START);
  penny = { x, y, dir: 2, walk: 0, path: [], act: null };
  trail = Array.from({ length: 131 }, (_, i) => [x - 130 + i, y]); trailLen = 0;
  dogs = DOGS.map((d, i) => ({ ...d, x: x - (i + 1) * 21, y, dir: 2, walk: 0, still: 0, mode: 'follow', nap: 0, hop: 0 }));
  friends = []; step = 0; open = new Set(); lit = new Set(); gems = GEMS.map(p => mid(p)); gemCount = 0; treats = 2; busy = false; fight = null; fx = []; paws = []; critter = null; idle = 0;
  placeCritter(); hud(); $('#gems span').textContent = 0; $('#mood').hidden = true; $('#dice').hidden = true;
}
function placeCritter() { const s = STEPS[step]; if (s?.fight) { const [x, y] = mid(s.at); critter = { id: s.fight, ...CRITTERS[s.fight], x, y, dir: s.fight === 'bear' ? 1 : 7, walk: 0, hop: 0, happy: false }; } }

// ---- getting around -------------------------------------------------------
const walkable = (x, y) => { if (!isFloor(x, y)) return false; const d = doorAt(x, y); if (d && !open.has(d.id)) return false; return !(x >= 35 && y <= 8 && !lit.has('dark')); };
const cell = o => [Math.floor(o.x / T), Math.floor((o.y - 6) / T)];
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
let sayTimer = 0;
function say(who, text, hold = 4.5) { const d = DOGS.find(d => d.id === who), b = $('#say b'); b.textContent = d ? d.name : who === 'penny' ? 'Penny' : who; b.style.color = d ? d.color : '#8a4fc0'; $('#say p').textContent = text; $('#say').hidden = false; sayTimer = hold; speak(text); }
function hud() {
  const s = STEPS[step]; $('#goal span').textContent = s ? s.goal : 'All the lanterns are lit!';
  $('#bar').querySelectorAll('button').forEach(b => {
    const d = dogs.find(d => d.id === b.dataset.id), tag = b.querySelector('em'); let off = false, note = '';
    if (d && fight) { off = !fight.turn || d.nap > 0 || fight.last === d.id; note = d.nap > 0 ? 'nap 💤' : fight.last === d.id ? 'resting' : ''; }
    if (!d) { note = '×' + treats; off = !treats || (fight && !fight.turn); }
    b.classList.toggle('off', !!off); tag.textContent = note;
    const best = fight ? fight.turn && idle > 6 && !off && b.dataset.id === fight.tip() : s?.need && idle > 7 && nearStep() && DOGS.find(d => d.for === s.need).id === b.dataset.id && !busy;
    b.classList.toggle('pick', !!best);
  });
}
function mood() { const c = critter; $('#mood').hidden = !fight; if (fight) { $('#mood strong').textContent = `Cheer up ${c.name}!`; $('#mood div').textContent = '💛'.repeat(fight.mood) + '🤍'.repeat(c.mood - fight.mood); } }

// ---- effects --------------------------------------------------------------
function burst(x, y, colors, n = 14, v = 50, char = '') { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = v * (.4 + Math.random() * .8); fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, t: .9 + Math.random() * .4, c: colors[i % colors.length], char }); } }
const hopOnce = o => { o.hop = 1; };

// ---- exploring ------------------------------------------------------------
const nearStep = () => { const s = STEPS[step]; if (!s) return false; const [x, y] = mid(s.stand || s.at); return Math.hypot(penny.x - x, penny.y - y) < T * 6.2; };
let announced = -1;
function look() { const s = STEPS[step]; if (s?.see && announced !== step && nearStep()) { announced = step; say('penny', s.see); idle = 0; } }

async function command(id) {
  wake(); idle = 0; if (!playing) return; if (fight) return fight.turn && fight.choose(id); if (busy) return;
  if (id === 'treat') { if (!treats) return; say('penny', 'Good dogs! Treats are best for grumpy critters.'); dogs.forEach(hopOnce); sfx.bark(1.3); return; }
  const d = dogs.find(d => d.id === id), s = STEPS[step];
  if (!s?.need || !nearStep()) { hopOnce(d); sfx.bark(d.id === 'virgil' ? .7 : 1.1); say(id, d.chat); if (id === 'virgil' && s) showWay(); return; }
  if (d.for !== s.need) { hopOnce(d); sfx.bark(1.2); return say('penny', `Good try, ${d.name}! ${s.ask}`); }
  busy = true; penny.path = []; hud();
  await runPath(d, s.stand); const [tx, ty] = mid(s.at); d.dir = facing(tx - d.x, ty - d.y); await wait(250);
  if (s.need === 'smash') { say(id, 'Here I go!'); await runTo(d, d.x - 34, d.y, 70); await wait(350); d.dir = 2; await runTo(d, tx - 16, d.y, 330); sfx.smash(); shake = .5; burst(tx, ty - 6, ['#94785f', '#c0a283', '#6d5b4a'], 34, 95); }
  if (s.need === 'magic') { sfx.magic(); burst(tx, ty - 16, ['#ffd84a', '#9a7bf5', '#fff'], 26, 45); }
  if (s.need === 'light') { sfx.magic(); burst(d.x, d.y - 14, ['#fff', '#ffe89a', '#9ad0ff'], 34, 90); }
  if (s.need === 'lock') { sfx.click(); await wait(400); sfx.click(); burst(tx, ty, ['#ffd84a', '#fff'], 14, 40); }
  if (s.need === 'song') { sfx.song(); for (let i = 0; i < 5; i++) { fx.push({ x: d.x - 6, y: d.y - 24, vx: -26, vy: -16 - i * 3, t: 1.4, c: ['#f07fc0', '#ffd84a'][i % 2], char: '♪' }); await wait(200); } }
  open.add(s.id); lit.add(s.id); hopOnce(d); say(...s.win); step++; placeCritter(); d.mode = 'follow'; busy = false; idle = 0; hud();
  if (step === STEPS.length) finish();
}
function showWay() { const s = STEPS[step]; if (!s) return; const p = findPath(cell(penny), (s.stand || s.at).map(Math.floor)); paws = []; let last = [penny.x, penny.y], k = 0; for (const q of p) { paws.push({ x: (last[0] + q[0]) / 2, y: (last[1] + q[1]) / 2, d: k++ * .09, a: facing(q[0] - last[0], q[1] - last[1]), t: 5 }); last = q; } }
async function finish() {
  const me = session; busy = true; sfx.win(); penny.act = 'cheer'; penny.actT = 0; for (let i = 0; i < 6; i++) { dogs.forEach(hopOnce); burst(critter ? critter.x : penny.x, penny.y - 30, ['#ffd84a', '#f07fc0', '#9ad0ff', '#6fdc8c'], 16, 100); await wait(500); }
  if (me !== session) return; playing = false; $('#card h1').textContent = 'You did it!'; $('#cardtext').innerHTML = `The great lantern is glowing again.<br>You found ${gemCount} of ${GEMS.length} gems and made 2 new friends!`; $('#play').textContent = 'Play again'; $('#card').hidden = false; speak('You did it! The great lantern is glowing again.');
}

// ---- cheering up critters --------------------------------------------------
async function startFight() {
  const c = critter, side = penny.x < c.x ? -1 : 1, gap = c.scale > 1 ? 92 : 74; busy = true; penny.path = [];
  fight = { turn: false, mood: 0, last: null, shield: false, boost: 0, dizzy: false, solved: false, round: 0, tip: () => { const can = i => fight.last !== i && !dogs.find(d => d.id === i).nap; return !fight.solved && can(c.need) ? c.need : dogs.some(d => d.nap) && can('zero') ? 'zero' : ['sally', 'virgil', 'disa', 'jack', 'zero'].find(can); } };
  hud(); mood(); sfx.grump(); shake = .3; c.dir = side < 0 ? 6 : 2; say(c.name, c.hello);
  await Promise.all([runTo(penny, c.x + side * (gap + 46), c.y, 90).then(() => { penny.dir = side < 0 ? 2 : 6; }), ...dogs.map((d, i) => { d.home = [c.x + side * (gap + (i % 2) * 24 - 12), c.y + (i - 2) * 23 + 4]; return runTo(d, ...d.home, 150).then(() => { d.dir = side < 0 ? 2 : 6; }); })]);
  await wait(1700); say('penny', c.hint, 7); await wait(1200); fight.choose = choose; fight.turn = true; idle = 0; hud();
}
const roll = () => new Promise(done => { // she taps the die; every number helps
  const el = $('#dice'), txt = $('#die text'), out = $('#diceout'), n = 1 + Math.floor(Math.random() * 20); let state = 0; el.className = ''; el.hidden = false; txt.textContent = 20; out.textContent = 'Tap to roll!';
  $('#die').onclick = async () => { if (state) return; state = 1; wake(); sfx.dice(); el.className = 'roll'; out.textContent = '\u00a0'; for (let i = 0; i < 9; i++) { txt.textContent = 1 + Math.floor(Math.random() * 20); await wait(90); } const total = Math.min(20, n + fight.boost); txt.textContent = total; el.className = 'done'; const level = total >= 16 ? 3 : total >= 8 ? 2 : 1; out.textContent = (fight.boost ? `${n} + ${fight.boost} from the song! ` : '') + ['', 'Oops! Silly, but it helps.', 'Nice one!', 'WOW! Amazing!'][level]; fight.boost = 0; [null, sfx.tap, sfx.gem, sfx.win][level](); await wait(1500); el.hidden = true; done(level); };
});
async function choose(id) {
  const c = critter, me = session;
  if (id === 'treat') { if (!treats) return; treats--; fight.turn = false; dogs.forEach(d => { d.nap = 0; hopOnce(d); }); hopOnce(c); sfx.gem(); say('penny', 'Treats for everyone!'); burst(c.x, c.y - 26, ['#ffd84a'], 8, 40, '♥'); await cheer(2); return after(); }
  const d = dogs.find(d => d.id === id); if (d.nap) return say('penny', `${d.name} is napping. Pick a friend!`); if (fight.last === id) return say('penny', `${d.name} just went. Pick a friend!`);
  fight.turn = false; hud(); $('#dicewhat').textContent = `${d.name}: ${d.move}`; const level = await roll(), side = d.x < c.x ? -1 : 1, near = c.scale > 1 ? 44 : 28; let hearts = level;
  if (id === 'virgil') { sfx.magic(); for (let i = 0; i < 3; i++) { burst(c.x, c.y - 20, ['#9a7bf5', '#ffd84a', '#fff'], 10 * level, 55); await wait(260); } say(id, ['', 'Ah. Bubbles. Close enough.', 'Twinkle and shine!', 'The BIG spell! Ta-da!'][level]); }
  if (id === 'zero') { sfx.magic(); fight.shield = true; dogs.forEach(o => { if (o.nap) { o.nap = 0; hopOnce(o); } }); burst(d.x, d.y - 12, ['#9ad0ff', '#fff'], 24, 80); hearts = Math.max(1, level - 1); say(id, 'My shield will keep us all safe!'); }
  if (id === 'sally') { for (let i = 0; i < 2 + level; i++) { await runTo(d, c.x - side * near, c.y - 20 + (i % 2) * 30, 330); await runTo(d, c.x + side * near, c.y + 12 - (i % 2) * 30, 330); } sfx.smash(); hopOnce(c); fight.dizzy = level > 1; say(id, level > 1 ? 'ZOOMIES! Now it is dizzy!' : 'ZOOM... oops, I fell over!'); }
  if (id === 'jack') { await runTo(d, c.x + side * near, c.y + 6, 80); sfx.click(); burst(c.x, c.y - 14, ['#6fdc8c', '#fff'], 10 * level, 45); say(id, ['', 'I sneezed. Still sneaky!', 'Snip, snap, got it!', 'Too fast to see!'][level]); }
  if (id === 'disa') { sfx.song(); for (let i = 0; i < 4 + level; i++) { fx.push({ x: d.x, y: d.y - 24, vx: -side * 50, vy: -14 + (i % 3) * 8, t: 1.5, c: ['#f07fc0', '#ffd84a'][i % 2], char: '♪' }); await wait(170); } fight.boost = 4; hearts = Math.max(1, level - 1); say(id, 'Aroo! The next roll gets 4 extra!'); }
  if (me !== session) return; await wait(700);
  if (id === c.need && !fight.solved) { fight.solved = true; hearts += 2; say('penny', c.solved); burst(c.x, c.y - 30, ['#ffd84a', '#fff'], 24, 80); }
  await Promise.all([runTo(d, ...d.home, 170), cheer(hearts)]); d.dir = side < 0 ? 2 : 6; fight.last = id; after();
}
async function cheer(n) { for (let i = 0; i < n && fight.mood < critter.mood; i++) { fight.mood++; mood(); sfx.gem(); fx.push({ x: critter.x + (i % 3 - 1) * 12, y: critter.y - critter.size * critter.scale * .8, vx: 0, vy: -26, t: 1.2, c: '#ffcf3a', char: '♥' }); await wait(330); } }
async function after() {
  const c = critter; hud(); await wait(1100); if (!fight) return; if (fight.mood >= c.mood) return calm();
  dogs.forEach(d => { if (d.nap && !--d.nap) hopOnce(d); });
  if (fight.dizzy) { fight.dizzy = false; say(c.name, 'Whoa. Dizzy...'); hopOnce(c); await wait(1400); }
  else { say(c.name, c.grump); sfx.grump(); shake = .45; hopOnce(c); await wait(1000);
    if (fight.shield) { fight.shield = false; burst(dogs[2].x, dogs[2].y - 14, ['#9ad0ff', '#fff'], 30, 90); say('zero', 'The shield held! We are all okay.'); }
    else { const up = dogs.filter(d => !d.nap && d.id !== c.need); if (up.length > 3) { const d = up[Math.floor(Math.random() * up.length)]; d.nap = 2; say('penny', `${d.name} needs a little nap.`); } else say('penny', 'Good pack! Stay close.'); }
    await wait(1500); }
  if (fight.round++ > 6) await cheer(1); // never drags on
  if (fight.mood >= c.mood) return calm(); fight.turn = true; idle = 0; hud();
}
async function calm() {
  const c = critter; sfx.win(); c.happy = true; hopOnce(c); burst(c.x, c.y - 26, ['#ffd84a', '#f07fc0', '#9ad0ff', '#6fdc8c'], 50, 110); say(c.name, c.bye); dogs.forEach(d => { d.nap = 0; hopOnce(d); }); penny.act = 'cheer'; penny.actT = 0;
  await wait(2600); penny.act = null; fight = null; mood(); open.add(c.id); if (c.id === 'cat') { treats++; friends.push(c); }
  say('penny', c.id === 'cat' ? 'Doodle Cat joined the pack! It found a treat.' : 'Now, the great lantern!'); critter = c.id === 'bear' ? c : null; step++; dogs.forEach(d => { d.mode = 'follow'; }); busy = false; idle = 0; hud();
}

// ---- every frame -----------------------------------------------------------
function update(dt) {
  time += dt; for (const t of [...timers]) if ((t.t -= dt) <= 0) { timers.splice(timers.indexOf(t), 1); t.r(); }
  if (sayTimer > 0 && (sayTimer -= dt) <= 0) $('#say').hidden = true;
  shake = Math.max(0, shake - dt); if (penny.act) penny.actT += dt;
  const all = [penny, ...dogs, ...friends, ...(critter ? [critter] : [])]; for (const o of all) o.hop = Math.max(0, (o.hop || 0) - dt * 2.2);
  const px = penny.x, py = penny.y; penny.moving = false;
  for (const o of [penny, ...dogs]) if (o.goal) { const q = o.goal; o.moving = true; o.still = 0; if (!q.path.length || toward(o, ...q.path[0], q.v, dt)) { q.path.shift(); if (!q.path.length) { o.goal = null; o.moving = false; q.r(); } } }
  if (!busy && penny.path.length) { penny.moving = true; if (toward(penny, ...penny.path[0], 88, dt)) penny.path.shift(); }
  const moved = Math.hypot(penny.x - px, penny.y - py); trailLen += moved; while (trailLen >= 1) { trailLen--; trail.push([penny.x, penny.y]); } if (trail.length > 400) trail.splice(0, trail.length - 400);
  [...dogs, ...friends].forEach((d, i) => { if (d.goal || (d.mode === 'go' && busy)) return; const [x, y] = trail[Math.max(0, trail.length - 1 - (i + 1) * 21)], far = Math.hypot(x - d.x, y - d.y); d.moving = far > 3 && !fight; if (d.moving) { toward(d, x, y, far > 30 ? 165 : 92, dt); d.still = 0; } });
  dogs.forEach(d => { if (!d.moving) d.still = (d.still || 0) + dt; });
  for (const f of fx) { f.t -= dt; f.x += f.vx * dt; f.y += f.vy * dt; if (!f.char) f.vy += 90 * dt; } fx = fx.filter(f => f.t > 0);
  for (const p of paws) p.t -= dt; paws = paws.filter(p => p.t > 0);
  if (!playing) return;
  gems = gems.filter(([x, y]) => { if (![penny, ...dogs].some(o => Math.hypot(o.x - x, o.y - y) < 17)) return true; gemCount++; $('#gems span').textContent = gemCount; sfx.gem(); burst(x, y - 6, ['#ff6f9f', '#fff'], 8, 40); return false; });
  if (!busy) { look(); const s = STEPS[step]; if (s?.fight && Math.hypot(penny.x - critter.x, penny.y - critter.y) < T * (critter.scale > 1 ? 6 : 4.4)) startFight(); }
  const was = idle; idle += dt; if (Math.floor(was) !== Math.floor(idle)) hud(); if (!busy && was < 14 && idle >= 14) { idle = 7; if (nearStep() && STEPS[step]?.ask) say('penny', STEPS[step].ask); else showWay(); }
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
  const jx = shake ? Math.sin(time * 70) * 3 * shake : 0, z = zoom * dpr; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#1c152c'; g.fillRect(0, 0, view.width, view.height); g.imageSmoothingEnabled = false;
  g.setTransform(z, 0, 0, z, Math.round(view.width / 2 - (cam[0] + jx) * z), Math.round(view.height * .46 - cam[1] * z));
  g.drawImage(floor, 0, 0);
  for (const p of paws) if (5 - p.t > p.d) { g.save(); g.translate(p.x, p.y); g.rotate(Math.PI - p.a * Math.PI / 4); g.globalAlpha = Math.min(1, p.t); g.fillStyle = '#fff2a8'; for (const [a, b, r] of [[0, 1.5, 3], [-3.6, -2, 1.5], [-1.2, -4, 1.5], [1.6, -4, 1.5], [3.8, -2, 1.5]]) { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); } g.restore(); }
  const list = [];
  for (const d of DOORS) if (!open.has(d.id) && d.id !== 'cat') list.push([(d.box[3] + 1) * T - 4, () => drawDoor(g, d, time)]);
  for (const id of ['lantern', 'big']) { const s = STEPS.find(s => s.id === id), [x, y] = mid(s.at), k = id === 'big' ? 2 : 1; list.push([y, () => { shadow(x, y, 11 * k); g.drawImage(lit.has(id) ? img.lantern : img.lantern_off, x - 16 * k, y - 38 * k, 32 * k, 40 * k); }]); }
  for (const [x, y] of gems) if (!(x > 35 * T && y < 9 * T && !lit.has('dark'))) list.push([y, () => { shadow(x, y, 5); g.drawImage(img.gem, Math.round(x) - 8, Math.round(y - 15 + Math.sin(time * 3 + x) * 2)); }]);
  for (const c of [...friends, ...(critter ? [critter] : [])]) list.push([c.y, () => { shadow(c.x, c.y, 10 * c.scale); const breathe = c.moving ? 1 + Math.floor(c.walk) % 6 : 0; sprite(img[c.id + (c.happy ? '_iso' : '_grumpy')], c.size, breathe, c.dir, c.x, c.y - lift(c) - (!c.moving && Math.sin(time * 2.4) > .3 ? 1 : 0), c.feet, c.scale); if (!c.happy && Math.sin(time * 3) > -.2) { g.fillStyle = '#ff8c7a'; g.font = `700 ${11 * c.scale}px Fredoka`; g.fillText('✦', c.x + 9 * c.scale, c.y - c.size * c.scale * .8); } }]);
  for (const d of dogs) list.push([d.y, () => { shadow(d.x, d.y, 10); const sit = d.nap > 0 || (!fight && !d.moving && d.still > 1.6 && !busy); if (sit) drawDog(g, d.id, d.x, d.y, 0, Math.min(8, d.nap ? 8 : Math.floor((d.still - 1.6) * 12)), true); else drawDog(g, d.id, d.x, d.y - lift(d), d.dir, d.moving ? 1 + Math.floor(d.walk) % 6 : 0); if (d.nap) { g.fillStyle = '#fff'; g.font = '600 10px Fredoka'; g.fillText('z', d.x + 12, d.y - 26 - time * 6 % 8); g.fillText('Z', d.x + 17, d.y - 33 - time * 6 % 8); } if (fight?.shield) { g.strokeStyle = `rgba(154,208,255,${.55 + Math.sin(time * 5) * .25})`; g.lineWidth = 1.5; g.beginPath(); g.arc(d.x, d.y - 13, 19, 0, 7); g.stroke(); } }]);
  list.push([penny.y, () => { shadow(penny.x, penny.y, 9); if (penny.act) { const f = Math.floor(penny.actT * 10); sprite(img.penny_cheer, 52, f < 9 ? f : 3 + (f - 3) % 6, 0, penny.x, penny.y, 43); } else if (penny.moving) sprite(img.penny_iso, 44, 1 + Math.floor(penny.walk * .8) % 6, penny.dir, penny.x, penny.y, 39); else sprite(img.penny_iso, 44, 0, penny.dir, penny.x, penny.y - (Math.sin(time * 2.2) > .5 ? 1 : 0), 39); }]);
  list.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
  // light: a dim purple room, warmed by lanterns, Penny and (later) Zero
  dg.globalCompositeOperation = 'source-over'; dg.fillStyle = lit.has('big') ? '#cdbcc4' : '#6f6296'; dg.fillRect(0, 0, dark.width, dark.height);
  if (!lit.has('dark')) { const k = zoom / 8; dg.fillStyle = '#0a0716'; dg.fillRect((35 * T - cam[0]) * k + dark.width / 2, (0 - cam[1]) * k + dark.height * .46, 13 * T * k, 9 * T * k); }
  dg.globalCompositeOperation = 'lighter'; const f = 1 + Math.sin(time * 7) * .02; glow(penny.x, penny.y - 12, 105, '255,214,160', .55);
  if (lit.has('lantern')) glow(...mid([6, 2]), 150 * f, '255,190,110', .8); if (lit.has('big')) glow(...mid([15, 13]), 330 * f, '255,196,120', .8);
  if (lit.has('dark')) { const z0 = dogs[1]; glow(z0.x, z0.y - 12, 95, '190,220,255', .55); glow(40 * T, 5 * T, 190, '220,225,255', .5); }
  if (!lit.has('song')) glow(...mid([33, 16]), 60, '190,130,255', .7); if (critter) glow(critter.x, critter.y - 14, 70 * critter.scale, critter.happy ? '255,220,170' : '210,150,220', .45);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.imageSmoothingEnabled = true; g.drawImage(dark, 0, 0, view.width, view.height); g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false;
  g.setTransform(z, 0, 0, z, Math.round(view.width / 2 - cam[0] * z), Math.round(view.height * .46 - cam[1] * z));
  for (const p of fx) { g.globalAlpha = Math.min(1, p.t * 2); g.fillStyle = p.c; if (p.char) { g.font = '700 15px Fredoka'; g.fillText(p.char, p.x - 5, p.y); } else g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); } g.globalAlpha = 1;
}

// ---- starting up -----------------------------------------------------------
view.addEventListener('pointerdown', e => {
  wake(); idle = 0; if (!playing || busy) return; const x = (e.clientX - W / 2) / zoom + cam[0], y = (e.clientY - H * .46) / zoom + cam[1];
  const s = STEPS[step]; if (s?.need && nearStep()) { const [a, b] = mid(s.at); if (Math.hypot(a - x, b - 14 - y) < 34) return say('penny', s.ask); }
  penny.path = findPath(cell(penny), [Math.floor(x / T), Math.floor(y / T)]); fx.push({ x, y, vx: 0, vy: -10, t: .5, c: '#fff2a8', char: '•' });
});
for (const ev of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(ev, e => e.preventDefault());
addEventListener('resize', resize);
const icon = () => { $('#voice').textContent = opts.voice ? '🔊' : '🔇'; };
$('#voice').onclick = () => { setVoice(!opts.voice); icon(); }; $('#goal').onclick = () => { wake(); idle = 0; if (!playing || busy) return; showWay(); if (STEPS[step]) say('penny', STEPS[step].goal + '.'); };
$('#play').onclick = () => { wake(); reset(); announced = -1; $('#card').hidden = true; playing = true; say('penny', 'Come on, pack! Tap where you want to go.', 6); announced = 0; const me = session; wait(5500).then(() => { if (me === session && step === 0) { announced = -1; } }); };

await Promise.all([loadArt(), document.fonts.load('600 16px Fredoka')]); floor = buildFloor(); resize(); icon();
for (const d of [...DOGS, { id: 'treat', name: 'Treats', cls: 'Cheer up!', color: '#d99a2b' }]) {
  const b = document.createElement('button'); b.dataset.id = d.id; b.style.setProperty('--c', d.color);
  let pic; if (d.id === 'treat') { [pic] = canvas(36, 33); const q = pic.getContext('2d'); q.fillStyle = '#5b3412'; q.fillRect(9, 12, 18, 10); for (const [x, y] of [[5, 8], [5, 17], [23, 8], [23, 17]]) q.fillRect(x, y, 8, 9); q.fillStyle = '#e3aa5b'; q.fillRect(9, 13, 18, 8); for (const [x, y] of [[6, 9], [6, 18], [24, 9], [24, 18]]) q.fillRect(x, y, 6, 7); } else pic = portrait(d.id);
  b.append(pic, d.name); const c = document.createElement('small'); c.textContent = d.cls; b.append(c, document.createElement('em')); b.onclick = () => command(d.id); $('#bar').append(b);
  if (d.id !== 'treat') { const l = document.createElement('div'), n = document.createElement('small'); n.textContent = d.cls; l.append(portrait(d.id), d.name, n); $('#lineup').append(l); }
}
reset(); let last = performance.now();
(function frame(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; for (let i = 0; i < SPEED; i++) update(dt); draw(); requestAnimationFrame(frame); })(last);
if (location.search.includes('speed')) window.game = { update, draw, get s() { return { step, busy, fight, penny, dogs, critter, gemCount, treats, playing, paws, zoom, cam }; }, command, tapTile: (x, y) => { idle = 0; if (!busy) penny.path = findPath(cell(penny), [x, y]); } };
