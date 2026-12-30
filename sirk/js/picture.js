/* Picture: which picture the show has. The rules make one state, two painters know how to show it: the pixels (Stage, Sprites and
   the draw() of the acts) and the 3D picture (js/uc.js, made from uc/). This file keeps the choice of the player, fetches js/uc.js
   after the first screen, lets it build in small pieces while nothing moves, and says for every act which of the two paints it.
   When anything is missing (no WebGL2, no file, not ready, context lost) the pixels go on by themselves.
   Picture.mode           '3b' or 'piksel', kept in Store as 'picture'. Setting it counts at once, in the middle of an act too (when the 3D picture is ready).
   Picture.portrait(q)    a canvas with a head of the 3D picture, or null: then use the pixel sprite. See uc/API3D.md */
(function (root) {
  'use strict';
  const me = document.currentScript && document.currentScript.src || 'js/picture.js', now = () => root.performance.now();
  let chosen = false /* by the player, in this visit */, told = false, gave = false, fits = null, missed = false /* the file did not come: it is asked for again, but nobody waits for it any more */, haste = false, mode = null, state = 'off', gl = null, uses = false, timer = 0, el = null, setup = null, was = 0, wanted = null; // state: off, loading, building, ready, none (this device cannot)
  const read = () => { if (mode) return mode; const s = root.Store && root.Store.get('picture'); return mode = s === 'piksel' ? 'piksel' : '3b'; };
  // is there a real graphics chip? A computer that only pretends to have one would crawl
  const able = () => {
    if (root.UC_FORCE) return true; if (!root.WebGL2RenderingContext) return false; let g = null;
    try { const c = document.createElement('canvas'); c.width = c.height = 1; g = c.getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) return false; const i = g.getExtension('WEBGL_debug_renderer_info'), name = String(g.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : g.RENDERER)); return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name); } catch (e) { return false; }
    finally { const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
  };
  const ok = () => (fits === null ? fits = able() : fits); // asked once
  const start = () => { // called again and again without harm
    if (state !== 'off' || read() !== '3b') return; if (!ok()) { state = 'none'; return; }
    state = 'loading'; const s = document.createElement('script'); s.async = true; s.src = me.replace(/picture\.js/, 'uc.js');
    s.onload = () => { missed = false; try { const ok = root.Uc && root.Uc.start(canvas(), root.UC_FORCE || {}); state = ok ? 'building' : 'none'; if (ok && wanted) root.Uc.want(wanted); } catch (e) { state = 'none'; } if (state === 'building') { gl.addEventListener('webglcontextrestored', () => { state = 'building'; tend(); }); tend(); } };
    s.onerror = () => { state = 'failed'; missed = true; s.remove(); }; document.head.appendChild(s);
  };
  const canvas = () => { if (!gl) { gl = document.createElement('canvas'); gl.id = 'uc'; gl.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:auto;visibility:hidden'; gl.setAttribute('aria-hidden', 'true'); } if (el && gl.parentNode !== el) el.insertBefore(gl, el.firstChild); return gl; };
  // building goes on between two pictures; while somebody plays only a little, and only a little at a time
  let busy = () => false; const tend = () => { clearTimeout(timer); if (state !== 'building') return; let done = false; try { if (!busy()) done = root.Uc.work(root.UC_FORCE ? 60 : haste ? 20 : 8); } catch (e) { state = 'none'; if (root.console) root.console.warn(e.stack || e); return; } if (done) { state = 'ready'; if (root.Look && root.Look.fetch) root.Look.fetch(); return; } timer = setTimeout(tend, busy() ? 120 : root.UC_FORCE ? 0 : haste ? 5 : 14); };
  const can = id => read() === '3b' && !!root.Uc && /building|ready/.test(state) && root.Uc.can(id);
  const show = on => { if (on === uses && gl) { if (gl.style.visibility !== (on ? 'visible' : 'hidden')) gl.style.visibility = on ? 'visible' : 'hidden'; return; } uses = on; if (gl) gl.style.visibility = on ? 'visible' : 'hidden'; };
  const tired = () => read() === '3b' && !chosen && !(root.UC_FORCE && root.UC_FORCE.keep) /* the tools */ && !!root.Uc && root.Uc.slow;
  const api = {
    get mode() { return read(); }, set mode(m) { mode = m === 'piksel' ? 'piksel' : '3b'; chosen = true; gave = false; if (root.Uc) root.Uc.slow = false; if (root.Store) root.Store.set('picture', mode); start(); if (setup) api.begin(setup.id, setup.st, setup.q); }, get state() { return state; },
    // can this device show the 3D picture at all? (true as long as nobody knows better)
    get possible() { return state !== 'none'; }, get on() { return uses; }, start, can,
    // the new look of menus and words: chosen, and this device can (known before js/uc.js is there)
    get look() { return read() === '3b' && state !== 'none' && state !== 'failed' && !(missed && state === 'loading') && ok(); },
    // true while nothing moves (closed curtain, a menu): then building may take more of the time
    set hurry(v) { haste = v; },
    // the one canvas of the 3D picture goes into e, as its lowest layer: the show or the menus
    attach(e, isBusy) { el = e; if (isBusy) busy = isBusy; if (gl) canvas(); },
    want(id) { wanted = id; start(); if (state === 'failed') { state = 'off'; start(); } if (root.Uc && /building|ready/.test(state)) { root.Uc.want(id); if (state === 'ready') { state = 'building'; tend(); } } },
    /* A phone that is too slow even with the fewest points gets the pixels, from the next act on and for this visit only: never in the middle of an act, and never
       against the player, who can take the 3D picture back (Görüntü). tired: true once, then the menu tells him */
    get tired() { if (told || !(gave || tired())) return false; return told = true; },
    // an act begins: from here on it is painted by one of the two, unless the context gets lost
    begin(id, st, q) { if (tired()) { mode = 'piksel'; gave = true; } setup = { id, st, q }; api.want(id); let ok = false; if (can(id)) try { ok = root.Uc.enter(id, st, q); } catch (e) { state = 'none'; if (root.console) root.console.warn(e); } setup.ok = ok; if (!ok) show(false); return ok; },
    end() { if (root.Uc && root.Uc.ready) root.Uc.leave(); show(false); setup = null; },
    event(name, d) { if (setup && setup.ok && root.Uc) root.Uc.event(name, d); },
    // true: the picture is there, only words are missing
    draw(st, view) { if (!setup || !setup.ok) return false; const t = now(); view.real = (t - was) / 1000; was = t; let ok = false; try { ok = root.Uc.draw(st, view); } catch (e) { setup.ok = false; if (root.console) root.console.warn(e); } show(ok); return ok; },
    portrait(q) { try { return can(q.act || 'lion') || (root.Uc && root.Uc.ready) ? root.Uc.portrait(q) : null; } catch (e) { return null; } }
  };
  root.Picture = api;
  // the line is back: js/uc.js may come now
  root.addEventListener('online', () => { if (state === 'failed') { state = 'off'; start(); } });
  // js/uc.js is the largest file: it is fetched, not run, as soon as the first screen stands and this device is known to want it. Low priority: the typeface goes first
  const early = () => { if (state !== 'off' || !api.look) return; const l = document.createElement('link'); l.rel = 'preload'; l.setAttribute('as', 'script'); l.setAttribute('fetchpriority', 'low'); l.href = me.replace(/picture\.js/, 'uc.js'); document.head.appendChild(l); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', early); else early();
  // after the first screen: never in its way
  const later = () => setTimeout(start, 350); if (document.readyState === 'complete') later(); else root.addEventListener('load', later);
})(typeof globalThis !== 'undefined' ? globalThis : window);
