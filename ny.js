/* Новый год на сайте: снег, гирлянда, ёлка с подарками, отсчёт и полночь.
   Включается атрибутом data-ny у <html>. Дизайны «Мемы» и Windows 98 получают свои украшения. */
(() => {
const root = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const base = document.currentScript.src.replace(/[^/]*$/, ''), ver = (document.currentScript.src.match(/\?.*/) || [''])[0];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const on = () => root.hasAttribute('data-ny'), noir = () => on() && !root.dataset.skin, light = () => root.dataset.theme === 'light';
const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const zoom = () => +getComputedStyle(document.body).zoom || 1;
const rnd = (a, b) => a + (b - a) * Math.random();
const now = () => Date.now() + (window.NYSHIFT || 0);
const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c;
const NY = window.NY = {h: {el, $, $$, rnd, RM, zoom, base}};

/* ---------- время ---------- */
const d0 = new Date(now()), Y = d0.getMonth() === 11 ? d0.getFullYear() + 1 : d0.getFullYear(), T0 = +new Date(Y, 0, 1);
const left = () => { const ms = T0 - now(); if (ms <= 0) return null;
  const s = Math.floor(ms / 1000), p = n => String(n).padStart(2, '0'), d = Math.floor(s / 86400);
  return {ms, d, days: d ? `${d} ${plural(d, 'день', 'дня', 'дней')}` : '', hms: `${p(Math.floor(s / 3600) % 24)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`}; };
Object.assign(NY, {left, year: Y, now, plural});

/* ---------- звук: колокольчики считаются в браузере, слушаются кнопки звука ---------- */
let ac = null, gest = false;
['pointerdown', 'keydown'].forEach(t => addEventListener(t, () => { gest = true; }, {capture: true, passive: true}));
const sndOn = () => { const b = $('#sndBtn'); if (b) return b.getAttribute('aria-pressed') !== 'false'; try { return localStorage.sound !== 'off'; } catch (e) { return true; } };
const audio = () => { if (!gest || !sndOn()) return null; if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); } if (ac.state === 'suspended') ac.resume(); return ac; };
const ring = (f, vol, dur, parts, type = 'sine') => { const a = audio(); if (!a) return; const t = a.currentTime + .005;
  parts.forEach(([m, v, k = 1]) => { const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f * m;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur * k);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur * k + .05); }); };
const bell = f => ring(f, .075, 1.5, [[1, 1], [2.76, .32, .5], [5.4, .12, .25]]);
const strike = () => ring(174.6, .15, 3.4, [[.5, .55], [1, 1], [1.19, .5, .8], [1.5, .34, .7], [2, .45, .6], [2.74, .26, .4], [3.76, .14, .3]]);
const beep = f => ring(f, .05, .16, [[1, 1]], 'square');
Object.assign(NY, {ring, bell, beep, strike, sndOn});
// «Jingle Bells», мелодия 1857 года: нота и длина
const N = {c: 523.25, d: 587.33, e: 659.26, f: 698.46, g: 783.99};
const TUNE = 'e1 e1 e2 e1 e1 e2 e1 g1 c1.5 d.5 e4 f1 f1 f1.5 f.5 f1 e1 e1.5 e.5 e1 d1 d1 e1 d2 g2 e1 e1 e2 e1 e1 e2 e1 g1 c1.5 d.5 e4 f1 f1 f1.5 f.5 f1 e1 e1.5 e.5 g1 g1 f1 d1 c4'.split(' ').map(s => [N[s[0]], +s.slice(1)]);
let step = 0; NY.next = () => { bell(TUNE[step][0]); step = (step + 1) % TUNE.length; };

