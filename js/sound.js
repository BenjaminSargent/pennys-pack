// Little made-in-code sounds, and the reading voice.
let ac; export const opts = { voice: true };
try { opts.voice = localStorage.getItem('pack-voice') !== 'off'; } catch { /* private mode */ }
export function wake() { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch { /* no sound, still playable */ } }
function tone(f0, f1, at, len, type = 'triangle', vol = .16) { if (!ac) return; const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + .012); v.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + len + .02); }
const NOTES = [523, 659, 784, 1047];
export const sfx = {
  tap: () => tone(500, 700, 0, .07), gem: () => { tone(900, 900, 0, .08); tone(1350, 1350, .07, .16); },
  bark: (p = 1) => { tone(420 * p, 180 * p, 0, .11, 'sawtooth', .1); tone(460 * p, 190 * p, .16, .12, 'sawtooth', .1); },
  magic: () => NOTES.forEach((f, i) => tone(f, f * 1.02, i * .08, .3, 'sine', .14)), smash: () => { tone(160, 40, 0, .35, 'square', .16); tone(90, 30, .08, .4, 'sawtooth', .16); },
  click: () => { tone(1500, 900, 0, .05, 'square', .06); tone(1900, 1400, .16, .06, 'square', .07); }, song: () => [392, 523, 659, 523, 784].forEach((f, i) => tone(f, f * 1.03, i * .2, .28, 'triangle', .15)),
  dice: () => { for (let i = 0; i < 7; i++) tone(300 + (i * 97) % 260, 200, i * .11, .05, 'square', .06); }, grump: () => tone(130, 70, 0, .5, 'sawtooth', .12),
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, f, i * .13, .3, 'triangle', .15)),
};
export function speak(text) { if (!opts.voice || !window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/[A-Z]{3,}/g, w => w[0] + w.slice(1).toLowerCase())); u.lang = 'en-US'; u.rate = .92; u.pitch = 1.1; speechSynthesis.speak(u); }
export function setVoice(on) { opts.voice = on; if (!on) window.speechSynthesis?.cancel(); try { localStorage.setItem('pack-voice', on ? 'on' : 'off'); } catch { /* fine */ } }
