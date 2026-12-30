/* Engine: renderer, camera, light and the order of the pictures. Knows nothing about acts.
   World: x and y are the units of the rules (1 = one pixel of the pixel picture, y = 0 the ground of the act), z = 0 is the
   track, towards us is +z. The camera looks level and exactly from the side, its picture plane is parallel to the track and only
   shifted: so everything at z = 0 is exactly as large and exactly there where the pixel picture has it, whatever the screen.
   It follows view.x and nothing else: no zoom, no height, no field of view. */
import { WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, Mesh, PlaneGeometry, BoxGeometry, ShaderMaterial, MeshBasicMaterial, WebGLRenderTarget, PMREMGenerator, SpotLight, DirectionalLight, PointLight, HemisphereLight, Vector2, Color, HalfFloatType, LinearFilter, SRGBColorSpace, ACESFilmicToneMapping, PCFShadowMap, BackSide } from './vendor/three.js';
import { time } from './mat.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export const makeEngine = (canvas, o) => {
  o = Object.assign({ most: 2, shadow: 1024 }, o);
  const R = new WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: !!o.keep, powerPreference: 'high-performance', stencil: false });
  R.outputColorSpace = SRGBColorSpace; R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap; R.autoClear = false; R.info.autoReset = false;
  const scene = new Scene(), behind = new Scene(), cam = new PerspectiveCamera(40, 1, 40, 1500); cam.matrixAutoUpdate = true;

  // what brass and varnish see: a dark tent with a row of warm lamps and a cold opening
  let env = null; const mirror = () => {
    if (env) env.dispose(); const room = new Scene(), panel = (w, h, d, x, y, z, c, k) => { const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: w > 50 ? BackSide : 2 })); m.position.set(x, y, z); room.add(m); };
    panel(100, 60, 100, 0, 10, 0, '#241a2c', 0.5); panel(100.5, 0.5, 99, 0, -15, 0, '#7a4a22', 0.55); panel(16, 1, 10, 12, 36, 22, '#ffca86', 22); panel(1, 12, 26, -46, 14, 10, '#6f8fd0', 2.6); panel(26, 5, 1, -12, 22, 46, '#ffb469', 7); for (let i = 0; i < 7; i++) panel(1.6, 1.6, 1.6, -36 + i * 12, 20, -44, '#ffbe6a', 34);
    const pm = new PMREMGenerator(R); env = pm.fromScene(room, 0.03, 0.1, 200); pm.dispose(); room.traverse(m => { if (m.geometry) { m.geometry.dispose(); m.material.dispose(); } }); scene.environment = env.texture; scene.environmentIntensity = 0.36;
  }; mirror();

  // light: one strong warm lamp that follows the hero, a cold edge from behind, two for fire
  const key = new SpotLight('#ffd49a', 6.2, 0, 0.36, 0.9, 0); key.castShadow = true; key.shadow.mapSize.set(o.shadow, o.shadow); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.6; key.shadow.radius = 2.6; scene.add(key, key.target);
  const rim = new DirectionalLight('#86a2ff', 3), sky = new HemisphereLight('#46508c', '#6a3a1c', 0.42), f1 = new PointLight('#ff7a22', 0, 0, 1.25), f2 = new PointLight('#ff8a30', 0, 0, 1.25); scene.add(rim, rim.target, sky, f1, f2);

  // the soft picture behind: painted at a third of the size, blurred twice, laid under the sharp one
  const RT = more => new WebGLRenderTarget(4, 4, Object.assign({ type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false }, more)), rt = RT({ depthBuffer: true, samples: 4 }), rb = RT();
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), sheet = new Mesh(new PlaneGeometry(2, 2)); sheet.frustumCulled = false; const VS = 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 1., 1.); }';
  const soften = new ShaderMaterial({ uniforms: { map: { value: null }, d: { value: new Vector2() } }, vertexShader: VS, fragmentShader: 'varying vec2 u; uniform sampler2D map; uniform vec2 d; void main() { vec3 c = texture2D(map, u).rgb * .204; c += (texture2D(map, u + d * 1.407).rgb + texture2D(map, u - d * 1.407).rgb) * .304; c += (texture2D(map, u + d * 3.294).rgb + texture2D(map, u - d * 3.294).rgb) * .094; gl_FragColor = vec4(c, 1.); }', depthTest: false, depthWrite: false });
  const lay = new ShaderMaterial({ uniforms: { map: { value: rt.texture } }, vertexShader: VS, fragmentShader: 'varying vec2 u; uniform sampler2D map; void main() { vec2 q = u - vec2(.5, .46); float v = 1. - .62 * smoothstep(.12, .62, dot(q, q) * 1.9); gl_FragColor = vec4(texture2D(map, u).rgb * v, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', depthTest: false, depthWrite: false });
  /* the curtain: two halves of velvet over everything, v.curtain 1 = shut. Drawn last, straight onto the screen */
  const drape = new ShaderMaterial({ uniforms: { shut: { value: 1 }, wide: { value: 160 }, high: { value: 340 }, cloth: { value: new Color('#7d0f1f') }, time }, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `
    varying vec2 u; uniform float shut; uniform float wide; uniform float high; uniform float time; uniform vec3 cloth;
    // velvet: dark where it looks at us, a bright rim where it turns away. a: way along the cloth, lean: how far a fold wanders on its way down
    vec3 fold(float a, float lean, float n) {
      float w = 6.283 * (a / 17. + .34 * sin(a * .047 + 1.) + .13 * sin(a * .121) + lean), deep = .78 + .22 * sin(a * .083 + 2.), f = sin(w) + .16 * sin(w * 2. + a * .09), s = cos(w) * 1.5 * deep, l = inversesqrt(1. + s * s);
      float key = max(0., (.5 * s + .8) * l * .95), pit = smoothstep(-1.15, .75, f), rim = 1. - l; rim *= rim;
      return cloth * (.06 + pit * (.16 + .66 * key * key) + .05 * n) + mix(cloth, vec3(1., .62, .42), .3) * pit * rim * (s > 0. ? 1.25 : .5);
    }
    void main() {
      float x = u.x * wide, y = u.y * high, side = abs(u.x - .5) * 2., edge = 1. - shut, n = fract(sin(dot(floor(gl_FragCoord.xy * .5), vec2(12.99, 78.23))) * 437.5) - .5, k = side - edge - .012 * sin(u.y * 5. + time * .8) * (1. - shut);          // 0 at the inner edge
      float fall = y - high + 13. + 5. * abs(sin(x * .1257)) - (1. - shut) * 44.; vec3 c;                                                     // the valance above goes up while the halves go aside
      if (fall > 0.) { float a = abs(fract(x * .04) - .5); c = fold(x * 1.3 + sin(y * .1) * 1.5, .02 * fall, n) * (.9 + .5 * smoothstep(12., 0., fall)); if (fall < 2.8) c = vec3(.95, .55, .13) * (.3 + .6 * smoothstep(0., 1.6, fall) * (.62 + .38 * sin(x * 4.4))); else if (fall < 3.5) c = vec3(.5, .24, .05); c *= .8 + .2 * a; }
      else {
        if (k < 0.) discard; float pull = max(.06, shut), a = k / pull * .5 * wide, edgeK = k * .5 * wide; c = fold(a + (u.x < .5 ? 0. : 41.), (.05 + .1 * (1. - shut)) * sin(u.y * 2.7 + a * .02) + .012 * sin(u.y * 9. + a * .3), n);
        c *= .5 + .9 * smoothstep(-.05, .8, 1. - abs(u.y - .62) * 1.25) - .2 * side; c *= .45 + .55 * smoothstep(0., 16., -fall);              // a lamp on the name, the shade of the valance
        float hem = y - 3. - 1.2 * sin(a * .37); if (hem < 6.) c = vec3(.95, .55, .13) * (hem > 4.4 ? .55 : .16 + .3 * smoothstep(-3., 4., hem) * (.6 + .4 * sin(a * 4.)));
        if (edgeK < 2.6) c = vec3(.95, .55, .13) * (.28 + .55 * smoothstep(2.6, .9, edgeK) * (.6 + .4 * sin(y * 5.))) * (.45 + .55 * smoothstep(0., .7, u.y)); if (edgeK < .55) c *= .5; }
      gl_FragColor = vec4(c, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }), cloth = new Mesh(sheet.geometry, drape); cloth.frustumCulled = false;

  let W = 1, H = 1, sharp = Math.min(self.devicePixelRatio || 1, o.most), made = '';
  const M = { S: 1, D: 330, floor: 0, left: 0, right: 100, top: 100, bottom: 0, x: 0, W: 100, H: 100, upright: true, px: 2 }; // measures of this picture, for everybody
  const size = (w, h) => { const id = w + 'x' + h + 'x' + sharp; if (id === made) return false; made = id; W = w; H = h; R.setPixelRatio(sharp); R.setSize(w, h, false); const k = Math.min(1, 560 / Math.max(w, h)); rt.setSize(Math.round(w * k), Math.round(h * k)); rb.setSize(rt.width, rt.height); return true; };
  /* A phone that cannot keep up gets fewer points on the screen, and never more again. It is judged by time, every 0.7 s, not by pictures: else the slowest
     phone would wait longest. Over 40 ms a picture: at once the fewest. Where fewer points do not help (a phone that saves power shows 30 pictures a second,
     whatever we do) it stops. If even the fewest take more than 45 ms twice running, api.slow is set: js/picture.js then takes the pixels from the next act on. */
  let sum = 0, seen = 0, worst = 0, before = 0, idle = false, skip = 0, bad = 0, slow = false; const ease = dt => {
    if (dt <= 0 || dt > 1 || slow) return; if (skip > 0) { skip--; return; } sum += dt; seen++; if (dt > worst) worst = dt; if (sum < 0.7 || seen < 5) return;
    const a = (sum - worst) / (seen - 1); /* one hitch does not count */ sum = seen = worst = 0; if (a <= 0.0215) { before = bad = 0; return; }
    if (sharp <= 1) { if (a <= 0.045) bad = 0; else if (++bad > 1) slow = true; return; } if (a > 0.04) { sharp = 1; before = 0; skip = 3; return; } if (idle) return; if (before && a > before * 0.94) { idle = true; return; } before = a; sharp = Math.max(1, sharp - 0.25); skip = 3; };
  const again = () => { sum = seen = worst = bad = 0; skip = 12; }; // an act begins: its first pictures say nothing

  /* The camera of this picture. unit: css pixels of one unit. The left edge of the screen is view.hero units before view.x. */
  const aim = v => {
    const Wu = W / v.unit, Hu = H / v.unit, S = M.S = v.upright ? clamp(Math.min(Wu / 150, Hu / 290), 0.9, 1.5) : clamp(Hu / 142, 0.9, 1.5), D = M.D = 330 * S;
    M.W = Wu; M.H = Hu; M.upright = v.upright; M.floor = v.ground - v.sky; M.px = R.getPixelRatio() * v.unit; M.x = v.x; M.hero = v.x + (v.lean || 0);
    M.left = v.x - v.hero - 0.5 - (v.shake || 0); M.right = M.left + Wu; M.top = v.ground + 1; M.bottom = M.top - Hu;
    const cx = v.x + 24 * S, cy = M.eye = M.floor + (v.upright ? 74 : 62) * S, n = cam.near = 60, f = cam.far = 960 * S + 100, q = n / D; M.eyeX = cx;
    cam.position.set(cx, cy, D); cam.rotation.set(0, 0, 0); cam.updateMatrixWorld(); cam.projectionMatrix.makePerspective((M.left - cx) * q, (M.right - cx) * q, (M.top - cy) * q, (M.bottom - cy) * q, n, f); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    drape.uniforms.wide.value = Wu;
    // lights go with him
    const x = M.hero, y = M.floor + (v.lamp || 0); key.position.set(x + 62 * S, y + 235 * S, 168 * S); key.target.position.set(x + 16 * S, y + 12, 0); key.target.updateMatrixWorld(); key.shadow.camera.near = 120 * S; key.shadow.camera.far = 460 * S; rim.position.set(x - 70, y + 62, -120); rim.target.position.set(x, y + 20, 0); rim.target.updateMatrixWorld();
  };
  // the fires of this picture, nearest first: list of [x, y, radius (0 = a small one), power]. They get the two real lights
  const near = (a, b) => Math.abs(a[0] - M.hero) - Math.abs(b[0] - M.hero);
  const fires = (F, t) => {
    f1.intensity = f2.intensity = 0; if (!F.length) return null; if (F.length > 1) F.sort(near); const n = F[0], d = Math.abs(n[0] - M.hero), s = clamp((230 - d) / 130, 0, 1), k = s * s * (3 - 2 * s) * (1 + 0.1 * Math.sin(t * 23) + 0.07 * Math.sin(t * 37 + 1)) * n[3];
    if (n[2]) { f1.position.set(n[0] + 6, n[1] + n[2] * 0.95, 34); f2.position.set(n[0] - 3, Math.max(11, n[1] - n[2] * 0.5), 25); f1.intensity = 170 * k; f2.intensity = 130 * k; } else { f1.position.set(n[0], n[1] + 4, 9); f2.position.set(n[0], n[1] + 14, -10); f1.intensity = 130 * k; f2.intensity = 50 * k; } return n;
  };

  const render = v => {
    R.info.reset(); R.setRenderTarget(rt); R.setClearColor('#0b0713', 1); R.clear(); R.render(behind, cam); sheet.material = soften;
    if (!(v && v.clear)) /* v.clear: nothing is soft, for the postcards of the towns */ for (let i = 0; i < 2; i++) { const k = i ? 0.75 : 1.2; soften.uniforms.map.value = rt.texture; soften.uniforms.d.value.set(k / rt.width, 0); R.setRenderTarget(rb); R.render(sheet, flat); soften.uniforms.map.value = rb.texture; soften.uniforms.d.value.set(0, k / rt.height); R.setRenderTarget(rt); R.render(sheet, flat); }
    R.setRenderTarget(null); R.clear(); sheet.material = lay; R.render(sheet, flat); R.render(scene, cam);
    if (v && v.curtain > 0) { drape.uniforms.shut.value = v.curtain; drape.uniforms.high.value = drape.uniforms.wide.value * H / W; R.render(cloth, flat); }
  };
  /* A picture of what is in the scene through any camera, as an ordinary canvas with a clear background: heads for the bubbles and menus. */
  let big = null, small = null, dev = null; const shoot = (camera, w, h, power) => {
    if (!big) { big = new WebGLRenderTarget(w, h, { type: HalfFloatType, samples: 4 }); small = new WebGLRenderTarget(w, h); dev = new ShaderMaterial({ uniforms: { map: { value: null }, power: { value: 1 } }, vertexShader: VS, depthTest: false, depthWrite: false, fragmentShader: `varying vec2 u; uniform sampler2D map; uniform float power;
      vec3 fit(vec3 v) { vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .4329510) + .238081; return a / b; }
      void main() { vec4 c = texture2D(map, u); if (c.a < .004) { gl_FragColor = vec4(0.); return; } vec3 v = c.rgb / c.a * power * 1.08 / .6; v = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777) * v; v = fit(v); v = clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * v, 0., 1.); gl_FragColor = vec4(mix(v * 12.92, 1.055 * pow(v, vec3(.41666)) - .055, step(.0031308, v)), c.a); }` }); }
    big.setSize(w, h); small.setSize(w, h); R.setRenderTarget(big); R.setClearColor('#000', 0); R.clear(); R.render(scene, camera); dev.uniforms.map.value = big.texture; dev.uniforms.power.value = power || 1; sheet.material = dev; R.setRenderTarget(small); R.clear(); R.render(sheet, flat); const px = new Uint8Array(w * h * 4); R.readRenderTargetPixels(small, 0, 0, w, h, px); R.setRenderTarget(null); R.setClearColor('#0b0713', 1); big.dispose(); small.dispose();
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), d = g.createImageData(w, h); for (let y = 0; y < h; y++) d.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); g.putImageData(d, 0, 0); return c;
  };
  return { shoot, R, scene, behind, cam, key, rim, sky, f1, f2, M, drape, cloth, flat, size, aim, fires, render, ease, again, get slow() { return slow; }, set slow(v) { slow = v; bad = 0; }, mirror, get sharp() { return sharp; }, set sharp(s) { sharp = s; }, get size2() { return [W, H]; } };
};
