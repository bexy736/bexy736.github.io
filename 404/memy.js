/* 404 в «Мемах»: колода мемов вместо страницы. Подписи живые: в них попадает адрес, который набрал гость.
   Мем можно бросить мышью или пальцем, ноль в «404» крутится и показывает лицо из текущего мема. */
(() => {
const N4 = window.N4, root = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const snd = k => { try { window.SND && SND[k] && SND[k](); } catch (e) {} };
const zoom = () => +getComputedStyle(document.body).zoom || 1, A = N4.adr;
// картинка, подпись сверху и снизу, что на ней, где лицо (x, y, размер), ширина и высота, как кадрировать
const MEM = [
  [9, 'Моё лицо, когда набрали', A, 'Бекдияр в каске смотрит круглыми глазами', .613, .44, .50, 736, 716, '50% 40%'],
  [10, 'Читаю этот адрес', 'в пятый раз', 'Бекдияр щурится в планшет', .36, .33, .56, 360, 348, '50% 30%'],
  [5, 'Опечатка в адресе,', 'а виноват сайт', 'Бекдияр в костюме устало держится за переносицу', .43, .42, .80, 864, 486, '40% 50%'],
  [3, 'Страница ушла', 'и не сказала куда', 'Бекдияр вот-вот заплачет', .465, .46, 1, 734, 566, '46% 50%'],
  [4, 'Знаю, где страница,', 'но молчу', 'Бекдияр с раздутыми щеками', .52, .44, .86, 736, 502, '55% 50%'],
  [6, 'Обновили страницу десять раз,', 'вдруг появится', 'Два Бекдияра молятся с закрытыми глазами', .235, .27, .46, 720, 772, '50% 22%'],
  [2, 'Давайте сюда', 'нормальный адрес', 'Бекдияр в кожаной куртке протягивает ладонь', .40, .25, .40, 734, 702, '50% 25%'],
  [1, 'Удалил страницу,', 'сразу стало легче', 'Бекдияр радостно смотрит, как горит лист бумаги', .79, .25, .48, 736, 668, '50% 20%'],
  [11, '— А где страница?', '— Вам уже ответили: 404', 'Бекдияр смотрит в телефон и отгораживается ладонью', .653, .32, .42, 734, 554, '8% 50%'],
  [8, 'Нет страницы,', 'нет и багов', 'Бекдияр в тёмных очках стоит под струями воды', .494, .44, .66, 498, 364, '50% 50%'],
  [12, 'Я на месте,', 'а страницы нет', 'Бекдияр делает растяжку на траве', .495, .33, .44, 734, 692, '50% 20%'],
  [7, 'Премия «Опечатка года»:', A, 'Бекдияр растроган и хлопает в зале', .516, .37, .70, 736, 518, '50% 50%']];
const css = `
:root[data-skin=mem] main>.m4{border-top:0}
:root[data-skin=mem] .m4{box-sizing:border-box;max-width:1080px;margin:0 auto;padding:34px 16px 44px;min-height:calc(100svh / var(--z,1) - 62px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,480px);gap:28px 56px;align-items:center;overflow:clip;overflow-clip-margin:300px;color:#000}
:root[data-skin=mem] .m4-n{font:900 clamp(96px,14.5vw,190px)/.86 "Arial Black",Arial,Helvetica,sans-serif;letter-spacing:-.05em;margin:0 0 22px;color:#000;display:flex;align-items:center}
:root[data-skin=mem] .m4-o{position:relative;flex:none;width:.76em;height:.76em;margin:0 .045em 0 .09em}
:root[data-skin=mem] .m4-f{position:absolute;inset:0;border-radius:50%;border:.045em solid #000;background:#fff no-repeat;transition:rotate .18s linear}
:root[data-skin=mem] .m4-h{position:absolute;left:12%;top:-29%;width:92%;overflow:visible;rotate:9deg;pointer-events:none}
:root[data-skin=mem] .m4-l{font-size:20px;line-height:1.4;margin:0 0 22px;max-width:30ch}
:root[data-skin=mem] .m4-l b{display:block;font-size:28px;line-height:1.15;letter-spacing:-.02em;margin-bottom:10px;text-wrap:balance}
:root[data-skin=mem] .m4-l span{font-weight:700;overflow-wrap:anywhere}
:root[data-skin=mem] .m4-l a{color:#0000ee}
:root[data-skin=mem] .m4 .btns{gap:10px}
:root[data-skin=mem] .m4-d{justify-self:center;width:min(100%,calc((100svh / var(--z,1) - 250px) * 1.12))}
:root[data-skin=mem] .m4-s{position:relative;aspect-ratio:1.12;z-index:2}
:root[data-skin=mem] .m4-c{position:absolute;inset:0;margin:0;border:2px solid #000;background:#fff;overflow:hidden;container-type:inline-size;rotate:var(--r);user-select:none;-webkit-user-select:none}
:root[data-skin=mem] .m4-c.top{cursor:grab;touch-action:pan-y}
:root[data-skin=mem] .m4-c.top:active{cursor:grabbing}
:root[data-skin=mem] .m4-c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
:root[data-skin=mem] .m4-k{position:absolute;left:0;right:0;padding:0 3%;text-align:center;font:400 9.6cqw/1.06 Impact,Oswald,"Arial Narrow",sans-serif;text-transform:uppercase;color:#fff;letter-spacing:.005em;text-wrap:balance;text-shadow:.06em 0 #000,-.06em 0 #000,0 .06em #000,0 -.06em #000,.045em .045em #000,-.045em .045em #000,.045em -.045em #000,-.045em -.045em #000,.06em .025em #000,-.06em .025em #000,.06em -.025em #000,-.06em -.025em #000}
:root[data-skin=mem] .m4-k.t{top:2.6%}
:root[data-skin=mem] .m4-k.b{bottom:3%}
:root[data-skin=mem] .m4-e{display:grid;place-content:center;justify-items:center;gap:18px;background:#ffe600;text-align:center;padding:20px}
:root[data-skin=mem] .m4-e p{margin:0;font:400 15cqw/1 Impact,Oswald,"Arial Narrow",sans-serif;text-transform:uppercase;color:#000}
:root[data-skin=mem] .m4-e .btn:hover{background:#fff}
:root[data-skin=mem] .m4-b{display:flex;align-items:center;gap:16px;margin-top:22px;font-size:16px}
:root[data-skin=mem] .m4-v{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
:root[data-skin=mem] .skinp:not(.on){box-shadow:none}
:root[data-skin=mem][data-ny] .m4{padding-top:84px;min-height:calc(100svh / var(--z,1) - 64px)}
:root[data-skin=mem]:not([data-ny]) .m4-h{display:none}
@media(max-width:859px) and (min-height:521px),(max-width:599px){
  :root[data-skin=mem] .m4{grid-template-columns:minmax(0,1fr);gap:0;align-content:start;padding-top:20px;padding-bottom:32px;min-height:0}
  :root[data-skin=mem] .m4-t{display:contents}
  :root[data-skin=mem] .m4-n{font-size:clamp(84px,25vw,150px);margin-bottom:16px}
  :root[data-skin=mem] .m4-d{order:1;justify-self:start;width:min(100%,520px,calc(47svh * 1.12))}
  :root[data-skin=mem] .m4-b{margin:16px 0 20px}
  :root[data-skin=mem] .m4-l{order:2;font-size:18px;margin-bottom:16px;max-width:none}
  :root[data-skin=mem] .m4-l b{font-size:23px;margin-bottom:6px}
  :root[data-skin=mem] .m4 .btns{order:3}
  :root[data-skin=mem][data-ny] .m4{padding-top:72px;min-height:0}
}
@media(min-width:600px) and (max-height:520px){
  :root[data-skin=mem] .m4{--u:104px;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:repeat(4,auto) 1fr;gap:0 40px;align-items:start;padding-top:20px;padding-bottom:16px;min-height:0}
  :root[data-skin=mem] .m4-t,:root[data-skin=mem] .m4-d{display:contents}
  :root[data-skin=mem] .m4-n{grid-area:1/1;font-size:86px;margin-bottom:10px}
  :root[data-skin=mem] .m4-l{grid-area:2/1;font-size:16px;margin-bottom:12px;max-width:none}
  :root[data-skin=mem] .m4-l b{font-size:21px;margin-bottom:4px}
  :root[data-skin=mem] .m4 .btns{grid-area:3/1;flex-wrap:nowrap}
  :root[data-skin=mem] .m4 .btn{min-height:44px;padding:0 14px;font-size:15px}
  :root[data-skin=mem] .m4-b{grid-area:4/1;margin:10px 0 0}
  :root[data-skin=mem] .m4-s{grid-area:1/2/6/3;width:calc((100svh - var(--u)) * 1.12);max-width:46vw}
  :root[data-skin=mem][data-ny] .m4{--u:146px;padding-top:66px;min-height:0}
}`;

let sec, stack, face, next, num, live = false, st, say, i = 0, turn = 0;
const R = [-1.6, 2.1, -2.8, 1.2, -.9, 2.6, -2.2, 1.7, -1.2, 2.4, -2.6, 1.1];
// ноль превращается в лицо: круглое окошко на нужное место картинки
const look = n => { const m = MEM[Math.min(n, MEM.length - 1)], D = .67, k = D / (m[6] * m[8]), w = m[7] * k, h = m[8] * k; face.style.backgroundImage = `url("${N4.home}v/mm${m[0]}.jpg")`; face.style.backgroundSize = `${w}em ${h}em`; face.style.backgroundPosition = `${D / 2 - m[4] * w}em ${D / 2 - m[5] * h}em`; };
const spin = n => { if (RM) return look(n); setTimeout(() => look(n), 170); face.animate([{transform: 'none'}, {transform: 'rotate(360deg)'}], {duration: 420, easing: 'cubic-bezier(.4,0,.2,1)'}); };
// подпись ужимается, пока не влезет: адрес в одну строку, остальное в две
const fit = c => c.querySelectorAll('.m4-k').forEach(k => { const one = k.dataset.a; let f = 9.6; k.style.whiteSpace = one ? 'nowrap' : ''; for (let q = 0; q < 14; q++) { k.style.fontSize = f + 'cqw'; const lh = parseFloat(getComputedStyle(k).lineHeight); if (k.scrollWidth <= k.clientWidth + 1 && k.offsetHeight <= lh * (one ? 1.3 : 2.3)) return; f *= .92; } });
const card = n => { const c = el('figure', 'm4-c'); c.style.setProperty('--r', R[n % R.length] + 'deg'); c._n = n; if (n >= MEM.length) { c.classList.add('m4-e'); const p = el('p', '', 'Мемы кончились, остались работы'), a = el('a', 'btn solid', 'Смотреть работы'); a.href = N4.home + 'works.html'; c.append(p, a); return c; }
  const m = MEM[n], im = el('img'); im.src = `${N4.home}v/mm${m[0]}.jpg`; im.alt = ''; im.style.objectPosition = m[9]; c.setAttribute('role', 'img'); c.setAttribute('aria-label', `${m[3]}. Подпись: ${m[1]} ${m[2]}`); const t = el('div', 'm4-k t', m[1]), b = el('div', 'm4-k b', m[2]); if (m[2] === A) b.dataset.a = 1; c.append(im, t, b); return c; };
const top = () => stack.lastElementChild;
// в колоде всегда три карточки: верхняя и две следующие под ней
const deal = () => { while (stack.children.length < 3) { const n = i + stack.children.length; if (n > MEM.length) break; const c = card(n); stack.prepend(c); fit(c); } [...stack.children].forEach(c => { const t = c === top(); c.classList.toggle('top', t && !c.classList.contains('m4-e')); c.setAttribute('aria-hidden', !t); if (c._n >= MEM.length) c.querySelector('a').tabIndex = t ? 0 : -1; }); };
const label = () => { const end = i >= MEM.length; next.textContent = end ? 'Сначала' : 'Ещё мем'; num.textContent = end ? '' : `${i + 1} из ${MEM.length}`; };
const go = (vx, vy) => { if (i >= MEM.length) { i = 0; stack.replaceChildren(); deal(); label(); spin(0); snd('key'); drop(); return; }
  const c = top(), z = c._d || [0, 0, 0]; if (vx == null) { vx = (Math.random() < .5 ? -1 : 1) * (900 + Math.random() * 500); vy = -500 - Math.random() * 300; }
  i++; snd(i >= MEM.length ? 'ok' : 'key'); c.classList.remove('top'); c.style.pointerEvents = 'none'; const dir = Math.sign(vx) || 1, T = 700;
  if (RM || !c.animate) c.remove(); else { c.style.zIndex = 5; stack.after(c); const box = stack; c.style.inset = 'auto'; c.style.width = box.offsetWidth + 'px'; c.style.height = box.offsetHeight + 'px'; c.style.left = box.offsetLeft + 'px'; c.style.top = box.offsetTop + 'px'; const kf = []; for (let q = 0; q <= 14; q++) { const t = q / 14 * T / 1000; kf.push({transform: `translate(${z[0] + vx * t}px,${z[1] + vy * t + 2100 * t * t}px) rotate(${z[2] + dir * t * 170}deg)`}); } c.animate(kf, {duration: T, easing: 'linear', fill: 'forwards'}).onfinish = () => c.remove(); }
  deal(); label(); spin(i); const n = top(); if (n && !RM && n.animate) n.animate([{transform: 'scale(.965)'}, {transform: 'scale(1.02)', offset: .6}, {transform: 'none'}], {duration: 240, easing: 'ease-out'}); say.textContent = i >= MEM.length ? 'Мемы кончились, остались работы' : `Мем ${i + 1} из ${MEM.length}. ${n.getAttribute('aria-label')}`; };
const drop = () => { if (RM) return; [...stack.children].forEach((c, q) => c.animate && c.animate([{transform: 'translateY(-46px) scale(1.12)', opacity: 0}, {transform: 'translateY(0) scale(.985)', opacity: 1, offset: .7}, {transform: 'none', opacity: 1}], {duration: 260, delay: q * 110, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'backwards'})); };

/* мем можно схватить и бросить */
let g = null; const down = e => { const c = e.target.closest('.m4-c.top'); if (!c || e.button) return; g = {c, x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, t: performance.now(), vx: 0, vy: 0, id: e.pointerId, side: (e.clientY - c.getBoundingClientRect().top) / c.getBoundingClientRect().height < .5 ? 1 : -1}; try { c.setPointerCapture(e.pointerId); } catch (x) {} };
const move = e => { if (sec && face && e.pointerType !== 'touch') { const r = face.getBoundingClientRect(); turn = (e.clientX - r.left - r.width / 2) / Math.max(60, r.width) * 26; face.style.rotate = turn.toFixed(1) + 'deg'; }
  if (!g || e.pointerId !== g.id) return; const z = zoom(), now = performance.now(), dt = Math.max(8, now - g.t); g.vx = g.vx * .6 + (e.clientX - g.px) / z / dt * 1000 * .4; g.vy = g.vy * .6 + (e.clientY - g.py) / z / dt * 1000 * .4; g.px = e.clientX; g.py = e.clientY; g.t = now; const dx = (e.clientX - g.x) / z, dy = (e.clientY - g.y) / z; if (Math.hypot(dx, dy) > 6) g.m = true; if (!g.m) return; g.c._d = [dx, dy, dx * .035 * g.side]; g.c.style.transform = `translate(${dx}px,${dy}px) rotate(${g.c._d[2]}deg)`; };
const up = e => { if (!g || e.pointerId !== g.id) return; const {c, m, vx, vy} = g, d = c._d || [0, 0, 0], late = performance.now() - g.t > 120; g = null; if (e.type === 'pointercancel') { c._d = null; c.style.transform = ''; return; } if (!m) return go(); const v = late ? 0 : Math.hypot(vx, vy);
  if (v > 450 || Math.hypot(d[0], d[1]) > c.offsetWidth * .42) { const s = Math.sign(late ? d[0] : vx) || 1; go(Math.abs(vx) > 500 && !late ? vx : s * 800, late ? -250 : Math.max(-1500, Math.min(900, vy - 120))); return; }
  c.style.transform = ''; c._d = null; if (!RM && c.animate) c.animate([{transform: `translate(${d[0]}px,${d[1]}px) rotate(${d[2]}deg)`}, {transform: 'none'}], {duration: 240, easing: 'cubic-bezier(.2,1.4,.4,1)'}); };

const build = () => { sec = el('section', 'm4'); const t = el('div', 'm4-t'), h = el('h1', 'm4-n'), o = el('span', 'm4-o'); h.setAttribute('aria-label', '404'); face = el('i', 'm4-f'); o.append(face); o.insertAdjacentHTML('beforeend', '<svg class="m4-h" viewBox="84 0 88 56" aria-hidden="true"><path d="M94 43C93 20 107 3 126 3c17 0 31 12 38 33l-10 4c-3-8-7-12-12-13l7 16z" fill="#e00000" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M142 27c-5-5-11-7-18-6" fill="none" stroke="#000" stroke-width="2.500" stroke-linecap="round"/><rect x="87" y="37" width="70" height="16" rx="8" fill="#fff" stroke="#000" stroke-width="3"/><circle cx="160" cy="42" r="9" fill="#fff" stroke="#000" stroke-width="3"/></svg>'); h.append('4', o, '4');
  const p = el('p', 'm4-l'); p.append(el('b', '', 'Страницы нет, зато есть мемы'), 'Вы набрали ', el('span', '', A), '.'); if (N4.guess) { const a = el('a', '', N4.guess[0]); a.href = N4.guess[1]; p.append(' Может, вам сюда: ', a); }
  const b = el('div', 'btns'), a1 = el('a', 'btn solid', 'На главную'), a2 = el('a', 'btn', 'Смотреть работы'); a1.href = N4.home + 'index.html'; a2.href = N4.home + 'works.html'; b.append(a1, a2); t.append(h, p, b);
  const d = el('div', 'm4-d'), r = el('div', 'm4-b'); stack = el('div', 'm4-s'); next = el('button', 'btn', 'Ещё мем'); next.type = 'button'; num = el('span'); say = el('p', 'm4-v'); say.setAttribute('role', 'status'); r.append(next, num); d.append(stack, r, say); sec.append(t, d);
  next.addEventListener('click', () => go()); stack.addEventListener('pointerdown', down); st = el('style'); st.textContent = css; };
const refit = () => stack && [...stack.children].forEach(fit);

N4.add('mem', {
  on() { if (live) return; live = true; if (!sec) build(); document.head.append(st); document.querySelector('main').append(sec); if (!stack.children.length) { deal(); label(); look(0); drop(); } refit(); addEventListener('pointermove', move, {passive: true}); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('resize', refit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit); },
  off() { if (!live) return; live = false; sec.remove(); st.remove(); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('resize', refit); }});
})();
