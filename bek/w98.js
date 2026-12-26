/* «ОШИБКА 0xBEK» в «Windows 98»: вирус «Каскад» роняет буквы окон на панель задач, антивирус ставит их обратно.
   Буквы настоящие: текст на время разбирается по буквам, в конце возвращаются те же самые текстовые узлы.
   Файл грузится, только когда гость нашёл секрет. */
(() => {
const {tone, noise, RM} = window.BEK, root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), num = n => n.toLocaleString('ru-RU');
const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`, svg = b => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
const SHIELD = svg(r(2, 1, 12, 8, '#000') + r(3, 9, 10, 2, '#000') + r(4, 11, 8, 2, '#000') + r(6, 13, 4, 2, '#000') + r(3, 2, 10, 7, '#30a030') + r(4, 9, 8, 2, '#30a030') + r(5, 11, 6, 1, '#30a030') + r(7, 12, 2, 2, '#30a030') + r(3, 2, 5, 7, '#58d058') + r(4, 9, 4, 2, '#58d058') + r(7, 4, 2, 7, '#fff') + r(5, 6, 6, 2, '#fff'));
const BOMB = svg(r(5, 5, 6, 1, '#000') + r(4, 6, 8, 1, '#000') + r(3, 7, 10, 5, '#000') + r(4, 12, 8, 1, '#000') + r(5, 13, 6, 1, '#000') + r(7, 3, 2, 2, '#000') + r(9, 2, 2, 1, '#806020') + r(11, 1, 1, 1, '#806020') + r(12, 0, 2, 1, '#ffd800') + r(12, 1, 1, 2, '#ff6000') + r(13, 2, 2, 1, '#ffd800') + r(5, 7, 2, 2, '#fff'));

document.head.append(el('style', '', `
.bv-o{position:fixed;inset:0;z-index:9200;overflow:hidden;touch-action:none;image-rendering:pixelated}
.bv-o canvas{position:absolute;left:0;top:0}
.bv{position:fixed;z-index:9300;width:400px;max-width:calc(100vw/var(--bz,1) - 16px);padding:3px;background:var(--face);box-shadow:var(--up);font:14px/1.45 var(--f);color:#000;text-align:left}
.bv *{box-sizing:border-box}.bv p{margin:0;color:#000;font-size:14px;max-width:none}
.bv-t{display:flex;align-items:center;gap:6px;height:24px;padding:0 3px 0 5px;background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-weight:700}
.bv-t svg{width:16px;height:16px}.bv-t b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bv-t button{width:20px;height:18px;padding:0;border:0;background:var(--face);box-shadow:var(--up);font:700 12px/1 Arial,sans-serif;color:#000;cursor:pointer;position:relative}.bv-t button::after{content:"";position:absolute;inset:-12px}
.bv-b{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px 14px;align-items:center;padding:16px 14px 12px}
.bv-b>svg{width:44px;height:44px}.bv-b .h{min-height:3em;display:grid;align-content:center}
.bv-b>:nth-child(n+3){grid-column:1/-1}
.bv-p{height:22px;padding:3px;background:#fff;box-shadow:var(--field)}.bv-p i{display:block;width:0;height:100%;background:repeating-linear-gradient(90deg,#000080 0 10px,#fff 10px 12px)}
.bv .n{font-size:13px;font-variant-numeric:tabular-nums}
.bv-r{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px;min-height:32px}
.bv-r>*{display:inline-flex;align-items:center;justify-content:center;min-height:32px;min-width:104px;padding:4px 16px;border:0;background:var(--face);box-shadow:var(--up);color:#000;text-decoration:none;font:14px var(--f);cursor:pointer}
.bv-r .d{font-weight:700;outline:1px solid #000}.bv-r>:active{box-shadow:var(--down)}.bv :focus-visible{outline:1px dotted #000;outline-offset:-5px}
.bv-r[data-off]{visibility:hidden}
bk-w,bk-l{display:inline;font:inherit;color:inherit}bk-l[hidden]{display:inline!important;visibility:hidden}
@media(max-width:700px){.bv-r>*{min-height:44px;font-size:16px}.bv p{font-size:15px}.bv-t{height:34px;font-size:15px}.bv-t button{width:28px;height:26px}}
`));

let on = false, cur = 0, round = 0, box = null, over = null, P = null, F = null, p = null, f = null, vw = 0, vh = 0, floor = 0, z = 1, k = 1, dpr = 1, L = [], words = [], nodes = [], cvs = [], hgt = null, raf = 0, was = null, bag = [];
const STOP = {}, alive = my => { if (my !== cur) throw STOP; };
const wait = (my, ms) => new Promise((ok, no) => setTimeout(() => my === cur ? ok() : no(STOP), ms));

/* ---------- рисунок одной буквы: с обводкой, чтобы читалась и на тёмных обоях ---------- */
let spr = new Map(); const probe = document.createElement('canvas').getContext('2d');
const light = c => { const m = c.match(/[\d.]+/g) || [0, 0, 0]; return m[0] * .3 + m[1] * .59 + m[2] * .11 > 140; };
const glyph = (ch, font, color) => { const key = font + color + ch; let s = spr.get(key); if (s) return s; probe.font = font; const m = probe.measureText(ch), pad = 2, a = m.actualBoundingBoxLeft, b = m.actualBoundingBoxRight, u = m.actualBoundingBoxAscent, d = m.actualBoundingBoxDescent, w = a + b + pad * 2, h = u + d + pad * 2, c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = Math.max(1, Math.ceil(w * dpr)); c.height = Math.max(1, Math.ceil(h * dpr)); g.scale(dpr, dpr); g.font = font; g.lineJoin = 'round'; g.lineWidth = 2.6; g.strokeStyle = light(color) ? '#000050' : '#fff'; g.strokeText(ch, a + pad, u + pad); g.fillStyle = color; g.fillText(ch, a + pad, u + pad);
  s = {c, w, h, ox: (b - a) / 2, oy: (d - u) / 2, asc: m.fontBoundingBoxAscent, des: m.fontBoundingBoxDescent}; spr.set(key, s); return s; };
const crop = (cv, sx, sw, q) => { const w = sw * q + 4, h = cv.height * q + 4, c = document.createElement('canvas'), g = c.getContext('2d'), t = document.createElement('canvas'), n = t.getContext('2d'); t.width = c.width = Math.ceil(w * dpr); t.height = c.height = Math.ceil(h * dpr);
  n.imageSmoothingEnabled = g.imageSmoothingEnabled = false; const put = (G, x, y) => G.drawImage(cv, sx, 0, sw, cv.height, (2 + x) * dpr, (2 + y) * dpr, sw * q * dpr, cv.height * q * dpr); put(n, 0, 0); n.globalCompositeOperation = 'source-in'; n.fillStyle = '#fff'; n.fillRect(0, 0, t.width, t.height);
  [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, 1], [1, -1], [-1, 1]].forEach(([x, y]) => g.drawImage(t, x * dpr, y * dpr)); put(g, 0, 0); return {c, w, h, ox: 0, oy: 0}; };

/* ---------- разбираем текст на буквы ---------- */
const rect = e => { const q = e.getBoundingClientRect(); return {x: q.left * k, y: q.top * k, w: q.width * k, h: q.height * k}; };
const SKIP = '.w-t button,svg,script,style,video,[hidden],#w-ny .t,#w-ny .f,.skinp,input,textarea,.bv';
const mix = n => { const a = [...Array(n).keys()]; if (n < 4) return a; for (let t = 0; t < 8; t++) { for (let i = n - 2; i > 1; i--) { const j = 1 + Math.floor(Math.random() * i); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((v, i) => v !== i)) break; } return a; };
const seen = (x, y, e) => { if (x < 1 || y < 1 || x > vw - 1 || y > floor - 1) return false; const t = document.elementFromPoint(x, y); return !!t && (t === e || e.contains(t) || t.contains(e)); };
const place = (q, b) => { const fz = b.h / (q.s.asc + q.s.des); return [b.x + b.w / 2, b.y + q.s.asc * fz + q.s.oy]; };
const take = (zone, max = 1700, skip = SKIP) => {
  zone.forEach(Z => { const w = document.createTreeWalker(Z, NodeFilter.SHOW_TEXT), all = []; while (w.nextNode()) { const t = w.currentNode; if (t.data.trim() && !t.parentElement.closest(skip)) all.push(t); }
    all.forEach(t => { if (L.length > max) return; const e = t.parentElement, b = rect(e); if (b.y > floor || b.y + b.h < 0 || !b.w) return; const s = getComputedStyle(e); if (s.visibility === 'hidden') return;
      const font = `${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize) * z}px ${s.fontFamily}`, up = s.textTransform === 'uppercase', W = el('bk-w'), mine = [];
      t.data.split(/(\s+)/).forEach(part => { if (!part) return; if (/^\s/.test(part)) { W.append(part); return; } const word = {q: []}; part.split(/([^а-яёa-z]+)/i).forEach(bit => { if (!bit) return; const ok = /[а-яёa-z]/i.test(bit), g = {q: [], ok}; [...bit].forEach(ch => { const x = el('bk-l'); x.textContent = ch; W.append(x); const q = {e: x, ch, s: glyph(up ? ch.toUpperCase() : ch, font, s.color), g}; g.q.push(q); mine.push(q); }); words.push(g); }); });
      t.replaceWith(W); nodes.push([W, t]); mine.forEach(q => { const m = rect(q.e); [q.x, q.y] = place(q, m); if (q.s.w > 4 && seen(q.x, q.y, e)) { q.hx = q.x; q.hy = q.y; L.push(q); } else q.g.ok = false; }); }); });
  // пиксельные надписи нарисованы на холстах: режем их на столбцы
  zone.forEach(Z => $$('canvas.pix', Z).forEach(cv => { const t = cv.getAttribute('aria-label') || '', b = rect(cv); if (!t || !b.w || b.y > floor || !seen(b.x + b.w / 4, b.y + b.h / 2, cv)) return; const q0 = Math.min(b.w / cv.width, b.h / cv.height), y0 = b.y + (b.h - cv.height * q0) / 2, old = document.createElement('canvas'), g = {q: [], ok: /^[а-яё]{4,}$/i.test(t), cv, old, b, q0, y0};
    old.width = cv.width; old.height = cv.height; old.getContext('2d').drawImage(cv, 0, 0); probe.font = '900 11px Arial, Helvetica, sans-serif'; [...t].forEach((ch, i) => { const a = Math.round(1 + probe.measureText(t.slice(0, i)).width), e = Math.min(cv.width, Math.round(1 + probe.measureText(t.slice(0, i + 1)).width)); if (ch === ' ' || e <= a) return; const s = crop(old, a, e - a, q0), q = {cv, sx: a, sw: e - a, ch, s, g, big: 1}; q.x = q.hx = b.x + (a + (e - a) / 2) * q0; q.y = q.hy = y0 + cv.height * q0 / 2; g.q.push(q); L.push(q); }); cvs.push(g); words.push(g); })); };
const hide = q => { if (q.e) q.e.hidden = true; else q.cv.getContext('2d').clearRect(q.sx, 0, q.sw, q.cv.height); };
// вторая и предпоследняя буквы меняются местами с остальными: слово ещё читается
const jumble = () => { const T = []; words.forEach(g => { if (!g.ok || g.q.length < 4) { g.q.forEach(q => { q.ax = q.hx; q.ay = q.hy; }); return; } const a = mix(g.q.length); g.a = a;
    if (g.cv) { let x = g.q[0].sx; a.forEach((j, i) => { const q = g.q[j]; q.ax = g.b.x + (x + q.sw / 2) * g.q0; q.ay = q.hy; q.dx = x; x += q.sw; }); return; }
    const ch = g.q.map(q => q.ch); a.forEach((j, i) => { g.q[i].e.textContent = ch[j]; }); T.push(g); });
  T.forEach(g => g.a.forEach((j, i) => { const q = g.q[j], m = rect(g.q[i].e); [q.ax, q.ay] = place(q, m); q.slot = g.q[i].e; })); };
const show = q => { if (q.cv) { const g = q.cv.getContext('2d'); g.drawImage(q.g.old, q.sx, 0, q.sw, q.cv.height, q.to === 'a' && q.dx != null ? q.dx : q.sx, 0, q.sw, q.cv.height); } else (q.to === 'a' && q.slot || q.e).hidden = false; };
const back = () => { nodes.forEach(([W, t]) => W.isConnected && W.replaceWith(t)); cvs.forEach(g => { const c = g.cv.getContext('2d'); c.clearRect(0, 0, g.cv.width, g.cv.height); c.drawImage(g.old, 0, 0); }); $$("bk-w").forEach(w => w.replaceWith(w.textContent)); nodes = []; cvs = []; words = []; };

/* ---------- буквы падают ---------- */
const CW = 4, top = (x, w) => { let m = 0; for (let i = Math.max(0, Math.floor((x - w) / CW)), n = Math.min(hgt.length - 1, Math.floor((x + w) / CW)); i <= n; i++) m = Math.max(m, hgt[i]); return m; };
const draw = (g, q) => { const c = Math.cos(q.r || 0) * dpr, s = Math.sin(q.r || 0) * dpr; g.setTransform(c, s, -s, c, q.x * dpr, q.y * dpr); g.drawImage(q.s.c, -q.s.w / 2, -q.s.h / 2, q.s.w, q.s.h); };
const half = q => q.tr % 2 ? [q.s.h / 2 - 1.5, q.s.w / 2 - 1.5] : [q.s.w / 2 - 1.5, q.s.h / 2 - 1.5];
const rest = q => { const [w, h] = half(q), t = top(q.x, w * .6); q.st = 2; q.r = q.tr * Math.PI / 2; q.y = floor - t - h; const n = t + h * 2 * .82; for (let i = Math.max(0, Math.floor((q.x - w * .8) / CW)), m = Math.min(hgt.length - 1, Math.floor((q.x + w * .8) / CW)); i <= m; i++) hgt[i] = Math.max(hgt[i], n); draw(p, q); };
const step = (q, dt) => { const [w, h] = half(q); q.v += 1500 * dt; q.y += q.v * dt; q.x = clamp(q.x + q.u * dt, w + 1, vw - w - 1); q.r = q.tr * Math.PI / 2 * clamp((q.y - q.y0) / 160, 0, 1); const t = top(q.x, w * .6); if (q.y + h < floor - t) return false;
  const a = top(q.x - w * 2 - 4, w * .6), b = top(q.x + w * 2 + 4, w * .6), lo = Math.min(a, b); if (q.n++ < 7 && t - lo > 7) { q.y = floor - t - h - 1; q.v = -rnd(30, 90); q.u = (a < b ? -1 : a > b ? 1 : Math.random() < .5 ? -1 : 1) * rnd(70, 150); return false; }
  rest(q); return true; };
let tk = 0; const tick = (t, big) => { if (t - tk < (big ? 0 : 46)) return; tk = t; big ? (tone(110, .16, 'square', .05), noise(.09, .04)) : tone(rnd(260, 900), .014, 'square', .022); };
const drop = (my, A, T, each) => new Promise((ok, no) => { const n = A.length, big = A.filter(q => q.big && q.s.h > 40), small = A.filter(q => !big.includes(q)); for (let i = small.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [small[i], small[j]] = [small[j], small[i]]; }
  // сперва одна буква имени, потом всё чаще и чаще
  small.forEach((q, i) => q.t = 700 + T * Math.log(1 + i * .12) / Math.log(1 + small.length * .12)); big.forEach((q, i) => q.t = i === big.length - 1 ? 150 : 1300 + (T - 900) * rnd(.25, 1)); A.forEach(q => { q.st = 0; q.tr = [0, 0, 0, 1, 3, 2][Math.floor(Math.random() * 6)]; if (q.big) q.tr = 0; q.n = 0; });
  let down = 0; if (RM) { A.sort((a, b) => a.t - b.t).forEach(q => { hide(q); q.y0 = q.y; rest(q); }); each && each(n); return ok(); }
  const t0 = performance.now(); let last = t0; const run = t => { if (my !== cur) return no(STOP); const dt = Math.min(.034, (t - last) / 1000); last = t; f.setTransform(1, 0, 0, 1, 0, 0); f.clearRect(0, 0, F.width, F.height);
    A.forEach(q => { if (q.st === 2) return; if (!q.st) { if (t - t0 < q.t) return; q.st = 1; q.v = 0; q.u = rnd(-16, 16); q.y0 = q.y; hide(q); if (q.big || Math.random() < .4) tick(t, 0); } if (t - t0 > T + 5200 ? (rest(q), true) : step(q, dt)) { down++; tick(t, q.big && q.s.h > 40); } else draw(f, q); });
    each && each(down); if (down < n) raf = requestAnimationFrame(run); else { f.clearRect(0, 0, F.width, F.height); ok(); } }; raf = requestAnimationFrame(run); });

/* ---------- буквы летят на место: to = 'a' (почти верно) или 'h' (как было) ---------- */
const fly = (my, A, to, T, each) => new Promise((ok, no) => { const go = A.filter(q => to === 'a' || q.x !== q.hx || q.y !== q.hy || q.st === 2); go.forEach(q => { q.to = to; q.x0 = q.x; q.y0 = q.y; q.r0 = q.r || 0; q.x1 = to === 'a' ? q.ax : q.hx; q.y1 = to === 'a' ? q.ay : q.hy; q.t = rnd(0, T); q.d = rnd(420, 760); q.st = 3; });
  const end = q => { q.st = 0; q.x = q.x1; q.y = q.y1; q.r = 0; show(q); }; p.setTransform(1, 0, 0, 1, 0, 0); p.clearRect(0, 0, P.width, P.height); hgt.fill(0); if (RM) { go.forEach(end); each(1); return ok(); }
  let done = 0; const t0 = performance.now(), run = t => { if (my !== cur) return no(STOP); f.setTransform(1, 0, 0, 1, 0, 0); f.clearRect(0, 0, F.width, F.height); go.forEach(q => { if (q.st !== 3) return; const v = clamp((t - t0 - q.t) / q.d, 0, 1), e = v * v * (3 - 2 * v); if (v >= 1) { end(q); done++; if (t - tk > 60) { tk = t; tone(500 + 500 * done / go.length, .016, 'square', .02); } return; }
      q.x = q.x0 + (q.x1 - q.x0) * e; q.y = q.y0 + (q.y1 - q.y0) * e - Math.sin(Math.PI * v) * (to === 'h' && T < 700 ? 16 : 34); q.r = q.r0 * (1 - e); draw(f, q); });
    each(done / Math.max(1, go.length)); if (done < go.length) raf = requestAnimationFrame(run); else { f.setTransform(1, 0, 0, 1, 0, 0); f.clearRect(0, 0, F.width, F.height); ok(); } }; raf = requestAnimationFrame(run); });

/* ---------- окна ---------- */
const win = (title, icon) => { const w = el('section', 'bv', `<div class="bv-t">${icon}<b></b><button type="button" aria-label="Закрыть">×</button></div><div class="bv-b">${icon}<div class="h"><p role="status"></p></div><div class="bv-p"><i></i></div><p class="n"></p><div class="bv-r" data-off></div></div>`); w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', title); $('b', w).textContent = title; w.style.setProperty('--bz', z); w.style.zoom = z; $('.bv-t button', w).addEventListener('click', stop); root.append(w);
  const wd = Math.min(400, vw / z - 16); w.style.left = Math.round((vw / z - wd) / 2) + 'px'; w.style.top = Math.round(vh / z * (vw < 700 ? .4 : .24)) + 'px'; box = w; return w; };
const text = (t, n = '') => { $('.bv-b .h p', box).textContent = t; $('.n', box).textContent = n; };
const bar = v => { const i = $('.bv-p i', box); i.style.width = Math.round(v * 34) / 34 * 100 + '%'; };
const ask = (my, btns) => new Promise((ok, no) => { const R = $('.bv-r', box); R.innerHTML = ''; delete R.dataset.off; btns.forEach(([t, href], i) => { const b = el(href ? 'a' : 'button', i ? '' : 'd'); b.textContent = t; if (href) { b.href = href; b.target = '_blank'; b.rel = 'noopener'; } else { b.type = 'button'; b.addEventListener('click', () => { if (my !== cur) return no(STOP); tone(700, .03, 'square', .03); R.dataset.off = ''; ok(i); }); } R.append(b); }); $('.d', R).focus({preventScroll: true}); });
const beep = () => { tone(660, .09, 'square', .04); setTimeout(() => tone(440, .16, 'square', .04), 110); };

const keys = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stop(); } }, hold = e => e.preventDefault(), sized = () => { if (innerWidth !== vw || root.dataset.skin !== 'w98') stop(); };
const stop = () => { if (!on) return; on = false; cur++; cancelAnimationFrame(raf); back(); L = []; spr = new Map(); [box, over].forEach(e => e && e.remove()); box = over = null; root.style.overflow = ''; removeEventListener('keydown', keys, true); removeEventListener('resize', sized); removeEventListener('w98', stop); was && was.isConnected && was.focus && was.focus({preventScroll: true}); };
const start = async (n, o) => { if (on || root.dataset.skin !== 'w98') return; on = true; const my = ++cur; was = document.activeElement; const desk = $('#w98'), tb = $('#w98 .bar') || $('#w98bar'), main = $('main'); if (!tb || !desk && !main) { on = false; return; }
  vw = innerWidth; vh = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); const T = tb.getBoundingClientRect(); k = root.clientWidth / T.width; if (Math.abs(k - 1) < .02) k = 1; floor = Math.round(T.top * k) + 2; z = +getComputedStyle(desk || tb).zoom || 1; hgt = new Float32Array(Math.ceil(vw / CW) + 1);
  addEventListener('keydown', keys, true); addEventListener('resize', sized); addEventListener('w98', stop); const tg = ($('.hero .btn.solid') || {}).href || 'https://t.me/knsbai', AV = 'Антивирус Бекдияра 98';
  try {
    if (o && o.ask) { win('не_открывать.exe', BOMB); $('.bv-p', box).remove(); $('.n', box).remove(); $('.bv-b .h p', box).textContent = 'В названии файла есть подсказка. Всё равно открыть?'; beep(); await ask(my, [['Да'], ['Тоже да']]); box.remove(); box = null; }
    const R = n === undefined ? round++ : n; root.style.overflow = 'hidden'; take(desk ? $$('#w98 .ics,#w98 .d4-w,#w98 .w:not([hidden])') : [main]); alive(my);
    over = el('div', 'bv-o'); P = el('canvas'); F = el('canvas'); [P, F].forEach(c => { c.width = vw * dpr; c.height = vh * dpr; c.style.width = vw + 'px'; c.style.height = vh + 'px'; }); over.append(P, F); over.addEventListener('wheel', hold, {passive: false}); over.addEventListener('touchmove', hold, {passive: false}); root.append(over); p = P.getContext('2d'); f = F.getContext('2d');
    const N = L.length, has = c => L.some(q => q.ch.toLowerCase() === c.toLowerCase()), miss = [...'ЪЩЭЁФЦЮЖЫ'].find(c => !has(c)); let D = 0;
    const fall = drop(my, L, 4300, d => { D = d; if (box) $('.n', box).textContent = 'Упало букв: ' + num(d); }); fall.catch(() => {}); if (!RM) await wait(my, 3900);
    win(AV, SHIELD); beep(); text(R % 2 ? 'Снова вирус «Каскад». В этот раз я готов.' : 'Найден вирус «Каскад». Он роняет буквы.', 'Упало букв: ' + num(D)); await fall; if (!RM) await wait(my, 500); await ask(my, [['Лечить']]);
    if (R % 2 === 0) { jumble(); text('Ставлю буквы на место…'); await fly(my, L, 'a', 1500, v => { bar(v); $('.n', box).textContent = `Поставлено ${num(Math.round(v * N))} из ${num(N)}`; }); beep(); text('Готово! Первая и последняя буква каждого слова на месте. Остальное вы и так прочтёте.', `Поставлено ${num(N)} из ${num(N)}`); await ask(my, [['Нет, верните всё']]);
      bar(0); text('Переставляю внутри слов…'); const mv = L.filter(q => Math.abs(q.ax - q.hx) > .5); mv.forEach(q => { (q.slot || {}).hidden = true; if (q.cv) q.cv.getContext('2d').clearRect(0, 0, q.cv.width, q.cv.height); }); words.forEach(g => { if (g.cv && g.a) g.q.forEach(q => { if (!mv.includes(q)) { q.to = 'h'; show(q); } }); }); words.forEach(g => { if (g.a && !g.cv) g.q.forEach(q => { q.e.textContent = q.ch; }); });
      await fly(my, mv, 'h', 600, bar); back(); beep(); text(miss ? `Вылечено. Не нашлась только буква «${miss}», но её здесь и не было.` : 'Вылечено. Все буквы на своих местах.', `Поставлено ${num(N)} из ${num(N)}`); await ask(my, [['Закрыть'], ['Написать мне', tg]]); return stop(); }
    text('Ставлю буквы на место…'); await fly(my, L, 'h', 1300, v => { bar(v); $('.n', box).textContent = `Поставлено ${num(Math.round(v * N))} из ${num(N)}`; }); back(); L = []; beep(); text('Вылечено с первого раза. Проверю заодно и себя.', 'Проверка: антивирус'); for (let i = 0; i <= 34; i++) { bar(i / 34); await wait(my, RM ? 0 : 42); }
    noise(.2, .05); text('Найдена угроза: ' + AV + '.', 'Рекомендуется удалить'); await ask(my, [['Удалить']]); $('.bv-r', box).remove(); take([box], 400, 'svg,[hidden]'); over.style.zIndex = 9400; await drop(my, L, 700); await wait(my, 300); const q = box; box = null; nodes = []; q.remove(); noise(.3, .06); await wait(my, 1700); stop();
  } catch (e) { if (e !== STOP) { stop(); throw e; } } };
window.BEK.w98 = {start, stop};
})();
