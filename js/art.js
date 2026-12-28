// Loads the borrowed sprites and draws the few things made in code: hats, tiles, doors.
import { DOGS, T, SIZE, ROOMS, DOORS, CH } from './data.js';

export const img = {};
const load = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => { img[n] = i; ok(); }; i.onerror = () => no(new Error('missing picture ' + n)); i.src = `assets/${n}.png`; });
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = false; return [c, g]; };

// A recoloured copy (Safari has no reliable canvas filters, so pixels are changed by hand).
function recolor(im, f) {
  const [c, g] = canvas(im.width, im.height); g.drawImage(im, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) if (p[i + 3]) { const l = .3 * p[i] + .59 * p[i + 1] + .11 * p[i + 2]; [p[i], p[i + 1], p[i + 2]] = f(l, p[i], p[i + 1], p[i + 2]); }
  g.putImageData(d, 0, 0); return c;
}

// Hats, one letter a colour. Drawn facing right, centred on the head.
const INK = { k: '#1d1430', p: '#6b48d1', P: '#9a7bf5', y: '#ffd84a', s: '#b9c4d6', S: '#eef4ff', b: '#3f8fe0', n: '#7a4a2a', N: '#a86b3c', w: '#fff1d0', g: '#2f7d4a', G: '#4fb06e', r: '#e0453a', m: '#c43f8d', M: '#f07fc0' };
const HATS = {
  virgil: ['......kk...', '.....kPk...', '....kPpk...', '....kPyk...', '...kPppk...', '..kPpyppk..', '.kkyyyyykk.', 'kPpppppppPk', '.kkkkkkkkk.'],
  zero: ['....kbbk...', '...kbbbbk..', '....kbbk...', '..kkSSSkk..', '.kSSsyssSk.', '.kSsyyyssk.', '.kssSyssSk.', '..kkkkkkk..'],
  sally: ['kk.......kk', 'kwk.....kwk', 'kwwkkkkkwwk', '.kwkNNNkwk.', '..kNNnNNk..', '..kNnnnNk..', '..kssssssk.', '...kkkkkk..'],
  jack: ['..kk.......', '.krrk......', '..krrkkk...', '...krGGgk..', '..kGGgggk..', '.kGggggggk.', 'kgggggggggk', '.kkkkkkkkk.'],
  disa: ['.kk........', 'kyyk.......', '.kyykkkkk..', '..kyMMMMmk.', '.kMMMmmmmmk', '.kmmmmmmmmk', '..kyyyyyyk.', '...kkkkkk..'],
};
const hats = {}, tops = {};
function makeHat(id) { const rows = HATS[id], [c, g] = canvas(11, rows.length); rows.forEach((r, y) => [...r].forEach((k, x) => { if (INK[k]) { g.fillStyle = INK[k]; g.fillRect(x, y, 1, 1); } })); hats[id] = c; }

// Where the top of the head is in every frame: rows are S SE E NE N NW W SW.
function findTops(im, size, kind) {
  const [c, g] = canvas(im.width, im.height); g.drawImage(im, 0, 0); const p = g.getImageData(0, 0, c.width, c.height).data, out = [];
  for (let r = 0; r < im.height / size; r++) { out[r] = []; for (let f = 0; f < im.width / size; f++) {
    const side = kind === 'sit' ? 1 : [0, 1, 1, 1, 0, -1, -1, -1][r], [a, b] = side > 0 ? [size * .6, size] : side < 0 ? [0, size * .4] : [size * .25, size * .38];
    let top = 6, xs = [];
    scan: for (let y = 0; y < size; y++) { xs = []; for (let x = Math.ceil(a); x < b; x++) if (p[((r * size + y) * c.width + f * size + x) * 4 + 3] > 99) xs.push(x); if (xs.length > (side ? 2 : 1)) { top = y; break scan; } }
    out[r][f] = [side ? (xs[0] + xs[xs.length - 1]) / 2 + .5 : size / 2, top];
  } }
  return out;
}

