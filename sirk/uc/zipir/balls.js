/* Poses of Zıpır that only the act "balls" uses. See API3D.md, "Poses". dive: head first in the sawdust, legs kicking. flat: rolled out like dough, arms and legs away from him; the act presses him down with `size`. */
export default {
  flat: [
    { h: [-6, 4], n: [2, 4], d: [4.5, -3], aN: [2, 0, 5, -1], aF: [2, 0, 6, -1], lN: [-4, 0, -9, -1, 3], lF: [-4, 0, -9, 0, 3], zl: [4.5, 7], za: [7, 9.5], face: 'dizzy', bare: 1, yaw: 1.2 },
    { h: [-6, 4], n: [2, 4], d: [4.5, -2.6], aN: [2, 0, 5, 0], aF: [2, 0, 6, 0], lN: [-4, 0, -9, 0, 3], lF: [-4, 0, -9, 1, 3], zl: [4.5, 6.4], za: [7, 9], face: 'dizzy', bare: 1, yaw: 1.2 }],
  dive: [[4, -5, 7, -10.5, -3, -5, -5, -11], [3, -5.5, 3, -12, -4, -4, -2, -9], [4, -5, 5, -11, -4, -5, -8, -10], [4, -4, 2, -9, -3, -5.5, -3.4, -12]].map(l => (
    { h: [0, 24], n: [0, 30], aN: [0, -2, 0, -4], aF: [0, -2, 0, -4], lN: [...l.slice(0, 4), 3], lF: [...l.slice(4), 3], za: [2, 2], zl: [3.4, 4.6], turn: 0.5, sunk: 1, bare: 1, face: 'dizzy' }))
};
