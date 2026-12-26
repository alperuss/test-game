/* How to play: three pictures for everybody who opens the first house, and for every house a list of who lives there, what he does and
   where he wants to live. The sentences come from Texts and follow the rules, so the list cannot promise anything else than the game. */
const Help = (function () {
  'use strict';
  const { TAU, INK, PAPER, HUE, clamp, lerp, mix, box, disc, oval, poly, line, badge } = Draw;
  const WAYS = [[1, 'Gürültü', 'aşağı iner, en alta kadar', 'k'], [2, 'Balık kokusu', 'yukarı çıkar, en üste kadar', 'f'], [4, 'Müzik', 'bütün kata yayılır', 'm'], [8, 'Su', 'hemen alttaki daireye damlar', 'w']];

  /** Head and shoulders of somebody in a circle. */
  const face = (t, type, m) => t.pic((c, w, h) => { const r = Math.min(w, h) / 2; disc(c, w / 2, h / 2, r, '#f0dfc4'); People.bust(c, type, w / 2, h / 2, r, { m: m || 'calm', act: false }); }, { class: 'face' });
  const mark = (t, kind, what) => t.pic((c, w, h) => badge(c, kind, what, w / 2, h / 2, Math.min(w, h) * 0.4), { class: 'mark' });

  /** Page one: a finger carries Nuri Bey from the door into the flat above the boy. t in seconds, one round takes 4.2. */
  function carry() {
    const lv = { name: '', rows: ['.', '.'], who: 'ks', sol: 'sk' }, b = Rules.board(lv); let bg = null, G = null, size = '';
    return (c, w, h, t, calm) => {
      const d = c.getTransform().a, gw = Math.min(w * 0.5, 190);
      if (size !== w + 'x' + h + 'x' + d) { size = w + 'x' + h + 'x' + d; G = House.layout(lv, b, { x: w * 0.06, y: 0, w: gw, h, top: 30, foot: 14, side: 12, most: 130, broad: 1.5 }); bg = document.createElement('canvas'); bg.width = Math.round(w * d); bg.height = Math.round(h * d); const k = bg.getContext('2d'); k.setTransform(d, 0, 0, d, 0, 0); box(k, 0, 0, w, h, 14, '#f0a29b'); box(k, 0, h - 34, w, 34, 14, '#a8857f'); k.fillStyle = '#a8857f'; k.fillRect(0, h - 34, w, 14); House.paint(k, G, { style: 0, seed: 7 }); }
      c.clearRect(0, 0, w, h); c.drawImage(bg, 0, 0, w, h); const q = House.rect(G, 0), low = House.floorOf(G, 1), top = House.floorOf(G, 0), k = G.hc / 100, x0 = w * 0.78, y0 = h - 16, x1 = q.x + q.w / 2;
      const s = calm ? 1.25 : t % 4.2, f = clamp((s - 0.7) / 1.1, 0, 1), e = f * f * (3 - 2 * f), held = s > 0.6 && s < 1.85, home = s >= 1.85;
      const put = (type, x, y, o) => { c.save(); c.translate(x, y); c.scale(k, k); People.draw(c, type, Object.assign({ t: calm ? 1.3 : t }, o)); c.restore(); };
      put('k', x1, low, { m: 'happy', act: !calm, room: true });
      if (home) put('s', x1, top, { m: 'sleep', room: true }); else { const x = lerp(x0, x1, e), y = lerp(y0, top, e) - (held ? 9 : 0); if (!held) oval(c, x, y0, 27 * k, 5 * k, 'rgba(46,26,64,.25)'); put('s', x, y, { m: held ? 'held' : 'calm', swing: held && !calm ? Math.sin(s * 7) * 0.5 : 0 }); }
      if (s < 2.3) { const fx = lerp(x0, x1, e) + 8, fy = lerp(y0, top, e) - G.hc * 0.42 + (s < 0.6 ? (0.6 - s) * 40 : 0) + (home ? (s - 1.85) * 60 : 0); c.save(); c.globalAlpha = home ? clamp(1 - (s - 1.85) * 2.4, 0, 1) : clamp(s * 4, 0, 1); c.translate(fx, fy); Draw.finger(c); c.restore(); }
    };
  }
  /** Page two: nine flats, one of them makes something, the coloured ones get it. */
  function way(c, w, h, what, type) {
    const a = Math.min((w - 6) / 3, (h - 16) / 3), x0 = (w - a * 3) / 2, y0 = h - a * 3 - 2, col = HUE[what], from = what === 2 ? [2, 1] : what === 4 ? [1, 1] : [0, 1];
    const gets = { 1: [[1, 1], [2, 1]], 2: [[1, 1], [0, 1]], 4: [[1, 0], [1, 2]], 8: [[1, 1]] }[what];
    poly(c, [[x0 - 5, y0 - 1], [x0 + 7, y0 - 12], [x0 + a * 3 - 7, y0 - 12], [x0 + a * 3 + 5, y0 - 1]], '#7d2f3e'); box(c, x0 - 2, y0 - 2, a * 3 + 4, a * 3 + 4, 2, '#b98f7c');
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) box(c, x0 + k * a + 1.5, y0 + r * a + 1.5, a - 3, a - 3, 2, gets.some((g) => g[0] === r && g[1] === k) ? mix(PAPER, col, 0.34) : '#fffaf0');
    gets.forEach(([r, k]) => { const x = x0 + (k + 0.5) * a, y = y0 + (r + 0.5) * a, s = a * 0.2; if (what === 8) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - s * 1.5); c.quadraticCurveTo(x + s * 1.5, y + s * 0.5, x, y + s * 1.2); c.quadraticCurveTo(x - s * 1.5, y + s * 0.5, x, y - s * 1.5); c.fill(); return; }
      const p = what === 1 ? [[-1, -0.5], [0, 0.5], [1, -0.5]] : what === 2 ? [[-1, 0.5], [0, -0.5], [1, 0.5]] : k ? [[-0.5, -1], [0.5, 0], [-0.5, 1]] : [[0.5, -1], [-0.5, 0], [0.5, 1]]; line(c, p.map((q) => [x + q[0] * s, y + q[1] * s]), Math.max(3, a * 0.13), col); });
    People.bust(c, type, x0 + (from[1] + 0.5) * a, y0 + (from[0] + 0.5) * a, a * 0.46, { m: 'happy', act: false });
  }

  /** The three pages. t: { el, pic, calm } from the app. known: effects the player has met. step() turns the page and says whether there was one more. */
  function intro(t, known) {
    const { el, pic } = t, scene = carry(), film = pic((c, w, h) => scene(c, w, h, (performance.now() - from) / 1000, t.calm()), { class: 'film' }); let from = performance.now(), at = 0;
    const row = (type, m, kind, what, a, b) => el('li', {}, face(t, type, m), mark(t, kind, what), el('span', {}, el('b', {}, a), ' ' + b));
    const pages = [
      el('section', { class: 'tut' }, film, el('h3', {}, 'Tut, daireye bırak'), el('p', {}, 'Kiracıyı tut, bir daireye bırak. Daire doluysa yer değiştirirler. Herkes memnun olunca ev tamam!')),
      el('section', {}, el('h3', {}, 'Ne nereye gider?'), el('div', { class: 'ways4' }, WAYS.filter((x) => x[0] & (known | 3)).map((x) => el('figure', {}, pic((c, w, h) => way(c, w, h, x[0], x[3])), el('figcaption', {}, el('b', {}, x[1]), ' ' + x[2]))))),
      el('section', { class: 'signs' }, el('h3', {}, 'İşaretler ne diyor?'), el('ul', { class: 'folk' }, row('k', 'happy', 'send', 1, 'Yapar.', 'Can gürültü yapar.'), row('s', 'mad', 'hate', 1, 'İstemez.', 'Nuri Bey gürültü istemez.'), row('c', 'hope', 'need', 2, 'İster.', 'Tekir balık kokusu ister.')),
        el('p', {}, 'Biri kızarsa onu ya da kızdıranı taşı. Kimin ne istediği ? düğmesinde yazar. Takılırsan Bekçi’ye bas, ama bir pencere söner.'))
    ], dots = el('div', { class: 'dots', 'aria-hidden': 'true' }, pages.map(() => el('i'))), node = el('div', { class: 'guide' }, pages, dots);
    const turn = (n) => { at = n; pages.forEach((p, i) => { p.hidden = i !== at; dots.children[i].className = i === at ? 'on' : ''; }); from = performance.now(); node.scrollTop = 0; if (node.isConnected) node.querySelectorAll('canvas').forEach((x) => x.paint()); };
    turn(0);
    let drawn = 0; const run = () => { if (!node.isConnected) return; if (at === 0 && !t.calm() && performance.now() - drawn > 30) { drawn = performance.now(); film.paint(); } requestAnimationFrame(run); };
    return { node, start: () => { turn(0); run(); }, step: () => { if (at < pages.length - 1) { turn(at + 1); return true; } return false; }, last: () => at === pages.length - 1 };
  }

  const THINGS = {
    old: ['Asma kilit', 'Bu dairedeki kiracı taşınmaz. Ötekileri ona göre yerleştir.'], gap: ['Boşluk', 'Buradan hiçbir şey geçmez.'], lift: ['Asansör', 'Müzik öbür yanına geçmez.'],
    slab: ['Kalın beton', ''], shaft: ['Aydınlık', ''], spare: ['Bank', ''], light: ['Pencereler', 'Az hamlede üçü de yanar. Bekçi yardım ederse biri söner.']
  };
  /** A small picture for each of them, 34 wide. */
  const SMALL = {
    old: (c) => { c.strokeStyle = '#8b7f86'; c.lineWidth = 4; c.beginPath(); c.arc(17, 13, 6.5, Math.PI, 0); c.lineTo(23.5, 18); c.moveTo(10.5, 13); c.lineTo(10.5, 18); c.stroke(); box(c, 6, 16, 22, 15, 3, '#e0a93a'); disc(c, 17, 22, 2.6, INK); c.fillStyle = INK; c.fillRect(15.8, 22, 2.4, 5.5); },
    gap: (c) => { box(c, 2, 18, 13, 14, 1, '#d9a08a'); box(c, 19, 2, 13, 14, 1, '#d9a08a'); box(c, 19, 18, 13, 14, 1, '#d9a08a'); c.strokeStyle = INK; c.lineWidth = 2; c.setLineDash([3, 3]); c.strokeRect(3, 3, 11, 12); c.setLineDash([]); },
    lift: (c) => { box(c, 8, 1, 18, 32, 3, '#5b4a73'); box(c, 11, 11, 12, 15, 2, '#ffe08a'); c.fillStyle = INK; c.fillRect(16.2, 11, 1.6, 15); poly(c, [[17, 3.5], [21, 8.5], [13, 8.5]], PAPER); },
    slab: (c) => { box(c, 5, 2, 24, 11, 1, '#fffaf0'); box(c, 5, 21, 24, 11, 1, '#fffaf0'); box(c, 1, 12, 32, 10, 2, '#7d8493'); for (let x = 6; x < 30; x += 7) line(c, [[x, 20], [x + 4, 14]], 2, '#a9b0bd'); },
    shaft: (c) => { box(c, 1, 2, 11, 30, 1, '#fffaf0'); box(c, 22, 2, 11, 30, 1, '#fffaf0'); box(c, 11, 1, 12, 32, 2, '#6a5aa0'); line(c, [[14, 21], [17, 24], [20, 21]], 2.6, HUE[1]); line(c, [[14, 12], [17, 9], [20, 12]], 2.6, '#8fd06a'); },
    spare: (c) => { box(c, 2, 11, 30, 5, 2, '#a8683f'); box(c, 2, 19, 30, 5, 2, '#c98552'); box(c, 5, 23, 4, 9, 1, INK); box(c, 25, 23, 4, 9, 1, INK); },
    light: (c) => { box(c, 0, 5, 34, 24, 6, INK); [4, 13.5, 23].forEach((x) => { box(c, x, 9, 7, 16, 3, '#ffd24a'); c.fillStyle = INK; c.fillRect(x, 17, 7, 1.6); }); }
  };
  const listed = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ve ' + a[a.length - 1]), upper = (s) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  /** What there is to know about the building itself, as far as it matters here: [[key, name, text]]. can: the effects somebody in this house causes. */
  function things(lv, can) {
    const k = can === undefined ? 15 : can, b = Rules.board(lv), C = b.C, out = [], hole = b.cells.some((i) => { let j = i + C; if (j < b.n && !b.open[j]) for (j += C; j < b.n; j += C) if (b.open[j]) return true; j = i + 1; if (j % C && !b.open[j]) for (j++; j % C; j++) if (b.open[j]) return true; return false; });
    if (b.fixed.some(Boolean)) out.push('old'); if (hole) out.push('gap'); if (lv.lift !== undefined && k & 4) out.push('lift'); if (b.slab.some(Boolean) && k & 11) out.push('slab'); if (b.shaft >= 0) out.push('shaft'); if (b.spare) out.push('spare'); out.push('light');
    const words = {
      slab: () => upper(listed([k & 1 && 'gürültü', k & 2 && 'koku', k & 8 && 'su'].filter(Boolean))) + ' buradan geçmez.',
      shaft: () => (k & 3 ? 'Karşı tarafa da geçer: ' + [k & 1 && 'gürültü alt katlara', k & 2 && 'koku üst katlara'].filter(Boolean).join(', ') + '.' : '') + (k & 4 ? ' Müzik geçmez.' : ''),
      spare: () => (b.spare === 1 ? 'Bir kişi' : b.spare + ' kişi') + ' kapıda kalabilir. Kim olacağını sen seç.'
    };
    return out.map((x) => [x, THINGS[x][0], words[x] ? words[x]().trim() : THINGS[x][1]]);
  }
  /** Who is in this house, and what each of them needs. */
  function folk(t, lv, known) {
    const { el } = t, seen = [...new Set([...lv.who, ...lv.rows.join('')].filter((x) => Rules.WHO[x]))], extra = things(lv, known);
    return el('div', { class: 'guide' }, el('p', {}, 'Herkese istediği gibi bir daire bul. Herkes memnun olunca ev tamam!'),
      el('ul', { class: 'folk' }, seen.map((x) => el('li', {}, face(t, x), el('div', {}, el('b', {}, Texts.name(x)), Texts.facts(x, known).map((f) => el('p', {}, el('i', {}, f.signs.map((s) => mark(t, s[0], s[1]))), el('span', {}, f.text))))))),
      el('ul', { class: 'things' }, extra.map((x) => el('li', {}, t.pic((c, w) => { c.scale(w / 34, w / 34); SMALL[x[0]](c); }, { class: 'thing' }), el('span', {}, el('b', {}, x[1] + '.'), ' ' + x[2])))));
  }
  return { intro, folk, things };
})();
