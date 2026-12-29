/* Muhtar kim? - core.js
   The foundation of all mini games: registry, fixed-step runner, view, input,
   sound, haptics, effects, number and suffix formatting, storage, and the frame
   around a game (intro, HUD, pause, result).
   The contract for game authors is written down in API.md.
   Loads without a DOM too (node), then only the logic part is available. */
(function (root) {
  'use strict';

  const hasDom = typeof document !== 'undefined';
  const M = root.Muhtar = {};
  const DT = M.DT = 1 / 120;            // length of one logic step in seconds
  const CORE_W = 360, CORE_H = 480;     // the rectangle that is always visible
  const HARD_LIMIT = 50;                // seconds; a game that runs longer is cut off
  const HUD_PX = 64;                    // height of the bar and the line of points above the core in portrait

  /* ---------- small maths ------------------------------------------------ */

  const clamp = M.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = M.lerp = (a, b, t) => a + (b - a) * t;
  /** Position of v between a and b as 0..1. */
  const part = M.part = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
  M.ease = {
    out: (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3),
    in: (t) => Math.pow(clamp(t, 0, 1), 3),
    inOut: (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); },
    back: (t) => { t = clamp(t, 0, 1) - 1; return 1 + t * t * (2.7 * t + 1.7); }
  };
  /** Straight lines between points [[x, y], ...] sorted by x. The usual way to
      turn an error into points: curve(mm, [[0,1000],[2,780],[8,330],[30,0]]). */
  M.curve = function (x, points) {
    if (x <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) {
      if (x <= points[i][0]) {
        const a = points[i - 1], b = points[i];
        return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0]));
      }
    }
    return points[points.length - 1][1];
  };

  /* ---------- seeded randomness ------------------------------------------ */

  M.hash = function (text) {
    let h = 2166136261;
    text = String(text);
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
    return h >>> 0;
  };

  M.rng = function (seed) {
    let a = M.hash(seed);
    const r = function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    /** Number in [a, b), rounded to a multiple of step when step is given. */
    r.range = (lo, hi, step) => {
      const v = lo + r() * (hi - lo);
      return step ? Number((Math.round(v / step) * step).toFixed(6)) : v;
    };
    /** Whole number from lo to hi, both included. */
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.pick = (list) => list[Math.floor(r() * list.length)];
    r.chance = (p) => r() < p;
    r.sign = () => (r() < 0.5 ? -1 : 1);
    r.shuffle = (list) => {
      const out = list.slice();
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        const x = out[i]; out[i] = out[j]; out[j] = x;
      }
      return out;
    };
    return r;
  };

  /* ---------- storage ---------------------------------------------------- */

  const memory = {}, unsaved = {};      // unsaved: the stored value is older than the one in memory
  const kind = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v);
  M.store = {
    /** Returns the fallback when nothing, garbage or another type is stored. */
    get(key, fallback) {
      let raw = memory[key];
      try {
        const s = unsaved[key] ? null : root.localStorage.getItem('muhtar.' + key);
        if (s !== null && s !== undefined) raw = s;
      } catch (e) { /* storage is blocked: memory only */ }
      if (raw === undefined) return fallback;
      try {
        const v = JSON.parse(raw);
        if (fallback !== undefined && fallback !== null && kind(v) !== kind(fallback)) return fallback;
        return v === null ? fallback : v;
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try {
        memory[key] = JSON.stringify(value);
        root.localStorage.setItem('muhtar.' + key, memory[key]);
        delete unsaved[key];
      } catch (e) { unsaved[key] = true; /* full, blocked or missing: this page still knows it */ }
    },
    remove(key) {
      delete memory[key]; delete unsaved[key];
      try { root.localStorage.removeItem('muhtar.' + key); } catch (e) { /* same */ }
    },
    /** false when everything is forgotten as soon as the page closes. */
    get lasting() {
      try {
        root.localStorage.setItem('muhtar.dene', '1'); root.localStorage.removeItem('muhtar.dene');
        return Object.keys(unsaved).length === 0;
      } catch (e) { return false; }
    }
  };

  /* ---------- Turkish numbers and suffixes -------------------------------- */

  const ONES = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const TENS = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
  const UNITS = { ms: 'milisaniye', sn: 'saniye', dk: 'dakika', mm: 'milimetre', cm: 'santimetre', m: 'metre', tl: 'tele', kr: 'kuruş', g: 'gram', kg: 'kilogram' };
  const SOFT_A = ['kemal', 'cemal', 'celal', 'bilal', 'hilal', 'nihal', 'zuhal', 'iclal', 'saat'];

  function lastWordOfDigits(d) {
    d = d.replace(/^0+/, '');
    if (!d) return ONES[0];
    const n = d.length;
    if (d[n - 1] !== '0') return ONES[+d[n - 1]];
    if (d[n - 2] !== '0') return TENS[+d[n - 2]];
    if (n >= 3 && d[n - 3] !== '0') return 'yüz';
    const zeros = /0+$/.exec(d)[0].length;
    return zeros >= 9 ? 'milyar' : zeros >= 6 ? 'milyon' : 'bin';
  }

  /** The word you hear last when the text is read aloud: "1,8" is "sekiz". */
  function spoken(x) {
    let s = typeof x === 'number' ? String(x).replace('.', ',') : String(x).trim();
    const last = s.split(/\s+/).pop();
    const unit = UNITS[last.toLowerCase()];
    if (unit) return unit;
    if (/\d$/.test(last)) {
      const p = last.replace(/[^\d,]/g, '').split(',');
      return lastWordOfDigits(p[p.length - 1]);
    }
    return last.toLocaleLowerCase('tr').replace(/[^a-zçğıöşüâîû]/g, '');
  }

  function suffix(x, k) {
    const w = spoken(x);
    const vowels = w.match(/[aeıioöuüâîû]/g) || ['e'];
    let v = vowels[vowels.length - 1];
    if (SOFT_A.indexOf(w) >= 0) v = 'e';
    const back = 'aıouâû'.indexOf(v) >= 0;
    const a = back ? 'a' : 'e';
    const i = 'aıâ'.indexOf(v) >= 0 ? 'ı' : 'eiî'.indexOf(v) >= 0 ? 'i' : 'ouû'.indexOf(v) >= 0 ? 'u' : 'ü';
    const open = /[aeıioöuüâîû]$/.test(w);
    const d = /[fstkçşhp]$/.test(w) ? 't' : 'd';
    switch (k) {
      case 'e': return (open ? 'y' : '') + a;            // 7'ye, 40'a, Elif'e
      case 'i': return (open ? 'y' : '') + i;            // 7'yi, 3'ü, Ayşe'yi
      case 'in': return (open ? 'n' : '') + i + 'n';     // 7'nin, 3'ün
      case 'de': return d + a;                           // 7'de, 40'ta
      case 'den': return d + a + 'n';                    // 7'den, 40'tan
      case 'le': return (open ? 'y' : '') + 'l' + a;     // 7'yle, Elif'le
      case 'li': return 'l' + i;                         // 5'li, 10'lu
      case 'lik': return 'l' + i + 'k';                  // 5'lik, 100'lük
      case 'inci': return (open ? '' : i) + 'nc' + i;    // 2'nci, 3'üncü
      default: throw new Error('Bilinmeyen ek: ' + k);
    }
  }

  const fmt = M.fmt = {
    /** 1234.5 -> "1.234,5"; exactly `digits` decimals. */
    num(v, digits) {
      digits = digits || 0;
      v = Number(v) || 0;
      const s = Math.abs(v).toFixed(digits).split('.');
      const whole = s[0].replace(/\B(?=(\d{3})+$)/g, '.');
      const minus = v < 0 && /[1-9]/.test(s.join('')) ? '-' : '';
      return minus + whole + (s[1] ? ',' + s[1] : '');
    },
    pct: (v, digits) => '%' + fmt.num(v, digits === undefined ? 1 : digits),
    ms: (seconds) => fmt.num(seconds * 1000) + ' ms',
    sec: (seconds, digits) => fmt.num(seconds, digits === undefined ? 2 : digits) + ' sn',
    mm: (v, digits) => fmt.num(v, digits === undefined ? 1 : digits) + ' mm',
    /** 12.5 -> "12,50 TL", 12 -> "12 TL" */
    tl: (v) => fmt.num(v, Math.abs(v % 1) > 0.001 ? 2 : 0) + ' TL',
    /** ek("Ayşe", "i") -> "Ayşe'yi"; ek(40, "den") -> "40'tan"; ek("214 ms", "de").
        kinds: e i in de den le li lik inci */
    ek: (x, k) => (typeof x === 'number' ? fmt.num(x, (String(x).split('.')[1] || '').length) : x) + '\u2019' + suffix(x, k),
    suffix: suffix
  };

  /* ---------- registry --------------------------------------------------- */

  const games = M.games = [];
  /** Registers a game; a second registration with the same id replaces the first. */
  M.game = function (def) {
    ['id', 'name', 'hint', 'skill', 'color', 'levels', 'create', 'icon'].forEach((k) => {
      if (!def[k]) throw new Error('Muhtar.game: "' + k + '" eksik (' + (def.id || '?') + ')');
    });
    if (def.levels.length !== 5) throw new Error('Muhtar.game: 5 seviye gerekli (' + def.id + ')');
    const i = games.findIndex((g) => g.id === def.id);
    if (i >= 0) games[i] = def; else games.push(def);
    return def;
  };
  M.get = (id) => games.find((g) => g.id === id) || null;

  /* ---------- the runner: fixed steps, events at their true time ---------- */

  function Runner(def, o) {
    this.def = def;
    this.n = 0;                 // steps done
    this.t = 0;                 // seconds of game time
    this.queue = [];
    this.isDown = false;
    this.over = false;
    this.result = null;
    this.game = def.create({
      seed: o.seed, level: o.level,
      rng: M.rng(o.seed + '|' + def.id + '|' + o.level),
      view: o.view, audio: o.audio, haptics: o.haptics, fx: o.fx
    });
  }
  Runner.prototype = {
    /** type: down, move, up, cancel, key; t: true game time of the event. */
    push(type, x, y, t, code) {
      const e = { type: type, x: x, y: y, t: Math.max(t, this.t - 0.1), code: code };
      let i = this.queue.length;
      while (i > 0 && this.queue[i - 1].t > e.t) i--;
      this.queue.splice(i, 0, e);
    },
    flush() {
      while (this.queue.length && this.queue[0].t <= this.t + 1e-9) this.send(this.queue.shift());
    },
    send(e) {
      if (this.over) return;
      const g = this.game;
      const p = { x: e.x, y: e.y, t: e.t, late: Math.max(0, this.t - e.t), cancel: e.type === 'cancel' };
      if (e.type === 'down') {
        this.isDown = true;
        if (g.down) g.down(p);
      } else if (e.type === 'move') {
        if (this.isDown && g.move) g.move(p);
      } else if (e.type === 'key') {
        p.code = e.code;
        if (g.key) g.key(p);
      } else if (this.isDown) {
        this.isDown = false;
        if (g.up) g.up(p);
      }
    },
    step() {
      this.flush();
      this.game.update(DT);
      this.n++;
      this.t = this.n * DT;
      if (!this.over && (this.game.done || this.t >= HARD_LIMIT)) this.finish();
    },
    advance(target) {
      while ((this.n + 1) * DT <= target + 1e-9) this.step();
    },
    /** Runs up to the first step at or after t, then delivers what is due. */
    pump(t) {
      while (this.t < t - 1e-9) this.step();
      this.flush();
    },
    /** The player went away for a while. Games where thinking is the skill take the open task back. */
    interrupt() { if (!this.over && this.game.paused) this.game.paused(this.t); },
    finish() {
      const g = this.game;
      this.over = true;
      this.queue.length = 0;
      this.cut = !g.done;
      const score = Math.round(clamp(Number(g.score) || 0, 0, 1000));
      this.result = {
        score: score,
        measure: String(g.measure || ''),
        marks: ((g.steps && g.steps.marks) || []).slice(),
        time: this.t
      };
    }
  };

  function line(def, score, seed) {
    const l = def.lines || M.LINES;
    const list = score < 300 ? l.low : score < 550 ? l.mid : score < 800 ? l.good : score < 930 ? l.high : l.top;
    return list[M.hash(seed + '|' + score) % list.length];
  }
  M.LINES = {
    low: ['Bunu kimseye anlatmayız, söz.', 'Isınma turuydu diyelim.'],
    mid: ['Olur öyle, bir daha dene.', 'Mahalle daha iyisini gördü.'],
    good: ['Fena değil, adın kulağıma geldi.', 'Komşular konuşmaya başladı.'],
    high: ['Mahalle ayağa kalktı.', 'Sandıktan bir tek sen çıkıyorsun.'],
    top: ['Mührü getirin, muhtar belli oldu.', 'Bunu gören inanmaz, ekranı sakla.']
  };

  /* Everything a silent game may call: any property, any call, no effect. */
  const SILENT = new Proxy(function () {}, {
    get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : SILENT),
    apply: () => SILENT
  });

  /** Runs a whole game without drawing. bot(game state, t, act) is called before
      every step; or inputs: [[type, t, x, y, code], ...] recorded earlier.
      Returns { score, measure, marks, time, cut, inputs }. */
  M.simulate = function (o) {
    const def = M.get(o.id);
    const run = new Runner(def, {
      seed: o.seed, level: o.level || 1, view: M.viewFor(o.w || 390, o.h || 844),
      audio: SILENT, haptics: SILENT, fx: SILENT
    });
    const log = [];
    const add = (type, x, y, t, code) => {
      log.push([type, Number(t.toFixed(5)), x, y, code]);
      run.push(type, x, y, Number(t.toFixed(5)), code);
    };
    let at = { x: 180, y: 240 };
    const act = {
      down(x, y, delay) { at = { x: x, y: y }; add('down', x, y, run.t + (delay || 0)); },
      move(x, y, delay) { at = { x: x, y: y }; add('move', x, y, run.t + (delay || 0)); },
      up(delay) { add('up', at.x, at.y, run.t + (delay || 0)); },
      tap(x, y, delay) { this.down(x, y, delay); this.up((delay || 0) + 0.06); },
      key(code, delay) { add('key', 0, 0, run.t + (delay || 0), code); },
      /** Opens the pause menu and comes back. Not part of the recorded inputs. */
      pause() { run.interrupt(); }
    };
    if (o.inputs) o.inputs.forEach((i) => run.push(i[0], i[2], i[3], i[1], i[4]));
    while (!run.over) {
      if (o.bot) o.bot.step(run.game.probe ? run.game.probe() : run.game, run.t, act);
      run.step();
    }
    log.sort((a, b) => a[1] - b[1]);
    return Object.assign({ inputs: log, cut: run.cut }, run.result);
  };

  /* ---------- the view ---------------------------------------------------- */

  function fitView(v, w, h, ins) {
    ins = ins || { t: 0, r: 0, b: 0, l: 0 };
    v.W = CORE_W; v.H = CORE_H;
    v.w = w; v.h = h;
    const aw = w - ins.l - ins.r;
    let top = ins.t + HUD_PX, bottom = h - ins.b - 6;
    // Landscape: the HUD moves into the corners when the core leaves room there.
    const tall = Math.min((h - ins.t - ins.b) / CORE_H, 1.9);
    v.corners = (aw - CORE_W * tall) / 2 >= 100;
    if (v.corners) { top = ins.t; bottom = h - ins.b; }
    const ah = bottom - top;
    v.scale = Math.min(aw / CORE_W, ah / CORE_H, 1.9);
    const ox = ins.l + (aw - CORE_W * v.scale) / 2;
    const oy = top + (ah - CORE_H * v.scale) / 2;
    v.x0 = -ox / v.scale; v.y0 = -oy / v.scale;
    v.x1 = (w - ox) / v.scale; v.y1 = (h - oy) / v.scale;
    v.safe = {
      x0: (ins.l - ox) / v.scale, x1: (w - ins.r - ox) / v.scale,
      y0: (top - oy) / v.scale, y1: (bottom - oy) / v.scale
    };
    v.wide = aw > ah;
    v.ox = ox; v.oy = oy; v.ins = ins;
    return v;
  }
  const px = function (n) { return n / this.scale; };
  M.viewFor = (w, h, ins) => fitView({ dpr: 1, px: px }, w, h, ins);
  const view = M.view = M.viewFor(390, 844);

  M.calm = false;                       // prefers-reduced-motion
  if (!hasDom) return;

  /* ======================== from here on a browser ======================= */

  const $ = (sel) => document.querySelector(sel);
  const canvas = $('#stage');
  const ctx = canvas.getContext('2d', { alpha: false });
  const frame = $('#frame');
  const ui = $('#ui');
  const C = () => M.C;                  // palette, defined in art.js

  const motion = root.matchMedia('(prefers-reduced-motion: reduce)');
  M.calm = motion.matches;
  if (motion.addEventListener) motion.addEventListener('change', () => { M.calm = motion.matches; });

  /** Replaced by the tests to run on virtual time. */
  M.clock = {
    now: () => performance.now(),
    frame: (fn) => root.requestAnimationFrame(fn)
  };

  /** el("button", { class: "btn", onclick: fn }, "Text", child, ...) */
  const el = M.el = function (tag, attrs) {
    const n = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v === null || v === undefined || v === false) continue;
      if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach((s) => n.style.setProperty(s, v[s]));
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (let i = 2; i < arguments.length; i++) {
      [].concat(arguments[i]).forEach((c) => {
        if (c !== null && c !== undefined && c !== false) n.append(c);
      });
    }
    return n;
  };

  /* ---------- size -------------------------------------------------------- */

  let cur = null;                       // the game being played
  let quality = 1, coarse = 0;          // lowered when frames keep coming late; in so many games already
  function insets() {
    const s = getComputedStyle($('#insets'));
    const f = (k) => parseFloat(s[k]) || 0;
    return { t: f('paddingTop'), r: f('paddingRight'), b: f('paddingBottom'), l: f('paddingLeft') };
  }
  function resize() {
    const w = Math.max(200, canvas.clientWidth), h = Math.max(200, canvas.clientHeight), wide = view.wide;
    fitView(view, w, h, insets());
    if (cur && wide !== view.wide) pause(cur);             // the phone was turned: nobody can play during that
    const own = Math.min(root.devicePixelRatio || 1, 2.5);
    view.dpr = Math.max(Math.min(own, 1.5), own * quality);
    const cw = Math.round(w * view.dpr), ch = Math.round(h * view.dpr);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    const st = document.documentElement.style;
    st.setProperty('--u', view.scale + 'px');
    st.setProperty('--ox', view.ox + 'px');
    st.setProperty('--oy', view.oy + 'px');
    document.body.classList.toggle('wide', view.wide);
    if (M.art) M.art.reset();
    dirty = true;
    wake();
  }

  /* ---------- sound -------------------------------------------------------- */

  const audio = M.audio = (function () {
    let ac = null, master = null, hiss = null, voices = 0, held = false;
    let muted = M.store.get('mute', false);
    const loops = new Set(), LOUD = 1.25;    // gains below are matched by measured loudness, not by number

    function build() {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      const squash = ac.createDynamicsCompressor();
      squash.threshold.value = -20; squash.ratio.value = 6;
      master = ac.createGain();
      master.gain.value = muted ? 0 : LOUD;
      master.connect(squash); squash.connect(ac.destination);
      hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = hiss.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    // Sounds are dropped, never queued, while nothing can be heard.
    const ready = () => !!ac && ac.state === 'running' && !muted && !held && voices < 28;

    function envelope(o, dur) {
      const t = ac.currentTime + (o.at || 0), g = ac.createGain();
      const peak = o.gain === undefined ? 0.2 : o.gain, a = o.attack || 0.004;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(peak, t + a);
      if (o.hold) g.gain.setValueAtTime(peak, t + a + o.hold);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, a + 0.02));
      g.connect(master);
      return { g: g, t: t, end: t + dur + 0.05 };
    }
    function run(src, e) {
      voices++;
      src.onended = () => { voices--; e.g.disconnect(); };
      src.start(e.t); src.stop(e.end);
    }
    const kit = {
      /** One pitched sound: tone(440, { to: 880, dur: .2, type: 'triangle', gain: .2, at: 0, attack, hold }) */
      tone(freq, o) {
        if (!ready()) return;
        o = o || {};
        const dur = o.dur || 0.15, e = envelope(o, dur), osc = ac.createOscillator();
        osc.type = o.type || 'sine';
        osc.frequency.setValueAtTime(freq, e.t);
        if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, e.t + dur);
        osc.connect(e.g);
        run(osc, e);
      },
      /** One filtered burst of noise: noise({ freq: 900, to: 200, q: 1, dur: .2, gain: .3, type: 'bandpass' }) */
      noise(o) {
        if (!ready()) return;
        const dur = o.dur || 0.15, e = envelope(o, dur), src = ac.createBufferSource(), f = ac.createBiquadFilter();
        src.buffer = hiss; src.loop = true;
        f.type = o.type || 'bandpass'; f.Q.value = o.q || 1;
        f.frequency.setValueAtTime(o.freq || 1000, e.t);
        if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, e.t + dur);
        src.connect(f); f.connect(e.g);
        run(src, e);
      },
      tap() { kit.tone(520, { to: 340, dur: 0.07, type: 'triangle', gain: 0.24 }); },
      tick(high) { kit.tone(high ? 1500 : 1050, { dur: 0.045, type: 'square', gain: 0.085 }); },
      pop() { kit.tone(300, { to: 760, dur: 0.09, gain: 0.22 }); },
      plip(p) { const f = 700 + 700 * (p || 0); kit.tone(f, { to: f * 1.9, dur: 0.07, gain: 0.16 }); },
      thud(w) {
        w = w === undefined ? 1 : w;
        kit.tone(150, { to: 45, dur: 0.18, gain: 0.4 * w });
        kit.tone(300, { to: 110, dur: 0.11, type: 'triangle', gain: 0.14 * w });    // what a phone speaker can play of it
        kit.noise({ freq: 500, to: 120, dur: 0.08, gain: 0.3 * w, type: 'lowpass' });
      },
      clink(p) {
        const f = 2300 * (p || 1);
        kit.tone(f, { dur: 0.28, gain: 0.07 }); kit.tone(f * 1.52, { dur: 0.18, gain: 0.05 });
        kit.tone(f * 2.4, { dur: 0.09, gain: 0.03 });
      },
      crack() {
        kit.noise({ freq: 2600, to: 700, dur: 0.09, gain: 0.4, q: 0.7 });
        kit.noise({ freq: 1500, dur: 0.05, gain: 0.3, at: 0.05 });
      },
      whoosh() { kit.noise({ freq: 500, to: 2400, dur: 0.2, gain: 0.27, q: 0.8, attack: 0.06 }); },
      slice() { kit.noise({ freq: 5200, to: 1200, dur: 0.13, gain: 0.38, q: 1.4 }); },
      coin() { kit.tone(1320, { dur: 0.07, type: 'square', gain: 0.07 }); kit.tone(1980, { dur: 0.2, type: 'square', gain: 0.07, at: 0.06 }); },
      bell() { kit.tone(1760, { dur: 0.7, gain: 0.12 }); kit.tone(2637, { dur: 0.4, gain: 0.06 }); },
      horn(p) {
        const f = 330 * (p || 1);
        [1, 1.26].forEach((k) => kit.tone(f * k, { dur: 0.32, hold: 0.22, type: 'sawtooth', gain: 0.09 }));
      },
      /** Quality 0..1 of one action, as a small sound that says how good it was. */
      verdict(q) {
        if (q >= 0.92) kit.perfect();
        else if (q >= 0.6) kit.good();
        else if (q >= 0.3) kit.tone(330, { to: 300, dur: 0.18, type: 'triangle', gain: 0.23 });
        else kit.bad();
      },
      good() { kit.tone(523, { dur: 0.12, type: 'triangle', gain: 0.2 }); kit.tone(784, { dur: 0.2, type: 'triangle', gain: 0.2, at: 0.08 }); },
      perfect() {
        [659, 831, 988, 1319].forEach((f, i) => kit.tone(f, { dur: 0.26, type: 'triangle', gain: 0.17, at: i * 0.06 }));
        kit.bell();
      },
      bad() { kit.tone(196, { to: 116, dur: 0.32, type: 'sawtooth', gain: 0.15 }); kit.tone(207, { to: 110, dur: 0.32, type: 'square', gain: 0.08 }); },
      stamp() { kit.thud(1.1); kit.noise({ freq: 1800, dur: 0.05, gain: 0.25 }); },
      /** Somebody talks without words. n syllables, pitch about 0.7 (deep) to 1.6 (child). */
      babble(n, pitch) {
        for (let i = 0; i < (n || 4); i++) {
          const f = 170 * (pitch || 1) * (0.85 + Math.random() * 0.4), at = i * 0.105;
          kit.tone(f, { to: f * (0.8 + Math.random() * 0.4), dur: 0.09, type: 'sawtooth', gain: 0.1, at: at, attack: 0.015 });
          kit.noise({ freq: 700 + Math.random() * 1300, dur: 0.08, gain: 0.08, q: 6, at: at });
        }
      },
      win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => kit.tone(f, { dur: 0.22, type: 'square', gain: 0.055, at: i * 0.09 })); },
      /** A lasting sound. kinds: pour, boil, crowd, engine, hum.
          l = audio.loop('pour'); l.set(gain 0..1, pitch 0..1) every step; l.stop() */
      loop(name) {
        const spec = {
          pour: { noise: true, type: 'bandpass', q: 2.2, lo: 420, hi: 2100, gain: 0.4 },
          boil: { noise: true, type: 'lowpass', q: 5, lo: 180, hi: 620, gain: 0.3 },
          crowd: { noise: true, type: 'bandpass', q: 0.8, lo: 300, hi: 900, gain: 0.16 },
          engine: { osc: 'sawtooth', lo: 42, hi: 130, gain: 0.12 },
          hum: { osc: 'triangle', lo: 110, hi: 880, gain: 0.14 }
        }[name];
        let g = null, src = null, param = null, wasGain = 0;
        const loop = {
          set(gain, pitch) {
            gain = clamp(gain, 0, 1);
            if (!g) {
              if (gain <= 0 || !ready()) return;
              g = ac.createGain(); g.gain.value = 0; g.connect(master);
              if (spec.noise) {
                src = ac.createBufferSource(); src.buffer = hiss; src.loop = true;
                const f = ac.createBiquadFilter(); f.type = spec.type; f.Q.value = spec.q;
                src.connect(f); f.connect(g); param = f.frequency;
              } else {
                src = ac.createOscillator(); src.type = spec.osc;
                src.connect(g); param = src.frequency;
              }
              src.start();
            }
            if (gain === 0 && wasGain === 0) return;
            wasGain = gain;
            g.gain.setTargetAtTime(gain * spec.gain, ac.currentTime, 0.02);
            param.setTargetAtTime(spec.lo * Math.pow(spec.hi / spec.lo, clamp(pitch || 0, 0, 1)), ac.currentTime, 0.03);
          },
          stop() {
            loops.delete(loop);
            if (!g) return;
            try {
              g.gain.setTargetAtTime(0, ac.currentTime, 0.02);
              src.stop(ac.currentTime + 0.15);
            } catch (e) { /* already stopped */ }
            g = null;
          }
        };
        loops.add(loop);
        return loop;
      },
      /* For the frame and the modes, not for games: */
      unlock() {
        try {
          if (!ac) build();
          if (ac && !held && ac.state !== 'running') { const p = ac.resume(); if (p) p.catch(() => {}); }
        } catch (e) { ac = null; }
      },
      hold(on) {                        // while paused or hidden
        held = on;
        if (!ac) return;
        try { const p = on ? ac.suspend() : ac.resume(); if (p) p.catch(() => {}); } catch (e) { /* closed */ }
      },
      stopLoops() { Array.from(loops).forEach((l) => l.stop()); },
      get muted() { return muted; },
      set muted(v) {
        muted = !!v;
        M.store.set('mute', muted);
        if (master) master.gain.setTargetAtTime(muted ? 0 : LOUD, ac.currentTime, 0.01);
      }
    };
    return kit;
  })();

  /* ---------- haptics ------------------------------------------------------ */

  const haptics = M.haptics = (function () {
    let used = false;
    const buzz = (p) => { if (used && navigator.vibrate && !audio.muted) try { navigator.vibrate(p); } catch (e) { /* blocked */ } };
    return {
      allow() { used = true; },
      tap: () => buzz(8), good: () => buzz(18), heavy: () => buzz(45), bad: () => buzz([30, 40, 30])
    };
  })();

  /* ---------- effects: particles, rings, text pops, verdicts --------------- */

  const fx = M.fx = (function () {
    let bits = [], pops = [], shake = 0, verdict = null;
    const R = Math.random;
    return {
      get busy() { return bits.length + pops.length > 0 || shake > 0 || !!verdict; },
      clear() { bits = []; pops = []; shake = 0; verdict = null; },
      /** shape: dot, strip (confetti), drop, square */
      burst(x, y, o) {
        o = o || {};
        const n = Math.round((o.n || 14) * (M.calm ? 0.4 : 1));
        const colors = o.colors || [C().yellow, C().paper, C().red];
        for (let i = 0; i < n && bits.length < 160; i++) {
          const a = (o.angle === undefined ? -Math.PI / 2 : o.angle) + (R() - 0.5) * (o.spread || Math.PI * 2);
          const v = (o.speed || 190) * (0.4 + R() * 0.8);
          bits.push({
            x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.gravity === undefined ? 520 : o.gravity,
            age: 0, life: (o.life || 0.7) * (0.6 + R() * 0.7), size: (o.size || 5) * (0.6 + R() * 0.8),
            color: colors[i % colors.length], shape: o.shape || 'dot', rot: R() * 6, vr: (R() - 0.5) * 14
          });
        }
      },
      ring(x, y, o) {
        o = o || {};
        bits.push({ x: x, y: y, vx: 0, vy: 0, g: 0, age: 0, life: o.life || 0.4, size: o.r || 60, width: o.width || 7, color: o.color || C().paper, shape: 'ring', rot: 0, vr: 0 });
      },
      /** Short words that jump out of a place. */
      pop(text, x, y, o) {
        o = o || {};
        if (pops.length > 12) pops.shift();
        pops.push({ text: text, x: x, y: y, age: 0, life: o.life || 0.95, size: o.size || 28, color: o.color || C().paper, stroke: o.stroke === undefined ? C().ink : o.stroke, rise: M.calm ? 0 : (o.rise === undefined ? 36 : o.rise) });
      },
      shake(amount) { if (!M.calm) shake = Math.max(shake, clamp(amount, 0, 1)); },
      /** The big painted plate after every action.
          { title: 'Tam kıvamında', detail: '0,4 mm fazla', q: 0..1, x, y, life } */
      verdict(o) { verdict = Object.assign({ age: 0, life: 1.05, q: 0.5 }, o); },
      /* called by the frame */
      update(dt) {
        shake = shake > 0.01 ? shake * Math.exp(-9 * dt) : 0;
        bits.forEach((b) => { b.age += dt; b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; });
        bits = bits.filter((b) => b.age < b.life);
        pops.forEach((p) => { p.age += dt; });
        pops = pops.filter((p) => p.age < p.life);
        if (verdict && (verdict.age += dt) > verdict.life) verdict = null;
      },
      offset(t) {
        if (!shake) return [0, 0];
        return [Math.sin(t * 91) * shake * 9, Math.cos(t * 77) * shake * 7];
      },
      draw(c) {
        for (const b of bits) {
          const k = b.age / b.life;
          c.fillStyle = b.color;
          if (b.shape === 'ring') {
            c.strokeStyle = b.color; c.globalAlpha = 1 - k; c.lineWidth = b.width * (1 - k);
            c.beginPath(); c.arc(b.x, b.y, b.size * M.ease.out(k), 0, 7); c.stroke(); c.globalAlpha = 1;
            continue;
          }
          const s = b.size * (k > 0.7 ? (1 - k) / 0.3 : 1);
          if (b.shape === 'dot') { c.beginPath(); c.arc(b.x, b.y, s, 0, 7); c.fill(); continue; }
          c.save(); c.translate(b.x, b.y);
          if (b.shape === 'drop') {
            c.rotate(Math.atan2(b.vy, b.vx) - Math.PI / 2);
            c.beginPath(); c.arc(0, 0, s, 0, Math.PI); c.lineTo(0, -s * 2.4); c.fill();
          } else {
            c.rotate(b.rot);
            c.fillRect(-s, -s * 0.5, s * 2, b.shape === 'strip' ? s * Math.abs(Math.sin(b.rot * 1.7)) + 1 : s * 2);
          }
          c.restore();
        }
        for (const p of pops) {
          const inn = M.ease.back(p.age / 0.16), k = p.age / p.life;
          c.globalAlpha = k > 0.75 ? (1 - k) / 0.25 : 1;
          M.art.text(c, p.text, p.x, p.y - p.rise * M.ease.out(k), { size: p.size * (M.calm ? 1 : inn), color: p.color, stroke: p.stroke, sw: 0.22 });
          c.globalAlpha = 1;
        }
        if (verdict) M.art.verdict(c, verdict);
      }
    };
  })();

  /* ---------- the frame loop ------------------------------------------------ */

  let scene = null;                     // background picture for the modes
  let looping = false, dirty = false, lastFrame = 0, slow = 0, counted = 0;

  function wake() {
    if (looping) return;
    looping = true;
    lastFrame = 0;
    M.clock.frame(tick);
  }

  function world(offset) {
    const k = view.scale * view.dpr, o = offset || [0, 0];
    ctx.setTransform(k, 0, 0, k, (-view.x0 + o[0]) * k, (-view.y0 + o[1]) * k);
  }
  const pixels = () => ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);

  function tick(now) {
    const dt = lastFrame ? clamp((now - lastFrame) / 1000, 0, 0.1) : 1 / 60, begun = performance.now();
    const gap = lastFrame ? now - lastFrame : 0;
    lastFrame = now;
    let more = false;
    dirty = false;
    canvas.style.visibility = cur || scene ? 'visible' : 'hidden';
    try {
      if (cur) more = playFrame(cur, now, dt);
      else if (scene) {
        if (now - scene.last >= scene.gap - 2 || !scene.last) {
          scene.last = now;
          scene.t += scene.gap ? scene.gap / 1000 : dt;
          world();
          scene.draw(ctx, M.calm ? 0 : scene.t, view);
        }
        more = !M.calm;
      }
    } catch (e) {
      console.error(e);
      if (cur) end(cur, { quit: true, error: true });
    }
    if (gap) watchSpeed(gap, performance.now() - begun);
    if (more || dirty) M.clock.frame(tick); else looping = false;
  }

  /* Slow phones get a coarser canvas after about two bad seconds, at most twice in a game.
     A phone that saves its battery shows 30 even pictures a second and is not slow: there the
     gaps are long, but the work in them (ms) is short. */
  function watchSpeed(gap, work) {
    if (!cur || cur.phase !== 'run' || gap > 200) return;
    counted++; if (gap > 40 || gap > 25 && work > 12) slow++;
    if (counted < 120) return;
    if (slow > 80 && quality > 0.6) {
      if (!cur.coarse) { cur.coarse = true; coarse++; }
      quality *= 0.72; resize();
    }
    counted = slow = 0;
  }

  /** A living picture behind the menus: scene(function draw(ctx, t, view) {}, { fps: 30 }).
      scene(null) stops it. Drawn in world units like a game. */
  M.scene = function (draw, o) {
    scene = draw ? { draw: draw, t: 0, last: 0, gap: 1000 / ((o && o.fps) || 30) } : null;
    dirty = true;
    wake();
  };

  /** Draws the picture of a game into any <canvas> of the page (t = seconds, 0 = still). */
  M.icon = function (cv, id, t, level) { M.get(id).icon(small(cv, 0.5), t || 0, level || 1); };

  /** Draws a neighbour into any <canvas>: face(canvas, 'hasan' or an entry of art.CAST, { mood: 'happy' }). */
  M.face = function (cv, who, o) {
    M.art.person(small(cv, 1), 0, 0, 98, typeof who === 'string' ? M.art.cast(who) : who, o);
  };
  // 100 units fit into the smaller side; (0, 0) is in the middle, at a share of the height.
  function small(cv, down) {
    const d = Math.min(root.devicePixelRatio || 1, 2.5), w = cv.clientWidth || cv.width, h = cv.clientHeight || cv.height;
    cv.width = Math.round(w * d); cv.height = Math.round(h * d);
    const c = cv.getContext('2d'), k = Math.min(w, h) * d / 100;
    c.setTransform(k, 0, 0, k, cv.width / 2, cv.height * down);
    return c;
  }

  M.theme = function (color) {
    const m = $('meta[name="theme-color"]');
    if (m) m.setAttribute('content', color);
    document.documentElement.style.setProperty('--ground', color);
  };

  /* ---------- playing one game ---------------------------------------------- */

  /** Plays one game from the intro to the result.
      o: id, seed, level (1..5), and optionally
        label      small text over the name ("Günün oyunu 2/5"); default "3. seviye"
        onStart    called once when the try begins to count
        onResult   function (result) returning what the result should show besides:
                   { line, badge, note, buttons: [{ id, label }] }, or nothing.
                   Called in the moment the game is over, before the result is shown: save here
        intro, result: false leaves that part out
        handover   true when somebody else played last: the intro is never cut short
        goals      [{ points, name, done }]: flags on the bar of points; name is shown at the flag,
                   done is called out when the points are passed
        dare       one more line on the intro ("Ayşe 640 puan yaptı")
        restart    true: the pause menu offers to begin again (quit: true, action: 'again')
        leave      text of the button that gives up; default 'Bırak, hakkım yansın'
        games      address of the page with all games; the pause then has a way there
      Resolves with { id, seed, level, score, measure, line, marks, time, quit, action }.
      quit: true (score 0) when the player gave up. action: id of the pressed button. */
  M.play = function (o) {
    return new Promise((resolve) => {
      if (cur) end(cur, { quit: true });
      const def = M.get(o.id);
      if (!def) throw new Error('Bilinmeyen oyun: ' + o.id);
      const level = clamp(Math.round(o.level || 1), 1, 5);
      const seed = o.seed === undefined ? Math.floor(Math.random() * 1e9) : o.seed;
      const c = cur = {
        def: def, o: o, level: level, seed: seed, resolve: resolve,
        phase: 'intro', pt: 0, wipe: 0, wall: 0, offset: 0, paused: false, finger: null,
        goals: (o.goals || []).filter((g) => g.points > 0 && g.points <= 1000).sort((a, b) => a.points - b.points), passed: 0, barAt: -1, bar: 0,
        asleep: document.hasFocus ? document.hidden : false
      };
      if (quality < 1 && coarse < 2) { quality = 1; resize(); }       // perhaps something else was slow the last time
      counted = slow = 0;
      c.run = new Runner(def, { seed: seed, level: level, view: view, audio: audio, haptics: haptics, fx: fx });
      fx.clear();
      c.back = { y: root.scrollY, ground: document.documentElement.style.getPropertyValue('--ground') };
      ui.hidden = true;
      frame.replaceChildren();
      frame.hidden = false;
      M.theme(def.color);
      document.body.classList.add('playing');
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      if (o.intro === false) begin(c); else showIntro(c);
      wake();
    });
  };
  /** The running game, or null: { id, phase, t, state }. For tests and modes. */
  M.current = () => cur && { id: cur.def.id, phase: cur.phase, paused: cur.paused, t: cur.run.t, over: cur.run.over, state: cur.run.game };
  /** Gives up the running game (its promise resolves with quit: true). */
  M.stop = () => { if (cur) end(cur, { quit: true }); };

  let lastTask = '';
  function showIntro(c) {
    // The very first time there is more to read; the same task again needs no explanation.
    const seen = M.store.get('seen.' + c.def.id, 0), key = c.def.id + c.level, again = key === lastTask && !c.o.handover;
    lastTask = key;
    c.introTime = again ? 0.8 : seen ? 1.6 : 2.8;
    c.teach = !seen;                    // until the first touch, see drawGhost
    M.store.set('seen.' + c.def.id, seen + 1);
    c.intro = el('div', { class: 'intro' },
      el('div', { class: 'cloth' },
        el('span', { class: 'cloth-label' }, c.o.label || c.level + '. seviye'),
        el('strong', { class: 'cloth-name' }, c.def.name),
        el('span', { class: 'cloth-hint' }, c.def.hint),
        c.level > 1 || c.o.label ? el('span', { class: 'cloth-level' }, c.def.levels[c.level - 1]) : null,
        c.o.dare ? el('span', { class: 'cloth-dare' }, c.o.dare) : null));
    frame.append(c.intro);
    audio.whoosh();
  }

  function begin(c) {
    const now = M.clock.now();
    c.phase = 'run';
    c.offset = now / 1000;
    c.wall = now;
    if (c.intro) { c.intro.classList.add('gone'); c.wipe = 1e-6; } else c.wipe = 1;
    c.pauseButton = el('button', { class: 'hud-pause', type: 'button', 'aria-label': 'Duraklat', onclick: () => pause(c) }, el('i'), el('i'));
    frame.append(c.pauseButton);
    call(c.o.onStart);
  }
  function call(fn, arg) {
    try { return fn ? fn(arg) : undefined; } catch (e) { console.error(e); return undefined; }
  }

  // Wall time to game time. A freeze longer than 0.25 s does not cost the player more than that.
  function sync(c, now) {
    const gap = now - c.wall;
    if (gap > 250) c.offset += (gap - 250) / 1000;
    if (gap > 0) c.wall = now;
  }

  /** The game has just ended. Its points are handed over now and not with the ballot: a phone may
      close the page before the last picture is gone. */
  function settle(c) {
    if (c.result || !c.run.over) return;
    c.phase = 'outro'; c.pt = 0;
    c.finger = null;
    c.pauseButton.remove();
    c.result = Object.assign({ id: c.def.id, seed: c.seed, level: c.level, quit: false, action: null }, c.run.result);
    c.result.line = line(c.def, c.result.score, c.seed);
    c.extra = call(c.o.onResult, c.result) || {};
    if (c.extra.line) c.result.line = c.extra.line;
    if (c.run.cut) console.warn('Muhtar: ' + c.def.id + ' ' + HARD_LIMIT + ' saniyede bitmedi.');
  }

  /** The bar of points follows the game and calls out every flag that is passed. */
  function watchGoals(c, dt) {
    const s = clamp(Number(c.run.game.score) || 0, 0, 1000);
    c.bar = Math.abs(s - c.bar) < 0.5 || M.calm ? s : c.bar + (s - c.bar) * Math.min(1, dt * 9);
    let hit = null;
    while (c.passed < c.goals.length && Math.round(s) >= c.goals[c.passed].points + (c.goals[c.passed].beat ? 1 : 0)) hit = c.goals[c.passed++];
    if (!hit) return;
    c.barAt = c.run.t;
    // Beside the verdict, which comes in the same moment.
    fx.pop(hit.done, 180, Math.max(view.safe.y0 + 96, 58), { size: 32, color: C().yellow, life: 1.25, rise: 12 });
    audio.tone(880, { to: 1320, dur: 0.16, type: 'triangle', gain: 0.16, at: 0.3 }); audio.tone(1760, { dur: 0.3, gain: 0.1, at: 0.44 });
  }

  function playFrame(c, now, dt) {
    c.pt += dt;
    if (c.phase === 'intro') {
      if (c.asleep && document.hasFocus && document.hasFocus()) c.asleep = false;
      if (c.pt >= c.introTime && !document.hidden && !c.asleep) begin(c);
      drawIntro(c, 0);
      return true;
    }
    if (c.paused) return false;
    if (c.phase === 'count') {
      const n = 3 - Math.floor(c.pt / 0.45);
      if (n > 0) {
        if (c.shown !== n) { c.shown = n; c.number.textContent = n; audio.tick(n === 1); }
        return true;
      }
      c.shutter.classList.add('open');
      const s = c.shutter; root.setTimeout(() => s.remove(), 260);
      c.phase = c.before;
      c.pt = 0;
      c.offset = now / 1000 - c.held;
      c.wall = now;
    }
    if (c.phase === 'result') {
      return countUp(c);
    }
    sync(c, now);
    const target = now / 1000 - c.offset;
    if (c.phase === 'run') {
      c.run.advance(target);
      settle(c);
    } else c.run.advance(target);
    watchGoals(c, dt);
    fx.update(dt);

    const lead = clamp(target - c.run.t, 0, DT);
    pixels();
    ctx.fillStyle = c.def.color;
    ctx.fillRect(0, 0, view.w, view.h);
    world(fx.offset(c.run.t));
    ctx.save();
    c.run.game.draw(ctx, c.run.t + lead, lead);
    ctx.restore();
    fx.draw(ctx);
    if (c.teach && c.phase === 'run' && c.run.t > 1 && c.run.game.ghost) { ctx.save(); c.run.game.ghost(ctx, c.run.t - 1); ctx.restore(); }
    pixels();
    M.art.hud(ctx, view, c.run.game, c.run.t, c);
    if (c.wipe < 1) {
      c.wipe = Math.min(1, c.wipe + dt / 0.28);
      if (c.wipe >= 1) c.intro.remove(); else drawIntro(c, M.ease.in(c.wipe));
    }
    if (c.phase === 'outro' && c.pt > (c.def.outro === undefined ? 0.9 : c.def.outro)) showResult(c);
    return true;
  }

  function drawIntro(c, up) {
    ctx.save();
    pixels();
    ctx.beginPath(); ctx.rect(0, 0, view.w, view.h * (1 - up) + 1); ctx.clip();
    ctx.translate(0, -view.h * up);
    M.art.rays(ctx, view, c.def.color, c.pt);
    const wide = view.wide, box = Math.min(view.w * (wide ? 0.42 : 0.86), view.h * (wide ? 0.8 : 0.42));
    ctx.translate(view.w * (wide ? 0.26 : 0.5), view.h * (wide ? 0.5 : 0.33));
    const s = box / 100 * (M.calm ? 1 : 0.6 + 0.4 * M.ease.back(c.pt / 0.3));
    ctx.scale(s, s);
    c.def.icon(ctx, c.pt + 0.001, c.level);
    ctx.restore();
  }

  /* ---------- pause --------------------------------------------------------- */

  function pause(c) {
    if (!c || c.paused || (c.phase !== 'run' && c.phase !== 'count')) return;
    if (c.phase === 'run') {
      c.before = 'run';
      c.held = Math.max(c.run.t, c.wall / 1000 - c.offset);
      if (c.finger) { release(c, 'cancel', c.finger.x, c.finger.y, c.held); c.run.pump(c.held); }
      if (c.run.over) { settle(c); return; }
      c.run.interrupt();
    } else c.shutter.remove();
    c.paused = true;
    audio.hold(true);
    const sound = el('button', { class: 'btn btn-plain', type: 'button', onclick: () => { audio.muted = !audio.muted; sound.textContent = audio.muted ? 'Sesi aç' : 'Sesi kapat'; } }, audio.muted ? 'Sesi aç' : 'Sesi kapat');
    const go = el('button', { class: 'btn btn-main', type: 'button', onclick: () => resume(c) }, 'Devam et');
    c.number = el('b', { class: 'shutter-number', 'aria-live': 'polite' });
    c.shutter = el('div', { class: 'shutter', role: 'dialog', 'aria-label': 'Mola' },
      el('div', { class: 'shutter-sign' }, el('strong', {}, 'Hemen dönerim'), el('span', {}, 'Oyun seni bekliyor')),
      el('div', { class: 'shutter-buttons' }, go,
        c.o.restart ? el('button', { class: 'btn btn-plain', type: 'button', onclick: () => end(c, { quit: true, action: 'again' }) }, 'Baştan başla') : null,
        el('button', { class: 'btn btn-plain', type: 'button', onclick: () => end(c, { quit: true }) }, c.o.leave || 'Bırak, hakkım yansın'), sound,
        c.o.games ? el('a', { class: 'shutter-games', href: c.o.games }, 'Bütün oyunlar') : null),
      c.number);
    frame.append(c.shutter);
    go.focus({ preventScroll: true });
  }
  function resume(c) {
    if (!c.paused) return;
    c.paused = false;
    c.phase = 'count'; c.pt = 0; c.shown = 0;
    c.shutter.classList.add('counting');
    audio.hold(false); audio.unlock();
    if (document.activeElement) document.activeElement.blur();
    wake();
  }
  const away = () => { if (cur && cur.phase === 'intro') cur.asleep = true; else pause(cur); };      // the banner waits
  root.addEventListener('focus', () => { if (cur) cur.asleep = false; });
  root.addEventListener('blur', away);
  root.addEventListener('pagehide', away);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { away(); audio.hold(true); } else if (!cur || !cur.paused) audio.hold(false);
  });

  /* ---------- result --------------------------------------------------------- */

  const STAMPS = [[930, 'Muhtar!'], [800, 'Evet'], [550, 'Olur'], [300, 'Eh işte'], [-1, 'Olmadı']];

  function showResult(c) {
    const r = c.result, extra = c.extra;
    c.phase = 'result'; c.pt = 0;
    c.shownAt = M.clock.now();
    audio.stopLoops();
    if (c.o.result === false) { end(c, {}); return; }
    c.count = el('b', { class: 'ballot-score' }, '0');
    c.stamp = el('div', { class: 'stamp', 'aria-hidden': 'true' }, STAMPS.find((s) => r.score >= s[0])[1]);
    const marks = r.marks.length ? el('ol', { class: 'marks' }, r.marks.slice(-10).map((m) =>       // more would not fit on the smallest phones
      el('li', { style: { '--mark': M.art.quality(m.q) } }, m.label || ''))) : null;
    c.buttons = (extra.buttons || [{ id: 'next', label: 'Devam' }]).map((b, i) =>
      el('button', { class: 'btn ' + (i ? 'btn-plain' : 'btn-main'), type: 'button', onclick: () => leave(c, b.id) }, b.label));
    c.sheet = el('div', { class: 'result', role: 'dialog', 'aria-label': 'Sonuç', onpointerdown: () => { c.hurry = true; } },
      el('div', { class: 'ballot' },
        el('div', { class: 'ballot-head' }, el('span', {}, c.def.name), el('span', {}, c.o.label || c.level + '. seviye')),
        // badge and stamp have a line of their own: nothing may cover the number
        el('div', { class: 'ballot-top' }, extra.badge ? el('div', { class: 'ballot-badge' }, extra.badge) : null, c.stamp),
        c.count,
        el('p', { class: 'ballot-measure' }, r.measure),
        marks,
        el('div', { class: 'ballot-talk' }, c.face = el('canvas', { 'aria-hidden': 'true' }), el('p', {}, r.line)),
        extra.note ? el('p', { class: 'ballot-note' }, extra.note) : null),
      el('div', { class: 'box' }, el('div', { class: 'box-buttons' }, c.buttons)));
    frame.replaceChildren(c.sheet);
    const q = r.score / 1000;
    M.face(c.face, M.art.CAST[M.hash(c.seed + c.def.id + r.score) % M.art.CAST.length], { mood: q >= 0.55 ? 'happy' : q >= 0.3 ? 'calm' : 'shock', look: 0.7, talk: 0.5 });
    audio.whoosh();
  }

  function countUp(c) {
    const span = c.hurry || M.calm ? 0.01 : 0.75, k = part(c.pt, 0.3, 0.3 + span), v = Math.round(c.result.score * M.ease.out(k));
    if (c.count.textContent !== String(v)) { c.count.textContent = v; if (!c.hurry && c.pt - (c.ticked || 0) > 0.05) { c.ticked = c.pt; audio.tone(320 + v * 0.7, { dur: 0.04, type: 'triangle', gain: 0.1 }); } }
    if (k >= 1 && !c.stamped) {
      c.stamped = true;
      c.stamp.classList.add('down');
      audio.stamp(); haptics.heavy();
      if (c.result.score >= 800) audio.win();
      c.buttons[0].focus({ preventScroll: true });
    }
    return !c.stamped;
  }

  function leave(c, action) {
    // The last tap of the game must not land here. By the clock and not by c.pt: that one stands
    // still as soon as the points are counted up, which an early tap brings forward to 0.31 s.
    if (c !== cur || c.leaving || M.clock.now() - c.shownAt < 350) return;
    c.leaving = true;
    c.result.action = action;
    audio.unlock(); audio.tap();
    if (!c.sheet || M.calm) { end(c, {}); return; }
    c.sheet.classList.add('voted');
    root.setTimeout(() => { audio.thud(0.5); if (c === cur) end(c, {}); }, 240);
  }

  function end(c, over) {
    if (c !== cur) return;
    const r = Object.assign({ id: c.def.id, seed: c.seed, level: c.level, score: 0, measure: '', line: '', marks: [], time: c.run.t, quit: false, action: null }, c.result, over);
    if (over.quit) r.score = 0;
    cur = null;
    audio.stopLoops();
    if (c.paused) audio.hold(false);
    fx.clear();
    frame.replaceChildren();
    frame.hidden = true;
    ui.hidden = false;
    document.body.classList.remove('playing');
    if (c.back.ground) M.theme(c.back.ground);
    root.scrollTo(0, c.back.y);
    dirty = true; wake();
    c.resolve(r);
  }

  /* ---------- input ----------------------------------------------------------- */

  // The time the finger really touched, on the clock of the frames.
  function stamp(e) {
    const now = M.clock.now(), t = e.timeStamp;
    return t > 0 && t <= now && now - t < 500 ? t : now;
  }
  function place(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / view.scale + view.x0, y: (e.clientY - r.top) / view.scale + view.y0 };
  }
  const running = () => cur && cur.phase === 'run' && !cur.paused && !cur.run.over;

  /** A tap after the end shows the result at once, but only a calm one: not the last of a flurry. */
  function hasten(c) {
    const now = M.clock.now(), calm = now - (c.touched || 0) > 400;
    c.touched = now;
    if (c.phase === 'outro' && c.pt > 0.3 && calm) showResult(c);
  }
  function release(c, type, x, y, t) {
    c.finger = null;
    c.run.push(type, x, y, t);
  }
  /** Delivers an input at once, so that sound and picture answer without waiting for a frame. */
  function deliver(c, type, p, e, wall) {
    const now = M.clock.now();
    sync(c, now);
    c.teach = false;
    const t = wall / 1000 - c.offset;
    if (type === 'up' || type === 'cancel') release(c, type, p.x, p.y, t);
    else c.run.push(type, p.x, p.y, t, e && e.code);
    if (type !== 'move') c.run.pump(Math.min(t, now / 1000 - c.offset));
  }

  canvas.addEventListener('pointerdown', (e) => {
    audio.unlock(); haptics.allow();
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (cur && cur.phase === 'intro') { cur.asleep = false; if (cur.pt > 0.35) begin(cur); return; }
    if (cur) hasten(cur);
    if (!running()) return;
    e.preventDefault();
    const c = cur, p = place(e), wall = stamp(e);
    if (c.finger) {
      // "tap" games take every finger; "hold" games keep the first one. A primary pointer
      // means that no other finger is on the glass: the old one was lost by the browser.
      if (c.def.touch !== 'tap' && !e.isPrimary) return;
      deliver(c, e.isPrimary && c.def.touch !== 'tap' ? 'cancel' : 'up', c.finger, null, wall);
    }
    if (!running()) return;
    c.finger = { id: e.pointerId, x: p.x, y: p.y };
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    deliver(c, 'down', p, e, wall);
  });
  canvas.addEventListener('pointermove', (e) => {
    const c = cur;
    if (!running() || !c.finger || c.finger.id !== e.pointerId) return;
    if (e.pointerType === 'mouse' && e.buttons === 0) { deliver(c, 'up', place(e), e, stamp(e)); return; }
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    (list.length ? list : [e]).forEach((m) => {
      const p = place(m);
      c.finger.x = p.x; c.finger.y = p.y;
      deliver(c, 'move', p, m, stamp(m));
    });
  });
  const lift = (type) => (e) => {
    audio.unlock();
    if (!running() || !cur.finger || cur.finger.id !== e.pointerId) return;
    deliver(cur, type, type === 'up' ? place(e) : cur.finger, e, stamp(e));
  };
  canvas.addEventListener('pointerup', lift('up'));
  canvas.addEventListener('pointercancel', lift('cancel'));
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  // iOS Safari: no selection, no magnifier, no bounce.
  canvas.addEventListener('touchstart', (e) => { if (cur) e.preventDefault(); }, { passive: false });

  root.addEventListener('keydown', (e) => {
    audio.unlock();
    const c = cur;
    if (!c || e.repeat && c.phase === 'run') { if (c && e.code === 'Space') e.preventDefault(); return; }
    const main = e.code === 'Space' || e.code === 'Enter';
    if (c.phase === 'intro') { if (main && c.pt > 0.35) { e.preventDefault(); begin(c); c.eaten = e.code; } return; }
    if (e.code === 'Escape' || e.code === 'KeyP') { if (c.paused) resume(c); else pause(c); return; }
    if (main) hasten(c);
    if (!running() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (main && c.def.space !== false) {
      e.preventDefault();
      if (c.finger) return;
      const at = { x: 180, y: 240 };
      c.finger = { id: 'key', x: at.x, y: at.y };
      deliver(c, 'down', at, e, stamp(e));
    } else if (c.run.game.key) deliver(c, 'key', { x: 0, y: 0 }, e, stamp(e));
  });
  root.addEventListener('keyup', (e) => {
    if ((e.code === 'Space' || e.code === 'Enter') && running() && cur.finger && cur.finger.id === 'key') {
      e.preventDefault();
      deliver(cur, 'up', cur.finger, e, stamp(e));
    }
  });

  /* ---------- small dialogs for the modes --------------------------------------- */

  let toastTimer = 0;
  /** A short message at the bottom that goes away by itself. */
  M.toast = function (text) {
    let t = $('.toast');
    if (!t) { t = el('div', { class: 'toast', role: 'status' }); document.body.append(t); }
    t.textContent = text;
    t.classList.remove('up'); void t.offsetWidth; t.classList.add('up');
    root.clearTimeout(toastTimer);
    toastTimer = root.setTimeout(() => t.classList.remove('up'), 2600);
  };

  /** Asks a question in place of confirm(). Resolves with the id of the pressed button, or null.
      ask({ title, text, body: element, buttons: [{ id: 'yes', label: 'Evet' }, { id: 'no', label: 'Vazgeç' }] }) */
  M.ask = function (o) {
    return new Promise((resolve) => {
      const back = document.activeElement;
      const done = (id) => { wrap.remove(); root.removeEventListener('keydown', esc, true); if (back && back.focus) back.focus({ preventScroll: true }); resolve(id); };
      const esc = (e) => { if (e.code === 'Escape') { e.stopPropagation(); done(null); } };
      const buttons = (o.buttons || [{ id: 'ok', label: 'Tamam' }]).map((b, i) =>
        el('button', { class: 'btn ' + (i ? 'btn-plain' : 'btn-main'), type: 'button', onclick: () => { audio.tap(); done(b.id); } }, b.label));
      const wrap = el('div', { class: 'veil', onclick: (e) => { if (e.target === wrap) done(null); } },
        el('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': o.title || '' },
          o.title ? el('h2', {}, o.title) : null, o.text ? el('p', {}, o.text) : null, o.body || null,
          el('div', { class: 'sheet-buttons' }, buttons)));
      document.body.append(wrap);
      root.addEventListener('keydown', esc, true);
      buttons[0].focus({ preventScroll: true });
    });
  };

  // Every button of the page unlocks the sound too.
  // (iOS accepts the end of a touch only, others its start.)
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach((k) =>
    root.addEventListener(k, () => { audio.unlock(); haptics.allow(); }, { capture: true, passive: true }));

  /* ---------- start --------------------------------------------------------------- */

  if (root.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  root.addEventListener('resize', resize);
  document.addEventListener('DOMContentLoaded', resize);
  if (document.fonts && document.fonts.load) {
    document.fonts.load('20px Lalezar', 'Muhtar ğışİĞŞ').then((f) => {
      M.fontReady = f.length > 0;
      if (M.art) M.art.reset();
      dirty = true; wake();
    }).catch(() => {});
  }
  if (document.readyState !== 'loading') resize();
})(typeof window !== 'undefined' ? window : globalThis);
