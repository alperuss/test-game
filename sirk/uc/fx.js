/* Everything that is light, smoke or paper: one call draws it all. Small squares, always turned to us, each of a kind:
   0 glow (a wide soft light; ring > 0 = around a hoop), 1 flame, 2 sawdust and smoke, 3 spark, 4 paper (confetti), 5 star, 6 coin.
   The same places feed the lights of the engine: fx.fires. */
import { InstancedBufferGeometry, InstancedBufferAttribute, Float32BufferAttribute, ShaderMaterial, Mesh, Color, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation, DynamicDrawUsage, DoubleSide } from './vendor/three.js';
import { time } from './mat.js';

const CAP = [16, 380, 34, 140, 110, 16, 16], ALL = CAP.reduce((a, b) => a + b, 0), STEP = 12, c = new Color();
export const makeFx = noise => {
  const g = new InstancedBufferGeometry(); g.setAttribute('position', new Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = ['place', 'shape', 'tint'].map(n => { const a = new InstancedBufferAttribute(new Float32Array(ALL * 4), 4); a.setUsage(DynamicDrawUsage); g.setAttribute(n, a); return a; }); g.instanceCount = 0;
  const m = new ShaderMaterial({ transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, side: DoubleSide, premultipliedAlpha: true, uniforms: { noise: { value: noise }, time, dust: { value: new Color(0.40, 0.26, 0.14) } }, vertexShader: `
    attribute vec4 place; attribute vec4 shape; attribute vec4 tint; varying vec2 q; varying vec4 k; varying vec4 s; varying vec3 col; uniform float time;
    void main() {
      float kind = tint.w; vec4 c = viewMatrix * vec4(place.xyz, 1.); s = shape; k = vec4(place.w, shape.w, kind, 1.); col = tint.rgb; q = vec2(position.x, position.y * 2. - 1.);
      if (kind > .5 && kind < 1.5) { // flame: stands on its place, bends and breathes
        q = position.xy; vec3 up = normalize((viewMatrix * vec4(shape.z, 1., 0., 0.)).xyz), side = normalize(cross(up, vec3(0., 0., 1.)));
        float puff = .86 + .24 * sin(time * 9. + place.w * 40.) * sin(time * 5.3 + place.w * 17.);
        c.xyz += side * position.x * shape.x + up * (position.y - .1) * shape.y * puff; c.z += 1.5;
      } else if (kind > 2.5 && kind < 3.5) { // spark: its way follows from its number and the time alone
        float a = fract(time * shape.z + place.w), o = place.w * 91.7; k.w = (1. - a) * smoothstep(0., .08, a) * shape.w; vec3 p = place.xyz + vec3(sin(o) * 7. * a + sin(time * 3. + o) * 3. * a + a * 5., a * (26. + 34. * fract(o)), cos(o * 1.7) * 9. * a);
        c = viewMatrix * vec4(p, 1.); c.xy += q * shape.x * (1. - a * .55);
      } else if (kind > 3.5) { float a = shape.z, x = cos(a), y = sin(a); vec2 r = vec2(q.x * shape.x, q.y * shape.y); c.xy += vec2(r.x * x - r.y * y, r.x * y + r.y * x); }
      else c.xy += q * shape.xy;
      gl_Position = projectionMatrix * c;
    }`, fragmentShader: `
    varying vec2 q; varying vec4 k; varying vec4 s; varying vec3 col; uniform sampler2D noise; uniform float time; uniform vec3 dust;
    void main() {
      float kind = k.z; vec4 o = vec4(0.);
      if (kind < .5) { float r = length(q), a; if (s.z > 0.) { vec2 e = vec2(q.x * s.x / (s.z * .36 + 6.), q.y * s.y / s.z); float d = length(e) - 1.; a = exp(-d * d * 7.) * .8 + exp(-d * d * 1.7) * .3; a *= smoothstep(1., .35, r); } else a = pow(max(0., 1. - r), 2.4); o = vec4(col * a * k.y, 0.); }
      else if (kind < 1.5) {
        float y = q.y, h = k.x; vec4 a = textureLod(noise, vec2(q.x * .16 + h * 3.7, y * .30 - time * .62 + h * 1.9), 0.), b = textureLod(noise, vec2(q.x * .34 + h * 7.1, y * .62 - time * 1.25 + h * 5.3), 0.);
        float n = a.r * .62 + b.g * .38 - .5, x = q.x + n * 1.5 * y + (a.a - .5) * .9 * y * y, wide = .82 * sqrt(max(0., 1. - y)) * (.40 + .60 * smoothstep(0., .25, y)) + .02, body = 1. - abs(x) / wide, cut = body - y * .26 - (b.r - .32) * 1.05 * y, d = smoothstep(.0, .62, cut) * smoothstep(0., .12, y);
        if (d < .004) discard; float heat = clamp(cut * 1.15 + .34 - y * .62 + n * .7, 0., 1.3); // light only, nearly no cover: fire is seen through
        vec3 f = mix(vec3(.30, .018, .002), vec3(.78, .125, .008), smoothstep(.0, .42, heat)); f = mix(f, vec3(.96, .33, .028), smoothstep(.36, .74, heat)); f = mix(f, vec3(1.02, .56, .13), smoothstep(.74, 1.1, heat));
        o = vec4(f * d * k.y, d * .34 * min(1., k.y));
      } else if (kind < 2.5) { float t = textureLod(noise, q * .22 + k.x * 7., 0.).r, a = smoothstep(1., .1, length(q) + (t - .5) * .7) * k.y; o = vec4(col * dust * 2.5 * (.55 + .5 * t + q.y * .15) * a, a); }
      else if (kind < 3.5) { float a = smoothstep(1., .2, length(q)) * k.w; o = vec4(vec3(4., 1.5, .35) * a, 0.); }
      else if (kind < 4.5) o = vec4(col * (.55 + .5 * abs(s.w)) , 1.);
      else if (kind < 5.5) { float a = atan(q.y, q.x), r = length(q), e = .58 + .30 * cos(a * 5. - 1.57); float d = smoothstep(e, e - .16, r); if (d < .01) discard; o = vec4(col * (.75 + .5 * smoothstep(.6, 0., r)) * d * k.y, d * k.y); }
      else { float r = length(q); if (r > 1.) discard; float ring = smoothstep(.72, .78, r), l = .55 + .45 * q.y * .7 + .3 * smoothstep(.3, .0, abs(q.x + q.y * .5 - .2)); o = vec4(vec3(1., .60, .10) * (l + ring * .25), 1.); }
      gl_FragColor = o;
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const mesh = new Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 6;
  const store = CAP.map(n => new Float32Array(n * STEP)), count = CAP.map(() => 0), fires = []; let nf = 0;
  const put = (kind, x, y, z, w, sx, sy, sz, sw, r, gg, b) => { const i = count[kind]; if (i >= CAP[kind]) return; count[kind]++; const a = store[kind], p = i * STEP; a[p] = x; a[p + 1] = y; a[p + 2] = z; a[p + 3] = w; a[p + 4] = sx; a[p + 5] = sy; a[p + 6] = sz; a[p + 7] = sw; a[p + 8] = r; a[p + 9] = gg; a[p + 10] = b; a[p + 11] = kind; };
  // confetti and coins live a little: no rule asks for them
  const bits = Array.from({ length: 110 }, () => ({ t: 1, life: 0 })); let nb = 0; const PAPER = ['#e8262f', '#ffc22e', '#2f74ff', '#ff6fae', '#2fb36a', '#fff3da'].map(h => new Color(h));
  const wob = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  const api = {
    mesh, fires, begin() { count.fill(0); nf = 0; for (const f of pool) f[3] = 0; },
    glow(x, y, z, wide, high, ring, power, r, gg, b) { put(0, x, y, z, 0, wide, high, ring, power, r === undefined ? 1 : r, gg === undefined ? 0.34 : gg, b === undefined ? 0.07 : b); },
    flame(x, y, z, seed, wide, high, lean, power) { put(1, x, y, z, seed, wide, high, lean, power, 1, 1, 1); },
    // soft clouds: sawdust (grey 1) or smoke (grey dark: 0.2, 0.2, 0.25)
    puff(x, y, z, seed, size, power, r, gg, b) { if (power > 0.01) put(2, x, y, z, seed, size, size * 0.8, 0, power, r === undefined ? 1 : r, gg === undefined ? 1 : gg, b === undefined ? 1 : b); },
    spark(x, y, z, seed, size, speed, power) { put(3, x, y, z, seed, size, 0, speed, power, 1, 1, 1); },
    star(x, y, z, size, turn, power, r, gg, b) { put(5, x, y, z, 0, size, size, turn, power, r === undefined ? 1 : r, gg === undefined ? 0.62 : gg, b === undefined ? 0.12 : b); },
    coin(x, y, z, size, turn) { put(6, x, y, z, 0, size * Math.max(0.12, Math.abs(Math.cos(turn))), size, 0, 1, 1, 1, 1); },
    // tells the engine and the hall where it burns: middle, radius of a hoop or 0, power
    fire(x, y, radius, power) { const f = pool[nf] || (pool[nf] = [0, 0, 0, 0]); f[0] = x; f[1] = y; f[2] = radius; f[3] = power; fires[nf++] = f; },
    end() { fires.length = nf; let n = 0; const a = A[0].array, b = A[1].array, d = A[2].array; for (let k = 0; k < CAP.length; k++) { const s = store[k]; for (let i = 0, p = 0; i < count[k]; i++, n++, p += STEP) { const q = n * 4; for (let j = 0; j < 4; j++) { a[q + j] = s[p + j]; b[q + j] = s[p + 4 + j]; d[q + j] = s[p + 8 + j]; } } } g.instanceCount = n; mesh.visible = n > 0; for (const q of A) { q.clearUpdateRanges(); q.addUpdateRange(0, n * 4); q.needsUpdate = true; } },
    /* a burning hoop; cy height of the middle, R radius, power 0..1, slant as the hoop is turned. bare: how high above its lowest point nothing burns
       (0..1 of the radius): what one jumps over must be seen as it is */
    hoop(x, cy, R, seed, power, drift, slant, bare) {
      const N = Math.round(R * 1.15), big = 0.6 + R / 100, sx = -Math.sin(slant || 0), sz = Math.cos(slant || 0), low0 = -1 + (bare || 0);
      for (let i = 0; i < N; i++) {
        const a = i / N * Math.PI * 2 + seed, s = Math.sin(a), c = Math.cos(a), r = ((i * 7.13 + seed * 31) % 1 + 1) % 1, top = Math.max(0, s), low = Math.max(0, -s); if (s < low0) continue; const k = bare ? Math.min(1, (s - low0) * 3 + 0.12) : 1;
        api.flame(x + (r - 0.5) * 2 + sx * c * (R + 0.6), cy + s * (R + 0.6) - 1, sz * c * (R + 0.6), r + i * 0.137, (4.9 + r * 2.4 + top * 1.8) * big, (13.5 + r * 6) * (1 + top * 0.62 - low * 0.3) * k * big, 0.1 + drift, power * (0.58 + 0.42 * Math.abs(s)));
      }
      api.glow(x, cy + 3, 0, R * 1.6, R * 1.8, R, 0.10 * power); api.glow(x, cy + R + 4, 0, 40, 34, 0, 0.16 * power);
      for (let i = 0; i < 22; i++) { const a = i * 2.39996 + seed, r = (i * 0.618 + seed) % 1; api.spark(x + sx * Math.cos(a) * R, cy + Math.sin(a) * R, sz * Math.cos(a) * R, r, 0.42 + r * 0.45, 0.55 + 0.4 * r, power); }
      api.fire(x, cy, R, power);
    },
    // a small fire in a bowl: wide = half its width, high = how high its tips may go
    bowl(x, y, seed, power, wide, high) {
      const w = wide || 4.6, h = high || 17; for (let i = 0; i < 9; i++) { const a = i * 2.39996, r = i ? w * Math.sqrt(i / 9) : 0, q = (i * 0.618 + seed) % 1; api.flame(x + Math.cos(a) * r, y - 0.5, Math.sin(a) * r + 3, q + i * 0.31, w * 0.9 + q * 1.2, h * (0.9 - 0.26 * r / w + q * 0.18), 0.05, power); }
      api.glow(x, y + 6, 3, 32, 30, 0, 0.22 * power); for (let i = 0; i < 7; i++) { const r = (i * 0.618 + seed) % 1; api.spark(x + (r - 0.5) * 7, y + 2, (r - 0.5) * 6 + 3, r, 0.4 + r * 0.3, 0.6 + 0.3 * r, power); } api.fire(x, y + 8, 0, 0.55 * power);
    },
    // throws paper or coins: n of them around a place, up: how fast upwards
    throw(kind, n, x, y, wide, up, vx) { for (let i = 0; i < n; i++) { const b = bits[nb++ % bits.length], s = nb * 1.37; b.kind = kind; b.t = 0; b.life = kind === 'coin' ? 0.8 : 2.6; b.x = x + (wob(s) - 0.5) * wide; b.y = y + wob(s + 1) * (kind === 'coin' ? 4 : 40); b.z = (wob(s + 2) - 0.4) * 34; b.vx = (vx || 0) + (wob(s + 3) - 0.5) * (kind === 'coin' ? 70 : 40); b.vy = up * (0.6 + wob(s + 4) * 0.6); b.s = s; b.c = PAPER[nb % PAPER.length]; } },
    // short-lived ones: 'dust' under paws and wheels, 'star' for praise. Colours as [r, g, b] or none
    burst(kind, n, x, y, z, wide, speed, vx, tint) { for (let i = 0; i < n; i++) { const b = bits[nb++ % bits.length], s = nb * 1.37, a = i / n * 6.283 + wob(s); b.kind = kind; b.t = -wob(s + 5) * 0.03; b.s = s; b.k = tint || null; b.x = x + (wob(s) - 0.5) * wide; b.z = z + (wob(s + 2) - 0.5) * 16; b.y = y; if (kind === 'dust') { b.life = 0.42 + wob(s + 3) * 0.25; b.vx = (vx || 0) + (wob(s + 1) - 0.6) * speed; b.vy = 7 + wob(s + 4) * 12; } else { b.life = 0.5 + wob(s + 3) * 0.2; b.vx = (vx || 0) + Math.cos(a) * speed * (0.6 + wob(s + 1) * 0.7); b.vy = Math.sin(a) * speed * (0.6 + wob(s + 1) * 0.7); } } },
    live(dt, floor) { for (const b of bits) { if (b.t >= b.life) continue; b.t += dt; const paper = b.kind === 'paper';
      if (b.kind === 'dust') { const q = Math.max(0, b.t / b.life); b.x += b.vx * dt; b.vx *= 1 - 3 * dt; b.y += b.vy * dt; api.puff(b.x, b.y + 2, b.z, b.s % 1, 4 + 7 * q, 0.3 * (1 - q) * Math.min(1, q * 8), b.k ? b.k[0] : 0.52, b.k ? b.k[1] : 0.5, b.k ? b.k[2] : 0.46) /* brighter it looks like fire */; continue; }
      if (b.kind === 'star') { const q = Math.max(0, b.t / b.life); b.x += b.vx * dt; b.vx *= 1 - 2.4 * dt; b.vy -= 90 * dt; b.y += b.vy * dt; api.star(b.x, b.y, b.z + 12, 2.6 * (1 - q * 0.6), b.s + q * 3, 1 - q * q, b.k ? b.k[0] : undefined, b.k ? b.k[1] : undefined, b.k ? b.k[2] : undefined); continue; } b.vy -= (paper ? 34 : 300) * dt; if (paper) { b.vy = Math.max(b.vy, -26 - (b.s % 1) * 14); b.vx *= 1 - 0.8 * dt; } b.x += b.vx * dt; b.y += b.vy * dt; if (b.y < floor + 0.6) { b.y = floor + 0.6; b.vy = paper ? 0 : -b.vy * 0.4; b.vx *= 0.8; }
      if (paper) { const f = b.t * 7 + b.s, q = Math.cos(f), k = Math.min(1, (b.life - b.t) * 3); put(4, b.x + Math.sin(b.t * 3 + b.s) * 3, b.y, b.z, 0, 1.15 * k, Math.max(0.15, Math.abs(q)) * 0.85 * k, Math.sin(b.t * 2 + b.s) * 1.2, q, b.c.r, b.c.g, b.c.b); } else api.coin(b.x, b.y, b.z, 2.2, b.t * 11 + b.s); } },
    clear() { for (const b of bits) b.t = b.life = 0; },
    free() { g.dispose(); m.dispose(); }
  };
  const pool = []; return api;
};