/* ---------- лампочка: одна картинка на гирлянду и верхушку ёлки ---------- */
const defs = el('div', '', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="ny-m" x1="0" x2="1"><stop offset="0" stop-color="#3d2f22"/><stop offset=".34" stop-color="#e8cf9e"/><stop offset=".58" stop-color="#a07a45"/><stop offset="1" stop-color="#33251a"/></linearGradient>
<radialGradient id="ny-g" cx="50%" cy="54%" r="58%"><stop offset="0" stop-color="#fffdf0"/><stop offset=".34" stop-color="#ffe9ac"/><stop offset=".72" stop-color="#ffbe4d"/><stop offset="1" stop-color="#f08a1c"/></radialGradient>
<symbol id="ny-lamp" viewBox="0 0 24 43"><path d="M8 0h8v3.2h1.2v2H16v1.6h1.2v2H16V11H8V8.800H6.800v-2H8V5.200H6.800v-2H8z" fill="url(#ny-m)"/><path d="M8.300 10.600h7.400c.5 5.600 6.600 9.600 6.600 18.200A10.300 11 0 0 1 12 40.500 10.300 11 0 0 1 1.700 28.800c0-8.600 6.100-12.600 6.600-18.200z" fill="url(#ny-g)" stroke="#ffdf9a" stroke-width=".6" stroke-opacity=".7"/><path d="M9.500 14.500 8 27l2.700-5 1.300 6 1.300-6 2.700 5-1.500-12.500" fill="none" stroke="#fff" stroke-width=".9" stroke-linejoin="round" opacity=".95"/><path d="M5 24.500c.5-3 1.800-5.300 3-7.300" fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round" opacity=".85"/></symbol></defs></svg>`).firstChild;
const LAMP = '<svg aria-hidden="true"><use href="#ny-lamp"/></svg>';

/* ---------- снег ---------- */
const hero = $('.hero'), name = $('.hero .name');
const snow = hero && el('canvas', 'ny-snow'); let sx = null, flakes = [], W = 0, H = 0, seen = true, raf = 0, last = 0, wind = 0, mx = -999, my = -999, mvx = 0;
const sprite = c => { const s = el('canvas'); s.width = s.height = 32; const g = s.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  r.addColorStop(0, `rgba(${c},1)`); r.addColorStop(.42, `rgba(${c},.82)`); r.addColorStop(1, `rgba(${c},0)`); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return s; };
const WHITE = sprite('255,255,255');
// для светлой темы: настоящие кристаллы, точки на белом похожи на соринки
const crystal = c => { const s = el('canvas'); s.width = s.height = 48; const g = s.getContext('2d'); g.translate(24, 24); g.strokeStyle = `rgb(${c})`; g.lineCap = 'round'; g.lineWidth = 2.6;
  for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -21); [9, 15].forEach(y => { g.moveTo(0, -y); g.lineTo(-5, -y - 5); g.moveTo(0, -y); g.lineTo(5, -y - 5); }); g.stroke(); } return s; };
const BLUE = crystal('126,152,198');
const newFlake = (top) => { const d = Math.pow(Math.random(), 1.7); return {x: rnd(-40, W + 40), y: top ? -8 : rnd(-10, H), d, r: 1 + d * 2.7, v: 16 + d * 44, p: rnd(0, 6.3), a: .38 + d * .55}; };
const sizeSnow = () => { if (!snow) return; const w = hero.offsetWidth, h = hero.offsetHeight; if (!w || (w === W && h === H)) return; W = w; H = h;
  const q = Math.min(1.5, devicePixelRatio || 1); snow.width = Math.round(W * q); snow.height = Math.round(H * q); sx = snow.getContext('2d'); sx.setTransform(q, 0, 0, q, 0, 0);
  const n = Math.max(38, Math.min(150, Math.round(W * H / 7600))); flakes = Array.from({length: n}, () => newFlake(false)); };

/* шапки снега на буквах: ищем верх каждой буквы, снег растёт и сметается мышкой */
let cap = null, landed = RM;
const capCv = el('canvas', 'ny-cap');
const buildCap = () => {
  if (!name || !noir() || !landed) return; const chs = $$('.ch', name), cs = getComputedStyle(name), w = name.offsetWidth, h = name.offsetHeight; if (!w) return;
  const up = cs.textTransform === 'uppercase' ? s => s.toUpperCase() : s => s, spans = chs.length ? chs.map(s => ({t: up(s.textContent), x: s.offsetLeft, y: s.offsetTop, w: s.offsetWidth, h: s.offsetHeight})) : [{t: up(name.textContent), x: 0, y: 0, w: 0, h}];
  const Q = Math.min(2.5, Math.max(1, (devicePixelRatio || 1) * zoom())), c = el('canvas'), g = c.getContext('2d', {willReadFrequently: true});
  let fs = parseFloat(cs.fontSize); const font = f => `${cs.fontWeight} ${f}px ${cs.fontFamily}`;
  if (chs.length) { g.font = font(100); const m = spans.reduce((s, q) => s + g.measureText(q.t).width - 1, 0); fs = 100 * spans.reduce((s, q) => s + q.w, 0) / m; }
  const pad = Math.round(fs * .2), cw = Math.round(w * Q), chh = Math.round((h + pad) * Q); c.width = cw; c.height = chh; g.scale(Q, Q); g.font = font(fs); g.fillStyle = '#000'; g.textBaseline = 'alphabetic';
  const M = g.measureText('Б'), A = M.fontBoundingBoxAscent || fs * 1.193, D = M.fontBoundingBoxDescent || fs * .289;
  spans.forEach(s => g.fillText(s.t, s.x, pad + s.y + (s.h - A - D) / 2 + A));
  const px = g.getImageData(0, 0, cw, chh).data, y0 = new Float32Array(cw).fill(-1);
  for (let x = 0; x < cw; x++) for (let y = 0; y < chh; y++) if (px[(y * cw + x) * 4 + 3] > 120) { y0[x] = y; break; }
  // отрезки без резких перепадов
  const seg = []; let a = -1; for (let x = 0; x <= cw; x++) { const ok = x < cw && y0[x] >= 0, br = ok && a >= 0 && x > 0 && Math.abs(y0[x] - y0[x - 1]) > 3 * Q; if (a >= 0 && (!ok || br)) { if (x - a > 7 * Q) seg.push([a, x - 1]); a = -1; } if (ok && a < 0) a = x; }
  const T = new Float32Array(cw), hh = new Float32Array(cw), bb = new Float32Array(cw), HM = fs * .088 * Q, noise = (x, s) => .5 + .25 * Math.sin(x / s) + .25 * Math.sin(x / (s * .43) + s);
  seg.forEach(([l, r], k) => { const m = r - l, amp = .82 + .32 * ((k * 37) % 10) / 10;
    for (let x = l; x <= r; x++) { const x1 = Math.max(l, x - 3), x2 = Math.min(r, x + 3), sl = Math.abs(y0[x2] - y0[x1]) / Math.max(1, x2 - x1), e = Math.min(x - l, r - x), R = Math.min(HM * 1.15, m / 2), q = Math.min(1, e / R);
      T[x] = HM * amp * Math.max(0, 1 - sl * .95) * Math.sqrt(Math.max(0, 1 - (1 - q) * (1 - q))) * (.72 + .5 * noise(x, fs * .115 * Q)); bb[x] = (.007 + .019 * noise(x + 50, fs * .05 * Q)) * fs * Q * Math.min(1, e / (4 * Q)); } });
  for (let n = 0; n < 3; n++) seg.forEach(([l, r]) => { for (let x = l + 2; x < r - 1; x++) T[x] = (T[x - 2] + T[x - 1] + T[x] * 2 + T[x + 1] + T[x + 2]) / 6; });
  for (let x = 0; x < cw; x++) hh[x] = RM ? T[x] : 0;
  capCv.width = cw; capCv.height = chh; Object.assign(capCv.style, {top: -pad + 'px', width: w + 'px', height: (h + pad) + 'px'}); capCv.setAttribute('aria-hidden', 'true');
  if (capCv.parentNode !== name) name.append(capCv);
  cap = {Q, fs, pad, cw, chh, y0, T, h: hh, b: bb, seg, g: capCv.getContext('2d'), bits: [], dirty: true, t: 0}; drawCap(); };
