// Pocket Change Games splash, in this game's world: Virgil lifts the coin by magic while Jack creeps up on it.
// Plays once per opening (not on a reload). A tap skips it. Sprites join in as soon as they have loaded.
import { drawDog } from './art.js';
export function playSplash(ready) {
  const el = document.querySelector('#splash'), g = el.firstElementChild.getContext('2d'); let seen, art = false;
  try { seen = sessionStorage.getItem('splash'); sessionStorage.setItem('splash', '1'); } catch { /* private mode: just show it */ }
  if (seen) { el.remove(); return ready; }
  el.hidden = false; ready.then(() => { art = true; });
  return new Promise(done => {
    const FPS = 24, FRAMES = 48, LAND = 30, HOLD = 28, still = matchMedia('(prefers-reduced-motion: reduce)').matches, sheet = new Image(); let t = 0, last = 0, skip = false, over = false;
    const size = () => { const k = Math.min(innerWidth / 224, innerHeight / 250, 4); g.canvas.style.width = 320 * k + 'px'; g.canvas.style.height = 224 * k + 'px'; };
    const end = () => { if (over) return; over = true; removeEventListener('resize', size); el.style.opacity = 0; el.style.pointerEvents = 'none'; setTimeout(() => el.remove(), 320); ready.then(done, done); };
    size(); addEventListener('resize', size); el.onclick = () => { skip = true; }; setTimeout(end, 12000); g.imageSmoothingEnabled = false;
    const draw = now => {
      if (over) return; t += Math.min(now - (last || now), 50) / 1000; last = now; const at = still ? FRAMES : t * FPS, f = Math.min(FRAMES - 1, Math.floor(at)), T = now / 1000;
      if (sheet.naturalWidth) g.drawImage(sheet, f % 8 * 320, Math.floor(f / 8) * 224, 320, 224, 0, 0, 320, 224);
      if (art) {
        g.fillStyle = '#0006'; g.fillRect(72, 138, 24, 2); drawDog(g, 'virgil', 84, 139 - (at >= 10 && at < LAND ? Math.round(Math.abs(Math.sin(at / 3)) * 2) : 0), 2, 0);
        if (at >= 10 && at < LAND) for (let i = 0; i < 9; i++) { const q = (i / 9 + at / 14) % 1, y1 = at < 14 ? 40 : 22; g.fillStyle = i % 3 ? '#b79bff' : '#ffe27a'; g.fillRect(Math.round(96 + 60 * q), Math.round(112 + (y1 - 112) * q - Math.sin(q * Math.PI) * 14), 2, 2); }
        if (!still) { const inn = Math.min(1, at / 12), out = Math.max(0, at - LAND - 4), x = 290 - 50 * inn + out * 2.6; if (x < 330) { const hop = at > 14 && at < 28 ? Math.abs(Math.sin((at - 14) / 14 * Math.PI * 2)) * 10 : 0; g.fillStyle = '#0006'; g.fillRect(x - 11, 138, 22, 2); drawDog(g, 'jack', x, 139 - hop, out ? 2 : 6, inn < 1 || out ? 1 + Math.floor(at / 2) % 6 : 0); } }
      }
      if (skip || at > (still ? HOLD * 2 : 0) + FRAMES + HOLD - (still ? HOLD : 0)) end(); else requestAnimationFrame(draw);
    };
    sheet.onload = sheet.onerror = () => requestAnimationFrame(draw); sheet.src = 'assets/brand/splash_sheet.png';
  });
}
