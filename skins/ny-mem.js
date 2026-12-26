/* Новый год в дизайне «Мемы»: плоская гирлянда, новогодние мемы, мандарины и снежки.
   Грузится из ny.js, только когда выбран этот дизайн. */
(() => {
const NY = window.NY; if (!NY || !NY.add) return;
const {el, $, $$, rnd, RM, zoom, base} = NY.h, root = document.documentElement;
const css = `
:root[data-ny][data-skin=mem] main{position:relative}
:root[data-ny][data-skin=mem] .hero{padding-top:78px}
:root[data-ny][data-skin=mem] .hero .name{margin-bottom:46px}
:root[data-ny][data-skin=mem] .nm-g{position:absolute;left:0;right:0;top:0;height:74px;overflow:hidden;z-index:2;pointer-events:none}
:root[data-ny][data-skin=mem] .nm-g>svg{position:absolute;inset:0;width:100%;height:100%}
:root[data-ny][data-skin=mem] .nm-g>svg path{fill:none;stroke:#000;stroke-width:2.5px;vector-effect:non-scaling-stroke}
:root[data-ny][data-skin=mem] .nm-b{position:absolute;left:var(--x);top:var(--y);width:44px;height:48px;margin-left:-22px;padding:0;border:0;background:none;cursor:pointer;pointer-events:auto;transform-origin:50% 0;-webkit-tap-highlight-color:transparent}
:root[data-ny][data-skin=mem] .nm-b svg{position:absolute;left:50%;top:0;width:20px;height:34px;margin-left:-10px;overflow:visible;rotate:var(--r)}
:root[data-ny][data-skin=mem] .nm-b .g{fill:var(--c);stroke:#000;stroke-width:2.6;animation:nm-bl 1.8s steps(1) infinite;animation-delay:calc(var(--k)*-.9s)}
:root[data-ny][data-skin=mem] .nm-b:hover .g,:root[data-ny][data-skin=mem] .nm-b.hit .g{animation:none;fill:var(--c)}
:root[data-ny][data-skin=mem] .nm-b.hit svg{animation:nm-sw .7s}
:root[data-ny][data-skin=mem] .nm-b:focus-visible{outline:2px solid #0000ee;outline-offset:-3px}
:root[data-ny][data-skin=mem] .nm-row{display:grid;grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:20px;align-items:end;margin-bottom:28px}
:root[data-ny][data-skin=mem] .nm-row .mm{width:auto;margin:0}
:root[data-ny][data-skin=mem] .nm-t{border:2px solid #000;background:#fff;padding:14px 16px;display:grid;gap:14px;font:400 16px/1.35 var(--mf);color:#000}
:root[data-ny][data-skin=mem] .nm-t p{margin:0}
:root[data-ny][data-skin=mem] .nm-c b{display:block;font-size:30px;line-height:1.1;letter-spacing:-.02em;font-variant-numeric:tabular-nums;margin-top:3px}
:root[data-ny][data-skin=mem] .nm-c b i{display:block;font-style:normal}
:root[data-ny][data-skin=mem] .nm-k{font-weight:700;font-size:18px;line-height:1.25}
:root[data-ny][data-skin=mem] .nm-k span{display:block;font-size:46px;line-height:1.1;margin-left:-4px}
:root[data-ny][data-skin=mem] .nm-h a{display:inline-block;margin-top:8px;padding:9px 14px;background:#000;color:#fff;font-weight:700;text-decoration:none}
:root[data-ny][data-skin=mem] .nm-h a:hover{background:#ffe600;color:#000}
:root[data-ny][data-skin=mem] .nm-m{position:absolute!important;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}
:root[data-ny][data-skin=mem] .mm{position:relative;overflow:hidden;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30'%3E%3Cpath d='M15 3c7 0 12 5 12 12s-5 12-12 12S3 22 3 15 8 3 15 3z' fill='%23fff' stroke='%23000' stroke-width='2.4'/%3E%3Cpath d='M8 17c1 4 4 6 8 6' fill='none' stroke='%23bcd' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") 15 15,crosshair;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
:root[data-ny][data-skin=mem] .nm-s{position:absolute;width:150px;height:150px;margin:-75px 0 0 -75px;pointer-events:none;animation:nm-sp 5s forwards}
:root[data-ny][data-skin=mem] .nm-s svg,:root[data-ny][data-skin=mem] .nm-o svg{display:block;width:100%;height:100%;overflow:visible}
:root[data-ny][data-skin=mem] .nm-o{position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;z-index:50;pointer-events:none}
:root[data-ny][data-skin=mem] .ny-paper{border:2px solid #000;border-radius:0;background:#fff;box-shadow:none;padding:44px 24px 26px;color:#000}
:root[data-ny][data-skin=mem] .ny-paper::before,:root[data-ny][data-skin=mem] .ny-paper::after{display:none}
:root[data-ny][data-skin=mem] .ny-paper :is(h2,.ny-sub,.ny-f label){color:#000;font-family:var(--mf)}
:root[data-ny][data-skin=mem] .ny-big{font:700 28px/1.2 var(--mf)}
:root[data-ny][data-skin=mem] .ny-row :is(button,a){border-radius:0;border:2px solid #000;font-family:var(--mf)}
:root[data-ny][data-skin=mem] .ny-row .go{background:#000;color:#fff}
:root[data-ny][data-skin=mem] .ny-f input{border-radius:0;border:2px solid #000;font-family:var(--mf)}
:root[data-ny][data-skin=mem] .ny-x{top:0;right:0;color:#000}
@media(max-width:700px){
  :root[data-ny][data-skin=mem] .hero{padding-top:70px}
  :root[data-ny][data-skin=mem] .hero-grid{padding-bottom:44px}
  :root[data-ny][data-skin=mem] .nm-row{grid-template-columns:minmax(0,1fr)}
  :root[data-ny][data-skin=mem] .nm-row .mm{width:82%}
  :root[data-ny][data-skin=mem] .nm-c b{font-size:27px}
  :root[data-ny][data-skin=mem] .nm-c b i{display:inline;margin-right:.3em}
  :root[data-ny][data-skin=mem] .nm-k{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;font-size:17px}
  :root[data-ny][data-skin=mem] .nm-k span{margin:0}
}
@keyframes nm-bl{0%{fill:var(--c)}50%{fill:#fff}}
@keyframes nm-sw{0%{transform:none}25%{transform:rotate(22deg)}55%{transform:rotate(-14deg)}80%{transform:rotate(6deg)}100%{transform:none}}
@keyframes nm-sp{0%{transform:scale(.25)}4%{transform:scale(1.12)}7%{transform:none}52%{transform:none;opacity:1}100%{transform:translateY(58px) scale(.94,1.3);opacity:0}}
@media(prefers-reduced-motion:reduce){
  :root[data-ny][data-skin=mem] :is(.nm-b .g,.nm-b svg,.nm-s){animation:none}
}`;

/* новогодние мемы вместо шести обычных: номер исходника, подпись для чтения вслух */
const MEM = {8: 'Бекдияр в тёмных очках и новогодней шапке стоит под струями воды с каменным лицом. Подпись: «Я, когда спрашивают, кто нарядил этот сайт»',
  6: 'Два Бекдияра молятся с закрытыми глазами. Подпись: «Мы с клиентом под бой курантов: лишь бы ролик залетел»',
  5: 'Бекдияр в костюме устало держится за переносицу. Подпись: «31 декабря, 23:40: а можно сегодня запустить?»',
  1: 'Бекдияр радостно смотрит, как горит лист бумаги. Подпись: «Список дел на 2026 оптимизирован»',
  4: 'Бекдияр с раздутыми щеками молчит. Подпись: «Оливье само себя не доест»',
  2: 'Бекдияр в кожаной куртке протягивает ладонь, на ней мандарин. Подпись: «Задачи и мандарины сюда»'};
const swap = on => $$('.mm img').forEach(i => { if (!i._ny) { const m = (i.getAttribute('src') || '').match(/mc(\d+)\.jpg/); if (!m || !MEM[m[1]]) return; i._ny = [i.getAttribute('src'), i.alt, m[1]]; }
  const [s, a, n] = i._ny; i.src = on ? base + 'ny/m' + n + '.jpg' : s; i.alt = on ? MEM[n] : a; });

/* гирлянда */
const COL = ['#e00000', '#ffd400', '#00b300', '#0000ee'];
const gar = el('div', 'nm-g'); gar.setAttribute('role', 'group'); gar.setAttribute('aria-label', 'Гирлянда. Нажимайте на лампочки, зазвучит мелодия');
let gn = 0; const layGar = () => { const w = gar.offsetWidth; if (!w) return; const n = Math.max(6, Math.round(w / (w < 700 ? 56 : 88))); if (n === gn) return; gn = n;
  const P = Array.from({length: n}, (_, i) => [(i + .5) / n * 1000, 15 + 9 * Math.sin(i * 1.7) + (i * 5 % 3) * 2]);
  const A = [[-40, 0], ...P, [1040, 0]], d = A.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = A[i - 1]; return `Q${(a + x) / 2} ${Math.max(b, y) + 13} ${x} ${y}`; }).join('');
  gar.innerHTML = `<svg viewBox="0 0 1000 74" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>` + P.map(([x, y], i) => `<button type="button" class="nm-b" tabindex="${i ? -1 : 0}" aria-label="Лампочка ${i + 1}" style="--x:${x / 10}%;--y:${y - 2}px;--c:${COL[i % 4]};--k:${'01101001'[i % 8]};--r:${((i * 7) % 5 - 2) * 5}deg"><svg viewBox="0 0 24 40" aria-hidden="true"><path class="g" d="M8 9h8c1 6 6 9 6 17a10 11.500 0 0 1-20 0c0-8 5-11 6-17z"/><path d="M7 1h10v9H7z" fill="#000"/><path d="M6.500 26c0-3 1.500-5 2.700-7" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/></svg></button>`).join(''); };