const strip = (stops) => { const s = el('canvas'); s.width = 1; s.height = 64; const g = s.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 64); stops.forEach(([o, c]) => l.addColorStop(o, c)); g.fillStyle = l; g.fillRect(0, 0, 1, 64); return s; };
const SNOW = strip([[0, '#ffffff'], [.34, '#f7faff'], [.66, '#d9e5f7'], [.88, '#b4c6e4'], [1, '#93a8cf']]), SHADE = strip([[0, 'rgba(4,8,20,.42)'], [1, 'rgba(4,8,20,0)']]);
const drawCap = () => { const c = cap; if (!c) return; const g = c.g; g.clearRect(0, 0, c.cw, c.chh);
  c.seg.forEach(([l, r]) => { for (let x = l; x <= r; x++) { const h = c.h[x]; if (h < .6) continue; const y = c.y0[x]; g.drawImage(SHADE, 0, 0, 1, 64, x, y + c.b[x] - 1, 1, c.fs * .036 * c.Q); } });
  c.seg.forEach(([l, r]) => { for (let x = l; x <= r; x++) { const h = c.h[x]; if (h < .6) continue; g.drawImage(SNOW, 0, 0, 1, 64, x, c.y0[x] - h, 1, h + c.b[x]); } });
  c.bits.forEach(p => { g.globalAlpha = Math.min(1, p.l); g.drawImage(WHITE, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }); g.globalAlpha = 1; c.dirty = false; };
const sweep = (x, y, vx) => { const c = cap; if (!c) return; const cx = x * c.Q, cy = (y + c.pad) * c.Q, R = 17 * c.Q; let hit = 0;
  for (let i = Math.max(0, Math.floor(cx - R)); i < Math.min(c.cw, cx + R); i++) { if (c.y0[i] < 0 || c.h[i] < .6) continue; const top = c.y0[i] - c.h[i]; if (cy < top - 12 * c.Q || cy > c.y0[i] + 22 * c.Q) continue;
    const k = 1 - Math.abs(i - cx) / R, was = c.h[i]; c.h[i] = Math.max(0, was - c.T[i] * k * .75); hit += was - c.h[i]; if (Math.random() < .035 && c.bits.length < 160) c.bits.push({x: i, y: top + rnd(0, 6), r: rnd(1.2, 3.4) * c.Q, vx: rnd(-22, 22) * c.Q + vx * 5, vy: rnd(-46, -6) * c.Q, l: 1.6}); }
  if (hit > 1) c.dirty = true; };
if (name) name.addEventListener('pointermove', e => { if (!cap || !noir()) return; const r = name.getBoundingClientRect(), z = r.width / name.offsetWidth || 1; sweep((e.clientX - r.left) / z, (e.clientY - r.top) / z, Math.max(-30, Math.min(30, e.movementX || 0))); }, {passive: true});
if (hero) hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(), z = r.width / hero.offsetWidth || 1; mx = (e.clientX - r.left) / z; my = (e.clientY - r.top) / z; mvx += Math.max(-24, Math.min(24, e.movementX || 0)) * .5; }, {passive: true});
if (hero) hero.addEventListener('pointerleave', () => { mx = my = -999; });

