/* Uc: the 3D picture of the circus. A second picture on the same state: it reads what the rules made and never changes it.
   js/picture.js loads this file, gives it time to build (work) and asks it for pictures (draw). */
import { Group, WebGLRenderTarget, Color, MeshDepthMaterial } from './vendor/three.js';
import { makeEngine } from './engine.js';
import { makeHall, BAY } from './hall.js';
import { makeTowns, viewSheet, TOWNS } from './towns.js';
import { makeFx } from './fx.js';
import { makeThings, makeShared, makeSigns } from './things.js';
import { makeFolk } from './folk.js';
import { makeZipir } from './zipir/zipir.js';
import { makeProbe } from './probe.js';
import { Rig } from './sculpt.js';
import * as tex from './tex.js';
import { time, toy, plush, wool, visage } from './mat.js';
import lion from './acts/lion.js';
import balls from './acts/balls.js';
import rope from './acts/rope.js';
import horse from './acts/horse.js';
import trapeze from './acts/trapeze.js';
import { title, dress } from './title.js';

const PARTS = { lion, balls, rope, horse, trapeze, baslik: title, kostum: dress }; // the last two are for the menus
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let kit = null, engine = null, ready = false, lost = false, queue = [], doing = null, on = null, last = null, t0 = 0, town = 0, fell = false, wasAt = 0, flying = [], signs = null, compiled = 0;
const parts = {}; // id: {api, warm, group}

// ---- building, in small pieces: every yield is a chance to stop and go on later ----
function* build() {
  const T = kit.T; for (const k of ['noise', 'strands', 'brush', 'yarn', 'sawdust']) { T[k] = tex[k](); yield; } T.front = tex.frontRow(); yield; T.view = viewSheet(); yield;
  const M = kit.mats; M.thing = toy(T); M.toy = toy; M.plush = plush; M.wool = wool; M.visage = visage;
  const hall = kit.hall = yield* makeHall(T, engine.M); engine.behind.add(hall.back); engine.scene.add(hall.front); kit.towns = makeTowns(hall, engine); kit.towns.set(town); yield;
  kit.fx = makeFx(T.noise); engine.scene.add(kit.fx.mesh); kit.things = makeThings(M.thing); engine.scene.add(kit.things.group); yield* makeShared(kit.things); signs = kit.signs = makeSigns(kit.things); yield;
  kit.zipir = yield* makeZipir(kit); engine.scene.add(kit.zipir.group); yield; kit.folk = yield* makeFolk(kit); yield;
  yield* settle(); /* the men of the bubbles come from resim/figur.webp; kit.folk paints them only when somebody asks */ kit.folk.use((...a) => { if (!tools) tools = makeProbe(kit, parts, begin, finish); return tools.probe(...a); }); ready = true;
}
/* Everything that is in the scene gets its program and goes to the graphics chip now, not in the middle of an act: programs are
   asked for first (the phone makes them at the side), then one tiny picture with everything in it is drawn. */
function* settle() {
  if (Uc.blind === 2) return;
  const R = engine.R; shut(0); compiled = 0; const done = () => { compiled++; }; R.setRenderTarget(null);
  if (R.extensions.has('KHR_parallel_shader_compile')) { R.compileAsync(engine.scene, engine.cam).then(done, done); R.compileAsync(engine.behind, engine.cam).then(done, done); const end = performance.now() + 6000; while (compiled < 2 && performance.now() < end) yield 'wait'; }
  prime();
}
let tiny = null; const hidden = [];
const shut = v => { engine.drape.uniforms.shut.value = v; };
/* The shadow of everything is painted with one material, and three.js works out its program anew (some kilobytes of text) whenever the kind of mesh changes: plain,
   with bones, many at once, many with colours. So each kind gets one of its own. */