// Market critters, stalls and mushrooms are painted here from ovals and boxes, then given a dark outline.
function paint(w, h, shapes, line = '#2a1b3a') {
  const [c, g] = canvas(w, h);
  for (const [k, x, y, a, b, col] of shapes) { g.fillStyle = col; if (k === 'r') { g.fillRect(x, y, a, b); continue; } for (let j = Math.floor(y - b); j <= y + b; j++) for (let i = Math.floor(x - a); i <= x + a; i++) if (((i + .5 - x) / a) ** 2 + ((j + .5 - y) / b) ** 2 <= 1 && (k === 'o' || j < y)) g.fillRect(i, j, 1, 1); }
  const p = g.getImageData(0, 0, w, h).data, on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && p[(y * w + x) * 4 + 3] > 0; g.fillStyle = line;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!on(x, y) && (on(x + 1, y) || on(x - 1, y) || on(x, y + 1) || on(x, y - 1))) g.fillRect(x, y, 1, 1);
  return c;
}
const eye = (x, y) => [['o', x, y, 2.6, 2.6, '#fff'], ['r', x - 1, y - 1, 2, 3, '#1d1430'], ['r', x - 1, y - 1, 1, 1, '#fff']];
const toadArt = () => paint(32, 28, [['o', 7, 24, 5, 2.5, '#4a8a45'], ['o', 25, 24, 5, 2.5, '#4a8a45'], ['o', 16, 19, 11, 7, '#5fa653'], ['o', 16, 21, 7, 5, '#e6e8a8'], ['o', 9, 6, 4, 4, '#5fa653'], ['o', 23, 6, 4, 4, '#5fa653'], ['o', 16, 11, 12, 6.5, '#6cb65e'], ['o', 16, 9, 9, 3, '#83c972'],
  ...eye(9, 6), ...eye(23, 6), ['r', 10, 14, 12, 1, '#2f5a33'], ['r', 9, 13, 1, 1, '#2f5a33'], ['r', 22, 13, 1, 1, '#2f5a33'], ['o', 7, 13, 2, 1.2, '#f0a08a'], ['o', 25, 13, 2, 1.2, '#f0a08a'], ['r', 12, 17, 3, 4, '#d9453f'], ['r', 17, 17, 3, 4, '#d9453f'], ['r', 15, 18, 2, 2, '#a82c32'], ['r', 5, 17, 2, 2, '#4a8a45'], ['r', 26, 19, 2, 2, '#4a8a45']]);
const snailArt = awake => paint(38, 30, [['o', 19, 26, 17, 3, '#e8c48c'], ['o', 6, 20, 4.5, 7, '#e8c48c'], ...(awake ? [['r', 3, 7, 1, 8, '#e8c48c'], ['r', 8, 7, 1, 8, '#e8c48c'], ...eye(4, 6), ...eye(9, 6), ['r', 3, 20, 4, 1, '#8a5a3a']] : [['r', 3, 18, 3, 1, '#8a5a3a'], ['r', 8, 18, 2, 1, '#8a5a3a']]), ['o', 2.5, 21, 1.4, 1, '#f0a08a'],
  ['o', 23, 15, 12, 11, '#b8633c'], ['o', 22, 14, 10, 9, '#d98650'], ['o', 23, 15, 7.5, 7, '#b8633c'], ['o', 23, 15, 6, 5.5, '#eba668'], ['o', 24, 16, 3.4, 3.2, '#b8633c'], ['o', 24, 16, 1.8, 1.6, '#eba668'], ['r', 16, 7, 4, 1, '#f4c08c']]);
