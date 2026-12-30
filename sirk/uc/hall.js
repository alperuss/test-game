/* The tent. Everything behind the track is painted small and soft into its own picture (that is the shallow depth of field, and
   it is cheap); ground, front row and dust belong to the sharp picture.
   The hall has measures of its own (as in the trial) and is stretched by engine.M.S, so that every screen shows the same tent.
   Its floor lies at M.floor: below the ground of the act where he walks high up. */
import { Group, Mesh, InstancedMesh, Points, BoxGeometry, SphereGeometry, CylinderGeometry, LatheGeometry, PlaneGeometry, TubeGeometry, CatmullRomCurve3, BufferGeometry, InstancedBufferGeometry, InstancedBufferAttribute, Float32BufferAttribute, ShaderMaterial, MeshLambertMaterial, Matrix4, Vector2, Vector3, Vector4, Color, AdditiveBlending, DoubleSide, DynamicDrawUsage } from './vendor/three.js';
import { hard, join, sheet } from './sculpt.js';
import { time } from './mat.js';

export const BAY = 240; const BACK = -52, EAVE = 158, WALL = -214, BAYS = 5, PI = Math.PI;
// a colour: '#hex' as painted, [r, g, b] as light
export const tone = (c, v) => typeof v === 'string' ? c.set(v) : c.setRGB(v[0], v[1], v[2]);
const V2 = l => l.map(p => new Vector2(...p));