const DEEP = {}, deep = o => { const m = o.material; if (!o.isMesh || o.customDepthMaterial || Array.isArray(m) || m.alphaTest || m.alphaMap) return; const k = (o.isInstancedMesh ? o.instanceColor ? 'colours' : 'many' : 'one') + (o.isSkinnedMesh ? 'bones' : ''); o.customDepthMaterial = DEEP[k] || (DEEP[k] = new MeshDepthMaterial()); };
const prime = () => { // all visible, one copy of each, drawn into a stamp
  if (Uc.blind === 2) return; // test/three.js: a pretended graphics chip needs seconds for it
  if (!tiny) tiny = new WebGLRenderTarget(8, 8); hidden.length = 0; const show = o => { deep(o); if (!o.visible) { hidden.push(o); o.visible = true; } if (o.isInstancedMesh && !o.count) { o.count = 1; o.userData.one = true; } };
  const v = last || { x: 0, hero: 34, ground: 270, sky: 270, unit: 2, upright: true, t: 0, state: null }; engine.size(...(engine.size2[0] > 1 ? engine.size2 : [390, 844])); engine.aim(v); kit.hall.follow(v); engine.scene.traverse(show); engine.behind.traverse(show); engine.render({ curtain: 1 });
  for (const o of hidden) o.visible = false; const back = o => { if (o.userData.one) { o.count = 0; o.userData.one = false; } }; engine.scene.traverse(back); hidden.length = 0;
};
function* warm(id) { const p = parts[id]; if (!p || p.warm) return; kit.things.owner = id; p.group = p.group || new Group(); kit.group = p.group; const w = p.api.warm && p.api.warm(); if (w) for (;;) { kit.things.owner = id; kit.group = p.group; const r = w.next(); kit.things.owner = 'kit'; if (r.done) break; yield; } kit.things.owner = 'kit'; p.warm = true; }

// ---- pictures ----
const POD = 46;
const flag = (x, y, z, hall) => { // five strips of cloth, one after the other
  const th = kit.things; th.put('pole', x, y, z); const H = [6.6, 6.2, 5.4, 4.4, 3], t = time.value; let X = x + 0.6, Y = y + 29.6, a = 0; for (let i = 0; i < 5; i++) { a = kit.calm ? -0.05 : 0.16 * Math.sin(t * 5.2 - i * 0.9) * (0.4 + i * 0.2) - 0.05; const b = kit.calm ? 0.1 : 0.3 * Math.sin(t * 4.1 - i * 1.1); th.tint('cloth', i % 2 ? '#fff1d6' : '#d8162c', X, Y, z, 0, b, a, 1, H[i], 1); X += Math.cos(a) * 3.6 * Math.cos(b); Y += Math.sin(a) * 3.6; }
};
const helpers = {
  flag,
  // the podium at the end of an act, its middle at x; top 12 above its floor. Flag on it, unless flag is false
  podium(x, y, o) { kit.things.put('podium', x, (y || 0), 0); kit.hall.spot(x, 0, 42, 38, 0.6, y || 0); if (!o || o.flag !== false) flag(x + 25, (y || 0) + 11.6, -13); },
  // the soft dark under somebody: x, height above the ground, half width
  shade(x, h, w, z) { const k = clamp(1 - h / 90, 0, 1); kit.hall.spot(x, z || 0, w * (0.75 + 0.25 * k), 10, 0.62 * k * k, 0); }
};

const throwIn = (name, n, from) => { const M = engine.M; for (let i = 0; i < n && flying.length < 12; i++) { const a = Math.sin((time.value + i) * 91.7) * 0.5 + 0.5, b = Math.sin((time.value * 3 + i) * 57.3) * 0.5 + 0.5; flying.push({ name, x: M.left + (from === undefined ? a * M.W : from + a * 60), y: M.floor + 62 + b * 30, z: -40, vx: (last && last.state && last.state.speed || 60) * 0.6 + (b - 0.5) * 60, vy: 40 + a * 50, vz: 62 + b * 26, t: -i * 0.07 - b * 0.1, s: a }); } };
const fly = dt => { for (let i = flying.length; i--;) { const f = flying[i]; f.t += dt; if (f.t < 0) continue; if (f.t > 3) { flying.splice(i, 1); continue; } const low = engine.M.floor + (f.name === 'rose' ? 2 : 1.1), down = f.y <= low + 0.01 && f.vy <= 0; if (!down) { f.vy -= 230 * dt; f.x += f.vx * dt; f.y = Math.max(low, f.y + f.vy * dt); f.z = Math.min(44, f.z + f.vz * dt); } const a = down ? 0 : f.t * 9; kit.things.put(f.name, f.x, f.y, f.z, 0, f.s * 6 + a * 0.3, f.name === 'rose' && down ? 1.62 : a, Math.min(1, (3 - f.t) * 3)); /* a rose lies on its side */ } };