const loop = t => { raf = 0; if (!noir() || !seen || document.hidden) return; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
  mvx *= .94; wind = 11 * Math.sin(t / 7300) + 7 * Math.sin(t / 2900 + 1) + mvx * 2.2;
  if (sx) { sx.clearRect(0, 0, W, H); const im = light() ? BLUE : WHITE, nx = name ? name.offsetLeft : 0, ny = name ? name.offsetTop : 0;
    flakes.forEach((f, i) => { f.p += dt * (1 + f.d); f.x += (wind * (.4 + f.d) + Math.sin(f.p) * 11) * dt; f.y += f.v * dt;
      const dx = f.x - mx, dy = f.y - my, q = dx * dx + dy * dy; if (q < 9000) { const k = (1 - q / 9000) * 95 * dt / Math.sqrt(q + 1); f.x += dx * k; f.y += dy * k * .6; }
      if (cap && f.d > .25 && f.d < .8) { const c = Math.round((f.x - nx) * cap.Q); if (c > 0 && c < cap.cw && cap.y0[c] >= 0) { const yy = cap.y0[c] / cap.Q - cap.pad + ny; if (f.y > yy - 3 && f.y < yy + 9) { for (let j = Math.max(0, c - 9); j < Math.min(cap.cw, c + 9); j++) if (cap.h[j] < cap.T[j]) { cap.h[j] = Math.min(cap.T[j], cap.h[j] + cap.T[j] * .16); cap.dirty = true; } flakes[i] = newFlake(true); return; } } }
      if (f.y > H + 10 || f.x < -60 || f.x > W + 60) { flakes[i] = newFlake(true); return; }
      if (im === BLUE) { if (f.d < .3) return; const r = 3 + f.r * 1.9; sx.globalAlpha = .3 + f.d * .5; sx.save(); sx.translate(f.x, f.y); sx.rotate(f.p * .5); sx.drawImage(im, -r, -r, r * 2, r * 2); sx.restore(); return; }
      sx.globalAlpha = f.a; sx.drawImage(im, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2); }); sx.globalAlpha = 1; }
  if (cap) { const c = cap; c.t += dt; if (c.t > .09) { c.t = 0; let g = false; for (let x = 0; x < c.cw; x++) if (c.h[x] < c.T[x]) { c.h[x] = Math.min(c.T[x], c.h[x] + (c.T[x] - c.h[x]) * .026 + c.T[x] * .002); g = true; } if (g) c.dirty = true; }
    if (c.bits.length) { c.bits.forEach(p => { p.vy += 520 * c.Q * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt; }); c.bits = c.bits.filter(p => p.l > 0 && p.y < c.chh + 10); c.dirty = true; }
    if (c.dirty) drawCap(); }
  raf = requestAnimationFrame(loop); };
const go = () => { if (!raf && noir() && !RM) { last = performance.now(); raf = requestAnimationFrame(loop); } };
if (hero && window.IntersectionObserver) new IntersectionObserver(es => { seen = es[0].isIntersecting; root.classList.toggle('ny-far', !seen); go(); }).observe(hero);
document.addEventListener('visibilitychange', go);

