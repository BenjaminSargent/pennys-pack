// Pocket Change Games splash as a tiny scene from this story. It is dark, and two eyes are watching.
// Virgil lights the lantern, the eyes slip away, the pack's paw coin jumps out of the pocket, and Penny and the pack trot in.
// Plays every time the game loads. A tap skips it. (Tests skip it with ?speed and a 'splash' mark in sessionStorage.)
import { drawDog, img } from './art.js';
const BG = '27,24,38', SPELL = .75, LIT = 1.25, COIN = 1.35, FIRST = 9, LANDS = COIN + (30 - FIRST) / 24, OVER = 4.5, FEET = 236;
export function playSplash(ready) {
  const el = document.querySelector('#splash'), g = el.firstElementChild.getContext('2d'); let art = false, seen = false;
  try { seen = location.search.includes('speed') && sessionStorage.getItem('splash'); } catch { /* private mode: just show it */ }
  if (seen) { el.remove(); return ready; }
  el.hidden = false; ready.then(() => { art = true; });
  return new Promise(done => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, sheet = new Image(); let t = still ? LANDS + 1 : 0, last = 0, skip = false, over = false;
    const size = () => { const k = Math.min(innerWidth / 228, innerHeight / 262, 4); g.canvas.style.width = 320 * k + 'px'; g.canvas.style.height = 240 * k + 'px'; };
    const end = () => { if (over) return; over = true; removeEventListener('resize', size); el.style.opacity = 0; el.style.pointerEvents = 'none'; setTimeout(() => el.remove(), 320); ready.then(done, done); };
    size(); addEventListener('resize', size); el.onclick = () => { skip = true; }; setTimeout(end, 12000); g.imageSmoothingEnabled = false;
    const cast = t => {
      const joy = t > LANDS && t < LANDS + .9 && !still ? i => Math.round(Math.abs(Math.sin((t - LANDS) * 7 + i)) * 7) : () => 0, shade = (x, y, w) => { g.fillStyle = '#0006'; g.fillRect(x - w / 2, y - 1, w, 2); };
      shade(227, 140, 22); g.drawImage(t < LIT ? img.lantern_off : img.lantern, 211, 101);
      const inn = still ? 1 : Math.min(1, t / .6), x = 312 - 56 * inn, spell = t > SPELL && t < LIT; shade(x, 140, 22); drawDog(g, 'virgil', x, 140 - (spell ? Math.round(Math.sin((t - SPELL) / (LIT - SPELL) * Math.PI) * 9) : joy(0)), 6, inn < 1 ? 1 + Math.floor(t * 12) % 6 : 0);
      const march = still ? 1 : Math.min(1, Math.max(0, (t - LIT) / (LANDS - LIT + .1))), away = Math.round((1 - march) * -240);
      ['disa', 'jack', 'sally', 'zero'].forEach((id, i) => { const X = 92 + i * 29 + away; shade(X, FEET, 22); drawDog(g, id, X, FEET - joy(i + 1), 2, march < 1 ? 1 + Math.floor(t * 12 + i * 2) % 6 : 0); });
      const X = 212 + away; shade(X, FEET, 16); if (march < 1) g.drawImage(img.penny_iso, (1 + Math.floor(t * 11) % 6) * 44, 88, 44, 44, X - 22, FEET - 39, 44, 44); else { const f = Math.floor((t - LANDS) * 10); g.drawImage(img.penny_cheer, (f < 9 ? Math.max(0, f) : 3 + (f - 3) % 6) * 52, 0, 52, 52, X - 26, FEET - 43, 52, 52); }
    };
    const draw = now => {
      if (over) return; t += Math.min(now - (last || now), 50) / 1000; last = now; const f = still ? 47 : t < COIN ? 0 : Math.min(47, FIRST + Math.floor((t - COIN) * 24)), glow = Math.min(1, Math.max(0, (t - LIT) / .5));
      g.fillStyle = `rgb(${BG})`; g.fillRect(0, 0, 320, 240); if (sheet.naturalWidth) g.drawImage(sheet, f % 8 * 320, Math.floor(f / 8) * 224, 320, 224, 0, 0, 320, 224);
      if (art) cast(t);
      // the dark: the backdrop's own colour laid over everything, pushed back by the lantern
      if (glow < 1) { const r = 30 + glow * 330, d = g.createRadialGradient(227, 122, r * .3, 227, 122, r); d.addColorStop(0, `rgba(${BG},${.72 * (glow ? 0 : 1)})`); d.addColorStop(1, `rgba(${BG},.72)`); g.fillStyle = d; g.fillRect(0, 0, 320, 240); }
      if (glow) { const r = 74 + Math.sin(t * 9) * 2, w = g.createRadialGradient(227, 124, 0, 227, 124, r); w.addColorStop(0, `rgba(255,176,84,${.42 * glow})`); w.addColorStop(1, 'rgba(255,176,84,0)'); g.globalCompositeOperation = 'lighter'; g.fillStyle = w; g.fillRect(150, 48, 154, 154); g.globalCompositeOperation = 'source-over'; }
      if (art && t > SPELL && t < LIT) for (let i = 0; i < 9; i++) { const q = Math.min(1, (t - SPELL) / (LIT - SPELL) * 1.5 - i * .055); if (q > 0) { g.fillStyle = i % 3 ? '#b79bff' : '#ffe27a'; g.fillRect(Math.round(246 - 19 * q), Math.round(118 + 2 * q - Math.sin(q * Math.PI) * 26), 3, 3); } }
      const flee = Math.max(0, t - LIT - .08), blink = t > .42 && t < .52; // who is that?
      if (!still && flee < .45 && t > .15 && !blink) { const ex = Math.round(80 - flee * flee * 420); g.fillStyle = '#ffe9a0'; for (const dx of [0, 9]) { g.fillRect(ex + dx, 124, 4, 5); g.fillRect(ex + dx + 1, 123, 2, 7); } g.fillStyle = '#1b1826'; const p = flee ? 0 : 2; g.fillRect(ex + p, 125, 2, 3); g.fillRect(ex + 9 + p, 125, 2, 3); }
      if (skip || t > OVER) end(); else requestAnimationFrame(draw);
    };
    sheet.onload = sheet.onerror = () => requestAnimationFrame(draw); sheet.src = 'assets/brand/splash_sheet.png?paw';
  });
}
