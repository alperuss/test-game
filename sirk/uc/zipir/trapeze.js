/* Poses of Zıpır that only the act "trapeze" uses. See API3D.md, "Poses".
   trapez: the zero point is the bar, swing turns the whole of him about it. The bar stays level, so his hands must not turn with him:
   they are put back onto it here, whatever his body does. zipir.pose with flow goes through these nine without steps. */
const GRIP = 4.4, SIDE = 1.8, LEAN = 0.52, leg = (a, b, c, d) => [a, b, c, d, 3];
// swing in degrees, hip x, [legs], face, wind
const L = [
  [-60, 1.2, leg(0.8, -4, 3.8, -7.2), leg(2.8, -4, 6.8, -6.2), 'glad', 1.5], [-45, 0.8, leg(0.2, -4, 2.2, -7.8), leg(2.2, -4, 5.2, -6.8), 'glad', 1], [-30, 0.4, leg(-0.4, -4, 0.6, -8.4), leg(1.6, -4, 3.6, -7.4), 'calm', 0.5],
  [-15, 0, leg(-1, -4, -1, -9), leg(1, -4, 2, -8), 'calm', 0], [0, 0, leg(-1, -4, -1, -9), leg(1, -4, 2, -8), 'calm', 0], [15, 0, leg(-1, -4, -1, -9), leg(1, -4, 2, -8), 'calm', 0],
  [30, -0.4, leg(-1.6, -4, -2.6, -8.4), leg(0.4, -4, 0.4, -7.4), 'calm', 0.5], [45, -0.8, leg(-2.2, -4, -4.2, -7.8), leg(-0.2, -4, -1.2, -6.8), 'glad', 1], [60, -1.2, leg(-2.8, -4, -5.8, -7.2), leg(-0.8, -4, -2.8, -6.2), 'glad', 1.5]
];
const N = [0, -16], arm = (s, w) => { // s -1 near hand, 1 far one; w the swing in radians. From the shoulder: elbow, hand
  const g = GRIP - 0.9 * Math.abs(w), t = LEAN * w, X = s * g * Math.cos(t), Y = s * g * Math.sin(t) + 0.6, c = Math.cos(w), e = Math.sin(w), hx = X * c + Y * e, hy = -X * e + Y * c; // one hand grips from above, one from below
  const ax = N[0] + s, ay = N[1] - 1.5, dx = hx - ax, dy = hy - ay, l = Math.hypot(dx, dy), out = Math.max(1.4, 4.4 - 0.55 * Math.max(0, l - 17.2) + 1.6 * Math.max(0, s * w));
  return [dx * 0.42 + s * out * dy / l, dy * 0.42 - s * out * dx / l, dx, dy];
};
export default {
  trapez: L.map(([swing, x, lN, lF, face, wind]) => ({ h: [x, -23], n: N, aN: arm(-1, swing * Math.PI / 180), aF: arm(1, swing * Math.PI / 180), lN, lF, face, wind, swing, hat: 0, low: 0.45, za: [6, SIDE] })),
  uc: [ // flies: the zero point is the middle of the body. Arms and legs are spread to both sides
    { h: [-4, -1], n: [2, 2], d: [1, 0], aN: [5, -1, 10, 0], aF: [5, 1, 10, 2], lN: [-5, -2, -9, -4, 3], lF: [-5, -1, -10, -1, 3], face: 'glad', hat: -2, wind: 3, za: [6.4, 8.6], zl: [2.8, 4.2] },
    { h: [-2, -4], n: [1, 3], aN: [0, 6, 2, 11], aF: [3, 5, 5, 10], lN: [2, -3, -1, -7, 3], lF: [-2, -4, -6, -6, 3], face: 'afraid', hat: -1, wind: 2, za: [6.6, 3.4] }]
};
