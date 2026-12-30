/* Poses of Zıpır that only the act "horse" uses. See API3D.md, "Poses".
   semsiye: floats under the umbrella (a thing of the act, in his near hand). havlu: over a barrier like a towel, the zero point is its upper
   edge; his head hangs upside down (nod comes from the act). kuyruk: flies behind the horse, the zero point is his hands at its tail. */
export default {
  semsiye: [
    { h: [0, 8], n: [0, 14], aN: [5, 2, 7, 8], aF: [-4, -2, -6, -5], lN: [2, -4, 3, -6, 3], lF: [-1, -4, -2, -7, 3], face: 'glad', wind: 3, hat: -1, za: [3.6, 1.2] },
    { h: [0, 8], n: [0, 14], aN: [5, 2, 7, 8], aF: [-4, -2, -6, -5], lN: [3, -4, 5, -6, 3], lF: [-2, -4, -3, -7, 3], face: 'glad', wind: 3, hat: -1, za: [3.6, 1.2] }],
  havlu: [
    { h: [-3, 0.5], n: [3.6, -0.5], d: [2.6, -10.2], aN: [2, -7, 1.5, -12], aF: [3, -7, 3.5, -12], lN: [-2.5, -5.5, -3.5, -10.5, 1], lF: [-0.5, -5.5, -1.5, -11, 1], zl: [5.2, 5.6], za: [5, 5.2], face: 'dizzy', bare: 1, yaw: 0.6 },
    { h: [-3, 0.5], n: [3.6, -0.5], d: [2.6, -10], aN: [2, -7, 0.5, -12], aF: [3, -7, 2.5, -12], lN: [-2.5, -5.5, -4.5, -10.5, 1], lF: [-0.5, -5.5, -2.5, -11, 1], zl: [5.2, 5.6], za: [5, 5.2], face: 'dizzy', bare: 1, yaw: 0.6 }],
  kuyruk: [
    { h: [-19, 1], n: [-12, 0], d: [1, 1], aN: [5, 1, 11, 2], aF: [5, 0, 12, 1], lN: [-5, 1, -10, -1, 3], lF: [-5, -2, -10, -3, 3], za: [2.4, 1.2], face: 'afraid', hat: -2, wind: 3 },
    { h: [-19, -1], n: [-12, 0], d: [1, 1], aN: [5, 1, 11, 2], aF: [5, 0, 12, 1], lN: [-5, -1, -10, 3, 3], lF: [-5, 0, -10, 1, 3], za: [2.4, 1.2], face: 'afraid', hat: -2, wind: 3 }]
};