/* ---------- гирлянда играет мелодию ---------- */
const top = el('div', 'ny-top', '<div class="ny-box"><div class="ny-fir f1"></div><svg class="ny-w" aria-hidden="true" preserveAspectRatio="none"></svg><div class="ny-fir f2"></div><div class="ny-bulbs" role="group" aria-label="Гирлянда. Нажимайте на лампочки, зазвучит мелодия"></div></div>');
const bulbs = $('.ny-bulbs', top); let cnt = '', playing = 0;
const hit = b => { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); };
const layBulbs = () => { const w = top.offsetWidth; if (!w) return; const n = Math.max(7, Math.min(22, Math.round(w / (w < 700 ? 50 : 78)))), fh = $('.ny-fir', top).offsetHeight, bh = $('.ny-box', top).offsetHeight, key = n + '/' + fh; if (key === cnt) return; cnt = key;
  const P = Array.from({length: n}, (_, i) => { const k = (i * 61 % 17) / 17; return {k, x: (i + .5) / n * 100 + (k - .5) * 1.5, y: 90 + fh * .04 + fh * .11 * Math.sin(i * 1.9) + fh * .08 * k}; });
  bulbs.innerHTML = P.map(({k, x, y}, i) => `<button type="button" class="ny-b" tabindex="${i ? -1 : 0}" aria-label="Лампочка ${i + 1}" style="--x:${x.toFixed(2)}%;--y:${y.toFixed(1)}px;--r:${((k - .5) * 30).toFixed(1)}deg;--t:${(2.1 + k * 2.4).toFixed(2)}s;--d:${(-k * 5).toFixed(2)}s">${LAMP}</button>`).join('');
  const A = [{x: -4, y: P[0].y - 14}, ...P, {x: 104, y: P[n - 1].y - 10}].map(p => [p.x * 10, p.y + 4]);
  const d = A.map(([x, y], i) => { if (!i) return `M${x.toFixed(1)} ${y.toFixed(1)}`; const [a, b] = A[i - 1]; return `Q${((a + x) / 2).toFixed(1)} ${(Math.max(b, y) + fh * (.10 + .12 * ((i * 7) % 5) / 5)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; }).join('');
  const svg = $('.ny-w', top); svg.setAttribute('viewBox', `0 0 1000 ${bh}`); svg.innerHTML = `<path d="${d}"/><path d="${d}"/>`; };

bulbs.addEventListener('click', e => { const b = e.target.closest('.ny-b'); if (!b) return; NY.next(); hit(b); });
const elka = el('div', 'ny-elka', `<i></i><i class="o o1"></i><i class="o o2"></i><i class="o o3"></i><button type="button" class="ny-star" aria-label="Верхушка ёлки. Сыграть мелодию" title="Сыграть мелодию">${LAMP}</button>`);
const play = () => { clearTimeout(playing); if (elka.classList.contains('play')) { elka.classList.remove('play'); return; } elka.classList.add('play'); let i = 0; const bs = $$('.ny-b', bulbs);
  const next = () => { if (i >= TUNE.length || !elka.classList.contains('play')) { elka.classList.remove('play'); return; } const [f, d] = TUNE[i]; bell(f); const b = bs[(i * 5) % bs.length]; b && hit(b); i++; playing = setTimeout(next, d * 235); }; next(); };
$('.ny-star', elka).addEventListener('click', play); NY.play = play;

/* ---------- подарки ---------- */
const GIFTS = [['pod2', 'Открытка другу', 52, .36, 1], ['pod1', 'Предсказание на ' + Y, -9, .47, 2], ['pod3', 'Полночь прямо сейчас', 25, .43, 3]];
const gifts = el('div', 'ny-gifts', GIFTS.map(([f, t, l, w, z], i) => `<button type="button" class="ny-g" data-g="${f}" aria-label="Подарок: ${t}" style="--l:${l}%;--w:${w};--zi:${z};--p:${-i * 3}s"><i style="--im:url(ny/${f}-telo.webp)"></i><i class="k" style="--im:url(ny/${f}-kryshka.webp)"></i><span>${t}</span></button>`).join(''));
const FORTUNE = ['Ролик, снятый за пятнадцать минут, обгонит тот, что готовили неделю.', 'Клиент напишет первым. И сразу с задачей.', 'Правок будет ровно столько, сколько договорились.', 'Хорошая идея придёт ночью. Запишите её, утром она всё ещё будет хорошей.',
  'В марте кто-то скажет: «Где вы были раньше?»', 'Пароль вспомнится с первого раза.', 'То, что откладывали весь год, займёт один вечер.', 'Вас порекомендуют там, где вас ещё не знают.',
  'Отпуск случится. Телефон в нём промолчит.', 'Из сорока открытых вкладок понадобится одна. И она найдётся.', 'Нужный человек ответит в тот же день.', 'Проект запустится раньше срока. Такое тоже бывает.'];
let dlg = null, back = null, lastF = -1;
const closeDlg = () => { if (!dlg) return; const d = dlg; dlg = null; d.classList.remove('on'); setTimeout(() => d.remove(), RM ? 0 : 260); $$('.ny-g.open').forEach(g => g.classList.remove('open')); back && back.focus && back.focus({preventScroll: true}); back = null; };
const openDlg = (label, html, from) => { closeDlg(); back = from || document.activeElement; const d = dlg = el('div', 'ny-dlg'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', label);
  d.append(el('div', 'ny-paper', `<button type="button" class="ny-x" aria-label="Закрыть">×</button>${html}`)); document.body.append(d);
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.ny-x,[data-close]')) closeDlg(); });
  d.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = $$('button,a[href],input', d).filter(x => x.offsetWidth); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } });
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('on'))); return d; };
addEventListener('keydown', e => { if (e.key === 'Escape') { closeDlg(); endMid(); } });
const fortune = from => { const pick = () => { let i; do i = Math.floor(Math.random() * FORTUNE.length); while (i === lastF); lastF = i; return FORTUNE[i]; };
  const d = openDlg('Предсказание', `<h2>Предсказание на ${Y} год</h2><p class="ny-big" aria-live="polite">${pick()}</p><div class="ny-row"><button type="button" class="go" data-more>Вытянуть ещё</button><button type="button" data-close>Спасибо</button></div>`, from);
  $('[data-more]', d).addEventListener('click', () => { $('.ny-big', d).textContent = pick(); bell(N.g); }); $('[data-more]', d).focus({preventScroll: true}); };
// имя для открытки: только буквы, пробел, дефис и точка, чтобы в ссылку нельзя было вписать лишнее
const clean = s => (s || '').normalize('NFC').replace(/[^\p{L}\p{M} .\-’']/gu, '').replace(/\s+/g, ' ').trim().slice(0, 28);
const wish = to => (to ? to + ', с' : 'С') + `\u00a0Новым\u00a0${Y}\u00a0годом!`;
const linkFor = (to, by) => location.origin.replace('null', '') + location.pathname + '#s-novym-godom=' + encodeURIComponent(to) + (by ? '&ot=' + encodeURIComponent(by) : '');
const postcard = from => { const d = openDlg('Открытка другу', `<h2>Открытка другу</h2><p class="ny-big"></p><div class="ny-f"><label>Кому<input name="to" maxlength="28" autocomplete="off" placeholder="Айгерим"></label><label>От кого<input name="by" maxlength="28" autocomplete="off" placeholder="Можно не заполнять"></label></div><div class="ny-row"><button type="button" class="go" data-copy>Скопировать ссылку</button><a data-tg target="_blank" rel="noopener">Telegram</a><a data-wa target="_blank" rel="noopener">WhatsApp</a></div>`, from);
  const to = $('[name=to]', d), by = $('[name=by]', d), big = $('.ny-big', d), cp = $('[data-copy]', d);
  const upd = () => { const a = clean(to.value), b = clean(by.value), l = linkFor(a, b), t = wish(a) + ' Открытка здесь:'; big.textContent = wish(a); cp.textContent = 'Скопировать ссылку';
    $('[data-tg]', d).href = 'https://t.me/share/url?url=' + encodeURIComponent(l) + '&text=' + encodeURIComponent(wish(a)); $('[data-wa]', d).href = 'https://wa.me/?text=' + encodeURIComponent(t + ' ' + l); };
  to.addEventListener('input', upd); by.addEventListener('input', upd); upd();
  cp.addEventListener('click', async () => { const l = linkFor(clean(to.value), clean(by.value)); try { await navigator.clipboard.writeText(l); cp.textContent = 'Скопировано'; } catch (e) { cp.textContent = 'Не вышло, отправьте кнопкой рядом'; } });
  to.focus({preventScroll: true}); };
gifts.addEventListener('click', e => { const g = e.target.closest('.ny-g'); if (!g) return; g.classList.add('open'); bell(N.c); setTimeout(() => bell(N.e), 90); setTimeout(() => bell(N.g), 180);
  setTimeout(() => ({pod1: fortune, pod2: postcard, pod3: () => { midnight(false); setTimeout(() => g.classList.remove('open'), 900); }})[g.dataset.g](g), RM ? 0 : 420); });
// пришли по ссылке-открытке
const received = () => { const m = location.hash.match(/^#s-novym-godom=([^&]*)(?:&ot=(.*))?$/); if (!m || !on()) return; let to = '', by = ''; try { to = clean(decodeURIComponent(m[1])); by = clean(decodeURIComponent(m[2] || '')); } catch (e) {}
  try { localStorage.lhi = '1'; } catch (e) {} history.replaceState(null, '', location.pathname + location.search);
  // в Windows 98 открытка приходит обычным окном с сообщением
  if (root.dataset.skin === 'w98') { const c = () => SK.w98 ? SK.w98.card(wish(to), by) : setTimeout(c, 200); return c(); }
  const d = openDlg('Новогодняя открытка', '<h2>Вам открытка</h2><p class="ny-big"></p><p class="ny-sub">Пусть в новом году всё получается с первого раза.</p><div class="ny-row"><button type="button" class="go" data-close>Посмотреть сайт</button><button type="button" data-back>Отправить свою</button></div>');
  $('.ny-big', d).textContent = wish(to); if (by) $('.ny-sub', d).append(el('br'), document.createTextNode('От кого: ' + by)); $('[data-back]', d).addEventListener('click', () => postcard()); $('.go', d).focus({preventScroll: true}); firework(5); };

/* ---------- салют ---------- */
let fw = null;
const firework = (sec = 6) => { if (RM) return; if (fw) { fw.end = performance.now() + sec * 1000; return; }
  const c = el('canvas', 'ny-fw'); c.setAttribute('aria-hidden', 'true'); document.body.append(c); const w = c.offsetWidth, h = c.offsetHeight, q = Math.min(1.5, devicePixelRatio || 1); c.width = w * q; c.height = h * q; const g = c.getContext('2d'); g.scale(q, q); g.lineCap = 'round';
  const P = [], R = [], COL = ['255,214,130', '255,244,222', '255,92,80', '120,170,255', '255,170,70']; fw = {end: performance.now() + sec * 1000}; let next = 0, t0 = performance.now();
  const boom = r => { const col = COL[Math.floor(rnd(0, COL.length))], n = w < 700 ? 46 : 78, sp = rnd(120, 200) * Math.min(1.25, w / 900 + .45), two = Math.random() < .35 ? COL[0] : col; for (let i = 0; i < n && P.length < 700; i++) { const a = i / n * 6.283 + rnd(-.05, .05), v = sp * (Math.random() < .3 ? rnd(.3, .7) : rnd(.86, 1.06)); P.push({x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: rnd(1.1, 1.9), m: 1.9, c: i % 3 ? col : two}); } ring(rnd(60, 90), .07, .5, [[1, 1], [1.6, .4]], 'triangle'); };
  const f = t => { const dt = Math.min(.04, (t - t0) / 1000); t0 = t; g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.17)'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
    if (t < fw.end && t > next) { next = t + rnd(240, 560); R.push({x: rnd(.12, .88) * w, y: h + 6, ty: rnd(.12, .46) * h, v: rnd(.9, 1.15) * h}); }
    for (let i = R.length - 1; i >= 0; i--) { const r = R[i], y1 = r.y; r.y -= r.v * dt; g.strokeStyle = 'rgba(255,226,170,.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(r.x, y1 + 10); g.lineTo(r.x, r.y); g.stroke(); if (r.y <= r.ty) { boom(r); R.splice(i, 1); } }
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.l -= dt; if (p.l <= 0) { P.splice(i, 1); continue; } const x = p.x, y = p.y, k = Math.pow(.24, dt); p.vx *= k; p.vy = p.vy * k + 62 * dt; p.x += p.vx * dt; p.y += p.vy * dt; const a = Math.min(1, p.l / p.m * 1.6) * (p.l < .5 ? rnd(.4, 1) : 1); g.strokeStyle = `rgba(${p.c},${a.toFixed(2)})`; g.lineWidth = 2.1; g.beginPath(); g.moveTo(x, y); g.lineTo(p.x, p.y); g.stroke(); }
    if (t < fw.end || P.length || R.length) requestAnimationFrame(f); else { c.remove(); fw = null; } };
  requestAnimationFrame(f); };
NY.firework = firework;

/* ---------- полночь ---------- */
let mid = null, midT = 0;
const endMid = () => { if (!mid) return; const m = mid; mid = null; clearTimeout(midT); m.classList.remove('on'); setTimeout(() => m.remove(), RM ? 0 : 500); if (fw) fw.end = 0; };
const CLOCK = () => { const R = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  return `<svg viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="nc1" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff0cc"/><stop offset=".3" stop-color="#d6ab62"/><stop offset=".6" stop-color="#7c5626"/><stop offset="1" stop-color="#e9c88b"/></linearGradient><radialGradient id="nc2" cx="58%" cy="34%" r="78%"><stop offset="0" stop-color="#24356f"/><stop offset=".5" stop-color="#101a3f"/><stop offset="1" stop-color="#060a1a"/></radialGradient></defs>
<circle cx="200" cy="200" r="194" fill="url(#nc1)"/><circle cx="200" cy="200" r="180" fill="#05081a"/><circle cx="200" cy="200" r="177" fill="url(#nc2)"/>${Array.from({length: 60}, (_, i) => `<path d="M200 31v${i % 5 ? 6 : 13}" stroke="#ecd2a0" stroke-width="${i % 5 ? 1.2 : 3}" transform="rotate(${i * 6} 200 200)"/>`).join('')}
${R.map((t, i) => { const a = i * Math.PI / 6; return `<text x="${(200 + 134 * Math.sin(a)).toFixed(1)}" y="${(200 - 134 * Math.cos(a)).toFixed(1)}" fill="#f4e2bd" font-family="Oswald,serif" font-weight="500" font-size="25" text-anchor="middle" dominant-baseline="central">${t}</text>`; }).join('')}
<g class="h hh" style="transform:rotate(-6deg)"><path d="M194 206l2-96 4-14 4 14 2 96z" fill="url(#nc1)"/></g><g class="h hm" style="transform:rotate(-72deg)"><path d="M196 214l2-150 2-16 2 16 2 150z" fill="url(#nc1)"/></g><circle cx="200" cy="200" r="11" fill="url(#nc1)"/><circle cx="200" cy="200" r="4" fill="#1a1206"/></svg>`; };
const midnight = real => { if (mid) return; const m = mid = el('div', 'ny-mid', CLOCK() + `<p aria-live="polite"></p><div class="yr">${Y}</div><div class="hb">С Новым годом!</div>`); m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Полночь'); document.body.append(m);
  m.addEventListener('click', endMid); requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('on'))); const p = $('p', m), hh = $('.hh', m), hm = $('.hm', m); let i = 0;
  const done = () => { if (mid !== m) return; m.classList.add('done'); p.textContent = ''; firework(real ? 14 : 6.5); [N.c, N.e, N.g, N.c * 2].forEach((f, k) => setTimeout(() => bell(f), k * 130)); midT = setTimeout(endMid, real ? 16000 : 8600); };
  if (RM) { m.classList.add('on'); return done(); }
  const beat = () => { if (mid !== m) return; if (i >= 12) return done(); i++; m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit'); strike(); p.textContent = String(i); hm.style.transform = `rotate(${-72 + 6 * i}deg)`; hh.style.transform = `rotate(${-6 + .5 * i}deg)`; midT = setTimeout(beat, real ? 1000 : 480); };
  midT = setTimeout(beat, real ? 0 : 700); };
NY.midnight = midnight;

/* ---------- отсчёт ---------- */
const count = el('span', 'ny-count'); let shown = false;
const tick = () => { const l = left(); if (l) { count.innerHTML = `до Нового года <b>${l.days ? l.days + ' ' : ''}${l.hms}</b>`; const k = root.dataset.skin; if (l.ms < 12500 && !shown && on() && !document.hidden && (!k || SK[k])) { shown = true; k ? SK[k].mid(true) : midnight(true); } } else count.innerHTML = `<b>С Новым ${Y} годом!</b>`; dispatchEvent(new Event('ny-tick')); };

/* ---------- расставляем ---------- */
const hat = el('button', 'ny-hat'); hat.type = 'button'; hat.setAttribute('aria-label', 'Новогодняя шапка'); hat.addEventListener('click', () => { hat.classList.remove('nod'); void hat.offsetWidth; hat.classList.add('nod'); bell(N.e * 2); setTimeout(() => bell(N.g * 2), 110); });
const pic = $('.hero-pic'), grid = $('.hero-grid'), kick = $('.hero .kicker'), main = $('main'); let ready = false;
const star = on => $$('.sband-row i').forEach(i => { i.textContent = on ? '\u2744\uFE0E' : '✱'; });
const mount = () => { if (ready) return; ready = true; document.body.append(defs); if (!$('.delo')) main.prepend(top);
  if (hero) { snow.setAttribute('aria-hidden', 'true'); hero.prepend(snow); grid.insertBefore(elka, pic); grid.append(gifts); kick && kick.append(count);
    const im = new Image(); im.onload = () => { if (!ready) return; pic.append(hat); pic.classList.add('hat'); }; im.src = 'ny/shapka.webp'; }
  star(true); layBulbs(); tick(); };
const unmount = () => { if (!ready) return; top.remove(); [snow, elka, gifts, count, hat, capCv].forEach(e => e && e.remove()); pic && pic.classList.remove('hat'); star(false); ready = false; cap = null; cnt = ''; W = 0; };
/* «Мемы» и Windows 98: у каждого свои украшения в skins/ny-….js, грузятся только вместе с дизайном */
const SK = NY.skins = {}; let cur = '';
const skins = () => { const s = on() ? root.dataset.skin || '' : ''; if (s === cur) return; SK[cur] && SK[cur].off(); cur = s; if (!s) return;
  if (SK[s]) SK[s].on(); else if (!$('#ny-' + s)) { const j = el('script'); j.id = 'ny-' + s; j.src = `${base}skins/ny-${s}.js${ver}`; document.body.append(j); } };
NY.add = (s, o) => { SK[s] = o; if (cur === s) o.on(); };
let timer = 0; const clock = () => { if (on() && !timer) { tick(); timer = setInterval(tick, 1000); } else if (!on()) { clearInterval(timer); timer = 0; } };
const refresh = () => { if (noir()) { mount(); layBulbs(); sizeSnow(); buildCap(); if (RM && cap) drawCap(); go(); } };
let rs = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(refresh, 160); });
// сменили дизайн или кончились праздники: украшения «Нуара» убираем, иначе они остаются без стилей и раздвигают страницу
new MutationObserver(() => { noir() ? refresh() : unmount(); skins(); clock(); }).observe(root, {attributes: true, attributeFilter: ['data-ny', 'data-skin']});
if (on()) { const start = () => { refresh(); skins(); clock(); received(); }; const fonts = document.fonts && document.fonts.load ? document.fonts.load('700 100px Oswald', 'БЕКДИЯР').catch(() => {}) : Promise.resolve();
  fonts.then(() => setTimeout(start, RM ? 0 : 60));
  // снег ложится на буквы, когда они выехали на место
  const fall = () => { const an = name && name.getAnimations ? name.getAnimations({subtree: true}).map(a => a.finished.catch(() => {})) : [];
    Promise.race([Promise.all(an), new Promise(r => setTimeout(r, 4000))]).then(() => { landed = true; buildCap(); go(); }); };
  if (!RM) fonts.then(() => setTimeout(fall, 700)); }
NY.snowNow = () => { if (!cap) return; cap.h.set(cap.T); cap.dirty = true; drawCap(); };
})();
