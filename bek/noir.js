/* «ОШИБКА 0xBEK» в «Нуаре»: сайт разваливается на куски, а L его чинит, и каждый раз выходит смешнее.
   Падают настоящие элементы страницы: у них есть вес, они толкаются, их можно хватать и бросать.
   Файл грузится, только когда гость нашёл секрет. После починки на странице не остаётся следов. */
(() => {
const {SND, tone, noise, RM} = window.BEK, root = document.documentElement, body = document.body;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const rnd = (a, b) => a + (b - a) * Math.random(), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const inOut = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, out3 = k => 1 - Math.pow(1 - k, 3);
const back = k => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
const spring = k => k >= 1 ? 1 : 1 - Math.exp(-5.5 * k) * Math.cos(11 * k);

document.head.append(el('style', '', `
html.bek-on{overflow:hidden;scroll-behavior:auto}
.bek{position:fixed;inset:0;z-index:130;touch-action:none;-webkit-user-select:none;user-select:none;overflow:hidden;contain:strict}
.bek.free{pointer-events:none}.bek.free .bek-c,.bek.free .bek-s{pointer-events:auto}
.bek.grab{cursor:grab}.bek.hold{cursor:grabbing}
.bek canvas,.bek-dim,.bek-off{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.bek-dim{background:radial-gradient(120% 90% at 50% 40%,#0000 20%,#000a 100%);opacity:0;transition:opacity .5s}
.bek-off{display:none;background:#000;place-items:center}
.bek-off.on{display:grid}
.bek-off i{width:100%;height:3px;border-radius:3px;background:#fff;box-shadow:0 0 18px 4px #ffe9c8,0 0 70px 18px #ff9d4a66}
.bek-c.lhi{z-index:2;opacity:1;transition:none;cursor:default;touch-action:manipulation;pointer-events:auto}
.bek-c .lt-b{min-height:44px;align-items:center}.bek-c .lt-b button{min-height:44px;padding:8px 18px}
.bek-c .g{visibility:hidden}.bek-c.wait .lt-b{visibility:hidden}
.bek-c.nudge{animation:bek-nudge .4s}
@keyframes bek-nudge{30%{margin-bottom:10px}60%{margin-bottom:-3px}}
.bek-s{position:absolute;left:0;top:0;width:38px;height:38px;cursor:grab;touch-action:none}
.bek-s svg{display:block;width:100%;height:100%;overflow:visible}
.bek-p{will-change:translate,rotate;transition:none!important}
.bek-w{display:inline-block}
.bek-par{position:relative}
.bek-on :is(.hero,.name,h1,.nav nav,.wk-top,.wk-bar,.tabs,.delo,.dl-tx,.dl-slot,main){overflow:visible!important}
.bek-on .ny-cap{opacity:0!important;transition:none}.ny-cap{transition:opacity .6s}
.bek-err{position:absolute!important;margin:0;z-index:0;color:var(--accent);pointer-events:none;font:700 100px/1 Oswald,sans-serif;white-space:nowrap;transform-origin:0 0}
.bek-err small{display:block;margin-top:.5em;font:500 14px/1.4 var(--mono);color:var(--dim)}
.bek-dup{position:absolute!important;margin:0!important;transform-origin:0 0;pointer-events:none}
.bek-dup .ch{animation:none!important;transform:none!important;opacity:1!important}
.lamp.bek-lit .glass{fill:url(#lg);stroke:#e0a400}.lamp.bek-lit :is(.fil,.fil2){stroke:#fff}.lamp.bek-lit .shine{opacity:.7}
.lamp.bek-lit svg{filter:drop-shadow(0 0 6px #ffd76a) drop-shadow(0 0 22px #ffb627aa)}
.lamp.bek-lit .glow{opacity:1;scale:3.4;top:260px}
.bek-dark :is(.ny-top,.ny-elka){filter:brightness(.42) saturate(.6)}
.hero-pic::before{content:"";position:absolute;z-index:-1;inset:-3% -2% -2.6%;border:12px solid #e9e1da;border-bottom-width:34px;border-radius:5px;background:linear-gradient(165deg,#5a2029,#25090e 70%);box-shadow:0 26px 50px #000a;opacity:0;transition:opacity .35s}
.hero-pic::after{content:"";position:absolute;left:2.4%;top:.4%;width:15px;height:15px;margin:-7px 0 0 -7px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#b9b2ac 45%,#5d5652);box-shadow:0 3px 5px #000a;opacity:0;transition:opacity .35s}
.hero-pic.bek-hang::before,.hero-pic.bek-hang::after{opacity:1;transition-duration:.08s}
`));

/* ---------- физика: прямоугольники с весом, ударами и трением ---------- */
const box = (x, y, hw, hh, m = 1) => ({x, y, a: 0, vx: 0, vy: 0, w: 0, hw, hh, im: m ? 1 / m : 0, ii: m ? 3 / (m * (hw * hw + hh * hh)) : 0, V: new Float64Array(8), N: new Float64Array(8), on: true});
const upd = b => { const c = Math.cos(b.a), s = Math.sin(b.a), {x, y, hw, hh, V, N} = b;
  V[0] = x - hw * c + hh * s; V[1] = y - hw * s - hh * c; V[2] = x + hw * c + hh * s; V[3] = y + hw * s - hh * c;
  V[4] = x + hw * c - hh * s; V[5] = y + hw * s + hh * c; V[6] = x - hw * c - hh * s; V[7] = y - hw * s + hh * c;
  N[0] = s; N[1] = -c; N[2] = c; N[3] = s; N[4] = -s; N[5] = c; N[6] = -c; N[7] = -s;
  const ex = Math.abs(hw * c) + Math.abs(hh * s), ey = Math.abs(hw * s) + Math.abs(hh * c); b.l = x - ex; b.r = x + ex; b.t = y - ey; b.b = y + ey; };
let sK = 0; const sep = (A, B) => { let best = -1e9; const {V, N} = A, U = B.V;
  for (let i = 0; i < 8; i += 2) { const nx = N[i], ny = N[i + 1], ax = V[i], ay = V[i + 1]; let m = 1e9;
    for (let j = 0; j < 8; j += 2) { const d = (U[j] - ax) * nx + (U[j + 1] - ay) * ny; if (d < m) m = d; }
    if (m > best) { best = m; sK = i; if (m > 0) break; } } return best; };
// точки касания двух прямоугольников: нормаль смотрит от A к B
const touch = (A, B, list) => { if (A.l > B.r || B.l > A.r || A.t > B.b || B.t > A.b) return false;
  const da = sep(A, B), ka = sK; if (da > 0) return false; const db = sep(B, A), kb = sK; if (db > 0) return false; if (!list) return true;
  const flip = db > da + .1, R = flip ? B : A, I = flip ? A : B, k = flip ? kb : ka, nx = R.N[k], ny = R.N[k + 1];
  let q = 0, m = 1e9; for (let i = 0; i < 8; i += 2) { const d = I.N[i] * nx + I.N[i + 1] * ny; if (d < m) { m = d; q = i; } }
  const q2 = (q + 2) % 8, k2 = (k + 2) % 8, tx = -ny, ty = nx; let x1 = I.V[q], y1 = I.V[q + 1], x2 = I.V[q2], y2 = I.V[q2 + 1];
  const lo = R.V[k] * tx + R.V[k + 1] * ty, hi = R.V[k2] * tx + R.V[k2 + 1] * ty; let d1 = x1 * tx + y1 * ty, d2 = x2 * tx + y2 * ty;
  if ((d1 < lo && d2 < lo) || (d1 > hi && d2 > hi)) return true;
  const at = v => { const u = (v - d1) / (d2 - d1); return [x1 + u * (x2 - x1), y1 + u * (y2 - y1)]; }, P = [];
  [[d1, x1, y1], [d2, x2, y2]].forEach(([d, x, y]) => P.push(d < lo ? at(lo) : d > hi ? at(hi) : [x, y]));
  const c = R.V[k] * nx + R.V[k + 1] * ny, sg = flip ? -1 : 1;
  P.forEach(([x, y]) => { const s = x * nx + y * ny - c; if (s <= 0) list.push({A, B, nx: nx * sg, ny: ny * sg, x, y, pen: -s, jn: 0, jt: 0}); }); return true; };

const W = {b: [], g: 2500, ghost: new Set(), still: 0, drag: null, wall: null, hit: null};
const wake = () => { W.still = 0; };
const step = dt => { const B = W.b, n = B.length, C = [];
  for (const b of B) if (b.im && b.on) { b.vy += W.g * dt; b.vx *= 1 - .12 * dt; b.vy *= 1 - .12 * dt; b.w *= 1 - .5 * dt; }
  for (let i = 0; i < n; i++) { const A = B[i]; if (!A.on || A.thru) continue; for (let j = i + 1; j < n; j++) { const Q = B[j]; if (!Q.on || Q.thru || (!A.im && !Q.im)) continue;
    // куски, которые лежали друг на друге до поломки, сначала расходятся, потом толкаются
    const key = i * 512 + j; if (W.ghost.has(key)) { if (!touch(A, Q)) W.ghost.delete(key); continue; } touch(A, Q, C); } }
  for (const c of C) { const {A, B: Q, nx, ny} = c; c.ax = c.x - A.x; c.ay = c.y - A.y; c.bx = c.x - Q.x; c.by = c.y - Q.y;
    const an = c.ax * ny - c.ay * nx, bn = c.bx * ny - c.by * nx, at = c.ax * nx + c.ay * ny, bt = c.bx * nx + c.by * ny, m = A.im + Q.im;
    c.mn = 1 / (m + A.ii * an * an + Q.ii * bn * bn); c.mt = 1 / (m + A.ii * at * at + Q.ii * bt * bt);
    const vn = (Q.vx - Q.w * c.by - A.vx + A.w * c.ay) * nx + (Q.vy + Q.w * c.bx - A.vy - A.w * c.ax) * ny;
    c.v = (vn < -110 ? -W.e * vn : 0) + Math.min(A.im && Q.im ? 600 : 240, .16 / dt * Math.max(0, c.pen - .5)); if (vn < -230 && W.hit) W.hit(c, -vn); }
  for (let it = 0; it < 11; it++) {
    if (W.drag) { const d = W.drag, b = d.b, cs = Math.cos(b.a), sn = Math.sin(b.a), rx = d.lx * cs - d.ly * sn, ry = d.lx * sn + d.ly * cs;
      const ux = (d.x - b.x - rx) * 16 - (b.vx - b.w * ry), uy = (d.y - b.y - ry) * 16 - (b.vy + b.w * rx), a = b.im + b.ii * ry * ry, h = -b.ii * rx * ry, e = b.im + b.ii * rx * rx, D = a * e - h * h || 1;
      const jx = clamp((e * ux - h * uy) / D, -900 / b.im * dt * 60, 900 / b.im * dt * 60) * .5, jy = clamp((a * uy - h * ux) / D, -900 / b.im * dt * 60, 900 / b.im * dt * 60) * .5;
      b.vx += jx * b.im; b.vy += jy * b.im; b.w += b.ii * (rx * jy - ry * jx); }
    for (const c of C) { const {A, B: Q, nx, ny} = c; let dx = Q.vx - Q.w * c.by - A.vx + A.w * c.ay, dy = Q.vy + Q.w * c.bx - A.vy - A.w * c.ax;
      let j = clamp(c.jt + (dx * ny - dy * nx) * c.mt, -.42 * c.jn, .42 * c.jn), k = j - c.jt; c.jt = j; let px = -ny * k, py = nx * k;
      A.vx -= px * A.im; A.vy -= py * A.im; A.w -= A.ii * (c.ax * py - c.ay * px); Q.vx += px * Q.im; Q.vy += py * Q.im; Q.w += Q.ii * (c.bx * py - c.by * px);
      dx = Q.vx - Q.w * c.by - A.vx + A.w * c.ay; dy = Q.vy + Q.w * c.bx - A.vy - A.w * c.ax;
      j = Math.max(0, c.jn + (c.v - dx * nx - dy * ny) * c.mn); k = j - c.jn; c.jn = j; px = nx * k; py = ny * k;
      A.vx -= px * A.im; A.vy -= py * A.im; A.w -= A.ii * (c.ax * py - c.ay * px); Q.vx += px * Q.im; Q.vy += py * Q.im; Q.w += Q.ii * (c.bx * py - c.by * px); } }
  let top = 0; for (const b of B) if (b.im && b.on) { b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; upd(b); if (b.thru && b.t > vh + 60) { b.on = false; b.vx = b.vy = b.w = 0; continue; } top = Math.max(top, Math.abs(b.vx), Math.abs(b.vy), Math.abs(b.w) * 40); }
  W.still = top < 14 && !W.drag ? W.still + dt : 0; };

/* ---------- сцена ---------- */
let cur = 0, on = false, times = 0, raf = 0, last = 0, L = null, P = [], T = [], dust = [], sway = [], undo = [], z = 1, vw = 0, vh = 0, y0 = 0, was = null, theme = null;
const STOP = {stop: 1};
const pause = ms => new Promise((ok, no) => { const my = cur; setTimeout(() => my === cur ? ok() : no(STOP), RM ? Math.min(ms, 700) : ms); });
const tween = (ms, f) => new Promise((ok, no) => { if (RM) { f(1); return ok(); } T.push({t0: 0, ms, f, ok, no, my: cur}); });
const put = (e, prop, v) => e.style.setProperty(prop, v, 'important');
// меняем стиль и запоминаем, как было
const set = (e, prop, v) => { const a = e.style.getPropertyValue(prop), b = e.style.getPropertyPriority(prop); undo.push(() => a ? e.style.setProperty(prop, a, b) : e.style.removeProperty(prop)); put(e, prop, v); };
const cls = (e, c) => { if (!e || e.classList.contains(c)) return; e.classList.add(c); undo.push(() => e.classList.remove(c)); };
const add = (parent, e, first) => { first ? parent.prepend(e) : parent.append(e); undo.push(() => e.remove()); return e; };

// текст делим на слова или буквы, после починки возвращаем прежние узлы
const split = (e, letters) => { const w = document.createTreeWalker(e, 4), L = []; while (w.nextNode()) if (w.currentNode.textContent.trim()) L.push(w.currentNode);
  return L.flatMap(n => { const f = document.createDocumentFragment(), bits = [], kids = []; (letters ? [...n.textContent] : n.textContent.split(/(\s+)/)).forEach(t => { if (!t) return; const k = t.trim() ? el('span', 'bek-w') : document.createTextNode(t); if (t.trim()) { k.textContent = t; bits.push(k); } kids.push(k); f.append(k); });
    n.replaceWith(f); undo.push(() => { if (kids[0].parentNode) { kids[0].before(n); kids.forEach(k => k.remove()); } }); return bits; }); };
const cx = el('canvas').getContext('2d');
// у буквы вес имеет сам рисунок, а не её строка
const glyph = e => { const cs = getComputedStyle(e), t = cs.textTransform === 'uppercase' ? e.textContent.toUpperCase() : e.textContent, w = e.offsetWidth, h = e.offsetHeight;
  cx.font = `${cs.fontWeight} 100px ${cs.fontFamily}`; const m = cx.measureText(t), k = w / (m.width - 1) || 1, A = m.fontBoundingBoxAscent || 119, D = m.fontBoundingBoxDescent || 29, y = (h - (A + D) * k) / 2 + A * k;
  return {l: -m.actualBoundingBoxLeft * k, r: m.actualBoundingBoxRight * k, t: y - m.actualBoundingBoxAscent * k, b: y + m.actualBoundingBoxDescent * k, w, h}; };

const piece = (e, o = {}) => { const r = e.getBoundingClientRect(); if (r.width < 3 || r.height < 3) return null; const x = (r.left + r.width / 2) / z, y = (r.top + r.height / 2) / z;
  if (y > vh - 6 || y < -20 || x < -20 || x > vw + 20) return null; let hw = r.width / z / 2, hh = r.height / z / 2, dx = 0, dy = 0;
  if (o.glyph) { const g = glyph(e); dx = (g.l + g.r) / 2 - g.w / 2; dy = (g.t + g.b) / 2 - g.h / 2; hw = (g.r - g.l) / 2; hh = (g.b - g.t) / 2; }
  if (o.text) { const q = document.createRange(); q.selectNodeContents(e); const t = q.getBoundingClientRect(); if (t.width) { dx = (t.left + t.width / 2) / z - x; dy = (t.top + t.height / 2) / z - y; hw = t.width / z / 2; hh = t.height / z / 2; } }
  hw *= o.kx || 1; hh *= o.ky || 1; if (o.dy) dy += o.dy * hh;
  const b = box(x + dx, y + dy, Math.max(3, hw), Math.max(3, hh), clamp(hw * hh / 1100, .8, 7)); Object.assign(b, {e, cx: x, cy: y, dx, dy, ox: x + dx, oy: y + dy, on: false, at: o.at || 0, snow: o.snow, thru: o.thru}); upd(b); return b; };
const draw = b => { const c = Math.cos(b.a), s = Math.sin(b.a), tx = b.x - b.cx - b.dx * c + b.dy * s, ty = b.y - b.cy - b.dx * s - b.dy * c; put(b.e, 'translate', `${tx.toFixed(2)}px ${ty.toFixed(2)}px`); put(b.e, 'rotate', `${b.a.toFixed(4)}rad`); };

/* пыль, снег и звук удара */
let thudT = 0, thudN = 0;
const thud = v => { const t = performance.now(); if (t - thudT > 1000) { thudT = t; thudN = 0; } if (++thudN > 11) return; const k = clamp(v / 1500, .12, 1); tone(rnd(70, 130), .13, 'sine', .11 * k, -45); noise(.05 + .05 * k, .05 * k); };
const puff = (x, y, n, up = 60) => { if (RM) return; const s = root.hasAttribute('data-ny'); for (let i = 0; i < n && dust.length < 220; i++) dust.push({x: x + rnd(-10, 10), y: y + rnd(-3, 2), vx: rnd(-90, 90), vy: rnd(-up, 10), r: rnd(1, s ? 3.2 : 2.4), l: rnd(.5, 1.3), c: s ? '255,255,255' : '184,167,161'}); };
W.hit = (c, v) => { if (c.quiet) return; const b = c.A.im ? c.A : c.B; if (b.last && performance.now() - b.last < 130) return; b.last = performance.now(); if (b.ding) return tone(rnd(2100, 3400), .09, 'triangle', .035 * clamp(v / 900, .2, 1)); thud(v * Math.sqrt(1 / b.im) * .55); puff(c.x, c.y, Math.round(clamp(v / 190, 1, 7))); };

const loop = t => { raf = 0; if (!on) return; const dt = Math.min(.034, (t - last) / 1000 || .016); last = t;
  // дела по времени: каждое идёт свои миллисекунды и само заканчивается
  T = T.filter(w => { if (w.my !== cur) { w.no(STOP); return false; } w.t0 = w.t0 || t; const k = Math.min(1, (t - w.t0) / w.ms); w.f(k, t); if (k < 1) return true; w.ok(); return false; });
  if (W.live) { if (W.still < .6) { step(dt / 2); step(dt / 2); for (const b of P) if (b.on) draw(b); } }
  sway.forEach(s => { s.v += (-s.k * (s.a - s.to) - s.c * s.v) * dt; s.a += s.v * dt; if (Math.abs(s.v) > .02 || Math.abs(s.a - s.to) > .02) put(s.e, 'rotate', `${s.a.toFixed(3)}deg`); });
  if (L) { const g = L.g; g.clearRect(0, 0, vw, vh); if (dust.length) { dust.forEach(p => { p.vy += 420 * dt; p.vx *= 1 - 1.5 * dt; p.x += p.vx * dt; p.y = Math.min(vh - 1, p.y + p.vy * dt); p.l -= dt; g.fillStyle = `rgba(${p.c},${clamp(p.l * 1.4, 0, .85).toFixed(2)})`; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill(); }); dust = dust.filter(p => p.l > 0); } }
  raf = requestAnimationFrame(loop); };

/* ---------- карточка L ---------- */
let answer = null;
const card = () => { const c = el('div', 'lhi bek-c', '<button type="button" class="lhi-x" aria-label="Закрыть и вернуть сайт">×</button><p class="lhi-h"><b>L</b><span>чинит сайт</span></p><p class="lhi-t" aria-live="polite"><span class="t"></span><span class="g" aria-hidden="true"></span></p><div class="lt-b"></div>');
  c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'L чинит сайт'); c.style.zoom = z; c.hidden = true;
  c.addEventListener('click', e => { if (e.target.closest('.lhi-x')) return stop(); const b = e.target.closest('.lt-b button'); if (b && answer) { const f = answer; answer = null; f(+b.dataset.i); } });
  return c; };
// карточка выезжает снизу и поднимает всё, что на ней лежит
const rise = async () => { const c = L.c; if (!c.hidden) return; c.hidden = false; const r = c.getBoundingClientRect(), h = r.height / z, b = L.cb = Object.assign(box((r.left + r.width / 2) / z, vh + h, r.width / z / 2, h / 2, 0), {}); L.fit(); b.y = b.home + h + 30; upd(b); W.b.push(b);
  const e0 = W.e; W.e = 0; await tween(700, k => { const off = (1 + Math.cos(Math.PI * k)) / 2 * (h + 30); c.style.transform = `translateY(${off.toFixed(1)}px)`; const y = b.home + off; b.vy = k < 1 ? (y - b.y) * 60 : 0; b.y = y; upd(b); wake(); }); W.e = e0; };
const say = async (txt, btns = []) => { const c = L.c, t = $('.t', c), g = $('.g', c), my = cur; t.textContent = ''; g.textContent = txt; c.classList.add('wait'); $('.lt-b', c).innerHTML = btns.map((b, i) => `<button type="button" data-i="${i}"${i === btns.length - 1 ? ' class="go"' : ''}>${b}</button>`).join(''); $('.lt-b', c).hidden = !btns.length;
  L.fit(); await rise(); L.fit();
  if (RM) t.textContent = txt; else for (let i = 1; i <= txt.length; i++) { t.textContent = txt.slice(0, i); g.textContent = txt.slice(i); if (i % 3 === 0) SND.key(); await new Promise(r => setTimeout(r, 17)); if (my !== cur) throw STOP; }
  g.textContent = ''; c.classList.remove('wait'); if (!btns.length) return; $('.lt-b .go', c).focus({preventScroll: true});
  const i = await new Promise((ok, no) => { answer = ok; L.no = no; }); if (my !== cur) throw STOP; return i; };

/* ---------- поломка ---------- */
const title = () => $('.hero .name') || $('main h1');
const crash = async again => { const head = title(), par = head.parentElement; cls(par, 'bek-par');
  const chs = $$('.ch', head).length ? $$('.ch', head) : split(head, true), words = $$('.hero .lead, .wk-top .lead, .dl-in p').filter(e => { const r = e.getBoundingClientRect(); return r.top < vh * z && r.height; }).flatMap(e => split(e));
  // надпись остаётся на стене там, где было имя
  const err = add(par, el('p', 'bek-err', 'ОШИБКА 0xBEK<small></small>'), true); $('small', err).textContent = again ? 'сайт развалился. Опять' : 'сайт развалился'; err.setAttribute('role', 'alert');
  Object.assign(err.style, {left: head.offsetLeft + 'px', top: head.offsetTop + 'px', opacity: 0});
  { const first = chs[0].getBoundingClientRect(), end = chs[chs.length - 1].getBoundingClientRect(), wide = Math.max((end.right - first.left) / z, Math.min(vw * .6, 560)); err.style.fontSize = '100px'; const k = clamp(Math.min(wide, vw - head.getBoundingClientRect().left / z - 20) / err.offsetWidth, .2, 1.6); err.style.fontSize = 100 * k + 'px'; }
  const list = [];
  const take = (arr, o) => arr.forEach((e, i) => { const b = piece(e, typeof o === 'function' ? o(e, i) : o); if (b) list.push(b); });
  const late = Math.floor(rnd(2, chs.length - 1));
  take(chs, (e, i) => ({glyph: 1, snow: 1, at: i === late ? 1.25 : .05 + rnd(0, .42)}));
  take($$('.nav > b, .nav-tools > *, .nav nav a').filter(e => e.getClientRects().length), () => ({at: rnd(.25, .95)}));
  take($$('.hero .kicker, .wk-top .back, .dl-tx .chap'), () => ({at: rnd(.15, .5), text: 1}));
  take(words, () => ({at: rnd(.3, .95)}));
  take($$('.hero .btn, .dl-tx .btn, .wk-bar [role=tab], .subtabs [role=tab]'), () => ({at: rnd(.4, .9)}));
  take($$('.hero .log li, .grid-reel > *'), () => ({at: rnd(0, .3), thru: 1}));
  take($$('.ny-gifts .ny-g'), () => ({at: rnd(.4, .8), kx: .9, ky: .8, dy: .1}));
  take($$('.ny-elka'), () => ({at: .62, kx: .62, ky: .9, dy: .06, tip: 1}));
  P = list.slice(0, 90); P.forEach(b => { cls(b.e, 'bek-p'); set(b.e, 'translate', 'none'); set(b.e, 'rotate', 'none'); });
  P.forEach(b => { const r = b.e.getBoundingClientRect(); b.cx = (r.left + r.width / 2) / z; b.cy = (r.top + r.height / 2) / z; }); P.forEach(draw);
  const far = 600; W.b = [...P, Object.assign(box(vw / 2, vh + far, vw + far, far, 0), {}), box(-far, vh / 2, far, vh * 3, 0), box(vw + far, vh / 2, far, vh * 3, 0)]; W.b.forEach(upd);
  W.ghost.clear(); P.forEach((a, i) => P.forEach((b, j) => { if (j > i && touch(a, b)) W.ghost.add(i * 512 + j); }));
  W.g = 2500; W.e = .24; W.live = true; W.still = 0;
  // удар
  SND.glitch(); tone(48, .6, 'sine', .14, -14); noise(.28, .1); cls(root, 'bek-dark'); L.dim.style.opacity = 1; if (theme) delete root.dataset.theme;
  if (RM) { P.forEach(b => set(b.e, 'visibility', 'hidden')); err.style.opacity = 1; W.live = false; return; }
  tween(420, k => { const a = (1 - k) * 9; put(body, 'translate', k < 1 ? `${(Math.sin(k * 38) * a).toFixed(1)}px ${(Math.cos(k * 31) * a * .7).toFixed(1)}px` : 'none'); }).catch(() => {});
  // то, что держится на гвозде, повисает и качается
  const hang = (e, to, v, kk, cc, org) => { if (!e) return; if (org) set(e, 'transform-origin', org); set(e, 'rotate', '0deg'); sway.push({e, a: 0, v, to, k: kk, c: cc}); };
  { const pic = $('.hero-pic'); pic && pic.classList.add('bek-hang'); undo.push(() => pic && pic.classList.remove('bek-hang')); hang(pic, vw < 700 ? 15 : 23, 60, 30, 1.1, '2.4% .4%'); } hang($('.ny-top'), vw < 700 ? 13 : 6.5, 18, 26, 1.7, '0 30px'); hang($('.lamp'), 0, 150, 22, .7); hang($('.dl-sc'), 7, 30, 30, 1.5, '2% 0');
  P.forEach(b => setTimeout(() => { if (b.my !== cur) return; b.on = true; { const i = P.indexOf(b); W.b.forEach((q, j) => { if (j !== i && q.im && q.on && !q.thru && touch(b, q)) W.ghost.add(Math.min(i, j) * 512 + Math.max(i, j)); }); } b.vx = rnd(-130, 130); b.vy = rnd(-40, 60); b.w = rnd(-2.6, 2.6); if (b.e.matches('.ny-elka')) b.w = -1.5; wake(); if (b.snow) { noise(.04, .03); for (let i = 0; i < 9; i++) puff(b.x + rnd(-b.hw, b.hw), b.t, 1, 10); } }, b.at * 1000, b.my = cur));
  setTimeout(my => { if (my === cur) { err.style.opacity = 1; err.animate([{scale: 1.25, opacity: 0}, {scale: 1, opacity: 1}], {duration: 170, easing: 'cubic-bezier(.2,.8,.3,1)'}); SND.err(); } }, 520, cur);
  await pause(2250); };

// всё летит на место. where: сдвиг для каждого куска, если L решил расставить по-своему
const gather = (ms, where) => { W.live = false; W.drag = null; const from = P.map(b => { let a = b.a % (Math.PI * 2); if (a > Math.PI) a -= Math.PI * 2; if (a < -Math.PI) a += Math.PI * 2; return {x: b.x, y: b.y, a, d: rnd(0, .3)}; }), goal = P.map(b => where && where.get(b) || [b.ox, b.oy]);
  if (RM) P.forEach(b => put(b.e, 'visibility', 'visible'));
  sway.forEach(s => { s.to = 0; s.k = 60; s.c = 11; }); $$('.bek-err').forEach(e => e.style.opacity = 0); $$('.bek-hang').forEach(e => e.classList.remove('bek-hang'));
  return tween(ms, k => P.forEach((b, i) => { const f = from[i], q = inOut(clamp((k - f.d) / (1 - .3), 0, 1)); b.x = f.x + (goal[i][0] - f.x) * q; b.y = f.y + (goal[i][1] - f.y) * q; b.a = f.a * (1 - q); draw(b); })); };
// весь первый экран поворачивается вокруг середины
const frame = () => { put(body, 'transform-origin', `50% ${vh / 2}px`); put(body, 'clip-path', `inset(0 0 calc(100% - ${vh}px) 0)`); };
const turn = (a, b, ms) => { frame(); return tween(ms, k => { const q = inOut(k); put(body, 'rotate', `${(a + (b - a) * q).toFixed(2)}deg`); put(body, 'scale', (1 - .26 * Math.sin(Math.PI * q)).toFixed(4)); if (k === 1 && b % 360 === 0) ['rotate', 'scale'].forEach(p => body.style.removeProperty(p)); }); };
const whoosh = up => { noise(.55, .035); tone(up ? 180 : 420, .6, 'sine', .035, up ? 420 : -260); }, clack = () => { tone(140, .08, 'square', .05, -60); setTimeout(() => tone(90, .12, 'sine', .08, -30), 40); };

/* имя пять раз и лампа размером с дверь */
const five = async () => { const head = title(), par = head.parentElement, top = head.getBoundingClientRect().top / z, h = head.offsetHeight * 1.07, room = vh - top - (vw < 700 ? 190 : 24); let r = 1; const sum = q => 1 + q + q * q + q ** 3 + q ** 4; if (h * 5 > room) for (r = 1; r > .3 && h * sum(r) > room; r -= .01);
  const keep = new Set([head, $('.hero-grid'), $('.ny-snow'), ...$$('.bek-err')]), hide = [...par.children, ...$$('.hero-text, .ny-elka, .ny-gifts'), ...$$('main > *').filter(e => !e.contains(head))].filter(e => !keep.has(e) && !e.contains(head));
  hide.forEach(e => set(e, 'visibility', 'hidden'));
  let y = head.offsetTop; for (let i = 1; i < 5; i++) { y += h * Math.pow(r, i - 1); const c = head.cloneNode(true); c.removeAttribute('style'); c.classList.add('bek-dup'); $$('.ny-cap', c).forEach(q => q.remove()); c.setAttribute('aria-hidden', 'true'); Object.assign(c.style, {left: head.offsetLeft + 'px', top: y + 'px', width: head.offsetWidth + 'px'}); put(c, 'translate', 'none'); c.style.scale = Math.pow(r, i); add(par, c); tone(300 + i * 70, .05, 'square', .035); await pause(150); }
  $$('.nav nav a:not(.go)').forEach(a => { const t = a.textContent; a.textContent = 'Написать'; undo.push(() => { a.textContent = t; }); });
  const lamp = $('.lamp'), bulb = $('.lamp svg'); if (lamp && bulb) { const rb = bulb.getBoundingClientRect(), w = rb.width / z || 44, hh = rb.height / z || 84, S = Math.min(vh * .62 / hh, vw * (vw < 700 ? .4 : .24) / w), r2 = lamp.getBoundingClientRect(), mid = (r2.left + r2.width / 2) / z, shift = Math.min(0, vw - 14 - mid - w * S / 2);
    cls(lamp, 'bek-lit'); set(bulb, 'transform-origin', '50% 0'); set(bulb, 'scale', '1'); set(lamp, 'translate', 'none'); set(lamp, 'z-index', '6'); SND.lampOn(); const s = sway.find(q => q.e === lamp); if (s) { s.k = 9; s.c = .5; s.v = 26; }
    await tween(900, k => { const q = spring(k); put(bulb, 'scale', (1 + (S - 1) * q).toFixed(3)); put(lamp, 'translate', `${(shift * Math.min(1, q)).toFixed(1)}px 0`); }); } };

/* по алфавиту */
const abc = () => { const M = new Map(), sort = list => { if (list.length < 2) return; const s = [...list].sort((a, b) => a.e.textContent.trim().localeCompare(b.e.textContent.trim(), 'ru')), by = [...list].sort((a, b) => a.ox - b.ox); let x = by[0].ox - by[0].hw; const gap = (by[by.length - 1].ox + by[by.length - 1].hw - x - by.reduce((q, b) => q + b.hw * 2, 0)) / (by.length - 1); s.forEach(b => { M.set(b, [x + b.hw, b.oy]); x += b.hw * 2 + gap; }); };
  const row = sel => P.filter(b => b.e.matches(sel)); const chs = row('.name .ch, h1 .bek-w'); const rows = {}; chs.forEach(b => (rows[Math.round((b.cy) / 20)] ||= []).push(b)); Object.values(rows).forEach(sort); sort(row('.nav nav a'));
  const lines = {}; P.filter(b => b.e.matches('.lead .bek-w, .dl-in .bek-w')).forEach(b => (lines[Math.round(b.cy / 8)] ||= []).push(b)); Object.values(lines).forEach(sort); const bt = {}; row('.btns .btn').forEach(b => (bt[Math.round(b.cy / 8)] ||= []).push(b)); Object.values(bt).forEach(sort); return M; };

/* выключить и включить: картинка схлопывается в полоску, как в старом телевизоре */
const offOn = async () => { const off = L.off, line = off.firstChild; frame(); tone(1500, .03, 'square', .05); tone(700, .3, 'sine', .04, -640);
  await tween(170, k => put(body, 'scale', `1 ${(1 - out3(k) * .994).toFixed(4)}`)); off.classList.add('on'); L.dim.style.opacity = 0; await tween(190, k => { line.style.width = (100 - 99 * inOut(k)) + '%'; }); line.style.visibility = 'hidden'; restore(); await pause(850);
  SND.lampOn(); line.style.visibility = ''; await tween(150, k => { line.style.width = (1 + 99 * out3(k)) + '%'; }); frame(); put(body, 'scale', '1 .006'); off.classList.remove('on'); await tween(260, k => put(body, 'scale', `1 ${(.006 + .994 * back(k)).toFixed(4)}`)); clean(); };
const clean = () => ['rotate', 'scale', 'translate', 'transform-origin', 'clip-path'].forEach(p => body.style.removeProperty(p));

/* лишние винтики */
const SCREW = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M10.6 10.500h4.800l-.7 11.200L13 25l-1.700-3.300z" fill="#b9b2ac" stroke="#5d5652" stroke-width=".7"/><path d="M10.700 13.300l4.600 1.500M10.900 16l4.300 1.500M11 18.700l4 1.400" stroke="#5d5652" stroke-width=".9"/><path d="M5 9.500C5 5 8.600 2.500 13 2.500S21 5 21 9.500c0 1-.6 1.500-1.600 1.500H6.600C5.600 11 5 10.500 5 9.500z" fill="#e4deda" stroke="#5d5652" stroke-width=".8"/><path d="M9.500 6.600h7" stroke="#5d5652" stroke-width="1.700" stroke-linecap="round"/></svg>';
const screws = () => { if (RM) return; P = [0, 1, 2].map(i => { const e = el('i', 'bek-s', SCREW); e.style.zoom = z; L.o.append(e); const x = clamp(vw * .5 + (i - 1) * rnd(50, 120), 30, vw - 30), b = Object.assign(box(x, -30 - i * 90, 11.5, 16, 1), {e, cx: 19, cy: 19, dx: 0, dy: 0, ding: 1}); b.w = rnd(-9, 9); b.vx = rnd(-120, 120); b.a = rnd(0, 6); upd(b); return b; });
  W.b = [...P, ...W.b.filter(b => !b.im)]; W.ghost.clear(); W.g = 2500; W.e = .42; W.live = true; wake(); };

/* ---------- порядок сцен ---------- */
const scenes = [
  async () => { await say('Вижу. Сейчас починю.'); await pause(650); whoosh(true); await Promise.all([gather(1000), turn(0, 180, 1050)]); clack(); L.dim.style.opacity = 0;
    await say('Готово! Всё на своих местах.', ['Стало хуже']); await say('Вы абсолютно правы! Исправляю.'); await pause(550); whoosh(false); await turn(180, 360, 850); clean(); clack(); await pause(200); await five();
    await say(($('.hero .name') ? 'Имя' : 'Заголовок') + ' вернул, с запасом. Лампу сделал заметнее.', ['Опять не то']); },
  async () => { await say('Опять? Теперь ясно: виновата гравитация. Отключаю.'); await pause(350); tone(90, 1.1, 'sine', .06, 260); const top = box(vw / 2, -600, vw + 600, 600, 0); upd(top); W.b.push(top); W.g = 0; W.e = .86; W.soft = 1; P.forEach(b => { b.vy = rnd(-190, -60); b.vx = rnd(-80, 80); b.w = rnd(-1.1, 1.1); }); wake(); $$('.bek-err').forEach(e => e.style.opacity = 0);
    await say('Готово! Больше ничего не упадёт. Проверьте, всё можно толкать.', ['Верните гравитацию']); W.b = W.b.filter(b => b !== top); W.g = 3000; W.e = .2; wake(); await say('Вы абсолютно правы! Возвращаю.'); await pause(900); whoosh(true); await gather(1000, abc()); clack(); L.dim.style.opacity = 0;
    await say('И навёл порядок: теперь всё по алфавиту.', ['А как было?']); }];

const restore = () => { P.forEach(b => b.e.classList && b.e.classList.contains('bek-s') && b.e.remove()); P = []; W.live = false; W.b = W.b.filter(b => !b.im); W.drag = null; sway = []; dust = []; while (undo.length) undo.pop()(); if (theme) root.dataset.theme = theme; if (y0 > 40) scrollTo({top: y0, behavior: 'instant'}); };
const stop = () => { if (!on) return; cur++; on = false; cancelAnimationFrame(raf); answer = null; L.no && L.no(STOP); T.forEach(w => w.no(STOP)); T = []; restore(); clean(); L.o.remove(); L = null; W.b = []; root.classList.remove('bek-on'); body.style.paddingRight = ''; const l = $('.lamp'); if (l) l.style.marginRight = ''; removeEventListener('resize', sized); removeEventListener('keydown', keys, true); was && was.focus && was.focus({preventScroll: true}); };
const sized = () => { if (Math.abs(innerWidth - L.iw) > 2 || Math.abs(innerHeight - L.ih) > 130 || root.dataset.skin) stop(); };
const keys = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stop(); } };

