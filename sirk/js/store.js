/* Store: small memory, JSON under "sirk.". Store.get(key, otherwise), set(key, value), remove(key).
   Works as well when storage is blocked, full or damaged: then it lasts only as long as the page
   (Store.lasting is false and the menus say so). */
(function (root) {
  'use strict';
  const P = 'sirk.', mem = {}, lost = new Set(); // lost: what could not be written
  let box = null, keeps = false;
  // Reading and writing are asked for apart: a full box must still give back what is in it.
  try { const s = root.localStorage; s.getItem(P + 'probe'); box = s; } catch (e) { box = null; }
  try { if (box) { box.setItem(P + 'probe', '1'); keeps = box.getItem(P + 'probe') === '1'; box.removeItem(P + 'probe'); } } catch (e) { keeps = false; }

  const get = (key, otherwise) => {
    if (Object.prototype.hasOwnProperty.call(mem, key)) return JSON.parse(mem[key]); // a copy: nobody changes the memory by accident
    if (box) {
      try { const s = box.getItem(P + key); if (s !== null) { const v = JSON.parse(s); if (v !== null && v !== undefined) { mem[key] = s; return v; } } } catch (e) { /* damaged: as if it had never been there */ }
    }
    return otherwise === undefined ? null : otherwise;
  };
  // true: it will still be there tomorrow
  const set = (key, value) => {
    const s = JSON.stringify(value === undefined ? null : value); mem[key] = s;
    if (!box) return false;
    try { box.setItem(P + key, s); keeps = true; lost.delete(key); return true; } catch (e) { lost.add(key); return false; }
  };
  const remove = key => { delete mem[key]; lost.delete(key); try { if (box) box.removeItem(P + key); } catch (e) { /* fine */ } };
  // another tab has written: forget our copy, so that the newer one is read
  try { root.addEventListener('storage', e => { if (e.key === null) { for (const k in mem) delete mem[k]; } else if (e.key.indexOf(P) === 0) delete mem[e.key.slice(P.length)]; }); } catch (e) { /* fine */ }

  root.Store = { get, set, remove, get lasting() { return keeps && !lost.size; } };
})(typeof globalThis !== 'undefined' ? globalThis : window);
