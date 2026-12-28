// Loads the borrowed sprites and draws the few things made in code: hats, tiles, doors.
import { DOGS, T, SIZE, ROOMS, DOORS } from './data.js';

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

export async function loadArt() {
  const dogs = DOGS.flatMap(d => [d.id + '_iso', d.id + '_sit']);
  await Promise.all([...dogs, 'penny_iso', 'penny_idle', 'penny_cheer', 'cat_iso', 'bear_iso', 'lantern', 'gem', 'rune', 'sack'].map(load));
  for (const d of DOGS) { makeHat(d.id); tops[d.id] = { iso: findTops(img[d.id + '_iso'], 32), sit: findTops(img[d.id + '_sit'], 40, 'sit') }; }
  for (const n of ['cat', 'bear']) img[n + '_grumpy'] = recolor(img[n + '_iso'], l => [l * .55 + 18, l * .5 + 12, l * .72 + 38]);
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
const WALL = ['#6d5b8f', '#66548a', '#735f94', '#5f4f82'];
export function buildFloor() {
  const [c, g] = canvas(SIZE[0] * T, SIZE[1] * T); g.fillStyle = '#1c152c'; g.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < SIZE[1]; y++) for (let x = 0; x < SIZE[0]; x++) {
    const px = x * T, py = y * T;
    if (isFloor(x, y)) {
      g.fillStyle = '#8f7d88'; g.fillRect(px, py, T, T);
      for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const n = rnd(x * 2 + i, y * 2 + j); g.fillStyle = ['#b7a19c', '#b09a98', '#bda7a0', '#a99494'][Math.floor(n * 4)]; g.fillRect(px + i * 12, py + j * 12, 11, 11); g.fillStyle = '#ffffff22'; g.fillRect(px + i * 12, py + j * 12, 11, 1); }
      if (rnd(x, y, 3) > .9) { g.fillStyle = '#6fa06a'; for (let k = 0; k < 6; k++) g.fillRect(px + rnd(x, k) * 20, py + rnd(y, k, 1) * 20, 3, 2); }
      if (!isFloor(x, y - 1)) { g.fillStyle = '#00000038'; g.fillRect(px, py, T, 6); }
    } else if (isFloor(x, y + 1)) { bricks(g, px, py, WALL); g.fillStyle = '#4a3b6b'; g.fillRect(px, py - 5, T, 6); g.fillStyle = '#8d7bb5'; g.fillRect(px, py - 5, T, 2); }
    else if ([-1, 0, 1].some(a => [-1, 0, 1, 2].some(b => isFloor(x + a, y + b)))) { g.fillStyle = '#3a2e57'; g.fillRect(px, py, T, T); g.fillStyle = '#443664'; g.fillRect(px + rnd(x, y) * 14, py + rnd(y, x) * 16, 6, 4); }
  }
  // a rug for the great lantern
  g.fillStyle = '#a5486a'; g.fillRect(13 * T, 14.6 * T, 5 * T, 3 * T); g.fillStyle = '#e2a65a'; g.strokeStyle = '#e2a65a'; g.lineWidth = 2; g.strokeRect(13 * T + 4, 14.6 * T + 4, 5 * T - 8, 3 * T - 8);
  return c;
}

export function drawDoor(g, d, time) {
  const [x0, y0, x1, y1] = d.box, x = x0 * T, y = y0 * T, w = (x1 - x0 + 1) * T, h = (y1 - y0 + 1) * T;
  if (d.id === 'wall') {
    for (let j = 0; j < 2; j++) bricks(g, x, y + j * T, ['#94785f', '#8a6f59', '#9c8066']);
    g.strokeStyle = '#2b1a18'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 13, y + 1); g.lineTo(x + 8, y + 12); g.lineTo(x + 15, y + 20); g.lineTo(x + 9, y + 32); g.lineTo(x + 14, y + 46); g.moveTo(x + 15, y + 20); g.lineTo(x + 22, y + 26); g.moveTo(x + 9, y + 32); g.lineTo(x + 2, y + 37); g.stroke();
  } else if (d.id === 'lantern') bars(g, x, y - 8, T, h + 6, 4);
  else if (d.id === 'lock') { bars(g, x, y + 2, w, 34, 7); g.fillStyle = '#5b3c10'; g.fillRect(x + 16, y + 16, 16, 14); g.fillStyle = '#ffc640'; g.fillRect(x + 17, y + 17, 14, 12); g.fillStyle = '#5b3c10'; g.fillRect(x + 23, y + 21, 3, 5); g.strokeStyle = '#d7dce8'; g.lineWidth = 3; g.beginPath(); g.arc(x + 24, y + 16, 5, Math.PI, 0); g.stroke(); }
  else if (d.id === 'song') { g.fillStyle = '#3d3163'; g.fillRect(x + T, y - 14, T, h + 12); g.fillStyle = '#574789'; g.fillRect(x + T + 2, y - 12, T - 4, h + 8); g.drawImage(img.rune, x + T - 4, y + 2 + Math.round(Math.sin(time * 2) * 1.5)); }
}
function bars(g, x, y, w, h, n) { g.fillStyle = '#171126'; g.fillRect(x, y, w, h); for (let i = 0; i < n; i++) { const bx = x + 2 + Math.round(i * (w - 6) / (n - 1)); g.fillStyle = '#565d75'; g.fillRect(bx, y, 3, h); g.fillStyle = '#a5aec6'; g.fillRect(bx, y, 1, h); } g.fillStyle = '#d6a542'; g.fillRect(x, y, w, 4); g.fillRect(x, y + h - 5, w, 4); }