const FEEL = { perfect: 'proud', near: 'afraid', bag: 'glad', trick: 'glad', record: 'proud', life: 'glad' }; // what he feels then shows in his face
const event = (name, d) => {
  if (!kit || !kit.hall || !kit.fx) return; d = d || {}; kit.hall.event(name, d); const fx = kit.fx, v = last && last.state && last.state.speed || 90, p = on && on.api;
  if (p && p.event && p.event(name, d)) return; // an act may do it its own way
  const F = FEEL[name]; if (F) kit.zipir.feel(F, name === 'near' ? 0.7 : 1.1);
  switch (name) {
    case 'act': fx.clear(); flying.length = 0; kit.zipir.feel(null, 0); break;
    case 'jump': case 'bounce': fx.burst('dust', 5, d.x - 8, d.y, 4, 26, 60, v * 0.2); break;
    case 'land': fx.burst('dust', 8, d.x, d.y, 4, 40, 80, v * 0.3); break;
    case 'perfect': fx.burst('star', 12, d.x, d.y, 0, 6, 74, v, [1, 0.66, 0.16]); if (d.chain === 3 || (d.chain > 3 && d.chain % 4 === 0)) throwIn('rose', 3); break;
    case 'near': fx.burst('star', 6, d.x, d.y + 14, 0, 6, 52, v, [1, 0.36, 0.5]); break;
    case 'trick': fx.burst('star', 8, d.x, d.y + 10, 0, 6, 60, v, [0.36, 0.95, 0.7]); break;
    case 'bag': fx.throw('coin', 11, d.x, d.y, 6, 95, v); break;
    case 'record': case 'life': throwIn('rose', 5); break;
    case 'finish': throwIn('rose', 7); fx.throw('paper', 90, d.x + 26, engine.M.floor + 120, 170, -16, 0); break;
    case 'fall': fx.burst('dust', 9, d.x + 8, Math.max(0, d.y - 12), 6, 30, 70, 20); throwIn('slipper', d.lives === 0 ? 3 : 1, engine.M.W * 0.4); break;
    case 'again': fx.clear(); flying.length = 0; break;
  }
};

const enter = (id, state, q) => {
  const p = parts[id]; if (!ready || lost || !p || !p.warm) return false;
  if (on && on !== p) leave(id); if (q.town !== undefined) { town = q.town; } kit.towns.set(town);
  if (on !== p) { on = p; engine.scene.add(p.group); kit.group = p.group; } kit.hall.set(null); if (p.api.enter) p.api.enter(state, q); kit.zipir.wear(q.costume || 'klasik'); flying.length = 0; kit.fx.clear(); t0 = -1; engine.again(); if (!p.primed) { p.primed = true; prime(); } return true;
};
// what the next act does not need goes from the graphics chip; the forms themselves stay in the ordinary memory and come back by themselves
const leave = next => {
  if (!on) return; const p = on; on = null; if (p.api.leave) p.api.leave(); engine.scene.remove(p.group); const id = Object.keys(parts).find(k => parts[k] === p); if (id === next) return; kit.things.sleep(id); p.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.skeleton && o.skeleton.boneTexture) { o.skeleton.boneTexture.dispose(); o.skeleton.boneTexture = null; } }); p.primed = false;
};