gar.addEventListener('click', e => { const b = e.target.closest('.nm-b'); if (!b) return; NY.next(); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); });

/* отсчёт, коза и счёт снежков рядом с первым мемом */
const hero = $('.hero'), fig = $('.hero>.mm'), log = $('.hero .log'), tg = ($('.hero .btn.solid') || {}).href || 'https://t.me/knsbai';
const row = el('div', 'nm-row'), pan = el('div', 'nm-t', `<p class="nm-c"></p><p class="nm-k"><span aria-hidden="true">🐐</span>${NY.year} будет годом козы. Коза по-английски goat. Совпадение? Не думаю</p><p class="nm-h" aria-live="polite">Кидайте в мемы снежками</p>`);
const tick = () => { const l = NY.left(), c = $('.nm-c', pan); if (l) c.innerHTML = `До Нового года <b>${l.days ? `<i>${l.days}</i>` : ''}${l.hms}</b>`; else if (!c.dataset.y) { c.dataset.y = 1; c.innerHTML = `<b>С Новым ${NY.year} годом!</b>`; } };

/* мандарины: падают с гирлянды, катятся, толкаются, их можно взять и бросить */
const cv = el('canvas', 'nm-m'), im = new Image(); cv.setAttribute('aria-hidden', 'true');
let g = null, W = 0, H = 0, q = 1, floor = 0, box = [], M = [], raf = 0, last = 0, still = 0, n = 0, hold = null, snd = 0, live = false;
const make = (x, y, wait) => ({x, y, r: W < 500 ? rnd(14, 17) : rnd(17, 21), vx: rnd(-60, 60), vy: 0, a: rnd(-.6, .6), w: rnd(-2, 2), wait});
const size = () => { W = hero.offsetWidth; H = hero.offsetHeight; q = Math.min(2, (devicePixelRatio || 1) * zoom()); cv.width = Math.round(W * q); cv.height = Math.round(H * q); g = cv.getContext('2d'); meas(); };
const meas = () => { const h = hero.getBoundingClientRect(), z = h.width / hero.offsetWidth || 1, R = e => { const r = e.getBoundingClientRect(); return {l: (r.left - h.left) / z, t: (r.top - h.top) / z, r: (r.right - h.left) / z, b: (r.bottom - h.top) / z}; }; box = [fig, pan].map(R); floor = R(log).t; };
const tap = v => { const t = performance.now(); if (v < 260 || t - snd < 70) return; snd = t; NY.ring(rnd(150, 210), Math.min(.05, v / 16000), .07, [[1, 1], [2.1, .3]], 'triangle'); };
const step = dt => { M.forEach(m => { if (m.wait > 0) { m.wait -= dt; return; } if (m === hold) return; let on = false;
    m.vy += 1900 * dt; m.x += m.vx * dt; m.y += m.vy * dt; m.a += m.w * dt;
    if (m.x < 34) m.vx += 260 * dt; if (m.x > W - 34) m.vx -= 260 * dt;
    if (m.x < m.r) { m.x = m.r; m.vx = Math.abs(m.vx) * .4; } if (m.x > W - m.r) { m.x = W - m.r; m.vx = -Math.abs(m.vx) * .4; }
    if (m.y > floor - m.r) { m.y = floor - m.r; tap(m.vy); m.vy = m.vy > 70 ? -m.vy * .36 : 0; on = true; }
    box.forEach(b => { const px = Math.max(b.l, Math.min(b.r, m.x)), py = Math.max(b.t, Math.min(b.b, m.y)), dx = m.x - px, dy = m.y - py, d2 = dx * dx + dy * dy; if (d2 >= m.r * m.r) return;
      if (!d2) { m.y = b.t - m.r; m.vy = -Math.abs(m.vy) * .3; return; } const d = Math.sqrt(d2), nx = dx / d, ny = dy / d; m.x = px + nx * m.r; m.y = py + ny * m.r; const v = m.vx * nx + m.vy * ny; if (v < 0) { tap(-v); const e = v < -70 ? 1.36 : 1; m.vx -= e * v * nx; m.vy -= e * v * ny; } if (ny < -.7) on = true; });
    if (on) { m.vx *= Math.pow(.3, dt); m.w += (m.vx / m.r - m.w) * .35; } });
  for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) { const a = M[i], b = M[j]; if (a.wait > 0 || b.wait > 0) continue; const dx = b.x - a.x, dy = b.y - a.y, r = a.r + b.r, d2 = dx * dx + dy * dy; if (d2 >= r * r || !d2) continue;
    const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, o = (r - d) / 2; if (a !== hold) { a.x -= nx * o; a.y -= ny * o; } if (b !== hold) { b.x += nx * o; b.y += ny * o; }
    const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { const k = v * .66; if (a !== hold) { a.vx += k * nx; a.vy += k * ny; } if (b !== hold) { b.vx -= k * nx; b.vy -= k * ny; } } } };