const CAPS = { pink: ['#a83a72', '#d9569b', '#f28cc0', '#ffe3f2'], blue: ['#2f6ea8', '#4a9bd9', '#86c8f4', '#e6f7ff'], gold: ['#b86a1f', '#e59a35', '#ffc868', '#fff4d6'] };
const shroomArt = (k, col) => { const [d, a, b, s] = CAPS[col]; return paint(26 * k, 28 * k, [['o', 13 * k, 25 * k, 5 * k, 2 * k, '#cbb79a'], ['r', 9.5 * k | 0, 13 * k, 7 * k | 0, 12 * k, '#efe0c4'], ['r', 14 * k, 13 * k, 2 * k, 12 * k, '#cbb79a'], ['o', 13 * k, 13.5 * k, 11 * k, 2.2 * k, d], ['h', 13 * k, 13 * k, 12 * k, 11.5 * k, a], ['h', 11 * k, 10 * k, 8 * k, 7 * k, b], ['o', 7 * k, 9 * k, 1.8 * k, 1.8 * k, s], ['o', 13.5 * k, 5.5 * k, 2.3 * k, 1.8 * k, s], ['o', 19 * k, 10 * k, 2 * k, 1.8 * k, s]]); };
const GOODS = {
  soup: [15, 31, 47].flatMap((x, i) => [['o', x + 5, 36, 6, 4.5, '#4a4f66'], ['o', x + 5, 33, 5.5, 1.8, ['#f0a63c', '#d9573f', '#7fbf5a'][i]], ['r', x + 2, 27 - i, 1, 3, '#ffffffaa'], ['r', x + 6, 25 + i, 1, 4, '#ffffffaa']]),
  ribbons: ['#e0453a', '#ffd84a', '#4fb06e', '#4a9bd9', '#9a7bf5'].flatMap((c, i) => [['r', 12 + i * 10, 24, 5, 15, c], ['r', 13 + i * 10, 24, 1, 15, '#ffffff66'], ['r', 11 + i * 10, 23, 7, 2, '#7a4a2a']]),
  things: [['r', 12, 30, 10, 9, '#6fc3d9'], ['r', 13, 28, 8, 2, '#a86b3c'], ['o', 32, 34, 5, 5, '#ffd84a'], ['r', 32, 31, 1, 4, '#3b2a4a'], ['r', 32, 34, 3, 1, '#3b2a4a'], ['r', 42, 33, 14, 3, '#d9573f'], ['r', 42, 36, 14, 3, '#7a5cd6']],
};
const stallArt = ([a, b], goods) => paint(70, 56, [['r', 5, 14, 3, 40, '#7a4a2a'], ['r', 62, 14, 3, 40, '#7a4a2a'], ['r', 8, 16, 54, 23, '#33264a'], ...GOODS[goods], ['r', 3, 39, 64, 4, '#c98c54'], ['r', 5, 43, 60, 11, '#96613a'], ...[17, 31, 45].map(x => ['r', x, 43, 1, 11, '#7a4a2a']), ...Array.from({ length: 11 }, (_, i) => ['r', 2 + i * 6, 3, 6, 13, i % 2 ? b : a]), ...Array.from({ length: 11 }, (_, i) => ['o', 5 + i * 6, 16, 3, 3, i % 2 ? b : a]), ['r', 2, 3, 66, 2, '#ffffff44']]);
export const decorArt = d => img[d.kind + '_' + (d.kind === 'stall' ? d.color[0] + d.goods : d.color + d.k)] ??= d.kind === 'stall' ? stallArt(d.color, d.goods) : shroomArt(d.k, d.color);
export const dimmed = im => im.dim ??= recolor(im, (l, r, g, b) => [l * .3 + r * .15 + 14, l * .3 + g * .15 + 16, l * .34 + b * .15 + 30]);

export async function loadArt() {
  const dogs = DOGS.flatMap(d => [d.id + '_iso', d.id + '_sit']);
  await Promise.all([...dogs, 'penny_iso', 'penny_idle', 'penny_cheer', 'cat_iso', 'bear_iso', 'unicorn_iso', 'lantern', 'gem', 'rune', 'sack'].map(load));
  for (const d of DOGS) { makeHat(d.id); tops[d.id] = { iso: findTops(img[d.id + '_iso'], 32), sit: findTops(img[d.id + '_sit'], 40, 'sit') }; }
  img.toad_iso = toadArt(); img.snail_iso = snailArt(true); img.snail_sleep = snailArt(false);
  for (const n of ['cat', 'bear', 'unicorn', 'toad']) img[n + '_grumpy'] = recolor(img[n + '_iso'], l => [l * .55 + 18, l * .5 + 12, l * .72 + 38]);
  img.lantern_off = recolor(img.lantern, l => [l * .42 + 12, l * .42 + 12, l * .5 + 24]);
}

