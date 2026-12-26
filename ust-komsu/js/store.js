/* Small memory. Store.get(key, otherwise), Store.set(key, value), Store.remove(key): anything that fits into JSON.
   Works as well when storage is blocked, full or damaged: then it only lasts as long as the page (Store.lasting is false). */
const Store = (function () {
  'use strict';
  const P = 'ustkomsu.', mem = {}; let box = null, keeps = false; const lost = new Set();          // lost: what could not be written
  /* Reading and writing are asked for apart: a full box (all games of one address share it) must still give back what is in it. */
  try { const s = window.localStorage; s.getItem(P + 'probe'); box = s; } catch (e) { box = null; }
  try { if (box) { box.setItem(P + 'probe', '1'); keeps = box.getItem(P + 'probe') === '1'; box.removeItem(P + 'probe'); } } catch (e) { keeps = false; }
  function get(key, otherwise) {
    if (Object.prototype.hasOwnProperty.call(mem, key)) return JSON.parse(mem[key]);           // a copy: nobody changes the memory by accident
    if (box) {
      try { const s = box.getItem(P + key); if (s !== null) { const v = JSON.parse(s); if (v !== null && v !== undefined) { mem[key] = s; return v; } } } catch (e) { /* damaged: as if it had never been there */ }
    }
    return otherwise === undefined ? null : otherwise;
  }
  /** true: it will still be there tomorrow. */
  function set(key, value) {
    const s = JSON.stringify(value === undefined ? null : value); mem[key] = s;
    if (!box) return false;
    try { box.setItem(P + key, s); keeps = true; lost.delete(key); return true; } catch (e) { lost.add(key); return false; }
  }
  function remove(key) { delete mem[key]; lost.delete(key); try { if (box) box.removeItem(P + key); } catch (e) { /* fine */ } }
  /* Another tab has written: forget our copy, so that the newer one is read. */
  try { window.addEventListener('storage', (e) => { if (e.key && e.key.indexOf(P) === 0) delete mem[e.key.slice(P.length)]; }); } catch (e) { /* fine */ }
  /* full: there is a storage, but it takes nothing more. */
  return { get, set, remove, get lasting() { return keeps && !lost.size; }, get full() { return !!box; } };
})();
