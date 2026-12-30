/* Show: runs one act or a whole evening. Fixed steps, touch, lives, signs,
   points, effects, curtain. The rules of an act live in js/acts/.
   Time: the clock ticks 120 times a second, always. Hit-stop and slow motion
   are counted in ticks and a touch is given to the tick it belongs to, so the
   same touches make the same round on every phone. */
(function (root) {
  'use strict';
  const Hand = root.Hand, DT = Hand.DT, MS = 1000 / 120;
  // the 3D picture, see js/picture.js. Without that file everything is painted in pixels
  const Pic = root.Picture || { begin: () => false, draw: () => false, event() {}, end() {}, attach() {}, want() {}, portrait: () => null, on: false }, Words = root.Words || { paint() {}, hide() {}, on: false };
  const T = { // all in ticks
    stop: 7,        // the picture holds its breath when it goes wrong
    fall: 76,       // from the mistake to running again: 0.63 s
    over: 46,       // from the last fall until a touch starts again
    intro: 68,      // curtain opens and off we go
    leave: 56,      // the act is over: bow
    close: 28,      // curtain closes
    quick: 26       // the same act once more: the curtain only twitches
  };
  const POINTS = { pass: 50, perfect: 100, near: 80, bag: 300, sign: 20, finish: 500, bounce: 60 };

  let el = null, cv = null, btn = null, m = null, view = null, raf = 0;
  let turnedAt = -1e9; let o = null, act = null, st = null, R = null, phase = 'off', pt = 0, paused = false, tick = 0, clock0 = 0;
  let queue = [], down = false, up = false, finger = null, held = false;
  let freeze = 0, acc = 0, slow = 1, slowFor = 0, shake = 0, pops = [], bits = [], bubble = null, again = 0, teach = 0, waiting = null, jumps = 0, resumeIn = 0;
  let made = null, next = null, job = null, wanted = null, said = [], teachPlan = null, index = 0, item = null, curtain = 0, log = [], simT = 0, danger = -1, resizeAsked = false, turned = false, coming = { i: -1 }, drawn = 0, still = 0, hold = 0 /* since when the curtain waits */, vain = false;

  const calm = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const tell = (name, data) => {
    data = data || {}; data.act = act && act.id;
    root.Stage.event(name, data);
    root.Sound.event(name, data); Pic.event(name, data);
    if (o && o.onEvent) o.onEvent(name, data);
  };

  // ---- opening and closing ---------------------------------------------------
  /* open({act, level, seed, lives, costume, title, line, best, teach, again, quick, town, onEvent, onEnd})
     or open({programme, ...}). `again: true` means: when the lives are gone, one
     touch starts the same thing anew without leaving. `quick: true`: a short curtain. */
  const open = opts => {
    build(); stop(); awake(); Pic.attach(el, busy); hold = 0;
    o = Object.assign({ lives: 3, seed: 1, level: 1, best: 0, again: false, teach: 0 }, opts);
    el.hidden = false; paused = false; phase = 'off';
    begin();
    clock0 = root.performance.now(); tick = 0; queue = [];
    raf = root.requestAnimationFrame(frame);
  };
  const begin = () => {
    R = { points: 0, falls: 0, lives: o.lives, maxLives: Math.max(3, o.lives), bags: 0, perfect: 0, near: 0, chain: 0, best: 0, seconds: 0, metres: 0, acts: 0, bonus: 0, tricks: 0, ended: false, signs: 0 };
    index = 0; coming = { i: -1 }; pops = []; bits = []; bubble = null; log = []; teach = o.teach || 0; jumps = 0; again = 0; shake = 0; waiting = null;
    load(); go('intro');
  };
  /* The course of an act. The same act once more is known already, and what soon() has begun is only finished:
     a trapeze act takes a tenth of a second here and more than one on a slow phone, that would be a visible stop. */
  const idOf = q => [q.act, JSON.stringify(q.level), q.seed].join(), luck = q => Hand.random(q.seed === undefined ? 1 : q.seed);
  const course = q => { const id = idOf(q); if (made && made.id === id) return made.st; while (job && job.id === id) soon(q, 1e9); made = next && next.id === id ? next : { id, st: root.Acts[q.act].make(q.level, luck(q)) }; next = null; return made.st; };
  // Builds a coming act for about so many milliseconds, while something else is on. true = there is nothing (more) to do
  const soon = (q, ms) => {
    const A = root.Acts[q.act], id = idOf(q); if (!A.build || (made && made.id === id) || (next && next.id === id)) return true; // the other acts are built at once
    if (!job || job.id !== id) job = { id, work: A.build(q.level, luck(q)) };
    for (const t0 = root.performance.now(); ;) { const r = job.work.next(); if (r.done) { next = { id, st: r.value }; job = null; return true; } if (root.performance.now() - t0 >= ms) return false; }
  };
  // a menu that knows what comes next has it built while nothing moves
  const prepare = (q, more) => { if (more !== true) { wanted = q; if (q) Pic.want(q.act); } if (q === wanted && !/intro|play|fall|close/.test(phase) && !soon(q, 6)) root.setTimeout(prepare, 16, q, true); };
  // and in a programme the next act is built during the one before: a few hundredths of the time while he runs, more while he bows and the curtain falls
  const further = gap => { if (!o || !o.programme || phase === 'over' || phase === 'off') return; if (coming.i !== index) coming = { i: index, q: o.programme.next ? o.programme.next(index + 1) : o.programme[(index + 1) % o.programme.length], done: false }; if (!coming.asked) { coming.asked = true; Pic.want(coming.q.act); } if (!coming.done) coming.done = soon(coming.q, phase === 'play' ? Math.max(2, gap * 0.07) : 12); };
  const load = () => {
    item = o.programme ? (o.programme.next ? o.programme.next(index) : o.programme[index % o.programme.length]) : { act: o.act, level: o.level, seed: o.seed };
    act = root.Acts[item.act]; if (!act) throw new Error('Show: ' + item.act);
    st = act.clone(course(item), 1e9);
    simT = 0; danger = -1; R.tricks += st.tricks || 0; R.sign = 0;
    root.Stage.setup({ act: act.id, town: item.town !== undefined ? item.town : o.town, level: Hand.level(item.level).n });
    layout(); const shown = Pic.begin(act.id, st, { town: root.Stage.town, costume: o.costume || 'klasik', view });
    /* The 3D picture is still being made (a quick finger on the first screen): the curtain stays shut a little, with the name of the act and
       its sentence on it. Never long: at most HOLD while it is being built, SHORT while the file is still on its way. Then this act is painted in pixels, and
       nobody waits in vain a second time in this visit: later rounds begin at once, with whatever is ready. */
    if (!shown && !index && !R.falls && Pic.look && Words.paint.length && !vain && /off|loading|building/.test(Pic.state)) { hold = root.performance.now(); Pic.hurry = true; }
  };
  const held3d = () => { if (Pic.can(act.id)) Pic.begin(act.id, st, { town: root.Stage.town, costume: o.costume || 'klasik', view }); else if (Pic.look && root.performance.now() - hold < (Pic.state === 'building' ? HOLD : SHORT)) return true; else vain = true; hold = 0; Pic.hurry = false; return false; };
  const close = () => { stop(); awake(); hold = 0; Pic.hurry = false; Words.hide(); phase = 'off'; if (el) el.hidden = true; o = null; Pic.end(); };
  // nothing of a pause may outlive the show: neither its button nor the silence
  const awake = () => { if (!paused) return; paused = false; btn.classList.remove('on'); btn.setAttribute('aria-label', 'Duraklat'); root.Sound.pause(false); };
  const stop = () => { if (raf) root.cancelAnimationFrame(raf); raf = 0; root.Sound.stop(); release(); };
  const go = p => {
    phase = p; pt = 0;
    if (p === 'intro') { curtain = 1; tell('act', { name: act.name, index, tune: act.tune }); }
    if (p === 'play') { down = up = held = false; teachPlan = null; root.Sound.tune(act.tune, { rate: tempo() }); if (o.line && !index && !R.falls && !o.quick && !o.tips) bubble = { text: o.line, who: 'mudur', t: 0, until: 300 }; } // the director announces the act
  };

  // the band hurries a little on the last metres
  const tempo = () => 1 + 0.16 * Math.max(0, st.x / st.goal - 0.45) / 0.55;

  const HOLD = 4000, SHORT = 1500, busy = () => phase === 'play' && !paused || phase === 'fall'; // while busy the 3D picture builds only a little at a time

  // ---- picture and size --------------------------------------------------------
  if (root.document) for (const n of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(n, e => { if (e.cancelable) e.preventDefault(); }, { passive: false }); // the page never zooms: two fingers or two taps on an iPhone, here and in the menus
  const build = () => {
    if (el) return;
    el = document.getElementById('show') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'show' }));
    cv = document.createElement('canvas'); el.appendChild(cv);
    btn = document.createElement('button'); btn.type = 'button'; btn.id = 'pause'; btn.setAttribute('aria-label', 'Duraklat'); btn.innerHTML = '<i></i>';
    el.appendChild(btn);
    const flip = () => { if (paused) resume(); else pause('button'); }; let bid = null, did = -1e9, at = -1e9; // did: when it was done, at: when the finger was lifted (a busy phone brings the click of the same touch late)
    btn.addEventListener('pointerdown', e => { bid = e.pointerId; });
    btn.addEventListener('pointerup', e => { if (e.pointerType === 'mouse' || e.pointerId !== bid) return; bid = null; const r = btn.getBoundingClientRect(); if (e.clientX < r.left - 10 || e.clientX > r.right + 10 || e.clientY < r.top - 10 || e.clientY > r.bottom + 10) return; did = root.performance.now(); at = e.timeStamp; flip(); }); // works while the other thumb rests on the screen
    btn.addEventListener('click', e => { e.stopPropagation(); if (e.detail && (root.performance.now() - did < 700 || Math.abs(e.timeStamp - at) < 300 || e.timeStamp < turnedAt)) return; flip(); }); // older than the last pause or going on: the click of the touch that did that
    const isBtn = e => btn.contains(e.target);
    el.addEventListener('pointerdown', e => { if (isBtn(e)) return; if (e.pointerType === 'mouse' && e.button !== 0) return; press(e.pointerId, e.timeStamp); });
    for (const n of ['pointerup', 'pointercancel']) root.addEventListener(n, e => { lift(e.pointerId, e.timeStamp); });
    // no zoom, no text loupe, no scrolling under the finger
    for (const n of ['touchstart', 'touchmove', 'touchend']) el.addEventListener(n, e => { if (!isBtn(e) && e.cancelable) e.preventDefault(); }, { passive: false });
    el.addEventListener('contextmenu', e => e.preventDefault());
    const KEYS = { Space: 1, ArrowUp: 1, KeyW: 1, Enter: 1 };
    root.addEventListener('keydown', e => {
      if (!o || el.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target && e.target.tagName; if (tag === 'INPUT' || tag === 'TEXTAREA' || (tag === 'BUTTON' && e.target !== btn)) return;
      if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat) { if (paused) resume(); else pause('button'); } return; }
      if (!KEYS[e.code]) return; if (e.code === 'Enter' && e.target === btn) return;
      e.preventDefault(); if (!e.repeat) press('key', e.timeStamp);
    });
    root.addEventListener('keyup', e => { if (KEYS[e.code]) lift('key', e.timeStamp); });
    root.addEventListener('blur', () => { release(); if (phase !== 'off' && phase !== 'over') pause('blur'); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { release(); pause('hidden'); } });
    root.addEventListener('pagehide', () => pause('hidden'));
    root.addEventListener('resize', () => { resizeAsked = true; });
    if (root.ResizeObserver) new root.ResizeObserver(() => { resizeAsked = true; }).observe(el);
  };
  const layout = () => {
    resizeAsked = false;
    let w = el.clientWidth || root.innerWidth, h = el.clientHeight || root.innerHeight; if (!(w > 1 && h > 1)) { if (m) return; w = 320; h = 568; } // a frame that is hidden or has no size: everything stays as it was until it has one
    const was = m && m.upright; m = root.Pixels.fit(cv, w, h);
    if (was !== undefined && was !== null && was !== m.upright && (phase === 'play' || phase === 'fall')) turned = true;
    const css = root.getComputedStyle(el), inset = parseFloat(css.getPropertyValue('--safe-top')) || parseFloat(css.paddingTop) || 0;
    view = view || {};
    view.g = m.g; view.W = m.W; view.H = m.H; view.upright = m.upright; view.scale = m.scale; view.unit = m.css; view.wide = w; view.high = h;
    // Upright: hero close to the left edge, the ground in the lower third, room for the thumb below.
    view.hero = m.upright ? Math.max(33, Math.round(m.W * 0.205)) : Math.round(Math.min(m.W * 0.27, 118));
    view.ground = m.upright ? m.H - Math.max(66, Math.round(m.H * 0.25)) : m.H - 30;
    view.top = Math.round(inset / m.css); view.left0 = Math.round((parseFloat(css.paddingLeft) || 0) / m.css); view.sky = view.ground;
    if (act && act.layout) act.layout(view);
    root.Stage.resize(view);
  };

  // ---- the finger ----------------------------------------------------------------
  const due = ts => { const now = root.performance.now(); let t = +ts; if (!(t > 0) || t > now || now - t > 250) t = now; return t; };
  const press = (id, ts) => {
    root.Sound.wake(true);
    if (!o) return;
    if (paused) { if (!o.ownPause) resume(); return; }
    queue.push({ t: due(ts), kind: 'down', id });
  };
  const lift = (id, ts) => { if (o) root.Sound.wake(true); if (o && !paused) queue.push({ t: due(ts), kind: 'up', id }); };
  const release = () => { queue = []; held = false; down = false; up = false; finger = null; };
  const deliver = q => {
    if (q.kind === 'down') { // the newest finger counts, whatever the others do
      finger = q.id;
      if (phase === 'over') { if (pt > T.over && o.again && !again) again = 1; return; }
      if (phase !== 'play') return;
      if (resumeIn > 0) return;
      down = true; held = true; up = false; log.push([Math.round(simT / DT), 1]);
    } else if (q.id === finger) { finger = null; if (held) { held = false; up = true; log.push([Math.round(simT / DT), 0]); } }
  };

  // ---- the clock -------------------------------------------------------------------
  const frame = now => {
    raf = root.requestAnimationFrame(frame);
    if (resizeAsked) layout();
    if (turned) { turned = false; pause('turn'); if (!o) return; }
    if (paused) { if (!Pic.on || ++still % 12 === 1) paint(0); clock0 = now - tick * MS; return; } still = 0;
    // after a long gap (another app, a slow moment) time is not made up for
    if (now - (clock0 + tick * MS) > 180) clock0 = now - tick * MS - 34;
    let n = 0;
    while (clock0 + (tick + 1) * MS <= now + 0.01 && n < 40) {
      const end = clock0 + (tick + 1) * MS;
      while (queue.length && queue[0].t <= end) deliver(queue.shift());
      tick++; n++; beat();
      if (!o) return;
    }
    paint(Math.max(0, Math.min(1, (now - clock0) / MS - tick))); further(Math.min(150, now - drawn)); drawn = now;
  };
  const beat = () => { // one tick, 1/120 s of real time
    effects();
    if (freeze > 0) { freeze--; return; }
    if (slowFor > 0) { slowFor--; if (!slowFor) slow = 1; else if (slowFor < 14) slow = 1 - (1 - slow) * 0.93; }
    acc += slow; if (acc < 1) return; acc -= 1;
    if (resumeIn > 0) { resumeIn--; return; }
    if (hold && phase === 'intro' && held3d()) return;
    pt++;
    if (phase === 'play') play();
    else if (phase === 'fall') falling();
    else if (phase === 'intro') { const len = o.quick && !index ? T.quick : T.intro; curtain = 1 - ease(Math.min(1, Math.max(0, (pt - len * 0.1) / (len * 0.64)))); if (pt >= len) { curtain = 0; go('play'); } }
    else if (phase === 'leave') { idle(); if (pt > T.leave && o.programme) go('close'); }
    else if (phase === 'close') { idle(); curtain = ease(Math.min(1, pt / T.close)); if (pt >= T.close + 4) { index++; load(); go('intro'); } }
    else if (phase === 'over') { idle(); if (again && pt > T.over) { again = 0; begin(); } }
  };
  const ease = q => q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
  const idle = () => { act.step(st, DT, Hand.NONE); st.events.length = 0; };
  const ahead = () => freeze > 0 || paused || resumeIn > 0 ? 0 : 1;

  const play = () => {
    if (teach > 0 && !waiting) { // first evening: the world waits for the finger
      let early = down && R.falls > 0 && act.ready(st); // who has fallen already and touches before that moment comes would never get to see it
      if (teachPlan && !act.ready(st)) teachPlan = null;
      if (!teachPlan && act.ready(st) && (early || pt % 24 === 0)) { const q = act.airy || st.fly ? act.bot(st, {}) : Hand.moment(act, st); if (q && !q.lost) teachPlan = { at: pt + Math.round(q.in / DT), hold: q.hold }; else if (q) early = false; } // nothing can be saved any more: then he may try
      if (early && !(teachPlan && pt >= teachPlan.at)) { down = held = false; if (!pops.some(p => p.wait)) { pop('Bekle!', st.x, act.head ? act.head(st) + 14 : 50, 'Y', 1); pops[pops.length - 1].wait = true; } }
      if (teachPlan && pt >= teachPlan.at) { waiting = { hold: teachPlan.hold }; teachPlan = null; tell('wait', { hold: waiting.hold }); }
    }
    if (waiting) { if (!down) return; waiting = null; teach--; }
    const inp = { down, up, held }; down = up = false;
    act.step(st, DT, inp); simT += DT; R.seconds += DT;
    signs(); watch();
    const ev = st.events; st.events = [];
    for (const e of ev) { happen(e); if (phase !== 'play') break; }
  };
  const left = () => Math.max(0, Math.ceil((st.goal - st.x) / st.metre - 0.001));
  const signs = () => {
    const k = Math.floor(st.x / (st.metre * 10));
    R.metres = Math.max(R.metres, Math.floor((o.programme ? R.before || 0 : 0) + Math.min(st.x, st.goal) / st.metre));
    if (k > R.sign) { R.sign = k; add(POINTS.sign, null); R.signs++; tell('sign', { left: left(), n: k }); root.Sound.rate(tempo()); }
  };
  // tells the audience that something is about to come (they cover their eyes)
  const watch = () => {
    if ((pt & 7) || !st.things) return;
    const q = st.things[st.next]; if (!q || q.gone || q.at === danger || q.at === undefined) return;
    if (q.at - st.x < st.speed * 0.75) { danger = q.at; tell('danger', { what: q.type }); }
  };

  // ---- points ----------------------------------------------------------------------
  const worth = () => 1 + 0.1 * (Hand.level(item.level).n - 1);
  const add = (n, at, text, color) => {
    n = Math.round(n / 10) * 10; R.points += n;
    if (at && n) pop('+' + root.Pixels.number(n), at.x, at.y, color || 'w', 1);
    if (o.best && !R.beaten && R.points > o.best) { R.beaten = true; note('Yeni rekor!', 'Y'); tell('record', { points: R.points }); }
  };
  const times = () => Math.max(1, Math.min(5, R.chain));
  // where words may start: above what happened and above his head
  const over = (e, gap) => Math.max(e.y + (gap || 0), (act.head ? act.head(st) : 0) + 12);
  const say = (e, text, color, gap) => { const y = over(e, gap); pop(text, e.x, y + 12, color, 1); return { x: e.x, y }; };
  const happen = e => {
    const w = worth();
    switch (e.name) {
      case 'jump': jumps++; dust(e.x, e.y, 4); tell('jump', e); break;
      case 'land': dust(e.x, e.y, 6); tell('land', e); break;
      case 'pass': if (e.can && R.chain) { if (R.chain > 1) tell('chain', { chain: 0 }); R.chain = 0; } add(POINTS.pass * w, null); tell('pass', e); break;
      case 'perfect':
        R.chain++; R.best = Math.max(R.best, R.chain); R.perfect++; R.bonus++;
        add(POINTS.perfect * w * times(), say(e, e.text || 'Tam ortadan!', 'Y', 20), null, 'y');
        spark(e.x, e.y, 12, ['Y', 'y', 'w']); freeze = 3; tell('perfect', Object.assign(e, { chain: R.chain })); break;
      case 'near':
        R.near++; R.bonus++; add(POINTS.near * w * times(), say(e, 'Kıl payı!', 'p', 16), null, 'p');
        if (e.margin !== undefined && e.margin < 2 && !calm()) { slow = 0.42; slowFor = 34; } tell('near', e); break;
      case 'bag': R.bags++; R.bonus++; add(POINTS.bag * w, { x: e.x, y: over(e, 12) }, null, 'y'); spark(e.x, e.y, 10, ['y', 'o', 'Y']); tell('bag', e); break;
      case 'save': // a late touch that still helped
        R.near++; add(POINTS.near * w, say(e, e.text || 'Son anda!', 'p', 12), null, 'p'); R.chain = 0; tell('near', e); break;
      case 'trick': add((e.points || 100) * w, say(e, e.text, 'm', -12), null, 'm'); tell('trick', e); break;
      case 'bounce': add(POINTS.bounce * w, null); dust(e.x, e.y, 5); tell('bounce', e); break;
      case 'alarm': slow = calm() ? 0.8 : 0.6; slowFor = e.ticks || 40; tell('danger', e); break;
      case 'talk': bubble = { text: e.text, who: 'mudur', t: 0, until: 260 }; break;
      case 'fall': miss(e); break;
      case 'finish': finish(e); break;
      default: tell(e.name, e);
    }
  };
  const miss = e => {
    R.falls++; R.lives--; R.chain = 0; R.diedBy = e.by; R.diedIn = act.id; down = up = held = false; waiting = null;
    if (phase === 'over') return;
    pops = pops.filter(p => p.fixed); // no praise any more
    freeze = T.stop; slow = 1; slowFor = 0; shake = calm() ? 0 : 26;
    spark(e.x, e.y, 14, e.by === 'talas' ? ['s', 'C', 'S'] : ['o', 'y', 'r', 'e']);
    const lines = act.says[e.by] || Object.values(act.says)[0];
    let l = lines.filter(t => !said.includes(t)); if (!l.length) l = lines.filter(t => t !== said[said.length - 1]); if (!l.length) l = lines;
    const text = e.says || l[(R.falls * 7 + index * 3 + Math.round(simT)) % l.length]; said.push(text); if (said.length > 8) said.shift(); // not the same again soon
    bubble = { text, who: 'mudur', t: 0, until: 300 };
    if (o.teach && R.falls < 3) teach = Math.max(teach, 1); // a newcomer who falls gets shown the next one again
    if (act.cap && R.falls % 3 === 2) bubble = { text: act.cap[e.by] || act.cap[e.how === 'high' || e.how === 'early' ? 'early' : 'late'], who: 'kasketli', t: 0, until: 300 };
    if (R.lives <= 0 && !o.again) bubble = null; // the poster that follows has a comment of its own
    if (R.lives <= 0) { phase = 'over'; pt = 0; again = 0; } else { phase = 'fall'; pt = 0; }
    root.Sound.stop(true);
    tell('fall', Object.assign({}, e, { lives: R.lives, says: bubble ? bubble.text : '' }));
    if (R.lives <= 0) end(false);
  };
  const falling = () => {
    act.step(st, DT, Hand.NONE); st.events.length = 0;
    if (pt + T.stop >= T.fall) {
      act.resume(st, Math.min(R.sign * 10 * st.metre, st.goal)); danger = -1; bits = bits.filter(b => b.keep);
      go('play'); R.fresh = 80; tell('again', { left: left(), lives: R.lives });
    }
  };
  const finish = e => {
    R.acts++; add(POINTS.finish * worth(), { x: e.x + 20, y: 60 }, null, 'Y'); R.before = (R.before || 0) + Math.round(st.goal / st.metre);
    phase = 'leave'; pt = 0; confetti(); bubble = null;
    if (o.programme && root.Tour.life(R.acts) && R.lives < R.maxLives) { R.lives++; note('Bir can geri geldi', 'm'); tell('life', { lives: R.lives }); }
    root.Sound.stop();
    tell('finish', { points: R.points, falls: R.falls, acts: R.acts });
    if (!o.programme) end(true);
  };
  const need = () => Math.max(3, Math.ceil(R.tricks * (act.share || 0.4)));
  const result = done => {
    const bonus = R.bonus >= need();
    return { done, points: R.points, falls: R.falls, stars: done ? 1 + (R.falls ? 0 : 1) + (bonus ? 1 : 0) : 0, metres: R.metres, bags: R.bags, perfect: R.perfect, near: R.near, chain: R.best, seconds: Math.round(R.seconds * 10) / 10, diedBy: done ? null : R.diedBy, diedIn: done ? null : R.diedIn, acts: R.acts, bonus: R.bonus, need: need(), beaten: !!R.beaten };
  };
  const end = done => { if (R.ended) return; R.ended = true; const r = result(done); if (o.onEnd) o.onEnd(r); };

  // ---- pause -----------------------------------------------------------------------
  const pause = why => {
    if (!o || paused || phase === 'off') return;
    paused = true; turnedAt = root.performance.now(); release(); btn.classList.add('on'); btn.setAttribute('aria-label', 'Devam et');
    root.Sound.pause(true);
    tell('pause', { why: why || 'app' });
  };
  const resume = () => {
    if (!o || !paused) return;
    paused = false; turnedAt = root.performance.now(); release(); btn.classList.remove('on'); btn.setAttribute('aria-label', 'Duraklat'); btn.blur();
    if (phase === 'play') resumeIn = 84; // time to find the finger again
    if (act && !hold && !Pic.on && Pic.state === 'ready' && Pic.can(act.id)) Pic.begin(act.id, st, { town: root.Stage.town, costume: o.costume || 'klasik', view }); // the 3D picture came (back) while he waited: go on with it
    root.Sound.pause(false);
    tell('resume', {});
  };

  // ---- effects: only looks, never touch the rules ------------------------------------
  const wob = n => { const s = Math.sin(n * 127.1 + tick * 3.7) * 43758.5453; return s - Math.floor(s); };
  // words stay with the hero on the screen, the world runs on below them
  const pop = (text, x, y, color, size) => { pops.push({ text, dx: x - st.x, y, color, size, t: 0 }); if (pops.length > 7) pops.shift(); };
  const note = (text, color) => { pops.push({ text, fixed: true, color, size: 1, t: 0 }); };
  const bit = (x, y, vx, vy, c, life, g, s) => { if (bits.length < 160) bits.push({ x, y, vx, vy, c, life, t: 0, g: g === undefined ? 260 : g, s: s || 1 }); };
  const dust = (x, y, n) => { for (let i = 0; i < n; i++) bit(x + (wob(i) - 0.5) * 26, y + 1, (wob(i + 9) - 0.6) * 50, 14 + wob(i + 5) * 26, i & 1 ? 's' : 'C', 0.34, 90, 1 + (i % 3 === 0)); };
  const spark = (x, y, n, cols) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + wob(i); const v = 50 + wob(i + 3) * 70; bit(x, y, Math.cos(a) * v + st.speed * 0.6, Math.sin(a) * v, cols[i % cols.length], 0.42, 120, 1 + (i % 3 === 0)); } };
  const confetti = () => { for (let i = 0; i < 44; i++) bit(st.goal + (wob(i) - 0.3) * 130, 100 + wob(i + 7) * 90, (wob(i + 2) - 0.5) * 30, -10 - wob(i + 4) * 30, 'ryUmPo'[i % 6], 1.8, 24, 1 + (i & 1)); };
  const effects = () => {
    for (let i = bits.length; i--;) { const b = bits[i]; b.t += DT; if (b.t > b.life) { bits.splice(i, 1); continue; } b.vy -= b.g * DT; b.x += b.vx * DT; b.y += b.vy * DT; if (b.y < 0) { b.y = 0; b.vy = 0; b.vx *= 0.9; } }
    for (let i = pops.length; i--;) { pops[i].t += DT; if (pops[i].t > (pops[i].fixed ? 1.6 : 0.85)) pops.splice(i, 1); }
    if (shake > 0) shake--; if (bubble && ++bubble.t > bubble.until) bubble = null; if (R.fresh > 0) R.fresh--;
  };

  // ---- drawing --------------------------------------------------------------------------
  const paint = part => {
    if (!view || !st) return;
    const g = view.g, X = root.Pixels, S = root.Sprites;
    view.t = tick * DT; view.ahead = ahead() * (acc + part * slow) * DT; if (waiting) view.ahead = 0;
    if (phase !== 'play') view.ahead = 0;
    view.x = st.x + (st.dead || st.done ? 0 : st.speed * view.ahead); view.lean = act.lean ? act.lean(st, view) : 0; view.x -= view.lean; view.left = left(); view.costume = o.costume || 'klasik'; view.state = st; view.phase = phase; view.calm = calm();
    view.blink = R.fresh > 0 && (R.fresh >> 2) % 4 === 0; // just back: he flickers, but stays in sight
    const sh = shake > 0 ? Math.ceil(shake / 9) : 0, dx = sh ? ((shake >> 1) % 2 ? sh : -sh) : 0, dy = sh ? ((shake >> 2) % 2 ? sh - 1 : 1 - sh) : 0;
    // the same moment as a 3D picture: then this canvas only carries the words
    view.shake = dx; view.curtain = curtain; view.act = act.id; view.town = root.Stage.town;
    const real = !hold && Pic.draw(st, view); if (real || hold) { if (cv.style.visibility !== 'hidden') cv.style.visibility = 'hidden'; tellWords(); return; } if (cv.style.visibility) { cv.style.visibility = ''; Words.hide(); }
    g.setTransform(1, 0, 0, 1, dx, dy);
    root.Stage.draw(g, view);
    const ox = view.hero - Math.floor(view.x), sx = w => Math.floor(w) + ox;
    if (act.signs !== false) for (let i = 0; i <= Math.round(st.goal / st.metre / 10); i++) {
      const x = sx(i * 10 * st.metre + (act.signAt || 0)); if (x < -16 || x > view.W + 16) continue;
      const n = Math.round(st.goal / st.metre) - i * 10; if (n > 0) S.draw(g, 'tabela', 0, x, view.ground - 2, { look: { n, last: n <= 10 ? 1 : 0 } });
    }
    act.draw(st, view);
    for (const b of bits) { g.fillStyle = X.PAL[b.c]; g.fillRect(sx(b.x), Math.round(view.ground - b.y), b.s, b.s); }
    root.Stage.front(g, view);
    words(g, X);
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (curtain > 0) drape(g, X);
    hud(g, X, S);
  };
  /* The same things as hud, words and talk below, for the elements that lie over the 3D picture (js/words.js) */
  const D = { view: null, el: null, bubble: null, waiting: null }, tellWords = () => {
    const Q = D; Q.el = el; Q.view = view; Q.act = act; Q.points = R.points; Q.best = o.best; Q.beaten = R.points > o.best; Q.lives = R.lives; Q.most = Math.max(R.maxLives, R.lives); Q.chain = R.chain; Q.ended = R.ended; Q.left = left(); Q.phase = phase; Q.bubble = bubble; Q.waiting = waiting ? waiting.hold : null; Q.speed = st.speed; Q.pops = pops; Q.wait = !!hold;
    Q.title = o.title && !index ? o.title : ''; Q.tip = act.tip && (o.teach || o.tips) && !bubble && (phase === 'intro' || (phase === 'play' && (simT < 4.5 || waiting))) ? act.tip : '';
    Q.paused = paused && !!o.ownPause; Q.note = null; for (const p of pops) if (p.fixed) Q.note = p; Q.ready = resumeIn > 0 && !paused ? 'Hazır ol' : paused && !o.ownPause ? 'Durdu' : ''; Q.more = paused && !o.ownPause ? 'Devam için dokun' : phase === 'over' && o.again && pt > T.over ? 'Bir daha için dokun' : '';
    let some = false; for (const p of pops) if (!p.fixed) some = true; if (some) { Q.low = Q.x0 = 1e9; Q.head = Q.x1 = -1e9; for (const p of [].concat(act.pose(st))) { const a = root.Shapes.DATA[p.name] && root.Touch.shape(p.name, p.frame), x = act.airy ? p.x - st.x : p.x || 0; if (!a) { /* on the podium there are poses without an outline */ Q.head = Math.max(Q.head, p.y + 44); Q.low = Math.min(Q.low, p.y); Q.x0 = Math.min(Q.x0, x - 12); Q.x1 = Math.max(Q.x1, x + 12); continue; } Q.x0 = Math.min(Q.x0, x + a.x); Q.x1 = Math.max(Q.x1, x + a.x + a.lo.length); for (let i = 0; i < a.lo.length; i++) { Q.low = Math.min(Q.low, a.lo[i] + p.y); Q.head = Math.max(Q.head, a.hi[i] + p.y); } if (a.tip) for (const h of a.tip.hi) Q.head = Math.max(Q.head, h + p.y); } }
    Q.words = act.words ? act.words(st, view) : null; Words.paint(Q);
  };
  // The newest word gets its place, older ones make room upwards; near the top edge downwards.
  const words = (g, X) => {
    const top = view.top, taken = [[0, top, 64 + view.left0, top + 62], [view.W - 34, top, view.W, top + 36]];
    for (let i = pops.length; i--;) {
      const p = pops[i]; if (p.fixed) continue; const w = X.width(p.text, p.size) + 4, h = 10; let x = Math.max(1, Math.min(view.W - w - 1, view.hero + Math.round(view.lean + p.dx) - (w >> 1)));
      const want = view.ground - p.y - Math.round(18 * Math.min(1, p.t * 3)), hit = y => taken.find(q => x < q[2] && x + w > q[0] && y < q[3] && y + h > q[1]);
      let y = Math.max(top + 4, want), q = hit(y);
      for (let k = 0; q && y > top + 4 && k < 8; k++) { y = Math.max(top + 4, q[1] - h); q = hit(y); }
      for (let k = 0; q && k < 8; k++) { if (q === taken[0] && q[2] + w < view.W - 36) x = q[2] + 1; else y = q[3]; q = hit(y); }
      taken.push([x, y, x + w, y + h]); X.text(g, p.text, x + w / 2, y + 1, { color: p.color, size: p.size, align: 0, edge: 'k' });
    }
  };
  const drape = (g, X) => { // two halves of the curtain, the name of the act on it
    const half = Math.round(view.W / 2 * curtain), y1 = view.H;
    for (let side = 0; side < 2; side++) for (let x = 0; x < half; x++) {
      const k = (half - x + 400) % 12, c = k < 2 ? 'R' : k < 8 ? 'r' : k < 10 ? 'R' : 'k';
      g.fillStyle = X.PAL[c]; const px = side ? view.W - 1 - x : x; g.fillRect(px, 0, 1, y1);
    }
    g.fillStyle = X.PAL.y; g.fillRect(half - 2, 0, 2, y1); g.fillRect(view.W - half, 0, 2, y1);
  };
  const hud = (g, X, S) => {
    const top = view.top + 4, W = view.W, big = 2, L = 5 + view.left0;
    X.text(g, X.number(R.points), L, top + 2, { color: 'w', size: big, edge: 'k' });
    let y = top + 21;
    if (o.best) { const beat = R.points > o.best; X.text(g, beat ? 'Yeni rekor' : 'En iyi ' + X.number(o.best), L, y, { color: beat ? 'y' : 'C', edge: 'k' }); y += 12; }
    for (let i = 0; i < Math.max(R.maxLives, R.lives); i++) S.draw(g, 'zipir.head', i < R.lives ? 0 : 1, L + 6 + i * 13, y + 11, { look: S.look('zipir', o.costume) });
    if (R.chain > 1 && !R.ended) X.text(g, 'x' + times(), L, y + 19, { color: 'Y', size: 2, edge: 'k' });
    if (phase !== 'intro' && phase !== 'close') { const n = left(); X.text(g, n + ' m', view.upright ? W - 5 : W / 2, view.upright ? top + 23 : top + 2, { color: n <= 10 && (tick >> 4) % 2 ? 'y' : 'c', align: view.upright ? 1 : 0, edge: 'k' }); }
    if (phase === 'intro' || phase === 'close') {
      const name = phase === 'intro' ? act.name : '', y0 = Math.round(view.H * 0.34);
      if (name) X.text(g, name, W / 2, y0, { color: 'Y', size: X.width(name, 2) < W - 8 ? 2 : 1, align: 0, edge: 'k' }); if (name && o.title && !index) X.text(g, o.title, W / 2, y0 - 14, { color: 'c', align: 0, edge: 'k' });
    }
    // the first time: one sentence, long enough to read it
    if (act.tip && (o.teach || o.tips) && !bubble && (phase === 'intro' || (phase === 'play' && (simT < 4.5 || waiting)))) X.wrap(act.tip, view.upright ? W - 16 : 200).forEach((l, i) => X.text(g, l, W / 2, view.top + (view.upright ? 70 : 20) + i * 12, { color: 'w', align: 0, edge: 'k' }));
    for (const p of pops) if (p.fixed) X.text(g, p.text, W / 2, Math.round(view.H * 0.3) - Math.round(p.t * 6), { color: p.color, size: X.width(p.text, 2) < W - 8 ? 2 : 1, align: 0, edge: 'k' });
    if (waiting) {
      const tx = view.upright ? Math.round(W * 0.6) : Math.round(W * 0.5), ty = view.upright ? view.sky + 26 : view.ground - 70, k = (tick >> 5) % 2;
      const t = waiting.hold > 0.2 ? 'Dokun, basılı tut!' : 'Şimdi dokun!'; X.text(g, t, W / 2, view.upright ? view.sky + 12 : view.ground - 96, { color: 'Y', align: 0, edge: 'k' }); S.draw(g, 'el', k, tx, ty);
    }
    if (bubble) talk(g, X, S);
    if (resumeIn > 0 && !paused) X.text(g, 'Hazır ol', W / 2, Math.round(view.H * 0.36), { color: 'Y', size: 2, align: 0, edge: 'k' });
    if (paused && !o.ownPause) { X.text(g, 'Durdu', W / 2, Math.round(view.H * 0.34), { color: 'Y', size: 2, align: 0, edge: 'k' }); X.text(g, 'Devam için dokun', W / 2, Math.round(view.H * 0.34) + 22, { color: 'w', align: 0, edge: 'k' }); }
    if (phase === 'over' && o.again && pt > T.over) X.text(g, 'Bir daha için dokun', W / 2, view.upright ? view.ground + 22 : view.ground - 90, { color: (tick >> 5) % 2 ? 'Y' : 'w', align: 0, edge: 'k' });
  };
  const talk = (g, X, S) => { // comment of the director or of the man in the cap, away from the hero
    const W = view.W, max = Math.min(W - 52, 130), lines = X.wrap(bubble.text, max), w = Math.max.apply(null, lines.map(l => X.width(l))) + 12, h = lines.length * 11 + 9;
    const rise = Math.min(1, bubble.t / 10), low = !view.upright && act.airy, x = view.upright ? 32 : low ? Math.min(W - w - 8, view.hero + 74) : Math.round(W / 2 - w / 2 + 14), y = view.upright ? Math.max(view.top + (o.best ? 76 : 64) - h, Math.round((view.top + 62 + view.ground - 118) / 2) - h + 10) : /* never on the lives */ low ? view.ground - 16 - h : view.top + 18;
    const S0 = X.PAL; g.fillStyle = S0.k; g.fillRect(x - 1, y, w + 2, h); g.fillRect(x, y - 1, w, h + 2); g.fillStyle = S0.w; g.fillRect(x, y, w, h);
    g.fillStyle = S0.k; g.fillRect(x - 5, y + h - 9, 5, 5); g.fillStyle = S0.w; g.fillRect(x - 4, y + h - 8, 5, 3);
    lines.forEach((l, i) => X.text(g, l, x + 6, y + 5 + i * 11, { color: 'k' }));
    const f = (bubble.t >> 4) % 2, by = y + h + 14 + Math.round((1 - rise) * 8), face = Pic.on && Pic.portrait({ who: bubble.who, frame: f });
    if (face) g.drawImage(face, x - 33, by - 42, 38, 46); else S.draw(g, bubble.who, f, x - 16, by);
  };

  root.Show = {
    open, close, pause, resume, prepare, T, POINTS,
    // for tests and for the menus: what is going on now
    peek: () => ({ phase, paused, tick, pt, act: act && act.id, index, item, holding: !!hold, state: st, points: R && R.points, lives: R && R.lives, falls: R && R.falls, result: R && result(false), log, waiting: !!waiting, jumps, freeze, curtain, view })
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Show;
})(typeof globalThis !== 'undefined' ? globalThis : window);