const draw = (state, view) => {
  if (!ready || lost || !on) return false; last = view;
  /* kit.cut: the first picture after a jump in time (a new act, or he goes on from a sign after a fall): nothing is blended with what was before */ kit.cut = t0 < 0 || fell && !state.dead || state.x < wasAt - 40; fell = !!state.dead; wasAt = state.x; const dt = t0 < 0 || view.t < t0 ? 0 : Math.min(0.05, view.t - t0); t0 = view.t; time.value = view.t; const { hall, fx, things } = kit; kit.dt = dt; kit.calm = !!view.calm; kit.view = view;
  view.lamp = on.api.lamp ? on.api.lamp(view) : 0; /* how high above the floor of the ring the act is played: the big lamp hangs so much higher */ engine.size(view.wide, view.high); engine.aim(view); hall.begin(); things.begin(); fx.begin(); hall.follow(view); kit.towns.step(view.t, view.calm); kit.zipir.begin(); hall.U.beat.value = view.beat === undefined ? view.t * 2.2 : view.beat;
  on.api.draw(state, view, dt);
  const A = window.Acts[view.act]; if (A && A.signs !== false) { let k = 0; const M = engine.M; for (let i = 0; i <= Math.round(state.goal / state.metre / 10) && k < 2; i++) { const x = i * 10 * state.metre + (A.signAt || 0); if (x < M.left - 26 || x > M.right + 26) continue; const n = Math.round(state.goal / state.metre) - i * 10; if (n > 0) { signs(k++, n, x, 0, -23); hall.spot(x, -23, 11, 5, 0.4, 0); } } }
  fly(dt); fx.live(dt, engine.M.floor); kit.zipir.end(); fx.end(); things.end(); hall.end(); const f = engine.fires(fx.fires, view.t); hall.glow(0, f); hall.glow(1, fx.fires[1]); hall.heads(f ? 0.35 * f[3] * clamp(1 - Math.abs(f[0] - engine.M.hero) / 160, 0, 1) : 0);
  if (Uc.blind) return true; engine.render(view); if (view.phase === 'play') engine.ease(view.real || 0); return true;
};

