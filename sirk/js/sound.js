/* Sound: four old voices (two pulses, triangle, noise) from WebAudio, tunes of our own and
   effects. A tune is written as bars: lead notes and the chord of each bar; bass, chords and
   drums follow from the chords and the style. Nothing is loaded. */
(function (root) {
  'use strict';
  let ctx = null, muted = false, out = null, musicBus = null, fxBus = null, waves = null, hiss = null;
  let timer = 0, song = null, rate = 1, paused = false, turn = 0;

  // ---- notes ------------------------------------------------------------------------
  const STEP = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const midi = s => { const m = /^([a-g])(#|b)?(\d)$/.exec(s); return STEP[m[1]] + (m[2] === '#' ? 1 : m[2] ? -1 : 0) + (+m[3] + 1) * 12; };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const CHORD = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10] };
  const chord = s => { const m = /^([A-G])(#|b)?(m|7)?$/.exec(s); return { root: STEP[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] ? -1 : 0), tones: CHORD[m[3] || ''] }; };
  // tone of a chord (0, 1, 2 ...) as close as possible above a given height
  const near = (c, i, low) => { let n = c.root + c.tones[i % c.tones.length]; while (n < low) n += 12; while (n >= low + 12) n -= 12; return n; };

  /* ---- tunes ------------------------------------------------------------------------
     bar: steps in a bar, beat: steps in a beat, bpm: beats a minute. "e5.2" = two steps, "-" = rest.
     chords: one name per bar, or two with a slash (half a bar each). */
  const TUNES = {
    // opening of the evening: strolls in with its hat in its hand
    acilis: { bpm: 116, bar: 8, beat: 2, swing: 0.16, style: 'strut', duty: 1,
      lead: ['e5 - c5 e5 g5.2 e5.2', 'a5.2 g5 e5 c5.4', 'f5 - d5 f5 a5.2 f5.2', 'g5.2 f5 d5 b4.4', 'e5 - c5 e5 g5.2 c6.2', 'b5.2 g#5 e5 d5.4', 'c5.2 a5.2 g#5.2 f5.2', 'g5.2 e5.2 d5 b4 d5 f5',
        'e5 - c5 e5 g5.2 e5.2', 'a5.2 g5 e5 c5.4', 'f#5 - d5 f#5 a5.2 c6.2', 'b5.2 a5 g5 f5.2 d5.2', 'e5 g5 - g5 c6.2 g5.2', 'a5 f5 c5 f5 a5.4', 'g5.2 f5 d5 b4 d5 f5 b4', 'c5.2 g4.2 c5.4'],
      chords: 'C Am Dm G7 C E7 F/Fm C/G7 C Am D7 G7 C F G7 C' },
    // march for the lion: heavy feet, nose in the air
    mars: { bpm: 126, bar: 8, beat: 4, style: 'march', duty: 1,
      lead: ['c5.2 e5 c5 g4.2 c5.2', 'e5.2 g5 e5 c5.4', 'd5.2 f5 d5 b4.2 d5.2', 'g5 f#5 f5 e5 d5.4', 'b4.2 d5 b4 g4.2 b4.2', 'd5.2 f5 d5 b4.4', 'c5.2 e5 g5 f5 e5 d5 b4', 'c5.2 g4.2 c5.4',
        'c5.2 e5 c5 g4.2 c5.2', 'e5.2 g5 e5 a#4.4', 'a4.2 c5 a4 f5.2 a5.2', 'g#5.2 f5.2 c5.4', 'g5.2 e5 g5 c6.2 g5.2', 'a5 g#5 g5 f5 e5 d5 c5 b4', 'c5.2 e5.2 g5.2 e5.2', 'c5.2 -.2 c5.2 -.2',
        'a4.4 c5.4', 'f5.6 e5.2', 'e5.4 a#4.4', 'g4.8', 'a#4.4 e5.4', 'g5.6 e5.2', 'f5.4 c5.4', 'a4.6 -.2', 'a4.4 c5.4', 'd#5.6 d5.2', 'd5.4 f5.4', 'f5.4 c#5.4', 'c5.4 a5.4', 'g5.4 e5.4', 'f5.4 c5 d5 e5 f5', 'g5.2 f5.2 d5.2 b4.2'],
      chords: 'C C G7 G7 G7 G7 C/G7 C C C7 F Fm C G7 C C F F C7 C7 C7 C7 F F F F7 Bb Bbm F C7 F G7' },
    // the balls: hops in six
    toplar: { bpm: 104, bar: 6, beat: 3, style: 'jig', duty: 0,
      lead: ['g4 b4 d5 g5.2 d5', 'b4 d5 b4 g4.3', 'e5 c5 e5 g5.2 e5', 'd5 c5 a4 f#4.3', 'g4 b4 d5 g5.2 d5', 'e5 g#4 b4 e5.3', 'c5.2 a4 f#4 a4 c5', 'b4.2 a4 g4.3',
        'e5.3 g5.3', 'd#5.3 g5.3', 'd5 b4 d5 g5.3', 'g#4 b4 d5 e5.3', 'c#5.2 e5 a5.2 g5', 'f#5 e5 d5 c5.3', 'g5.3 d5.3', 'c5 a4 f#4 g4.3',
        'g5 d5 b4 g4.2 b4', 'd5 b4 d5 g5.3', 'c5 e5 g5 c6.2 g5', 'f#5 a5 f#5 d5.3', 'g5 d5 b4 g4.2 b4', 'e5 b4 g#4 e5.3', 'a5.2 e5 f#5 d5 c5', 'b4 d5 b4 g4.3'],
      chords: 'G G C D7 G E7 Am/D7 G C Cm G E7 A7 D7 G D7/G G G C D7 G E7 Am/D7 G' },
    // the rope: on tiptoe
    ip: { bpm: 108, bar: 8, beat: 2, swing: 0.2, style: 'sneak', duty: 0, short: 0.5, gain: 1.45,
      lead: ['a4 - c5 - e5 - d#5 e5', '- c5 - a4 -.4', 'd5 - f5 - a5 - g#5 a5', 'g#4 - b4 - d5 - c5 b4', 'a4 - c5 - e5 - d#5 e5', '- f5 - c5 - a4 -.2', 'b4 - g#4 - b4 d5 c5 b4', 'a4 -.2 e4 a4 -.3',
        'f5.2 - e5 d5 - a4 -', 'e5.2 - d5 c5 - a4 -', 'd#5 - f#5 - b5 - a5 f#5', 'g#5 - e5 - d5 - b4 -', 'f5.2 - e5 d5 - f5 -', 'e5.2 - c5 a4 - c5 -', 'b4 c5 b4 a#4 b4 d5 g#4 b4', 'a4 - e5 - a4 -.3'],
      chords: 'Am Am Dm E7 Am F E7 Am Dm Am B7 E7 Dm Am E7 Am' },
    // the horse: gallop
    at: { bpm: 150, bar: 8, beat: 4, style: 'gallop', duty: 1,
      lead: ['a4 a4 a4.2 d5.2 a4.2', 'd5 d5 d5.2 f#5.2 d5.2', 'e5 e5 e5.2 g5.2 e5.2', 'c#5 d5 e5.2 a4.4', 'a4 a4 a4.2 c#5.2 a4.2', 'e5 e5 e5.2 g5.2 e5.2', 'f#5 g5 f#5.2 e5.2 d5.2', 'd5.2 a4.2 d5.4',
        'a4 a4 a4.2 d5.2 a4.2', 'c5 c5 c5.2 f#5.2 d5.2', 'g5 g5 g5.2 b5.2 g5.2', 'a#5 a5 g5.2 d5.4', 'a5.2 f#5.2 d5.2 f#5.2', 'e5 f#5 g5 g#5 a5.2 c#5.2', 'd5 d5 d5.2 f#5 f#5 f#5.2', 'd5.4 -.4',
        'b4.2 d5.2 f#5.4', 'e5 d5 c#5.2 b4.4', 'a#4.2 c#5.2 e5.4', 'c#5 b4 a#4.2 f#4.4', 'b4.2 d5.2 f#5.4', 'g5 f#5 e5.2 b4.4', 'a5.2 g5.2 e5.2 c#5.2', 'a4 b4 c#5 d5 e5 f#5 g5 g#5'],
      chords: 'D D A7 A7 A7 A7 D D D D7 G Gm D A7 D D Bm Bm F#7 F#7 Bm Em A7 A7' },
    // the trapeze: a waltz that swings out and comes back
    trapez: { bpm: 144, bar: 6, beat: 2, style: 'waltz', duty: 2, long: 1, gain: 0.62,
      lead: ['a4.4 c5.2', 'f5.6', 'a5.4 f5.2', 'g5.6', 'a#4.4 c5.2', 'e5.6', 'd5.4 e5.2', 'c5.6', 'a4.4 c5.2', 'f5.4 d#5.2', 'd5.6', 'f5.2 a#5.4', 'a#5.4 c#5.2', 'c5.2 a5.4', 'g5.4 e5.2', 'f5.6',
        'd5 e5 f5.2 a5.2', 'g5.2 e5.2 c#5.2', 'd5 e5 f5.2 d5.2', 'a4.6', 'b4 c5 d5.2 f5.2', 'e5.2 g5.2 a#5.2', 'a5.4 c5.2', 'e5.2 d5.2 c5.2'],
      chords: 'F F F C7 C7 C7 C7 F F F7 Bb Bb Bbm F C7 F Dm A7 Dm Dm G7 C7 F C7' },
    // after the show: shoes off, tea on
    sonuc: { bpm: 92, bar: 8, beat: 2, swing: 0.16, style: 'strut', duty: 2, long: 1, gain: 0.6,
      lead: ['a5.4 f5.2 c5.2', 'g#5.4 f5.2 c5.2', 'g5.4 e5.2 c5.2', 'e5.2 c#5.2 a4.4', 'd5.2 f5.2 a5.2 f5.2', 'g5.2 f5.2 d5.2 b4.2', 'c5.6 e5.2', 'c5.4 -.4'],
      chords: 'F Fm C A7 Dm G7 C C' }
  };
  /* The whole tune as a list of [step, steps long, note or drum, voice, loudness].
     voices: 0 lead, 1 chords, 2 bass, 3 drum. Built once. */
  const score = name => {
    const T = TUNES[name]; if (!T) return null; if (T.list) return T.list;
    const list = [], bars = T.lead.length, cs = T.chords.split(' ');
    T.lead.forEach((b, i) => { let s = i * T.bar; for (const q of b.split(' ')) { const [n, l] = q.split('.'), len = +(l || 1); if (n !== '-') list.push([s, len, midi(n), 0, 1]); s += len; } if (s !== (i + 1) * T.bar) throw new Error(name + ' bar ' + (i + 1) + ': ' + (s - i * T.bar)); });
    if (cs.length !== bars) throw new Error(name + ' chords ' + cs.length + ' bars ' + bars);
    for (let i = 0; i < bars; i++) {
      const s = i * T.bar, two = cs[i].split('/').map(chord), at = q => two.length > 1 && q >= T.bar / 2 ? two[1] : two[0];
      const bass = (q, k, len, v) => list.push([s + q, len, near(at(q), k, 45), 2, v || 1]); // from a2 up, lower a phone cannot
      const pah = (q, len, v) => { const c = at(q); list.push([s + q, len, near(c, 1, 57), 1, v || 1], [s + q, len, near(c, c.tones.length > 3 ? 3 : 2, 57), 1, v || 1]); };
      const drum = (q, d, v) => list.push([s + q, 1, d, 3, v || 1]);
      if (T.style === 'march') { bass(0, 0, 2); bass(4, two.length > 1 ? 0 : 2, 2); pah(2, 1); pah(6, 1); drum(0, 'k'); drum(2, 's'); drum(4, 'k'); drum(6, 's'); if (i % 4 === 3) { drum(5, 's', 0.5); drum(7, 's', 0.6); } if (i % 8 === 0) drum(0, 'c', 0.7); }
      if (T.style === 'gallop') { bass(0, 0, 1); bass(4, two.length > 1 ? 0 : 2, 1); pah(2, 1); pah(6, 1); for (const q of [0, 4]) { drum(q, 'k'); drum(q + 2, 'h', 0.8); drum(q + 3, 'h', 0.6); } if (i % 8 === 7) drum(6, 's'); }
      if (T.style === 'jig') { bass(0, 0, 2); bass(3, two.length > 1 ? 0 : 2, 2); pah(2, 1); pah(5, 1); drum(0, 'k'); drum(2, 'h'); drum(3, 's', 0.7); drum(5, 'h'); }
      if (T.style === 'sneak') { bass(0, 0, 1); bass(2, 2, 1, 0.8); bass(4, 0, 1); bass(6, 1, 1, 0.8); if (i % 2) pah(5, 1, 0.8); drum(0, 'w', 0.7); drum(3, 'w', 0.35); drum(4, 'w', 0.5); drum(7, 'w', 0.3); }
      if (T.style === 'waltz') { bass(0, i % 2 ? 2 : 0, 2); pah(2, 1); pah(4, 1); drum(0, 'k', 0.7); drum(2, 'h', 0.5); drum(4, 'h', 0.5); }
      if (T.style === 'strut') { bass(0, 0, 2); bass(4, two.length > 1 ? 0 : 2, 2); pah(2, 1); pah(6, 1); drum(0, 'k'); drum(2, 'h'); drum(4, 's', 0.7); drum(6, 'h'); drum(7, 'h', 0.5); }
    }
    list.sort((a, b) => a[0] - b[0]); T.steps = bars * T.bar; T.list = list;
    return list;
  };

  // ---- voices --------------------------------------------------------------------------
  const pulse = (c, duty) => { const n = 22, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i++) re[i] = 2 / (i * Math.PI) * Math.sin(i * Math.PI * duty) * (1 - i / n * 0.7); return c.createPeriodicWave(re, im); }; // upper tones fade, nothing whistles
  const stair = c => { const n = 16, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i += 2) im[i] = (i % 4 === 1 ? 1 : -1) * 0.81 / (i * i) + (i > 1 ? 0.1 / i : 0); return c.createPeriodicWave(re, im); }; // triangle with edges, a small loudspeaker can play it
  const equip = c => {
    waves = { p: [pulse(c, 0.125), pulse(c, 0.25), pulse(c, 0.5)], t: stair(c) };
    hiss = c.createBuffer(1, c.sampleRate >> 1, c.sampleRate); const d = hiss.getChannelData(0); let r = 0x5a31, v = 0; for (let i = 0; i < d.length; i++) { if (i % 3 === 0) { r = (r >> 1) ^ (r & 1 ? 0xb400 : 0); v = r & 1 ? 0.8 : -0.8; } d[i] = v; }
  };
  // one note: f frequency, wave, at, len, loud; o {to: slide, vib, attack, hold}
  const tone = (c, bus, f, wave, at, len, loud, o) => {
    o = o || {}; const s = c.createOscillator(), g = c.createGain(); if (typeof wave === 'string') s.type = wave; else s.setPeriodicWave(wave);
    s.frequency.setValueAtTime(f, at); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, at + len * (o.slide || 1));
    if (o.vib) { const n = Math.floor(len / 0.045); for (let i = 1; i < n; i++) if (i * 0.045 > (o.late || 0)) s.frequency.linearRampToValueAtTime((o.to ? f * Math.pow(o.to / f, i / n) : f) * (1 + (i % 2 ? o.vib : -o.vib)), at + i * 0.045); }
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(loud, at + (o.attack || 0.004)); g.gain.setTargetAtTime(loud * (o.hold === undefined ? 0.55 : o.hold), at + 0.01, Math.max(0.02, len * 0.3)); g.gain.setValueAtTime(loud * (o.hold === undefined ? 0.55 : o.hold), at + Math.max(0.012, len - 0.012)); g.gain.linearRampToValueAtTime(0, at + len + 0.012);
    s.connect(g); g.connect(bus); s.start(at); s.stop(at + len + 0.03);
  };
  const noise = (c, bus, at, len, loud, freq, o) => {
    o = o || {}; const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); s.buffer = hiss; s.loop = true; if (o.pitch) s.playbackRate.value = o.pitch; f.type = o.kind || 'lowpass'; f.Q.value = o.q || 0.7; f.frequency.setValueAtTime(freq, at); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, at + len);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(loud, at + (o.attack || 0.002)); g.gain.exponentialRampToValueAtTime(0.0008, at + len); s.connect(f); f.connect(g); g.connect(bus); s.start(at, ((at * 7.3) % 0.4)); s.stop(at + len + 0.01);
  };
  const strike = (c, bus, d, at, v) => {
    if (d === 'k') tone(c, bus, 150, 'sine', at, 0.08, 0.38 * v, { to: 62, hold: 0.2 });
    if (d === 's') noise(c, bus, at, 0.075, 0.2 * v, 3800, { kind: 'bandpass', q: 0.6 });
    if (d === 'h') noise(c, bus, at, 0.03, 0.1 * v, 6200, { kind: 'bandpass', q: 0.9 });
    if (d === 'c') noise(c, bus, at, 0.35, 0.12 * v, 5200, { kind: 'bandpass', q: 0.5 });
    if (d === 'w') tone(c, bus, 880, 'triangle', at, 0.03, 0.22 * v, { to: 620, hold: 0.1 });
  };
  const sing = (c, bus, T, n, at, dt) => { // one line of the score
    const len = n[1] * dt, v = n[4] * (T.gain || 1);
    if (n[3] === 0) tone(c, bus, hz(n[2]), waves.p[T.duty], at, Math.max(0.05, len * (T.short || (n[1] > 2 ? 0.92 : 0.8))), 0.2 * v * (T.duty === 0 ? 1.25 : T.duty === 2 ? 0.85 : 1), { hold: T.long ? 0.8 : 0.5, vib: len > 0.3 ? 0.006 : 0, late: 0.16, attack: T.long ? 0.012 : 0.004 });
    if (n[3] === 1) tone(c, bus, hz(n[2]), waves.p[1], at, Math.min(0.13, len * 0.75), 0.065 * v, { hold: 0.3 });
    if (n[3] === 2) tone(c, bus, hz(n[2]), waves.t, at, Math.max(0.07, len * 0.8), 0.26 * v, { hold: 0.6 });
    if (n[3] === 3) strike(c, bus, n[2], at, v);
  };
  const lilt = (T, s) => T.swing && s % 2 ? T.swing : 0; // every second step comes a little later

  // ---- context ------------------------------------------------------------------------------
  // Sound is allowed only after a touch, and a finger counts for the browser only when it is
  // lifted again. wake(true) is called at every touch and every lift.
  const may = () => { const u = root.navigator && root.navigator.userActivation; return !u || u.hasBeenActive; };
  const wire = c => { const low = c.createBiquadFilter(), press = c.createDynamicsCompressor(), all = c.createGain(); low.type = 'lowpass'; low.frequency.value = 7200; low.Q.value = 0.4; press.threshold.value = -10; press.knee.value = 8; press.ratio.value = 6; press.attack.value = 0.003; press.release.value = 0.12; all.gain.value = 0.8; low.connect(press); press.connect(all); all.connect(c.destination); const m = c.createGain(), f = c.createGain(); m.gain.value = 0.54; f.gain.value = 1; m.connect(low); f.connect(low); return { all, music: m, fx: f }; };
  const wake = touched => {
    if (muted || (!ctx && (!touched || !may()))) return null;
    try {
      if (!ctx) { const A = root.AudioContext || root.webkitAudioContext; if (!A) return null; ctx = new A(); equip(ctx); const w = wire(ctx); out = w.all; musicBus = w.music; fxBus = w.fx; }
      if (ctx.state !== 'running' && ctx.state !== 'closed' && !paused) { const q = ctx.resume(); if (q && q.catch) q.catch(() => {}); }
    } catch (e) { ctx = null; }
    return ctx;
  };

  /* ---- effects --------------------------------------------------------------------------------
     n = note maker with the effect channel already in place. All short, all louder than the music. */
  const duck = (t, to, back) => { if (!musicBus || !song) return; const g = musicBus.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.54 * to, t + 0.02); g.linearRampToValueAtTime(0.54, t + back); };
  const kit = c => { const b = fxBus; return { p: (f, t, l, v, o, d) => tone(c, b, f, waves.p[d === undefined ? 1 : d], t, l, v, o), t: (f, t, l, v, o) => tone(c, b, f, 'triangle', t, l, v, o), s: (f, t, l, v, o) => tone(c, b, f, 'sine', t, l, v, o), n: (t, l, v, f, o) => noise(c, b, t, l, v, f, o) }; };
  const claps = (k, t, len, v) => { let x = t; let i = 0; while (x < t + len) { const q = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1; k.n(x, 0.028, v * (0.5 + q * 0.5) * Math.min(1, (t + len - x) / len * 1.6), 1500 + q * 1500, { kind: 'bandpass', q: 1.2 }); x += 0.017 + q * 0.03; i++; } };
  const FX = {
    jump: (k, t, d) => { const big = d && d.act === 'lion'; if (big) { k.p(170, t, 0.15, 0.3, { to: 400, hold: 0.7 }); k.s(110, t, 0.09, 0.4, { to: 170 }); } else k.p(300, t, 0.13, 0.26, { to: 690, hold: 0.7 }); },
    land: (k, t, d) => { const big = d && (d.act === 'lion' || d.act === 'horse'); k.s(big ? 130 : 210, t, big ? 0.13 : 0.08, big ? 0.45 : 0.3, { to: big ? 48 : 90, hold: 0.3 }); k.t(big ? 360 : 480, t, big ? 0.09 : 0.06, big ? 0.6 : 0.44, { to: big ? 180 : 260, hold: 0.5 }); k.n(t, big ? 0.1 : 0.05, big ? 0.5 : 0.32, 1500, { kind: 'bandpass', q: 0.6 }); },
    pass: (k, t) => k.t(660, t, 0.05, 0.3, { to: 880 }),
    perfect: (k, t, d) => { const b = 523.25 * Math.pow(2, [0, 2, 4, 5, 7, 9][Math.min(5, ((d && d.chain) || 1) - 1)] / 12); [1, 1.2599, 1.4983, 2].forEach((q, i) => k.p(b * q, t + i * 0.05, i === 3 ? 0.2 : 0.06, 0.26, { hold: 0.5 })); },
    near: (k, t) => { duck(t, 0.3, 0.45); k.n(t, 0.24, 0.3, 700, { to: 4200, kind: 'bandpass', q: 1.4, attack: 0.08 }); k.t(1250, t + 0.05, 0.22, 0.34, { to: 520, vib: 0.02 }); },
    bag: (k, t) => { k.p(987.8, t, 0.07, 0.27, { hold: 0.9 }); k.p(1318.5, t + 0.07, 0.26, 0.27, { hold: 0.4 }); },
    trick: (k, t) => [587, 740, 880, 1175].forEach((f, i) => k.p(f, t + i * 0.045, 0.07, 0.24)),
    save: (k, t) => FX.near(k, t),
    bounce: (k, t) => { k.p(150, t, 0.26, 0.32, { to: 620, vib: 0.06, hold: 0.7 }); k.s(90, t, 0.1, 0.5, { to: 160 }); },
    sign: (k, t) => { k.t(1046, t, 0.03, 0.3, { to: 800, hold: 0.2 }); k.t(1396, t + 0.07, 0.03, 0.26, { to: 1000, hold: 0.2 }); },
    // three ways to go down, in turn: slide whistle, sad horn, spring
    fall: (k, t) => {
      turn = (turn + 1) % 3; k.n(t, 0.09, 0.42, 1500); k.s(170, t, 0.1, 0.6, { to: 60 });
      if (turn === 0) { k.t(1050, t + 0.05, 0.42, 0.42, { to: 180, vib: 0.02, hold: 0.9 }); k.n(t + 0.47, 0.12, 0.42, 800); k.s(120, t + 0.47, 0.12, 0.6, { to: 45 }); }
      if (turn === 1) { [[311, 0.12], [294, 0.12], [277, 0.12], [262, 0.24]].forEach((q, i) => k.p(q[0], t + 0.06 + i * 0.125, q[1], 0.3, { to: q[0] * (i === 3 ? 0.88 : 0.97), vib: i === 3 ? 0.03 : 0, hold: 0.8 }, 2)); }
      if (turn === 2) { for (let i = 0; i < 5; i++) k.p(180 + i * 26, t + 0.05 + i * i * 0.004 + i * 0.075, 0.09, 0.32 - i * 0.045, { to: 420 + i * 40, hold: 0.6 }); k.n(t + 0.45, 0.1, 0.26, 700); }
    },
    again: (k, t) => k.t(784, t, 0.06, 0.32, { to: 1046 }),
    life: (k, t) => { duck(t, 0.3, 0.5); [523, 659, 784, 1046, 1318].forEach((f, i) => k.t(f, t + i * 0.06, 0.1, 0.42)); },
    record: (k, t) => { duck(t, 0.25, 0.9); [784, 784, 1046, 1318].forEach((f, i) => k.p(f, t + [0, 0.09, 0.18, 0.3][i], i === 3 ? 0.36 : 0.08, 0.27, { hold: 0.7, vib: i === 3 ? 0.008 : 0 })); claps(k, t + 0.1, 0.9, 0.2); },
    finish: (k, t) => { const s = [[523, 0], [523, 0.1], [523, 0.2], [659, 0.3], [784, 0.45], [659, 0.6], [1046, 0.75]]; s.forEach((q, i) => { k.p(q[0], t + q[1], i === 6 ? 0.55 : 0.09, 0.26, { hold: 0.7, vib: i === 6 ? 0.008 : 0 }); k.p(q[0] * 0.75, t + q[1], i === 6 ? 0.55 : 0.09, 0.14, { hold: 0.7 }, 2); }); k.t(130.8, t + 0.75, 0.5, 0.4); k.n(t + 0.75, 0.5, 0.2, 5000, { kind: 'bandpass' }); claps(k, t + 0.3, 1.9, 0.24); },
    act: (k, t) => FX.kapi(k, t), kapi: (k, t) => { k.n(t, 0.42, 0.2, 500, { to: 2400, kind: 'bandpass', q: 0.8, attack: 0.18 }); for (let i = 0; i < 6; i++) k.n(t + i * 0.055, 0.035, 0.1 + i * 0.03, 3200, { kind: 'bandpass', q: 0.7 }); },
    chain: (k, t) => k.t(523, t, 0.12, 0.38, { to: 349 }),
    wait: (k, t) => { k.t(784, t, 0.08, 0.36); k.t(1046, t + 0.1, 0.16, 0.36); },
    tok: (k, t) => { k.t(560, t, 0.06, 0.6, { to: 260, hold: 0.4 }); k.n(t, 0.03, 0.32, 2500); },
    miyav: (k, t) => { k.p(620, t, 0.09, 0.2, { to: 980, hold: 0.7 }, 2); k.p(980, t + 0.09, 0.16, 0.2, { to: 520, vib: 0.03, hold: 0.7 }, 2); }, // somebody stood on a tail
    flip: (k, t) => k.n(t, 0.14, 0.5, 1100, { to: 3200, kind: 'bandpass', q: 1.2, attack: 0.05 }),
    dip: (k, t) => k.t(392, t, 0.07, 0.2, { to: 311, hold: 0.4 }),
    release: (k, t) => { k.n(t, 0.22, 0.24, 600, { to: 3400, kind: 'bandpass', q: 1.2, attack: 0.07 }); k.t(520, t, 0.16, 0.22, { to: 880 }); },
    catch: (k, t) => { k.t(392, t, 0.05, 0.42, { to: 330 }); k.t(587, t + 0.05, 0.09, 0.34); k.n(t, 0.03, 0.22, 2200); },
    float: (k, t) => { k.n(t, 0.12, 0.26, 1800, { to: 900, kind: 'bandpass', q: 0.8 }); [784, 988, 1175].forEach((f, i) => k.t(f, t + 0.05 + i * 0.06, 0.12, 0.26)); },
    toss: (k, t) => FX.bounce(k, t),
    splash: (k, t) => { k.n(t, 0.4, 0.42, 2600, { to: 500 }); for (let i = 0; i < 5; i++) k.s(420 + (i * 173) % 400, t + 0.1 + i * 0.06, 0.05, 0.2, { to: 900 + i * 60 }); },
    // for the menus
    tik: (k, t) => k.t(720, t, 0.04, 0.4, { to: 540, hold: 0.3 }),
    yildiz: (k, t, d) => { const n = Math.max(1, Math.min(3, (d && d.n) || 1)), b = [523.25, 659.25, 783.99][n - 1]; [1, 1.4983, 2].forEach((q, i) => k.p(b * q, t + i * 0.06, i === 2 ? 0.3 : 0.07, 0.25, { hold: 0.5 })); if (n === 3) k.n(t + 0.12, 0.4, 0.12, 6000, { kind: 'bandpass' }); },
    kostum: (k, t) => { [392, 494, 587, 784, 988, 1175].forEach((f, i) => k.t(f, t + i * 0.05, 0.14, 0.32)); k.n(t + 0.3, 0.4, 0.1, 6500, { kind: 'bandpass' }); }
  };
  const play = (n, d) => { if (muted || !FX[n] || !wake() || paused) return; try { FX[n](kit(ctx), ctx.currentTime + 0.003, d); } catch (e) { /* no sound is no reason to stop */ } };

  // ---- the band plays ----------------------------------------------------------------------------
  const clock = () => root.performance ? root.performance.now() / 1000 : 0;
  const stepLen = T => 60 / T.bpm / T.beat / rate;
  const pump = () => {
    if (!song || paused || muted || !wake()) return;
    const c = ctx, T = song.T; if (c.state !== 'running') { song.next = 0; return; }
    if (!song.bus) { song.bus = c.createGain(); song.bus.connect(musicBus); }
    if (song.next < c.currentTime) { song.next = c.currentTime + 0.05; }
    while (song.next < c.currentTime + 0.22) { // a little ahead, so that nothing stumbles when the phone is busy
      const s = song.step % T.steps, dt = stepLen(T);
      while (song.i < song.list.length && song.list[song.i][0] === s) { sing(c, song.bus, T, song.list[song.i], song.next + lilt(T, s) * dt, dt); song.i++; }
      song.next += dt; song.step++; song.at = song.next; if (song.step % T.steps === 0) song.i = 0;
    }
  };
  let last = null;
  const stop = short => {
    if (song) { last = { name: song.name, step: song.step, when: clock() }; if (song.bus && ctx) { const g = song.bus.gain, t = ctx.currentTime, b = song.bus; g.cancelScheduledValues(t); g.setValueAtTime(1, t); g.linearRampToValueAtTime(0, t + (short ? 0.02 : 0.18)); root.setTimeout(() => { try { b.disconnect(); } catch (e) { /* no sound is no reason to stop */ } }, 500); } }
    song = null; if (timer) { root.clearInterval(timer); timer = 0; }
  };
  const tune = (name, q) => {
    if (!TUNES[name]) name = 'mars'; rate = (q && q.rate) || 1;
    if (song && song.name === name) return; stop();
    const T = TUNES[name], list = score(name); let from = 0;
    // after a fall the band goes on with the line where it stopped, it does not start all over again
    if (last && last.name === name && clock() - last.when < 6) from = Math.floor((last.step % T.steps) / (T.bar * 4)) * T.bar * 4;
    song = { name, T, list, step: from, i: Math.max(0, list.findIndex(n => n[0] >= from)), next: 0, bus: null, t0: clock(), s0: from };
    timer = root.setInterval(pump, 45); pump();
  };
  // beats since the start, for musicians that move in time; runs on when the sound is off
  const beat = () => { const T = song && song.T; if (!T) return clock() * 1.2; if (song.next && ctx && ctx.state === 'running' && !muted) return Math.max(0, song.step - (song.at - ctx.currentTime) / stepLen(T)) / T.beat; return (clock() - song.t0) * T.bpm / 60 * rate; };

  root.Sound = {
    wake, play, event: play, tune, stop, beat, rate: r => { rate = Math.max(0.5, Math.min(2, r || 1)); },
    pause: p => { paused = !!p; if (ctx && ctx.state !== 'closed') { const q = p ? ctx.suspend() : ctx.resume(); if (q && q.catch) q.catch(() => {}); } },
    get muted() { return muted; }, set muted(v) { muted = !!v; if (muted && ctx && song && song.bus) { try { song.bus.disconnect(); } catch (e) { /* no sound is no reason to stop */ } song.bus = null; song.next = 0; } }
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