const draw = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); M.forEach(m => { if (m.wait > 0) return; const s = m.r / .42, c = Math.cos(m.a) * q, k = Math.sin(m.a) * q; g.setTransform(c, k, -k, c, m.x * q, m.y * q); g.drawImage(im, -s * .5, -s * .56, s, s); }); };
const loop = t => { raf = 0; if (!live || document.hidden) return; const dt = Math.min(.034, (t - last) / 1000 || .016); last = t; if (++n % 24 === 0) meas(); step(dt / 2); step(dt / 2); draw();
  still = !hold && M.every(m => !(m.wait > 0) && Math.abs(m.vx) < 5 && Math.abs(m.vy) < 40) ? still + dt : 0; if (still < .7) raf = requestAnimationFrame(loop); };
const wake = () => { still = 0; if (!raf && live && !RM) { last = performance.now(); raf = requestAnimationFrame(loop); } };
const drop = (k, storm) => { for (let i = 0; i < k; i++) M.push(make(rnd(.06, .94) * W, -30, storm ? rnd(0, 2.4) : .5 + i * .16)); if (M.length > 46) M.splice(0, M.length - 46); wake(); };
const at = e => { const h = hero.getBoundingClientRect(), z = h.width / hero.offsetWidth || 1; return [(e.clientX - h.left) / z, (e.clientY - h.top) / z]; };
const pick = (x, y, k = 1.15) => M.find(m => !(m.wait > 0) && (m.x - x) ** 2 + (m.y - y) ** 2 < (m.r * k) ** 2);
let trace = [0, 0, 0, 0, 0];
const down = e => { const [x, y] = at(e), m = pick(x, y, e.pointerType === 'mouse' ? 1.15 : 1.5); if (!m) return; e.preventDefault(); e.stopPropagation(); eat = performance.now();
  if (e.pointerType !== 'mouse') { m.vy = -rnd(620, 860); m.vx = rnd(-260, 260); NY.ring(230, .04, .08, [[1, 1]], 'triangle'); wake(); return; }
  hold = m; trace = [x, y, performance.now(), 0, 0]; hero.style.cursor = 'grabbing'; wake(); };