const Uc = {
  set snap(v) { kit.snap = v; } /* tools: no mixing of poses */, VERSION: 1, blind: false /* tools: everything but the picture; 2 = no warming up either */, TOWNS: TOWNS.map(t => t.id), get ready() { return ready && !lost; }, get lost() { return lost; }, /* this phone is too slow for the 3D picture, even with the fewest points */ get slow() { return !!engine && engine.slow; }, set slow(v) { if (engine) engine.slow = v; }, get now() { return on ? Object.keys(parts).find(k => parts[k] === on) : null; }, get kit() { return kit; }, get engine() { return engine; },
  /* start(canvas, {most, keep}): makes the engine, false when this device cannot. Then work(ms) until it says true. */
  start(canvas, o) {
    if (engine) return true; try { engine = makeEngine(canvas, o); } catch (e) { engine = null; return false; }
    kit = { T: {}, mats: {}, engine, scene: engine.scene, M: engine.M, time, dt: 0, calm: false, BAY, Color, ...helpers }; kit.part = id => parts[id]; kit.warmPart = warm; for (const id in PARTS) if (PARTS[id]) parts[id] = { api: PARTS[id](kit), warm: false, primed: false, group: null };
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); canvas.addEventListener('webglcontextrestored', () => { queue.unshift(again()); });
    queue = [build()]; for (const id in parts) queue.push(warm(id)); return true;
  },
  // builds for about so many milliseconds. true: nothing left to do
  work(ms) { const end = performance.now() + ms; while (doing || queue.length) { if (!doing) doing = queue.shift(); const r = doing.next(); if (r.done) doing = null; else if (r.value === 'wait') return false; if (performance.now() >= end) break; } return !doing && !queue.length; },
  // this act is wanted next: its part is built first
  want(id) { if (!parts[id] || parts[id].warm) return; const w = warm(id); if (ready) queue.unshift(w); else queue.splice(1, 0, w); },
  has: id => !!parts[id], can: id => ready && !lost && !!parts[id] && parts[id].warm,
  enter, draw, leave: () => leave(null), event, portrait: q => ready && !lost ? kit.folk.portrait(q) : null,
  info() { const i = engine.R.info; return { calls: i.render.calls, triangles: i.render.triangles, points: i.render.points, programs: i.programs.length, geometries: i.memory.geometries, textures: i.memory.textures, sharp: engine.sharp, texels: texels() }; },
  /* A free place for a word: between x0 and x1 (world) nothing may stand in a strip h high. want: where it should begin; lo, hi: the lowest and
     highest that is allowed; a0, a1: from where to where the hero himself reaches. Gives the lower edge, the free one nearest to want, higher ones
     first; NaN when there is none. more: [from, to, from, to ...] heights that are taken already; bare: things and fires do not count. Things and burning rings count, thin ropes and chains do not. */
  gap(x0, x1, want, h, lo, hi, a0, a1, more, bare) {
    if (!ready || !on) return NaN; let n = 0; const add = (a, b) => { if (n < SPAN.length) { SPAN[n][0] = a; SPAN[n++][1] = b; } }; add(a0, a1); if (more) for (let i = 0; i + 1 < more.length; i += 2) add(more[i], more[i + 1]);
    if (!bare) {
    for (const name in kit.things.many) { const m = kit.things.many[name]; if (!m.count || !m.visible) continue; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const B = g.boundingBox, cx = (B.min.x + B.max.x) / 2, cy = (B.min.y + B.max.y) / 2, cz = (B.min.z + B.max.z) / 2, dx = B.max.x - cx, dy = B.max.y - cy, dz = B.max.z - cz, a = m.instanceMatrix.array;
      for (let i = 0; i < m.count; i++) { const k = i * 16, wide = Math.abs(a[k]) * dx + Math.abs(a[k + 4]) * dy + Math.abs(a[k + 8]) * dz, x = a[k] * cx + a[k + 4] * cy + a[k + 8] * cz + a[k + 12]; if (wide < 2.4 || x + wide < x0 || x - wide > x1) continue; const y = a[k + 1] * cx + a[k + 5] * cy + a[k + 9] * cz + a[k + 13], up = Math.abs(a[k + 1]) * dx + Math.abs(a[k + 5]) * dy + Math.abs(a[k + 9]) * dz; add(y - up, y + up); } }
    for (const f of kit.fx.fires) { const r = f[2] ? f[2] * 0.42 + 8 : 7; if (f[0] + r < x0 || f[0] - r > x1) continue; if (f[2]) add(f[1] - f[2] - 6, f[1] + f[2] + 19); else add(f[1] - 4, f[1] + 17); }
    for (const r of Rig.all) { // animals with bones, wherever an act keeps them
      let o = r.group, l = 1e9, m = -1e9, u = 1e9, v = -1e9; if (!(o.scale.x > 0.01)) continue; while (o.parent) o = o.parent; if (o !== engine.scene) continue; r.group.updateWorldMatrix(true, true);
      for (const q of r.bones) { const e = q.matrixWorld.elements; if (e[12] < l) l = e[12]; if (e[12] > m) m = e[12]; if (e[13] < u) u = e[13]; if (e[13] > v) v = e[13]; } if (m + 4 < x0 || l - 4 > x1) continue; add(u - 2, v + 4); } }
    let best = NaN; const tryAt = y => { if (y < lo || y + h > hi) return; for (let i = 0; i < n; i++) if (y < SPAN[i][1] && y + h > SPAN[i][0]) return; const d = y >= want ? y - want : (want - y) * 1.6; if (!(d >= Math.abs(best === best ? (best >= want ? best - want : (want - best) * 1.6) : 1e9))) best = y; };
    tryAt(Math.min(hi - h, Math.max(lo, want))); if (best === best) return best; for (let i = 0; i < n; i++) { tryAt(SPAN[i][1] + 1); tryAt(SPAN[i][0] - h - 1); } return best;
  },
  programs: () => engine.R.info.programs.map(p => p.name + ' ' + p.cacheKey.slice(0, 60) + ' x' + p.usedTimes)
};
const SPAN = Array.from({ length: 90 }, () => [0, 0]);
const begin = () => { kit.hall.begin(); kit.things.begin(); kit.fx.begin(); kit.zipir.begin(); kit.dt = 0; }, finish = () => { kit.zipir.end(); kit.fx.end(); kit.things.end(); kit.hall.end(); };
let tools = null; for (const k of ['probe', 'compare', 'sketch', 'scene']) Uc[k] = (...a) => { if (!tools) tools = makeProbe(kit, parts, begin, finish); return tools[k](...a); };
function* again() { engine.mirror(); yield; prime(); lost = false; }
const texels = () => { const seen = new Set(); let n = 0; const add = t => { if (!t || !t.isTexture || seen.has(t) || !t.image) return; seen.add(t); const w = t.image.width || 0, h = t.image.height || 0, k = t.type === 1016 ? 8 : 4; n += w * h * k * (t.generateMipmaps ? 1.33 : 1); }; for (const t of tex.made) add(t); add(engine.scene.environment); if (engine.key.shadow.map) add(engine.key.shadow.map.texture); return Math.round(n / 1024); };
window.Uc = Uc;