export function drawDog(g, id, x, y, row, frame, sit = false) {
  const s = sit ? 40 : 32, [hx, hy] = tops[id][sit ? 'sit' : 'iso'][sit ? 0 : row][frame], left = !sit && row > 4, ox = Math.round(x) - s / 2, oy = Math.round(y) - (sit ? 33 : 29), h = hats[id];
  g.drawImage(img[id + (sit ? '_sit' : '_iso')], frame * s, (sit ? 0 : row) * s, s, s, ox, oy, s, s);
  g.save(); g.translate(ox + Math.round(hx), oy + hy + 3 - h.height); if (left) g.scale(-1, 1); g.drawImage(h, -5, 0); g.restore();
}
export function portrait(id) { const [c, g] = canvas(36, 33); id === 'penny' ? g.drawImage(img.penny_iso, 8, 2, 28, 24, 4, 6, 28, 24) : drawDog(g, id, 18, 34, 0, 0); return c; }

const rnd = (x, y, k = 0) => { const n = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return n - Math.floor(n); };
const inBox = (b, x, y) => x >= b[0] && y >= b[1] && x <= b[2] && y <= b[3];
export const isFloor = (x, y) => ROOMS.some(r => inBox(r, x, y)) || DOORS.some(d => inBox(d.box, x, y));
export const doorAt = (x, y) => DOORS.find(d => inBox(d.box, x, y));

function bricks(g, x, y, base) {
  g.fillStyle = '#2b2142'; g.fillRect(x, y, T, T);
  for (let r = 0; r < 3; r++) for (let c = -1; c < 2; c++) { const bx = c * 12 + (r % 2 ? 6 : 0), a = Math.max(0, bx), b = Math.min(T, bx + 11); if (b > a) { g.fillStyle = base[Math.floor(rnd(x + bx, y + r) * base.length)]; g.fillRect(x + a, y + r * 8, b - a, 7); g.fillStyle = '#ffffff18'; g.fillRect(x + a, y + r * 8, b - a, 1); } }
}
export function buildFloor() {
  const L = CH.look, [c, g] = canvas(SIZE[0] * T, SIZE[1] * T); g.fillStyle = '#1c152c'; g.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < SIZE[1]; y++) for (let x = 0; x < SIZE[0]; x++) {
    const px = x * T, py = y * T;
    if (isFloor(x, y)) {
      g.fillStyle = L.grout; g.fillRect(px, py, T, T);
      for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const n = rnd(x * 2 + i, y * 2 + j); g.fillStyle = L.floor[Math.floor(n * 4)]; g.fillRect(px + i * 12, py + j * 12, 11, 11); g.fillStyle = '#ffffff22'; g.fillRect(px + i * 12, py + j * 12, 11, 1); }
      if (rnd(x, y, 3) > L.moss) { g.fillStyle = '#6fa06a'; for (let k = 0; k < 6; k++) g.fillRect(px + rnd(x, k) * 20, py + rnd(y, k, 1) * 20, 3, 2); }
      if (!isFloor(x, y - 1)) { g.fillStyle = '#00000038'; g.fillRect(px, py, T, 6); }
    } else if (isFloor(x, y + 1)) { bricks(g, px, py, L.wall); g.fillStyle = L.trim[0]; g.fillRect(px, py - 5, T, 6); g.fillStyle = L.trim[1]; g.fillRect(px, py - 5, T, 2); }
    else if ([-1, 0, 1].some(a => [-1, 0, 1, 2].some(b => isFloor(x + a, y + b)))) { g.fillStyle = L.rock[0]; g.fillRect(px, py, T, T); g.fillStyle = L.rock[1]; g.fillRect(px + rnd(x, y) * 14, py + rnd(y, x) * 16, 6, 4); }
  }
  // a rug for the great lantern
  if (L.rug) { const [a, b, w, h] = L.rug.map(v => v * T); g.fillStyle = '#a5486a'; g.fillRect(a, b, w, h); g.strokeStyle = '#e2a65a'; g.lineWidth = 2; g.strokeRect(a + 4, b + 4, w - 8, h - 8); }
  // stairs going down into the dark
  for (const d of CH.decor) if (d.kind === 'stairs') { const x = (d.at[0] - 1) * T, y = (d.at[1] - 1) * T; g.fillStyle = '#d6a542'; g.fillRect(x - 3, y - 3, 3 * T + 6, 3 * T + 6); for (let i = 0; i < 6; i++) { g.fillStyle = ['#8f8fa8', '#74748f', '#5a5a76', '#41405c', '#2a2942', '#141226'][i]; g.fillRect(x + i * 12, y, 12, 3 * T); g.fillStyle = '#ffffff22'; g.fillRect(x + i * 12, y, 2, 3 * T); } }
  return c;
}