export function* makeHall(T, M) {
  const back = new Group(), front = new Group(), loop = new Group(); back.add(loop); const trash = [];
  // U: what the shaders of the hall share. at: hero x, floor, stretch. mood: jump, hands before the eyes, laugh, wave (place)
  const col = c => ({ value: tone(new Color(), c) }), U = { time, fire: { value: new Vector4(0, 40, 0, 0) }, fire2: { value: new Vector4(0, 40, 0, 0) }, mood: { value: new Vector4(0, 0, 0, -99) }, flash: { value: 0 }, at: { value: new Vector3(0, 0, 1) }, beat: { value: 0 },
    roofA: col([.25, .008, .024]), roofB: col([.46, .31, .19]), wall: col('#a3142a'), low: col([.03, .022, .055]), high: col([.03, .05, .105]), bulb: col([1, .476, .171]), bulbs: col([1, .348, .063]), bounce: col([.32, .184, .096]), haze: col([.04, .032, .07]), beam: col([1, .72, .42]) };
  const bg = people => new ShaderMaterial({ vertexColors: true, side: DoubleSide, defines: people ? { PEOPLE: 1 } : {}, uniforms: U, vertexShader: `
      // centroid: at the edge of a form the four samples of a point lie partly outside it, without this a colour runs away there and becomes one glaring white point
      attribute vec3 aux; centroid varying vec3 vC; centroid varying vec3 vN; centroid varying vec3 vW; centroid varying vec2 vU; centroid varying vec3 vA; uniform float time; uniform vec4 mood; uniform vec3 at; uniform float beat;
      void main() {
        vC = color; vA = aux; vU = uv; mat4 M = modelMatrix * instanceMatrix; vec3 p = position;
        #ifdef PEOPLE
          float s = fract(sin(dot(instanceMatrix[3].xyz, vec3(12.98, 78.2, 37.7))) * 43758.5), k = aux.y;
          if (k < .5 || k > 3.5) vC *= instanceColor; else if (k > 1.5 && k < 2.5) vC = s < .3 ? vec3(.02, .012, .01) : s < .55 ? vec3(.11, .045, .015) : s < .7 ? vec3(.42, .36, .3) : s < .85 ? vec3(.5, .03, .03) : vec3(.04, .09, .2); else vC *= 1.5 + .8 * fract(s * 7.);
          float wave = mood.w - instanceMatrix[3].x, w = smoothstep(26., 0., abs(wave)), up = clamp(max(mood.x, w), 0., 1.), shy = clamp(mood.y * step(.35, s), 0., 1.);
          if (k > 2.5) { // arms: lie on the knees, go up when they cheer, before the eyes when they cannot look. aux.x: which side
            float a = -2.2 + up * (2.5 + .35 * sin(time * 14. + s * 40.)) + shy * 1.3, c = cos(a), d = sin(a); vec2 q = vec2(p.y, p.z); p.y = q.x * c - q.y * d; p.z = q.x * d + q.y * c; p.z = -p.z; p.x *= 1. - .55 * shy; p += vec3(aux.x * (2.9 - 1.7 * shy), 6.1 + shy * .5, .6);
          }
          p.x += p.y * .05 * sin(time * 1.4 + s * 40.) + mood.z * .5 * sin(time * 17. + s * 30.) * p.y * .12; p.y += abs(sin(time * (7. + 3. * s) + s * 30.)) * up * 4.5 + sin(time * 2.2 + s * 60.) * .18; p.z += shy * p.y * .12;
        #else
          p.y += aux.x > 1.5 ? abs(sin(beat * 3.1416 + aux.x * 1.9)) * 1.6 : 0.;                       // the band moves to the tune
        #endif
        vec4 w4 = M * vec4(p, 1.); vW = (w4.xyz - vec3(at.xy, 0.)) / at.z; vN = normalize(mat3(M) * normal); gl_Position = projectionMatrix * viewMatrix * w4;
      }`, fragmentShader: `
      centroid varying vec3 vC; centroid varying vec3 vN; centroid varying vec3 vW; centroid varying vec2 vU; centroid varying vec3 vA; uniform vec4 fire; uniform vec4 fire2; uniform vec3 roofA; uniform vec3 roofB; uniform vec3 wall; uniform vec3 low; uniform vec3 high; uniform vec3 bulb; uniform vec3 bounce; uniform vec3 haze;
      vec3 lamp(vec4 f, vec3 N) { vec3 d = f.xyz - vW; float r = dot(d, d); return vec3(1., .40, .12) * f.w * (.35 + .65 * max(0., dot(N, d / sqrt(r)))) / (1. + r * .00011); }
      void main() {
        vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 a = vC;
        #ifndef PEOPLE
          if (vA.y > 1.5) a = wall * vC; else if (vA.y > .5) { float k = abs(fract(vU.x * 6.) - .5) * 4. - 1.; a = mix(roofA, roofB, smoothstep(-.06, .06, k)); a *= .8 + .2 * cos((fract(vU.x * 12.) - .5) * 3.14); }
        #endif
        vec3 L = mix(low, high, N.y * .5 + .5);
        float up = vW.y - ${EAVE}.;
        L += bulb * 1.05 * exp(-abs(up) * (up > 0. ? .034 : .030)) * (.35 + .65 * max(0., dot(N, vec3(.05, up > 0. ? -.6 : .6, .75)))); // the strings of bulbs
        float dx = vW.x * .0065; L += bounce * max(0., dot(N, vec3(0., .12, .99))) * exp(-dx * dx) * exp((vW.z + 50.) * .011); // what the lit floor gives back
        L *= mix(vec3(1.), vec3(.62, .66, .95), clamp(up / 150., 0., 1.)); L += lamp(fire, N) + lamp(fire2, N);
        vec3 c = a * L + vC * vA.z;
        float far = clamp((-60. - vW.z) / 420., 0., 1.); c = mix(c, haze, far * .6 * step(vA.z, .5));
        gl_FragColor = vec4(min(c, vec3(4.)), 1.);
      }` });
  const mat = bg(false), folk = bg(true); trash.push(mat, folk); const many = [];
  const inst = (list, n, m, place) => { const g = join(list), I = new InstancedMesh(g, m || mat, n), q = new Matrix4(); for (let i = 0; i < n; i++) { place(i, q); I.setMatrixAt(i, q); } I.frustumCulled = false; trash.push(g, I); many.push([I, n / BAYS]); return I; };
  const bay = (i, q) => q.makeTranslation(i * BAY, 0, 0); let bays = BAYS;

  // the town far away, and what flies or sails there: three little pictures out of the lowest strip of the same sheet
  const FU = { map: { value: T.view }, off: { value: 0 }, time, fly: { value: [0, 1, 2].map(() => new Vector4(0, 0, 0, 0)) }, cell: { value: [0, 1, 2].map(() => new Vector2(0, 0)) }, rain: { value: 0 } };
  const far = new Mesh(new PlaneGeometry(1400, 260), new ShaderMaterial({ uniforms: FU, vertexShader: 'varying vec2 u; uniform float off; void main() { u = vec2(uv.x * 1.55 + off, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `
    varying vec2 u; uniform sampler2D map; uniform vec4 fly[3]; uniform vec2 cell[3]; uniform float rain; uniform float time;
    void main() {
      vec3 c = texture2D(map, vec2(u.x, .2 + u.y * .8)).rgb;
      for (int i = 0; i < 3; i++) { vec2 q = vec2(fract(u.x - fly[i].x + .5) - .5, u.y - fly[i].y) / (vec2(.125, .25) * fly[i].z) + .5; if (fly[i].z > 0. && q.x > .02 && q.x < .98 && q.y > .02 && q.y < .98) { if (fly[i].w < 0.) q.x = 1. - q.x; vec4 t = textureLod(map, vec2((cell[i].x + q.x) / 8., q.y * .195), 0.); float a = clamp(t.a * 1.05, 0., 1.); c = mix(c, t.rgb, a); } }
      if (rain > 0.) { float r = fract(sin(floor(u.x * 380. + u.y * 26.) * 91.7) * 437.5); c = mix(c, vec3(.42, .5, .58), rain * .5 * step(.72, r) * smoothstep(.72, .95, fract(u.y * 3. + time * 1.9 + r * 9.))); }
      gl_FragColor = vec4(c * c * .95 + c * .16, 1.); }` })); far.position.set(0, 172, -560); far.frustumCulled = false; back.add(far); trash.push(far.geometry, far.material);

  // benches, the low wall in front, posts, beam under the roof
  const S = [], box = (w, h, d, x, y, z, c, o) => S.push(hard(new BoxGeometry(w, h, d), Object.assign({ at: [x, y, z], col: c, rough: 0 }, o))), H = (g, o) => S.push(hard(g, Object.assign({ rough: 0 }, o)));
  box(BAY, 9, 5, 0, 4.5, BACK - 2.5, '#fff', { metal: 2 }); box(BAY, 1.5, 7, 0, 9.7, BACK - 2.5, '#e8a63a'); box(BAY, 1.2, 1, 0, 1.2, BACK + 0.3, '#c98a2c');
  for (let i = 0; i < 6; i++) H(new CylinderGeometry(2.6, 2.6, 0.6, 5), { at: [-100 + i * 40, 5, BACK + 0.3], turn: [PI / 2, 0, 0], col: '#ffcf62' });
  for (let r = 0; r < 7; r++) { const y = 12 + r * 11, z = BACK - 16 - r * 19; box(BAY, 2, 13, 0, y, z, '#6e3f22'); box(BAY, 11, 1.4, 0, y - 6, z + 6.4, '#352035'); box(BAY, 0.9, 1.2, 0, y + 0.8, z + 6.9, '#a8692f'); }
  box(BAY, 90, 3, 0, 45, WALL + 14, '#2a1a33'); box(BAY, 3, 5, 0, 91, WALL + 16, '#c98a2c'); box(BAY, 4, 6, 0, EAVE + 2, WALL + 6, '#d99a34');
  for (let i = 0; i < 4; i++) box(3.4, 74, 3.4, -90 + i * 60, 126, WALL + 6, '#8a5a34');
  yield;
  // tent mast with a spiral, brass rings and a crown
  const mast = 84, striped = (p, u, c) => { const k = (((p[1] / 26 + u[0]) % 1) + 1) % 1; if (k < 0.5) { c[0] = 0.55; c[1] = 0.02; c[2] = 0.05; } else { c[0] = 0.9; c[1] = 0.72; c[2] = 0.45; } };
  H(new CylinderGeometry(3, 3.6, 340, 10, 40), { at: [mast, 170, BACK - 9], col: '#fff', paint: striped }); for (const y of [14, 60, 110, EAVE + 14]) H(new CylinderGeometry(4.6, 4.6, 3, 14), { at: [mast, y, BACK - 9], col: '#f0b340' }); H(new CylinderGeometry(6, 7, 8, 14), { at: [mast, 4, BACK - 9], col: '#fff', metal: 2 });
  // the band in its box: big drum, tuba, trumpet, clarinet. A box in the third row
  const bx = -22, by = 26, bz = BACK - 48; box(82, 20, 26, bx, by - 8, bz, '#fff', { metal: 2 }); box(84, 1.8, 28, bx, by + 2.4, bz, '#e8a63a'); for (let i = 0; i < 7; i++) H(new SphereGeometry(5, 8, 5), { at: [bx - 36 + i * 12, by - 1, bz + 13], size: [1, 0.8, 0.3], col: '#e8a63a' });
  [-29, -10, 10, 29].forEach((x, i) => {
    const b = 2 + i, X = bx + x, C = (g, at, col, o) => H(g, Object.assign({ at: [X + at[0], by + at[1], bz + at[2]], col, rough: b }, o)); C(new LatheGeometry(V2([[4.6, 2], [4.8, 7], [3.2, 13], [1.6, 14.5]]), 8), [0, 0, 0], '#b01226'); C(new SphereGeometry(3.4, 8, 6), [0, 17.4, 0], '#d39a6b', { glow: 0.05 }); C(new CylinderGeometry(3.3, 3, 3, 8), [0, 20.6, 0], '#7d0f1f'); C(new CylinderGeometry(3.6, 3.6, 0.7, 8), [0, 19.3, 0.5], '#ffcf62');
    if (i === 0) { C(new CylinderGeometry(9, 9, 5, 16), [0, 8, 9], '#f3e0bb', { turn: [PI / 2, 0, 0] }); C(new CylinderGeometry(9.5, 9.5, 1.2, 16), [0, 8, 11.6], '#e8262f', { turn: [PI / 2, 0, 0] }); C(new CylinderGeometry(7.8, 7.8, 0.4, 16), [0, 8, 12.4], '#fff4d8', { turn: [PI / 2, 0, 0] }); }
    if (i === 1) { C(new CylinderGeometry(6.6, 1.4, 6, 12, 1, true), [5, 19, 4], '#ffc23d', { turn: [0.7, 0, -0.5], glow: 0.2 }); C(new CylinderGeometry(1.6, 1.6, 12, 7), [2.6, 11, 5], '#ffc23d', { glow: 0.15 }); }
    if (i === 2) { C(new CylinderGeometry(3.4, 0.6, 5, 10, 1, true), [9, 16, 5], '#ffc23d', { turn: [0.2, 0, -1.35], glow: 0.2 }); C(new CylinderGeometry(0.6, 0.6, 7, 6), [4, 15.4, 4], '#ffc23d', { turn: [0, 0, -1.35], glow: 0.15 }); }
    if (i === 3) { C(new CylinderGeometry(0.7, 1.3, 12, 6), [0, 11, 6], '#22161c', { turn: [-0.6, 0, 0] }); C(new CylinderGeometry(2.1, 1.2, 2, 8), [0, 6, 9.4], '#ffcf62', { turn: [-0.6, 0, 0] }); }
  });
  yield;
  // roof cloth, hanging between its seams, and the scalloped edge
  const roof = (u, v) => { const x = (u - 0.5) * BAY, k = Math.abs(Math.sin(u * PI * 12)), y = EAVE + 262 * Math.pow(v, 0.92) - 34 * Math.sin(v * PI) + (1 - k) * 3 - k * 5 * Math.sin(v * PI); return [x, y, WALL + 8 + v * 250]; };
  const edge = (u, v) => { const x = (u - 0.5) * BAY, k = Math.abs(Math.sin(u * PI * 12)); return [x, EAVE + 3 - v * (7 + 10 * Math.pow(k, 0.6)), WALL + 10 + Math.sin(u * PI * 24) * 0.8 * v]; };
  S.push(sheet(48, 7, roof, { col: '#fff', metal: 1, rough: 0, flip: true }), sheet(72, 1, edge, { col: '#fff', metal: 1, rough: 0 }));
  yield;
  // people: turned wooden figures with two arms, one form
  let k = 5; const r = () => { k = (k * 16807) % 2147483647; return k / 2147483647; };
  const arm = s => hard(new CylinderGeometry(0.9, 1.05, 6.4, 4, 1, true), { at: [0, 3.2, 0], col: '#fff', metal: 4, rough: s });
  const doll = [hard(new LatheGeometry(V2([[2.9, 0], [3.1, 3], [1, 7.4]]), 5), { col: '#fff', rough: 0 }), hard(new SphereGeometry(2.5, 6, 3), { at: [0, 9, 0], col: '#d39a6b', metal: 1, rough: 0 }), hard(new SphereGeometry(2.6, 5, 2, 0, PI * 2, 0, PI * 0.5), { at: [0, 9.5, -0.25], col: '#fff', metal: 2, rough: 0 }), arm(1), arm(-1)];
  const seats = [], tint = ['#b8392f', '#2f6f86', '#d8a13a', '#6b3f86', '#3d7d54', '#c86a2c', '#e6d3b0', '#3b4a8c', '#a53a63'];
  for (let y = 0; y < 7; y++) for (let x = 0; x < 21; x++) { const X = -114 + x * 11.4 + (y % 2) * 5.7 + (r() - 0.5) * 3; if (r() < 0.1 || (y < 4 && y > 0 && Math.abs(X - bx) < 45)) continue; seats.push([X, 13 + y * 11, BACK - 15 - y * 19 + r() * 2, 0.92 + r() * 0.32, tint[Math.floor(r() * tint.length)], r()]); }
  const crowd = inst(doll, seats.length * BAYS, folk, (i, q) => { const s = seats[i % seats.length], b = Math.floor(i / seats.length); q.makeRotationY((s[5] - 0.5) * 0.6).scale(new Vector3(s[3], s[3] * (0.9 + s[5] * 0.25), s[3])); q.setPosition(s[0] + b * BAY, s[1], s[2]); });
  const c = new Color(); for (let i = 0; i < seats.length * BAYS; i++) crowd.setColorAt(i, c.set(seats[i % seats.length][4]).multiplyScalar(0.8 + seats[i % seats.length][5] * 0.5)); loop.add(crowd);
  yield;
  // strings of bulbs and little flags between the masts
  const bulbs = [], hang = (a, b, sag, n, size, flags) => { const f = t => new Vector3(...a).lerp(new Vector3(...b), t).add(new Vector3(0, -sag * 4 * t * (1 - t), 0)), pts = []; for (let i = 0; i <= 12; i++) pts.push(f(i / 12)); H(new TubeGeometry(new CatmullRomCurve3(pts), 24, 0.35, 4), { col: '#20131d' });
    for (let i = 0; i < n; i++) { const p = f((i + 0.5) / n); if (flags) { const w = BAY / n * 0.42, C = new Color(['#d3182a', '#ffc23d', '#2f6fe0', '#fff1d6'][i % 4]); S.push({ pos: [p.x - w, p.y, p.z, p.x + w, p.y, p.z, p.x + 0.8, p.y - w * 2.3, p.z + 1.5], nor: [0, 0, 1, 0, 0, 1, 0, 0, 1], col: [0, 1, 2].flatMap(() => [C.r, C.g, C.b]), aux: [0, 0, 0.03, 0, 0, 0.03, 0, 0, 0.03], idx: [0, 2, 1] }); } else bulbs.push([p.x, p.y - 2.4, p.z, size]); } };
  hang([mast - BAY, 176, BACK - 8], [mast, 176, BACK - 8], 30, 13, 5.2); hang([mast - BAY, 236, BACK - 6], [mast, 236, BACK - 6], 26, 17, 0, true);
  for (let i = 0; i < 20; i++) bulbs.push([(i + 0.5) / 20 * BAY - BAY / 2, EAVE + 4, WALL + 12, 4.4]); for (let i = 0; i < 5; i++) bulbs.push([mast, 30 + i * 30, BACK - 5, 2.6]);
  // people take pictures when something succeeds: a negative size means a flash. It is soft from its middle to its rim, in a small hard disc the wide steps of the blur would show
  for (let i = 0; i < 9; i++) { const s = seats[Math.floor(r() * seats.length)]; bulbs.push([s[0] + 2, s[1] + 7, s[2] + 4, -3.6]); }
  loop.add(inst(S, BAYS, mat, bay)); yield;
  const bq = new InstancedBufferGeometry(), nB = bulbs.length * BAYS, ba = new Float32Array(nB * 4); bq.setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); bq.setIndex([0, 1, 2, 0, 2, 3]); for (let i = 0; i < nB; i++) { const b = bulbs[i % bulbs.length]; ba.set([b[0] + Math.floor(i / bulbs.length) * BAY, b[1], b[2], b[3]], i * 4); } bq.setAttribute('place', new InstancedBufferAttribute(ba, 4)); bq.instanceCount = nB;
  const bm = new ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: 'attribute vec4 place; varying vec2 q; varying float f; varying float w; uniform float time; uniform float flash; uniform vec3 at; void main() { q = position.xy; w = step(place.w, 0.); f = .82 + .18 * sin(time * 2.3 + place.x * 1.7); if (w > .5) { float a = fract(time * .8 + fract(place.x * .137 + place.y * .311)); f = smoothstep(.0, .02, a) * smoothstep(.12, .05, a) * step(.02, flash) * 1.7; } vec4 c = modelViewMatrix * vec4(place.xyz, 1.); c.xy += q * abs(place.w) * 1.5 * at.z * step(.01, f); c.z += 2.; gl_Position = projectionMatrix * c; }', fragmentShader: 'varying vec2 q; varying float f; varying float w; uniform vec3 bulbs; void main() { float r = length(q); float a = smoothstep(.46, .36, r) * (1. + .5 * smoothstep(.2, .4, r)) + .26 * pow(max(0., 1. - r), 2.); if (w > .5) { a = max(0., 1. - r * r); a *= a; } gl_FragColor = vec4(mix(bulbs * 1.35, vec3(1.3, 1.22, 1.36), w) * a * f, 1.); }' });
  const lamps = new Mesh(bq, bm); lamps.frustumCulled = false; lamps.renderOrder = 3; loop.add(lamps); trash.push(bq, bm);

  // beams of light from the roof, with drifting smoke in them: three cones, one form
  const cones = [[-70, 330, -70, 0.30, 0.1], [95, 330, -90, -0.26, 0.06], [215, 340, -80, -0.42, 0.1]].map(b => hard(new CylinderGeometry(3, 30, 330, 20, 1, true).translate(0, -165, 0), { at: [b[0], b[1], b[2]], turn: [b[4], 0, b[3]] })), cone = join(cones);
  const beamMat = new ShaderMaterial({ uniforms: { time, noise: { value: T.noise }, beam: U.beam }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, vertexShader: 'varying vec2 u; varying vec3 n; varying vec3 p; void main() { u = uv; n = normalize(normalMatrix * normal); vec4 c = modelViewMatrix * vec4(position, 1.); p = c.xyz; gl_Position = projectionMatrix * c; }', fragmentShader: 'varying vec2 u; varying vec3 n; varying vec3 p; uniform float time; uniform vec3 beam; uniform sampler2D noise; void main() { float e = abs(dot(normalize(n), normalize(p))); float s = texture2D(noise, vec2(u.x * 2. + time * .01, u.y * .8 - time * .02)).r; gl_FragColor = vec4(beam * pow(e, 2.6) * u.y * u.y * smoothstep(1., .72, u.y) * 1.25 * (.40 + .9 * s) * .30, 1.); }' }), beams = new Mesh(cone, beamMat); beams.frustumCulled = false; beams.renderOrder = 4; back.add(beams); trash.push(cone, beamMat);
  yield;

  // ---- the sharp picture ----
  const gg = new PlaneGeometry(1500, 330); gg.rotateX(-PI / 2); const TILE = 96, gu = gg.attributes.uv, gp = gg.attributes.position; for (let i = 0; i < gu.count; i++) gu.setXY(i, gp.getX(i) / TILE, gp.getZ(i) / TILE);
  const gm = new MeshLambertMaterial({ map: T.sawdust, bumpMap: T.sawdust, bumpScale: 5 }); const GU = { shade: { value: new Color(0.70, 0.68, 0.70) }, soft: { value: 0 } };
  gm.onBeforeCompile = s => { s.uniforms.noise = { value: T.noise }; s.uniforms.at = U.at; s.uniforms.shade = GU.shade; s.uniforms.soft = GU.soft;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = (modelMatrix * vec4(position, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vG; uniform sampler2D noise; uniform vec3 at; uniform vec3 shade; uniform float soft;')
      .replace('#include <map_fragment>', `float gz = vG.z / at.z, blur = clamp(abs(gz - 4.) / 34. - .5 + soft, 0., 4.5 + soft); vec3 chips = texture2D(map, vMapUv, blur).rgb; // far and near lose their sharpness
        vec4 big = texture2D(noise, vG.xz * vec2(.0042, .0105)); float track = smoothstep(30., 6., abs(gz + 2.)); diffuseColor.rgb *= chips * (.80 + .30 * big.r) * (1. - .15 * track) * shade * mix(vec3(1.), vec3(.80, .62, .52), smoothstep(-34., -52., gz));`)
      .replace('#include <normal_fragment_maps>', '#ifdef USE_BUMPMAP\n normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd() * smoothstep(1.4, 0., blur), faceDirection );\n#endif'); };
  const ground = new Mesh(gg, gm); ground.receiveShadow = true; ground.frustumCulled = false; front.add(ground); trash.push(gg, gm);

  // soft dark under paws, wheels and bowls
  const sg = new InstancedBufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute([-1, 0, 1, 1, 0, 1, 1, 0, -1, -1, 0, -1], 3)); sg.setIndex([0, 1, 2, 0, 2, 3]); const N = 40, spots = new InstancedBufferAttribute(new Float32Array(N * 3), 3), size = new InstancedBufferAttribute(new Float32Array(N * 3), 3); spots.setUsage(DynamicDrawUsage); size.setUsage(DynamicDrawUsage); sg.setAttribute('place', spots); sg.setAttribute('size', size);
  const sm = new ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: 'attribute vec3 place; attribute vec3 size; varying vec2 q; varying float a; void main() { q = position.xz; a = size.z; gl_Position = projectionMatrix * viewMatrix * vec4(place.x + q.x * size.x, place.y + .12, place.z + q.y * size.y, 1.); }', fragmentShader: 'varying vec2 q; varying float a; void main() { float r = 1. - min(1., length(q)); gl_FragColor = vec4(.03, .012, .02, a * r * r * (3. - 2. * r)); }' });
  const dark = new Mesh(sg, sm); dark.frustumCulled = false; dark.renderOrder = 1; front.add(dark); trash.push(sg, sm); let ns = 0, reach = 130;

  // dust in the light
  const D = 150, dp = new Float32Array(D * 3); for (let i = 0; i < D * 3; i++) dp[i] = r(); const dg = new BufferGeometry(); dg.setAttribute('position', new Float32BufferAttribute(dp, 3));
  const dm = new ShaderMaterial({ uniforms: { time, at: U.at, px: { value: 2 }, tone: U.beam }, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: `uniform float time; uniform vec3 at; uniform float px; varying float a; void main() { vec3 s = position; vec3 p; float h = at.x / at.z; p.x = -90. + mod(s.x * 300. - h * (.9 + .1 * s.z) + time * 3., 300.); p.y = 4. + mod(s.y * 170. + time * (1.5 + 3. * s.x), 170.); p.z = -45. + s.z * 150. + sin(time * .5 + s.x * 40.) * 6.;
      vec4 c = viewMatrix * vec4(p * at.z + vec3(at.xy, 0.), 1.); gl_Position = projectionMatrix * c; float d = length((p.xz - vec2(12., 0.)) / 95.); a = (.25 + .75 * sin(time * .9 + s.y * 50.) * sin(time * .9 + s.y * 50.)) * smoothstep(1.25, .2, d) * smoothstep(175., 90., p.y); gl_PointSize = px * (s.y > .9 ? 5. : 1.6 + 1.6 * s.x) * 330. * at.z / -c.z; }`, fragmentShader: 'varying float a; uniform vec3 tone; void main() { float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(tone * a * smoothstep(1., .1, r) * .42, 1.); }' });
  const dust = new Points(dg, dm); dust.frustumCulled = false; dust.renderOrder = 9; front.add(dust); trash.push(dg, dm);

  // heads in front of us
  const fr = new Mesh(new PlaneGeometry(720, 90), new ShaderMaterial({ uniforms: { map: { value: T.front }, off: { value: 0 }, warm: { value: 0 } }, transparent: true, depthWrite: false, depthTest: false, vertexShader: 'varying vec2 u; uniform float off; void main() { u = vec2(uv.x * 2. + off, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; uniform sampler2D map; uniform float warm; void main() { vec4 c = texture2D(map, u); gl_FragColor = vec4(c.rgb * (.55 + warm), min(1., c.a * 1.02));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }' })); fr.frustumCulled = false; fr.renderOrder = 12; front.add(fr); trash.push(fr.geometry, fr.material);

  // ---- what the audience does. mood follows the events of the stage ----
  const E = { cheer: -9, big: 0, fear: -9, gasp: -9, laugh: -9, wave: -9 }, since = k => time.value - E[k], soft = (v, a, b, c) => v < 0 || v > c ? 0 : v < a ? v / a : v > b ? 1 - (v - b) / (c - b) : 1;
  const event = (name, d) => { const t = time.value; switch (name) {
    case 'act': E.cheer = E.fear = E.gasp = E.laugh = E.wave = -9; break;
    case 'jump': case 'land': case 'catch': if (since('fear') > 0.25) E.fear = -9; break;
    case 'danger': if (since('cheer') > 0.5) E.fear = t; break;
    case 'perfect': E.cheer = t; E.big = 0.8; if (d.chain === 3 || (d.chain > 3 && d.chain % 4 === 0)) E.wave = t; break;
    case 'bag': case 'near': case 'trick': E.cheer = t; E.big = 0.65; break;
    case 'record': case 'life': E.cheer = t; E.big = 1.5; break;
    case 'finish': E.cheer = t; E.big = 9; break;
    case 'fall': E.cheer = E.fear = E.wave = -9; E.gasp = t; E.laugh = t + 0.32; break; } };

  let calm = false; const api = {
    back, front, U, far: FU, ground: GU, loop, beams, dust, crowd, frontRow: fr, E, event,
    /* what an act may ask for: {front: false} no heads before us, {beams: false}, {dust: false} */
    set(o) { fr.userData.off = o && o.front === false; beams.visible = !(o && o.beams === false); dust.visible = !(o && o.dust === false); GU.soft.value = o && o.soft || 0; }, // soft: 0..3, the sawdust is far below and out of focus
    begin() { ns = 0; }, // a soft dark patch: middle, half width, half depth, how dark 0..1, height of the floor there
    spot(x, z, w, d, a, y) { if (ns < N && a > 0.01) { spots.setXYZ(ns, x, y === undefined ? M.floor : y, z); size.setXYZ(ns++, w, d, a); } },
    end() { sg.instanceCount = ns; dark.visible = ns > 0; spots.needsUpdate = size.needsUpdate = true; },
    glow(i, n) { const q = i ? U.fire2.value : U.fire.value; if (n) q.set((n[0] - M.hero) / M.S, (n[1] + 10 - M.floor) / M.S, 0, i ? 0.24 * n[3] : 0.3 * n[3]); else q.w = 0; },
    follow(v) { // everything repeats after one bay
      const s = M.S, f = M.floor, cam = M.eyeX, k = (M.D + 214 * s) / M.D / s, west = (cam - M.left) * k + 12, east = (M.right - cam) * k + 12; calm = v.calm; U.at.value.set(M.hero, f, s);
      back.scale.setScalar(s); back.position.set(cam, f, 0); const x = cam / s, first = Math.floor((x - west + BAY / 2) / BAY); bays = Math.min(BAYS, Math.floor((x + east + BAY / 2) / BAY) - first + 1); for (const [m, k] of many) m.count = k * bays; bq.instanceCount = bulbs.length * bays;
      loop.position.x = first * BAY - x; FU.off.value = x * 0.00012 + 0.02; ground.position.set(Math.floor(M.hero / TILE) * TILE, f, 65 * s); ground.scale.set(1, 1, 1); beams.position.x = M.hero / s - x; dm.uniforms.px.value = M.px * 0.36 * s * 1.6;
      const up = Math.max(soft(since('cheer'), 0.12, E.big * 0.8, E.big * 1.25), 0), shy = Math.max(soft(since('fear'), 0.1, 0.55, 0.9), soft(since('gasp'), 0.05, 0.25, 0.45)), lol = soft(since('laugh'), 0.1, 0.9, 1.3), w = since('wave');
      U.mood.value.set(calm ? up * 0.4 : up, shy, lol, w > 0 && w < 2.4 && !calm ? w * 260 - 60 - loop.position.x + (M.left - cam) / s * 1.3 : -999); U.flash.value = calm ? 0 : up;
    },
    heads(warm) { // always at the lower edge, their tops stay under the track
      const d = 175 * M.S, q = d / M.D, hi = (M.top - M.bottom) * q, low = (M.bottom - M.eye) * q, floorY = M.eye + (M.floor - M.eye) * M.D / (M.D - 26 * M.S), room = clamp((floorY - M.bottom) / (M.top - M.bottom) * (M.upright ? 0.7 : 0.66), 0.02, 0.3), k = (M.upright ? 0.8 : 0.72) * M.S;
      fr.visible = !fr.userData.off && room * M.H > 13; fr.scale.set(k, k, 1); fr.position.set(M.eyeX + ((M.left + M.right) / 2 - M.eyeX) * q, M.eye + low + room * hi - 29 * k, M.D - d); fr.material.uniforms.off.value = M.x / 360 / M.S; fr.material.uniforms.warm.value = warm || 0;
    },
    free() { for (const t of trash) t.dispose(); }
  };
  return api;
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
