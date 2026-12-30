/* Materials. Few of them, each used by many things: every other one costs a program on the phone.
   soot: {value: 0..1} covers a figure with soot. */
import { MeshStandardMaterial, MeshLambertMaterial } from './vendor/three.js';

export const time = { value: 0 }, CLEAN = { value: 0 };
export const SHELLS = 6;
const patch = (m, f, key) => { m.onBeforeCompile = f; m.customProgramCacheKey = () => key; return m; };
const SOOT = 'float ash = soot * step(0., CLEANER); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.040, .036, .038) + diffuseColor.rgb * .13, ash); /* sooty cloth: its colour still shimmers through */';

/* Painted wood, leather, glass, brass: colour, roughness, metal and glow sit in the points of the
   model, small strokes and knocks come from one picture. */
export const toy = (T, soot, more) => patch(new MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 1, metalness: 1, bumpMap: T.brush, bumpScale: 1.1 }, more)), s => {
  s.uniforms.soot = soot || CLEAN;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aux; varying vec3 vAux;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAux = aux;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAux; uniform float soot;')
    .replace('#include <roughnessmap_fragment>', 'float worn = texture2D(bumpMap, vBumpMapUv * .7).r; float roughnessFactor = clamp(abs(vAux.x) + (worn - .5) * .35, .05, 1.);')
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vAux.y; diffuseColor.rgb *= .82 + worn * .36; ' + SOOT.replace('CLEANER', 'vAux.x') + ' roughnessFactor = mix(roughnessFactor, .95, ash); metalnessFactor *= 1. - ash;')
    .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor.rgb * vAux.z * (1. - ash);');
}, 'toy');

/* Plush and felt. The body itself is dark between the hairs, over it lie some thin skins that
   show only where a hair stands. aux.z of the model is the length of the hair. */
export const plush = (T, wind, shell, soot) => patch(new MeshLambertMaterial({ vertexColors: true }), s => {
  s.uniforms.strands = { value: T.strands }; s.uniforms.wind = { value: wind }; s.uniforms.time = time; s.uniforms.soot = soot || CLEAN;
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
    attribute vec3 aux; varying vec3 vP0; varying vec3 vN0; varying float vL; varying float vLen; uniform vec3 wind; uniform float time;`)
    .replace('#include <skinning_vertex>', `
      vP0 = position; vN0 = normal; vLen = aux.z;
      ${shell ? `float layer = (float(gl_InstanceID) + 1.) / ${SHELLS}.; ` : 'float layer = 0.;'}
      vL = layer; float len = aux.z;
      transformed += objectNormal * len * layer * .93 + vec3(-.55, -.38, 0.) * (len * layer * layer * .75);
      #include <skinning_vertex>
      transformed += wind * (len * layer * layer * .5);`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
    varying vec3 vP0; varying vec3 vN0; varying float vL; varying float vLen; uniform sampler2D strands; uniform float soot;`)
    .replace('#include <map_fragment>', `
      vec3 an = abs(vN0); vec2 q = an.x > an.y && an.x > an.z ? vP0.yz : an.y > an.z ? vP0.xz : vP0.xy;
      float fine = vLen < .55 ? 2. : 1.; q *= fine / 21.;
      float lod = log2(max(length(dFdx(vP0)), length(dFdy(vP0))) * fine * 256. / 21. + .001) - .75;
      vec4 hair = textureLod(strands, q, max(lod, 0.));
      ${shell ? 'if (hair.r < vL * .86 + .05) discard;' : ''}
      diffuseColor.rgb *= mix(${shell ? '.52' : '.42'}, 1.12, ${shell ? 'vL' : 'min(1., .25 + .5 / (vLen + .6))'}) * (.74 + hair.g * .42) * (.8 + hair.b * .4);
      float edgy = 1. - soot * .8;`)
    .replace('#include <color_fragment>', '#include <color_fragment>\n' + SOOT.replace('CLEANER', '1.'))
    .replace('#include <opaque_fragment>', `
      float edge = 1. - saturate(dot(normal, normalize(vViewPosition)));
      outgoingLight += diffuseColor.rgb * (reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(.02))) * edge * edge * edgy * ${shell ? '.55 * vL' : '.2'};
      #include <opaque_fragment>`);
}, 'plush' + (shell ? 's' : 'b'));

/* Wool: thick threads, one form many times. Each has its own colour, and hangs a little in the wind. */
export const wool = (T, wind, soot) => patch(new MeshStandardMaterial({ roughness: 1, metalness: 0, bumpMap: T.yarn, bumpScale: 1.1, envMapIntensity: 0.6 }), s => {
  s.uniforms.wind = { value: wind }; s.uniforms.time = time; s.uniforms.soot = soot || CLEAN;
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 wind; uniform float time; varying float vTip;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      vTip = position.y; float ph = instanceMatrix[3].y * 1.3 + instanceMatrix[3].z;
      vec3 blow = wind + vec3(0., sin(time * 5. + ph), cos(time * 4.3 + ph)) * .06;
      transformed += (transpose(mat3(instanceMatrix)) * blow) / dot(instanceMatrix[1].xyz, instanceMatrix[1].xyz) * (vTip * vTip * 3.2);`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTip; uniform float soot;')
    .replace('#include <map_fragment>', 'float th = texture2D(bumpMap, vBumpMapUv).r; diffuseColor.rgb *= (.72 + .4 * th) * (.36 + .84 * smoothstep(0., .6, vTip));')
    .replace('#include <color_fragment>', '#include <color_fragment>\n' + SOOT.replace('CLEANER', '1.'))
    .replace('#include <opaque_fragment>', `float edge = 1. - saturate(dot(normal, normalize(vViewPosition)));
      outgoingLight += reflectedLight.directDiffuse * edge * edge * .8 * (1. - soot * .8);
      #include <opaque_fragment>`);
}, 'wool');

/* Zıpır's painted head: a ball, and on its front one of the faces of a sheet with 4 x 2 of them. cell: {value: Vector2} */
export const visage = (T, sheet, cell, skin, soot) => patch(new MeshStandardMaterial({ map: sheet, roughness: 0.36, metalness: 0, bumpMap: T.brush, bumpScale: 0.35 }), s => {
  s.uniforms.cell = cell; s.uniforms.skin = skin; s.uniforms.soot = soot || CLEAN;
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 cell; uniform vec3 skin; uniform float soot;')
    .replace('#include <map_fragment>', `vec2 fu = (vMapUv - vec2(.5, .48)) / vec2(.34, .68) + .5; vec2 fc = clamp(fu, .012, .988);
      vec3 paint = texture2D(map, (cell + vec2(fc.x, fc.y)) / vec2(4., 2.)).rgb; float in1 = step(abs(fu.x - .5), .488) * step(abs(fu.y - .5), .488);
      vec3 rest = mix(skin, skin * .5 + vec3(.02), soot); diffuseColor.rgb = mix(rest, paint, in1);`);
}, 'visage');