export function drawDoor(g, d, time) {
  const [x0, y0, x1, y1] = d.box, x = x0 * T, y = y0 * T, w = (x1 - x0 + 1) * T, h = (y1 - y0 + 1) * T;
  if (d.kind === 'wall') {
    for (let j = 0; j < 2; j++) bricks(g, x, y + j * T, ['#94785f', '#8a6f59', '#9c8066']);
    g.strokeStyle = '#2b1a18'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 13, y + 1); g.lineTo(x + 8, y + 12); g.lineTo(x + 15, y + 20); g.lineTo(x + 9, y + 32); g.lineTo(x + 14, y + 46); g.moveTo(x + 15, y + 20); g.lineTo(x + 22, y + 26); g.moveTo(x + 9, y + 32); g.lineTo(x + 2, y + 37); g.stroke();
  } else if (d.kind === 'bars') bars(g, x, y - 8, T, h + 6, 4);
  else if (d.kind === 'lock') { bars(g, x, y + 2, w, 34, 7); g.fillStyle = '#5b3c10'; g.fillRect(x + 16, y + 16, 16, 14); g.fillStyle = '#ffc640'; g.fillRect(x + 17, y + 17, 14, 12); g.fillStyle = '#5b3c10'; g.fillRect(x + 23, y + 21, 3, 5); g.strokeStyle = '#d7dce8'; g.lineWidth = 3; g.beginPath(); g.arc(x + 24, y + 16, 5, Math.PI, 0); g.stroke(); }
  else if (d.kind === 'song') { g.fillStyle = '#3d3163'; g.fillRect(x + T, y - 14, T, h + 12); g.fillStyle = '#574789'; g.fillRect(x + T + 2, y - 12, T - 4, h + 8); g.drawImage(img.rune, x + T - 4, y + 2 + Math.round(Math.sin(time * 2) * 1.5)); }
  else if (d.kind === 'vines') { for (let i = 0; i < 7; i++) { const vx = x + 2 + i * 7; for (let j = 0; j < h + 10; j += 3) { g.fillStyle = (i + j) % 2 ? '#2f7d4a' : '#3f9a5c'; g.fillRect(vx + Math.round(Math.sin(j * .3 + i * 2 + time * .8) * 2), y - 10 + j, 4, 4); } g.fillStyle = '#f07fc0'; g.fillRect(vx + 1, y + 4 + (i * 17) % 36, 4, 4); g.fillStyle = '#ffe27a'; g.fillRect(vx + 2, y + 5 + (i * 17) % 36, 2, 2); } }
  else if (d.kind === 'wood') { g.fillStyle = '#4b2d18'; g.fillRect(x, y - 16, T, h + 14); for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? '#96613a' : '#a86b3c'; g.fillRect(x + 2 + i * 7, y - 14, 6, h + 10); } g.fillStyle = '#5b6078'; g.fillRect(x + 1, y - 6, T - 2, 4); g.fillRect(x + 1, y + h - 16, T - 2, 4); g.fillStyle = '#ffc640'; g.fillRect(x + 4, y + 14, 7, 8); g.fillStyle = '#4b2d18'; g.fillRect(x + 7, y + 17, 2, 3); }
  else if (d.kind === 'curtain') { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#a82c32' : '#d9453f'; g.fillRect(x + i * 4, y - 16, 4, h + 12 + Math.round(Math.sin(time * 1.5 + i) * 1.5)); } g.fillStyle = '#ffd84a'; g.fillRect(x - 2, y - 18, T + 4, 4); }
}
function bars(g, x, y, w, h, n) { g.fillStyle = '#171126'; g.fillRect(x, y, w, h); for (let i = 0; i < n; i++) { const bx = x + 2 + Math.round(i * (w - 6) / (n - 1)); g.fillStyle = '#565d75'; g.fillRect(bx, y, 3, h); g.fillStyle = '#a5aec6'; g.fillRect(bx, y, 1, h); } g.fillStyle = '#d6a542'; g.fillRect(x, y, w, 4); g.fillRect(x, y + h - 5, w, 4); }
