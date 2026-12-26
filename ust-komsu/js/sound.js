/* All sounds are made here, there are no files. Sound.play(name, k, gap); Sound.wake() belongs into the first touch.
   Names: 1 noise, 2 smell, 4 music, 8 water, and the keys of sfx below. */
const Sound = (function () {
'use strict';
let muted = false, asked = false;
/* The flag is kept by Store, which loads later: so it is read at the first use, not at the start. */
function ask() { if (!asked) { asked = true; try { muted = !!Store.get('mute', false); } catch (e) { /* no store in a small test page */ } } return muted; }
function mute(on) { ask(); muted = !!on; try { Store.set('mute', muted); } catch (e) { /* fine without */ } if (out) out.gain.value = muted ? 0 : 0.5; }
let ac = null, out = null, hiss = null, boost = 1;
const quietUntil = {};
/* Every sound is played as loud as it seems to the ear on a small speaker, which hardly gives anything below 300 Hz. The numbers come from
   test/loud.js: what happens all the time lies 6 dB below the rest, the ticking under the finger another 5. */
const GAIN = { 1: 2.91, 2: 2.45, 4: 1.44, 8: 0.5, horn: 0.41, crow: 0.45, sneeze: 0.47, ding: 0.48, hint: 0.53, cheer: 0.6, win: 0.68, buzz: 0.68, twang: 0.78, glad: 0.88, bell: 0.93, baa: 1.05, drum: 1.09, no: 1.1, meow: 1.12, bark: 0.6, hoover: 1.4, hoo: 1.3, boing: 1.33, cry: 1.38, window: 0.66, snore: 2.41, pour: 2.92, mad: 3.96, sad: 5.03, fall: 2.48, lift: 2.01, back: 3.64, drop: 4.82, tick: 3.87, click: 4.4 };
function wake() {
  ask();
  if (!ac) {
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    out = ac.createGain(); out.gain.value = muted ? 0 : 0.5; const lid = ac.createDynamicsCompressor(); lid.threshold.value = -10; lid.knee.value = 8; lid.ratio.value = 12; lid.attack.value = 0.002; lid.release.value = 0.12;      // when everybody shouts at once
    out.connect(lid); lid.connect(ac.destination);
    hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state !== 'running' && ac.state !== 'closed') { const r = ac.resume(); if (r && r.catch) r.catch(() => {}); }      // 'suspended', and 'interrupted' on an iPhone after a call, the lock or another app
}
function tone(f, len, vol, type, to, wait) {
  if (!ac || muted) return; const t = ac.currentTime + (wait || 0), o = ac.createOscillator(), g = ac.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * boost, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.02);
}
function noise(f, q, len, vol, to, wait) {
  if (!ac || muted) return; const t = ac.currentTime + (wait || 0), s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = hiss; k.type = 'bandpass'; k.frequency.setValueAtTime(f, t); if (to) k.frequency.exponentialRampToValueAtTime(to, t + len); k.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * boost, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(k); k.connect(g); g.connect(out); s.start(t, Math.random() * 0.4); s.stop(t + len + 0.02);
}
const HICAZ = [293.7, 311.1, 370, 392, 440];
const pluck = (f, vol, wait) => { tone(f, 0.32, vol, 'triangle', 0, wait); tone(f * 2.003, 0.16, vol * 0.45, 'sawtooth', 0, wait); };
const sfx = {
  1: (k) => { tone(150 - k * 9, 0.15, 0.5, 'sine', 56); tone(430 - k * 26, 0.075, 0.34, 'triangle', 190); noise(900, 1, 0.045, 0.22); },
  2: (k) => noise(3000, 0.8, 0.26, 0.13, 1500 + k * 700),
  4: (k) => pluck(HICAZ[k % 5], 0.3),
  8: () => { tone(900, 0.12, 0.35, 'sine', 1900); tone(600, 0.1, 0.2, 'sine', 1300, 0.09); },
  lift: () => { tone(300, 0.1, 0.28, 'triangle', 620); noise(1800, 1, 0.05, 0.1); },
  tick: () => tone(520, 0.045, 0.14, 'triangle'),
  drop: () => { tone(190, 0.13, 0.5, 'sine', 66); tone(340, 0.08, 0.26, 'triangle', 150); noise(620, 0.8, 0.06, 0.24); },
  back: () => tone(420, 0.12, 0.2, 'triangle', 240),
  no: () => { tone(160, 0.09, 0.3, 'square', 130); tone(140, 0.12, 0.3, 'square', 105, 0.1); },
  mad: () => { tone(230, 0.2, 0.2, 'sawtooth', 120); tone(247, 0.2, 0.14, 'sawtooth', 128); },
  sad: () => tone(440, 0.24, 0.16, 'triangle', 320),
  glad: () => { tone(660, 0.08, 0.2, 'triangle'); tone(990, 0.13, 0.2, 'triangle', 0, 0.07); },
  click: () => { noise(2400, 3, 0.03, 0.35); },
  win: () => { [392, 494, 587, 784].forEach((f, i) => tone(f, 0.3, 0.2, 'triangle', 0, i * 0.07)); },
  snore: () => { tone(92, 0.52, 0.3, 'sawtooth', 70); noise(430, 3, 0.55, 0.5, 260); noise(1000, 7, 0.32, 0.3, 1600, 0.62); },
  boing: (k) => { tone(230 + k * 50, 0.09, 0.4, 'triangle', 430 + k * 60); tone(430 + k * 60, 0.16, 0.3, 'triangle', 170, 0.08); },
  meow: (k) => { tone(520 + k * 60, 0.16, 0.16, 'sawtooth', 760 + k * 70); tone(760 + k * 70, 0.26, 0.14, 'sawtooth', 430, 0.15); },
  ding: () => { tone(1320, 0.6, 0.25); tone(1760, 0.5, 0.1); },
  twang: () => { tone(196, 0.9, 0.5, 'sawtooth', 70); noise(3000, 1, 0.04, 0.3); },
  bell: () => { for (let i = 0; i < 9; i++) tone(i % 2 ? 1480 : 1250, 0.05, 0.16, 'square', 0, i * 0.05); },
  sneeze: () => { noise(1200, 0.7, 0.12, 0.2, 2500); noise(1600, 0.5, 0.22, 0.6, 500, 0.16); },
  hoo: () => { tone(330, 0.8, 0.2, 'sine', 520); tone(334, 0.8, 0.12, 'sine', 510, 0.05); },
  bark: (k) => { [0, 0.17].forEach((w) => { tone(330 - (k || 0) * 14, 0.1, 0.32, 'sawtooth', 150, w); noise(900, 1.2, 0.07, 0.3, 500, w); }); },
  cry: () => { [0, 0.42].forEach((w) => { tone(620, 0.2, 0.13, 'sawtooth', 860, w); tone(860, 0.2, 0.12, 'sawtooth', 560, w + 0.18); }); },
  hint: () => { tone(1900, 0.09, 0.16, 'square', 2050); tone(1900, 0.16, 0.16, 'square', 2050, 0.13); },
  window: (k) => { tone(523 * Math.pow(1.26, k || 0), 0.28, 0.24, 'triangle'); tone(1046 * Math.pow(1.26, k || 0), 0.2, 0.1, 'sine', 0, 0.02); },
  fall: () => tone(620, 0.16, 0.12, 'sine', 240),
  cheer: () => { [392, 392, 523, 659].forEach((f, i) => tone(f, 0.16, 0.2, 'square', 0, i * 0.09)); },
  drum: () => { tone(150, 0.24, 0.7, 'sine', 52); tone(390, 0.1, 0.36, 'triangle', 170); noise(520, 0.9, 0.07, 0.3); tone(760, 0.05, 0.3, 'triangle', 520, 0.22); },
  pour: () => { noise(700, 1.4, 0.7, 0.35, 1300); },
  crow: () => { tone(560, 0.13, 0.3, 'sawtooth', 690); tone(760, 0.1, 0.3, 'sawtooth', 820, 0.16); tone(700, 0.1, 0.3, 'sawtooth', 780, 0.28); tone(900, 0.24, 0.34, 'sawtooth', 960, 0.4); tone(960, 0.34, 0.3, 'sawtooth', 520, 0.62); },
  baa: () => { for (let i = 0; i < 8; i++) tone(i % 2 ? 400 : 455, 0.085, 0.3, 'sawtooth', i % 2 ? 380 : 430, i * 0.07); },
  buzz: () => { tone(640, 0.32, 0.2, 'sawtooth', 760); tone(760, 0.4, 0.2, 'sawtooth', 600, 0.3); tone(646, 0.32, 0.12, 'square', 768); },
  horn: () => { for (let i = 0; i < 4; i++) tone(i % 2 ? 510 : 680, 0.15, 0.3, 'square', 0, i * 0.17); },
  hoover: () => { noise(820, 1.2, 0.9, 0.5, 1150); tone(210, 0.9, 0.12, 'sawtooth', 260); }
};
/** Plays one of the sounds. k: how far it has come (pitch); gap: the same sound not again within so many seconds. */
function play(name, k, gap) { const t = performance.now() / 1000; if (quietUntil[name] > t) return; quietUntil[name] = t + (gap || 0.05); if (sfx[name]) { boost = GAIN[name] || 1; sfx[name](k || 0); boost = 1; } }
/** A short tremble in the hand, if the phone can and the sound is on. */
const tremble = (ms) => { try { if (!muted && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(ms); } catch (e) { /* not everywhere */ } };
return { play, wake, buzz: tremble, get muted() { return ask(); }, set muted(on) { mute(on); }, names: Object.keys(sfx) };
})();