const move = e => { if (e.pointerType !== 'mouse') return; const [x, y] = at(e);
  if (hold) { const t = performance.now(), dt = Math.max(.008, (t - trace[2]) / 1000); hold.x = Math.max(hold.r, Math.min(W - hold.r, x)); hold.y = Math.min(floor - hold.r, y); trace = [x, y, t, trace[3] * .5 + (x - trace[0]) / dt * .5, trace[4] * .5 + (y - trace[1]) / dt * .5]; wake(); return; }
  const m = pick(x, y); hero.style.cursor = m ? 'grab' : ''; };
const up = () => { if (!hold) return; const c = v => Math.max(-1500, Math.min(1500, v)), fresh = performance.now() - trace[2] < 90; hold.vx = fresh ? c(trace[3]) : 0; hold.vy = fresh ? c(trace[4]) : 0; hold.w = hold.vx / hold.r; hold = null; hero.style.cursor = ''; wake(); };
// если взяли мандарин, кнопка под ним не нажимается
let eat = 0; const click = e => { if (performance.now() - eat < 700 && pick(...at(e), 2.2)) { e.preventDefault(); e.stopPropagation(); } };

/* снежки по мемам */
let hits = 0; const INK = 'fill="#fff" stroke="#000" stroke-width="2.600" stroke-linejoin="round"';
const blob = (r, k, jag) => { const p = Array.from({length: k}, (_, i) => { const a = i / k * 6.283, q = r * (i % 2 ? rnd(jag, jag + .14) : rnd(.84, 1.06)); return [Math.cos(a) * q, Math.sin(a) * q]; });
  return p.map(([x, y], i) => { const [u, v] = p[(i + 1) % k], mx = (x + u) / 2, my = (y + v) / 2; return (i ? '' : `M${((p[k - 1][0] + x) / 2).toFixed(1)} ${((p[k - 1][1] + y) / 2).toFixed(1)}`) + `Q${x.toFixed(1)} ${y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; }).join('') + 'z'; };
// клякса снега: лучи разной длины, как от удара
const burst = () => { const k = 11, p = []; for (let i = 0; i < k; i++) { const a = (i + rnd(-.24, .24)) / k * 6.283, l = rnd(30, 54); p.push([a - .12, l - 5], [a, l], [a + .12, l - 5], [a + .29, rnd(19, 25)]); }
  const c = p.map(([a, l]) => [Math.cos(a) * l, Math.sin(a) * l]), m = i => { const [x, y] = c[i % c.length], [u, v] = c[(i + 1) % c.length]; return `${((x + u) / 2).toFixed(1)} ${((y + v) / 2).toFixed(1)}`; };
  return `M${m(c.length - 1)}` + c.map(([x, y], i) => `Q${x.toFixed(1)} ${y.toFixed(1)} ${m(i)}`).join('') + 'z'; };
const splat = (f, x, y) => { const s = el('i', 'nm-s'); s.style.left = x + 'px'; s.style.top = y + 'px';
  s.innerHTML = `<svg viewBox="-75 -75 150 150" aria-hidden="true">${Array.from({length: 7}, (_, i) => { const a = i / 7 * 6.283 + rnd(-.3, .3), d = rnd(46, 68); return `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${rnd(2.5, 6).toFixed(1)}" ${INK}/>`; }).join('')}${(p => `<path d="${p}" fill="#c3d2e4" stroke="#000" stroke-width="2.600" stroke-linejoin="round"/><path d="${p}" fill="#fff" transform="translate(-3.500 -4.500) scale(.86)"/>`)(burst())}<path d="M${rnd(-14, -4).toFixed(1)} ${rnd(-12, -2).toFixed(1)}l7 5M${rnd(2, 12).toFixed(1)} ${rnd(-14, 4).toFixed(1)}l-4 7" stroke="#c3d2e4" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
  f.append(s); setTimeout(() => s.remove(), RM ? 2200 : 5000); NY.ring(92, .16, .13, [[1, 1], [.62, .7]]); hits++;
  const h = $('.nm-h', pan); if (hits === 10) h.innerHTML = `Десять попаданий. С таким прицелом пора работать вместе<br><a href="${tg}">Написать в Telegram</a>`; else if (hits < 10) h.textContent = `Кидайте в мемы снежками. ${hits}\u00a0${NY.plural(hits, 'попадание', 'попадания', 'попаданий')}`; };
const throwAt = e => { const f = e.target.closest('.mm'); if (!f || !live) return; const r = f.getBoundingClientRect(), z = r.width / f.offsetWidth || 1, x = (e.clientX - r.left) / z - f.clientLeft, y = (e.clientY - r.top) / z - f.clientTop; if (RM || !document.body.animate) return splat(f, x, y);
  const b = el('i', 'nm-o', `<svg viewBox="-22 -22 44 44" aria-hidden="true"><path d="${blob(17, 14, .92)}" ${INK}/><path d="M-9 4c2 5 6 7 11 6" fill="none" stroke="#bcccdd" stroke-width="3" stroke-linecap="round"/></svg>`); document.body.append(b);
  const k = zoom(), x1 = e.clientX / k, y1 = e.clientY / k, x0 = innerWidth / k * (x1 * k > innerWidth / 2 ? .3 : .7), y0 = innerHeight / k + 40;
  b.animate([{transform: `translate(${x0}px,${y0}px) scale(2.1) rotate(0)`}, {transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 40 + (y0 - y1) * .3}px) scale(1.4) rotate(160deg)`, offset: .55}, {transform: `translate(${x1}px,${y1}px) scale(.8) rotate(300deg)`}], {duration: 300, easing: 'linear'}).onfinish = () => { b.remove(); splat(f, x, y); }; };

const st = el('style'); st.textContent = css;
let rs = 0; const resize = () => { clearTimeout(rs); rs = setTimeout(() => { if (!live) return; layGar(); if (fig && hero.offsetWidth) { const w = W; size(); M.forEach(m => { m.x *= W / w; if (RM || m.y > floor) m.y = floor - m.r; }); RM ? draw() : wake(); } }, 180); };
NY.add('mem', {
  on() { if (live) return; live = true; document.head.append(st); swap(true); $('main').prepend(gar); gn = 0; layGar(); document.addEventListener('click', throwAt); addEventListener('resize', resize); addEventListener('ny-tick', tick);
    if (!fig) return; fig.before(row); row.append(fig, pan); tick(); hero.append(cv);
    hero.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); hero.addEventListener('click', click, true); document.addEventListener('visibilitychange', wake);
    const go = () => { size(); const k = W < 500 ? 8 : 13; M = []; if (RM) { for (let i = 0; i < k; i++) { const m = make((i + .6) / k * W, 0, 0); m.y = floor - m.r; M.push(m); } draw(); } else drop(k); };
    im.onload = () => live && setTimeout(go, 500); if (im.src) im.onload(); else im.src = base + 'ny/mandarin.png'; },
  off() { if (!live) return; live = false; st.remove(); swap(false); gar.remove(); document.removeEventListener('click', throwAt); removeEventListener('resize', resize); removeEventListener('ny-tick', tick);
    if (!fig) return; row.before(fig); row.remove(); cv.remove(); cancelAnimationFrame(raf); raf = 0; hold = null; hero.style.cursor = ''; hero.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); hero.removeEventListener('click', click, true); document.removeEventListener('visibilitychange', wake); },
  mid() { const l = NY.left(); setTimeout(() => { if (!live || !fig) return; scrollTo({top: 0, behavior: RM ? 'auto' : 'smooth'}); RM || drop(34, true); NY.play(); }, l ? l.ms : 0); }
});
})();
