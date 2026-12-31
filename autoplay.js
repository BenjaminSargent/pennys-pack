// Test only: plays the floor by itself. In the console of ?speed=1: (await import('./autoplay.js')).play()
import { STEPS } from './js/data.js';
export async function play({ chapter = 0, until = 99, wrong = false, ending = 0, resume = false, pick = 'tip', die = null } = {}) {
  const log = [], dogFor = { magic: 'virgil', smash: 'sally', light: 'zero', lock: 'jack', song: 'disa' }; let t = 0, turns = 0, stepAt = 0, cur = -1; const real = Math.random; if (die) Math.random = () => (die - .5) / 20;
  if (chapter && !game.s.playing) document.querySelectorAll('#chapters button')[chapter - 1].click();
  const btn = document.querySelector(resume ? '#play' : document.querySelector('#over').hidden ? '#play' : '#over'); if (!game.s.playing) btn.click();
  while (t < 900) {
    for (let i = 0; i < 6; i++) { game.update(1 / 60); t += 1 / 60; await null; await null; await null; }
    const s = game.s; if (!s.playing) { log.push(`finished at ${t.toFixed(0)}s, gems ${s.gemCount} clues ${document.querySelector('#clues em').textContent}`); break; }
    if (s.step !== cur) { log.push(`step ${s.step} ${STEPS[s.step]?.id ?? 'done'} at ${t.toFixed(0)}s turns ${turns}`); cur = s.step; stepAt = t; turns = 0; if (cur >= until) break; }
    if (t - stepAt > 200) { log.push('STUCK', JSON.stringify({ step: s.step, busy: s.busy, p: [s.penny.x / 24, s.penny.y / 24], f: s.fight && { ...s.fight } })); break; }
    if (!document.querySelector('#page').hidden) { const go = document.querySelector('#page .go'), all = [...document.querySelectorAll('#page .options button')]; if (!go.hidden) go.click(); else if (all[0].dataset.seq) { const o = all.filter(b => +b.dataset.seq >= 0).sort((a, b) => a.dataset.seq - b.dataset.seq); if (wrong) [...all.filter(b => +b.dataset.seq < 0), o.at(-1)].forEach(b => b.click()); o.forEach(b => b.click()); } else if (document.querySelector('#page .options.choice')) all.find(b => +b.dataset.i === ending).click(); else { if (wrong) all.filter(b => !b.dataset.ok).forEach(b => b.click()); all.find(b => b.dataset.ok).click(); } continue; }
    if (!document.querySelector('#say').hidden && !document.querySelector('#next').hidden) { document.querySelector('#next').click(); continue; }
    if (!document.querySelector('#dice').hidden) { document.querySelector('#die').click(); continue; }
    if (s.fight) { if (s.fight.turn && s.fight.choose) { turns++; const up = s.dogs.filter(d => !d.nap && s.fight.last !== d.id); if (!up.length) { log.push('NO DOG FREE'); break; } game.command(pick === 'tip' ? s.fight.tip() : up[Math.floor(real() * up.length)].id); } continue; }
    const q = STEPS[s.step]; if (s.busy || !q) continue; if (!s.penny.path.length) game.tapTile(...(q.stand || q.at).map(Math.floor)); if (q.need) game.command(dogFor[q.need]);
  }
  Math.random = real; return log;
}