const start = async k => { if (on || root.dataset.skin || !title()) return; on = true; const my = ++cur; was = document.activeElement; theme = root.dataset.theme || null; y0 = scrollY; undo = []; T = []; dust = []; sway = [];
  const bar = innerWidth - root.clientWidth; if (scrollY > 1) { scrollTo({top: 0, behavior: 'smooth'}); for (let i = 0; i < 40 && scrollY > 1; i++) await new Promise(r => setTimeout(r, 20)); scrollTo({top: 0, behavior: 'instant'}); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); if (my !== cur) return; }
  root.classList.add('bek-on'); if (bar > 0) { body.style.paddingRight = bar / (+getComputedStyle(body).zoom || 1) + 'px'; const l = $('.lamp'); if (l) l.style.marginRight = bar + 'px'; }
  z = +getComputedStyle(body).zoom || 1; vw = (innerWidth - bar) / z; vh = innerHeight / z;
  const o = el('div', 'bek'), dim = el('div', 'bek-dim'), cv = el('canvas'), off = el('div', 'bek-off', '<i></i>'), c = card(); o.dataset.native = ''; o.append(dim, cv, off, c); root.append(o); const q = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * q; cv.height = innerHeight * q; const g = cv.getContext('2d'); g.scale(q * z, q * z);
  L = {o, dim, off, c, g, iw: innerWidth, ih: innerHeight, cb: null, fit: () => { const b = L.cb; if (!b) return; const h = c.offsetHeight, bt = parseFloat(getComputedStyle(c).bottom) || 16; b.hh = h / 2; b.home = vh - bt - h / 2; b.y = b.home; b.vy = 0; upd(b); wake(); }};
  addEventListener('resize', sized); addEventListener('keydown', keys, true);
  // хватаем и бросаем куски
  const pt = e => [e.clientX / z, e.clientY / z], find = (x, y) => { for (let i = P.length - 1; i >= 0; i--) { const b = P[i]; if (!b.on) continue; const c = Math.cos(b.a), s = Math.sin(b.a), dx = x - b.x, dy = y - b.y, lx = dx * c + dy * s, ly = -dx * s + dy * c; if (Math.abs(lx) < b.hw + 7 && Math.abs(ly) < b.hh + 7) return {b, lx, ly}; } };
  o.addEventListener('pointerdown', e => { if (e.target.closest('.bek-c')) return; const [x, y] = pt(e), f = W.live && find(x, y); if (f) { W.drag = {...f, x, y}; wake(); o.classList.add('hold'); try { o.setPointerCapture(e.pointerId); } catch (q) {} } else if (answer) { c.classList.remove('nudge'); void c.offsetWidth; c.classList.add('nudge'); } });
  o.addEventListener('pointermove', e => { const [x, y] = pt(e); if (W.drag) { W.drag.x = clamp(x, 4, vw - 4); W.drag.y = clamp(y, 4, vh - 4); wake(); } else if (e.pointerType === 'mouse') o.classList.toggle('grab', !!(W.live && find(x, y))); });
  ['pointerup', 'pointercancel'].forEach(t => o.addEventListener(t, () => { W.drag = null; o.classList.remove('hold'); }));
  last = performance.now(); raf = requestAnimationFrame(loop);
  try { let n = k === undefined ? times++ : k; for (;;) { await crash(n > 0); await scenes[n % scenes.length](); await say('Тогда проверенный способ: выключу и включу.'); await pause(500); await offOn(); screws();
      // сайт снова живой: карточка больше ничего не загораживает
      root.classList.remove('bek-on'); body.style.paddingRight = ''; { const l = $('.lamp'); if (l) l.style.marginRight = ''; } o.classList.add('free'); $('.lhi-h span', c).textContent = 'починил сайт';
      const k = await say('Заработало. Больше не трогайте. Три винтика остались лишние, бывает.', ['Сломать ещё раз', 'Заказать сайт']);
      if (k === 1) { stop(); return window.BEK.order(); }
      stop(); return setTimeout(() => start(), 60); }
  } catch (e) { if (e !== STOP) { stop(); throw e; } } };
window.BEK.noir = {start, stop, W};
})();
