/* 404 в «Windows 98»: рабочий стол, на котором всё пошло не так. Окно с ошибкой тащит за собой хвост копий,
   «ОК» плодит новые ошибки, дальше синий экран. Ещё поиск похожих страниц, «Корзина» с пропажей и «Сапёр».
   Окна, кнопки и панель задач берут вид из skins/w98.css. */
(() => {
const N4 = window.N4, root = document.documentElement, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, mobile = matchMedia('(max-width:700px)'), touch = matchMedia('(pointer:coarse)').matches;
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c])), snd = k => { try { window.SND && SND[k] && SND[k](); } catch (e) {} };
const A = N4.adr, FILE = (A.split('/').filter(Boolean).pop() || 'страница'), HOME = N4.home + 'index.html', WORKS = N4.home + 'works.html';

const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`, svg = b => `<svg class="px" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
const page = x => r(3, 1, 10, 14, '#000') + r(4, 2, 8, 12, '#fff') + x, ln = c => [5, 7, 9, 11].map((y, i) => r(5, y, i === 3 ? 4 : 6, 1, c)).join('');
const mine = r(5, 4, 6, 8, '#000') + r(4, 5, 8, 6, '#000') + r(7, 2, 2, 12, '#000') + r(2, 7, 12, 2, '#000') + r(4, 4, 1, 1, '#000') + r(11, 4, 1, 1, '#000') + r(4, 11, 1, 1, '#000') + r(11, 11, 1, 1, '#000') + r(6, 6, 2, 2, '#fff');
const I = {
  home: svg(r(2, 1, 12, 10, '#000') + r(3, 2, 10, 8, '#c0c0c0') + r(4, 3, 8, 6, '#008080') + r(5, 4, 3, 2, '#fff') + r(6, 11, 4, 1, '#808080') + r(3, 12, 10, 3, '#000') + r(4, 13, 8, 1, '#c0c0c0')),
  dir: svg(r(1, 3, 7, 3, '#000') + r(2, 4, 5, 2, '#f8d848') + r(1, 5, 14, 10, '#000') + r(2, 6, 12, 8, '#f8d848') + r(2, 6, 12, 1, '#fff8a0')),
  txt: svg(page(ln('#000'))), web: svg(page(r(4, 2, 8, 2, '#000080') + r(6, 6, 4, 1, '#2060e0') + r(5, 7, 6, 4, '#2060e0') + r(6, 11, 4, 1, '#2060e0') + r(6, 7, 2, 2, '#30b040') + r(8, 9, 2, 2, '#30b040'))),
  exe: svg(r(1, 2, 14, 12, '#000') + r(2, 3, 12, 10, '#c0c0c0') + r(2, 3, 12, 2, '#000080') + r(3, 6, 10, 6, '#fff')),
  wav: svg(page(r(8, 4, 1, 7, '#000080') + r(9, 4, 2, 2, '#000080') + r(6, 10, 3, 3, '#000080'))),
  font: svg(page(r(7, 5, 2, 1, '#c00000') + r(6, 6, 1, 3, '#c00000') + r(9, 6, 1, 3, '#c00000') + r(6, 9, 4, 1, '#c00000') + r(5, 10, 1, 3, '#c00000') + r(10, 10, 1, 3, '#c00000'))),
  find: svg(page(ln('#808080')) + r(6, 5, 6, 1, '#000') + r(5, 6, 1, 5, '#000') + r(12, 6, 1, 5, '#000') + r(6, 11, 6, 1, '#000') + r(6, 6, 6, 5, '#a0e0ff') + r(7, 7, 2, 1, '#fff') + r(12, 11, 2, 2, '#000') + r(13, 12, 2, 3, '#000')),
  bin: svg(r(5, 0, 6, 4, '#000') + r(6, 1, 4, 3, '#fff') + r(3, 3, 10, 2, '#000') + r(4, 4, 8, 1, '#c0c0c0') + r(4, 5, 8, 10, '#000') + r(5, 6, 6, 8, '#c0c0c0') + r(6, 7, 1, 6, '#808080') + r(9, 7, 1, 6, '#808080')),
  mine: svg(r(0, 0, 16, 16, '#c0c0c0') + r(0, 0, 16, 1, '#fff') + r(0, 0, 1, 16, '#fff') + r(0, 15, 16, 1, '#808080') + r(15, 0, 1, 16, '#808080') + mine), boom: svg(mine),
  flag: svg(r(8, 3, 1, 9, '#000') + r(4, 3, 4, 5, '#e00000') + r(3, 4, 1, 3, '#e00000') + r(6, 11, 5, 1, '#000') + r(4, 12, 9, 2, '#000')),
  sad: svg(r(1, 2, 14, 12, '#000') + r(2, 3, 12, 10, '#fff') + r(2, 3, 12, 2, '#c00000') + r(5, 7, 1, 2, '#000') + r(10, 7, 1, 2, '#000') + r(6, 10, 4, 1, '#000') + r(5, 11, 1, 1, '#000') + r(10, 11, 1, 1, '#000')),
  off: svg(r(2, 2, 12, 10, '#000') + r(3, 3, 10, 8, '#c0c0c0') + r(4, 4, 8, 6, '#000080') + r(5, 13, 6, 1, '#808080') + r(4, 14, 8, 1, '#000') + r(7, 5, 2, 3, '#f8d848')),
  skin: svg(r(1, 2, 6, 5, '#e03030') + r(8, 2, 6, 5, '#30a030') + r(1, 8, 6, 5, '#3090e0') + r(8, 8, 6, 5, '#f0c000')),
  err: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#e02020" stroke="#000" stroke-width="1.5"/><path d="M10 10l12 12M22 10L10 22" stroke="#fff" stroke-width="3.5"/></svg>',
  info: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2C8 2 2 7 2 14c0 6 4 10 10 12l4 5v-5c8 0 14-5 14-12S24 2 16 2z" fill="#fff" stroke="#000" stroke-width="1.500"/><path d="M14 12h4v9h2v2h-8v-2h2v-7h-2v-2zM14 6h4v4h-4z" fill="#0000c0"/></svg>'};

const css = `
.e404.n4.w98-page main{display:none}
.e404.n4.w98-page,.e404.n4.w98-page body{height:100%;overflow:hidden}
.e404.n4.w98-page body{padding:0}
#w98.d4{inset:0 0 calc(36px * var(--z,1)) 0;z-index:50;background:none}
#w98.d4 .dsk{isolation:isolate}
#w98.d4 .d4-h{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#w98.d4 .d4-w{position:absolute;right:14px;bottom:10px;margin:0;color:#fff;text-align:right;font-size:13px;line-height:1.45;pointer-events:none}
:root[data-ny] #w98.d4 .d4-w span{padding:1px 5px;background:#000058;box-decoration-break:clone;-webkit-box-decoration-break:clone}
#w98.d4 a.ic{text-decoration:none;color:#fff}
#w98.d4 .w{min-width:0;outline:0;user-select:none;-webkit-user-select:none}
#w98.d4 .w-t svg{width:16px;height:16px;flex:none}
#w98.d4 .er{width:372px}
#w98.d4 .msg{padding:16px 16px 12px}
#w98.d4 .msg p{overflow-wrap:anywhere}
#w98.d4 .msg p+p{margin-top:8px}
#w98.d4 .msg .b{min-width:96px}
#w98.d4 .msg .b.def{outline-offset:0}
#w98.d4 .gh{pointer-events:none}
#w98.d4 .ghl{position:absolute;inset:0}
/* поиск */
#w98.d4 .fd{width:452px}
#w98.d4 .fd-q{display:grid;grid-template-columns:auto minmax(0,1fr) 64px;gap:8px 10px;align-items:center;padding:12px 12px 10px}
#w98.d4 .fd-q i{font-style:normal;background:#fff;box-shadow:var(--field);padding:4px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;user-select:text}
#w98.d4 .fd-l{grid-area:1/3/3/4;width:44px;height:44px;justify-self:center}
#w98.d4 .fd.go .fd-l{animation:d4-lup 1.1s linear infinite}
#w98.d4 .fd-r{padding:0;min-height:164px}
#w98.d4 .fd-r table{width:100%;border-collapse:collapse;font-size:13px}
#w98.d4 .fd-r th{position:sticky;top:0;padding:2px 8px;background:var(--face);box-shadow:var(--up);text-align:left;font-weight:400}
#w98.d4 .fd-r td{padding:3px 8px}
#w98.d4 .fd-r td:last-child,#w98.d4 .fd-r th:last-child{text-align:right;font-variant-numeric:tabular-nums;width:76px}
#w98.d4 .fd-r a{display:flex;align-items:center;gap:7px;min-height:22px;color:#000;text-decoration:none}
#w98.d4 .fd-r a svg{width:18px;height:18px;flex:none}
#w98.d4 .fd-r a:is(:hover,:focus-visible) span{background:#000080;color:#fff;outline:1px dotted #fff;outline-offset:-1px}
#w98.d4 .fd-r a span{padding:1px 4px;text-decoration:underline}
@keyframes d4-lup{0%{transform:translate(0,-5px)}25%{transform:translate(7px,0)}50%{transform:translate(0,5px)}75%{transform:translate(-7px,0)}100%{transform:translate(0,-5px)}}
/* корзина и восстановление */
#w98.d4 .bn{width:430px}
#w98.d4 .bn .ex-g{min-height:190px;grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}
#w98.d4 .bn .w-s span{white-space:normal;min-height:22px}
#w98.d4 .cp{width:372px}
#w98.d4 .cp-a{position:relative;height:62px;margin:6px 10px 10px}
#w98.d4 .cp-a svg{position:absolute;bottom:0;width:44px;height:44px}
#w98.d4 .cp-a svg:nth-child(1){left:10%}#w98.d4 .cp-a svg:nth-child(2){right:10%}
#w98.d4 .cp-a svg:nth-child(3){left:14%;width:24px;height:24px;bottom:22px;animation:d4-fly 1.15s linear infinite}
@keyframes d4-fly{0%{transform:none;opacity:0}8%{opacity:1}50%{transform:translate(118px,-26px) rotate(20deg)}92%{opacity:1}100%{transform:translate(236px,0) rotate(0);opacity:0}}
#w98.d4 .cp p{padding:0 10px;overflow-wrap:anywhere}
#w98.d4 .cp-b{height:20px;margin:10px;background:#fff;box-shadow:var(--field);padding:3px}
#w98.d4 .cp-b i{display:block;width:0;height:100%;background:repeating-linear-gradient(90deg,#000080 0 9px,#fff 9px 11px)}
/* сапёр */
#w98.d4 .mw .w-b{padding:8px;display:grid;gap:8px;justify-content:center;overflow:visible}
#w98.d4 .mw-h{display:flex;justify-content:space-between;align-items:center;padding:5px 6px;box-shadow:var(--field);background:var(--face)}
#w98.d4 .mw-h b{padding:0 3px;background:#000;color:#f00;font:700 24px/1.1 "Courier New",Courier,monospace;letter-spacing:1px;box-shadow:inset 1px 1px #808080,inset -1px -1px #fff}
#w98.d4 .mw-h button{width:32px;height:32px;padding:3px;border:0;background:var(--face);box-shadow:var(--up);cursor:pointer}
#w98.d4 .mw-h button:active{box-shadow:var(--down)}
#w98.d4 .mw-g{display:grid;grid-template-columns:repeat(9,var(--c));padding:3px;box-shadow:var(--field);background:#808080;--c:25px;touch-action:manipulation}
#w98.d4 .mw-g button{width:var(--c);height:var(--c);padding:2px;border:0;border-radius:0;background:var(--face);box-shadow:var(--up);font:700 17px/1 Arial,Helvetica,sans-serif;cursor:default;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
#w98.d4 .mw-g button.o{box-shadow:inset 1px 1px #808080;}
#w98.d4 .mw-g button.x{background:#f00}
#w98.d4 .mw-g button:focus-visible{outline:1px dotted #000;outline-offset:-4px}
#w98.d4 .mw-g svg{width:100%;height:100%;pointer-events:none}
/* меню */
#w98.d4 .sm{bottom:0;z-index:9002}
#w98.d4 .sm a{display:flex;align-items:center;gap:10px;padding:5px 10px 5px 8px;color:#000;text-decoration:none}
#w98.d4 .sm a svg{width:22px;height:22px;flex:none}
#w98.d4 .sm a:is(:hover,:focus-visible){background:#000080;color:#fff;outline:0}
#w98.d4 .cm{position:absolute;z-index:9001;width:200px;padding:3px;background:var(--face);box-shadow:var(--up);display:grid}
#w98.d4 .cm button{padding:4px 10px 4px 22px;border:0;background:none;text-align:left}
#w98.d4 .cm button:is(:hover,:focus-visible){background:#000080;color:#fff;outline:0}
#w98.d4 .cm hr{width:100%;margin:3px 0;border:0;border-top:1px solid #808080;border-bottom:1px solid #fff}
.e404.n4 #w98bar>:is(b,i){display:none}
#w98bar .tk4{flex:1;min-width:0;display:flex;gap:3px;overflow:hidden}
#w98bar .tk4 button{flex:0 1 164px;min-width:0;display:block;padding:0 8px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#w98bar .tk4 button.on{box-shadow:var(--down);font-weight:700;background:#dcdcdc}
#w98bar a[aria-expanded=true]{box-shadow:var(--down)}
/* синий экран и выключение */
.bs4{position:fixed;inset:0;z-index:120;display:grid;place-content:center;padding:24px;background:#0000aa;color:#fff;font:700 clamp(18px,1.5vw,34px)/1.55 "Courier New",Courier,monospace;cursor:none;outline:0}
.bs4 div{max-width:68ch}
.bs4 p{margin:0 0 1.2em;overflow-wrap:anywhere}
.bs4 p.h{width:max-content;margin:0 auto 1.4em;padding:0 10px;background:#aaa;color:#0000aa}
.bs4 p.s{padding-left:2ch;text-indent:-2ch}
.bs4 p:last-child{text-align:center;margin:0}
.bs4 u{display:inline-block;width:.6em;height:.16em;background:#fff;text-decoration:none;animation:w98-blink 1s steps(1) infinite}
.bs4.off{background:#000;color:#ff8c1a;text-align:center;font-size:clamp(20px,2vw,40px)}
@media(max-width:700px){
  #w98.d4{min-height:0;position:fixed;font-size:14px}
  #w98.d4 .dsk{display:block;padding:0;overflow:hidden}
  #w98.d4 .ics{display:grid;grid-template-columns:repeat(4,1fr);inset:8px 4px auto 4px;gap:8px 0}
  #w98.d4 .ic{width:auto}
  #w98.d4 .w{position:absolute;width:var(--w)!important;max-width:calc(100% - 8px);max-height:calc(100% - 8px)}
  #w98.d4 .w:not(.act)>.w-t{background:#808080!important;color:#c0c0c0!important}
  #w98.d4 .w-t{height:32px}
  #w98.d4 .w-t button{display:grid;width:30px;height:26px;font-size:15px}
  #w98.d4 .w-b{overflow:auto}
  #w98.d4 .er{--w:min(332px,100% - 16px)}
  #w98.d4 :is(.fd,.bn,.cp){--w:calc(100% - 12px)}
  #w98.d4 .mw{--w:auto}
  #w98.d4 .fd-r{min-height:242px}
  #w98.d4 .fd-r a{min-height:38px}
  #w98.d4 .fd-r tr>:nth-child(2){display:none}
  #w98.d4 .mw-g{--c:min(36px,(100vw - 46px)/9)}
  #w98.d4 .sm{bottom:0}
  #w98.d4 .sm a{padding:9px 10px 9px 8px;font-size:15px}
  #w98bar .tk4 button:not(.on){display:none}
  .bs4{font-size:15px;padding:20px 16px}
  .bs4.off{font-size:19px}
}
@media(prefers-reduced-motion:reduce){#w98.d4 .fd.go .fd-l,#w98.d4 .cp-a svg:nth-child(3),.bs4 u{animation:none}}`;

let desk = null, dsk, sm, ghl, tk = null, st, live = false, z = 10, wins = [], shown = 0, tm = [], poll = 0, over = null;
const later = (f, ms) => { const i = setTimeout(() => live && f(), ms); tm.push(i); return i; }, zoom = () => +getComputedStyle(desk).zoom || 1;

/* ---------- окна ---------- */
const sync = () => { if (!tk) return; tk.replaceChildren(...wins.map(w => { const b = el('button', w.classList.contains('act') && !w.hidden ? 'on' : ''); b.type = 'button'; b.textContent = w._title;
  b.onclick = () => { if (!w.hidden && w.classList.contains('act')) { w.hidden = true; w.classList.remove('act'); sync(); } else { w.hidden = false; focus(w); } }; return b; })); };
const focus = w => { wins.forEach(o => o.classList.toggle('act', o === w)); if (w) w.style.zIndex = ++z; sync(); };
// клавиатура: после открытия и закрытия окна фокус не теряется
const into = w => { const t = w || $('.ic', desk); if (t) t.focus({preventScroll: true}); };
const shut = w => { const here = w.contains(document.activeElement); if (w._end) w._end(); w.remove(); wins = wins.filter(o => o !== w); if (!wins.some(o => o._err)) ghl.replaceChildren(); const n = wins.filter(o => !o.hidden).sort((a, b) => b.style.zIndex - a.style.zIndex)[0]; focus(n); if (here) into(n); };
const put = (w, x, y) => { const W = dsk.clientWidth, H = dsk.clientHeight; w.style.left = Math.max(2, Math.min(W - w.offsetWidth - 2, Math.round(x))) + 'px'; w.style.top = Math.max(2, Math.min(H - w.offsetHeight - 2, Math.round(y))) + 'px'; };
// хвост: копии окна остаются на столе, как у зависшей программы
const stamp = w => { const c = w.cloneNode(true); c.className = 'w act gh ' + (w._cls || ''); c.inert = true; c.setAttribute('aria-hidden', 'true'); c.removeAttribute('aria-label'); c.removeAttribute('role'); c.style.zIndex = ''; ghl.append(c); while (ghl.children.length > (mobile.matches ? 70 : 150)) ghl.firstChild.remove(); ghl.style.zIndex = z - 1; };
const win = (cls, title, icon, body, o = {}) => { const w = el('section', 'w ' + cls); w._title = title; w._cls = cls; w._err = o.err; w.tabIndex = -1; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', title);
  const t = el('div', 'w-t', `${icon ? I[icon] : ''}<b>${esc(title)}</b>${o.err ? '' : '<button type="button" data-a="min" aria-label="Свернуть">_</button>'}<button type="button" data-a="x" aria-label="Закрыть">×</button>`); w.append(t, ...body);
  t.addEventListener('click', e => { const a = e.target.dataset.a; if (a === 'x') shut(w); else if (a === 'min') { w.hidden = true; w.classList.remove('act'); sync(); } });
  t.addEventListener('pointerdown', e => { if (e.target.closest('button') || e.button) return; focus(w); const k = zoom(), sx = e.clientX / k - w.offsetLeft, sy = e.clientY / k - w.offsetTop; let lx = w.offsetLeft, ly = w.offsetTop; t.setPointerCapture(e.pointerId);
    const mv = ev => { const x = Math.max(80 - w.offsetWidth, Math.min(dsk.clientWidth - 80, ev.clientX / k - sx)), y = Math.max(0, Math.min(dsk.clientHeight - 26, ev.clientY / k - sy)); if (o.err) { const d = Math.hypot(x - lx, y - ly), n = Math.min(12, Math.floor(d / 9)); for (let i = 0; i < n; i++) { w.style.left = lx + (x - lx) * i / n + 'px'; w.style.top = ly + (y - ly) * i / n + 'px'; stamp(w); } if (n) { lx = x; ly = y; } } w.style.left = x + 'px'; w.style.top = y + 'px'; };
    const up = () => { t.removeEventListener('pointermove', mv); t.removeEventListener('pointerup', up); t.removeEventListener('pointercancel', up); }; t.addEventListener('pointermove', mv); t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up); });
  w.addEventListener('pointerdown', () => { if (!w.classList.contains('act')) focus(w); }); dsk.append(w); wins.push(w); focus(w); return w; };
const once = (cls, make) => { const w = wins.find(o => o._cls === cls); if (w) { w.hidden = false; focus(w); return w; } return make(); };

/* ---------- ошибки ---------- */
const T = [
  ['Не удалось закрыть ошибку. Открыть вместо неё другую?', 'Да', 'Тоже да'],
  ['Вы уверены, что эта страница вообще была?', 'Да', 'Не помню'],
  ['Страница ответила: «Меня здесь нет».', 'ОК'],
  ['Не хватает памяти, чтобы вспомнить, куда делась страница.', 'ОК'],
  ['Клавиатура не найдена. Нажмите любую клавишу.', 'ОК'],
  ['Программа «Терпение» не отвечает.', 'Подождать', 'Снять задачу'],
  ['Открыто слишком много окон. Открыть ещё одно, чтобы об этом сообщить?', 'Да', 'Да'],
  ['Это окно появилось по ошибке.', 'ОК'],
  ['Подключено новое устройство: удивлённый гость.', 'ОК'],
  ['Windows 98 сделала всё, что могла.', 'ОК']];
const NY = root.hasAttribute('data-ny'), now = new Date(), Y = now.getFullYear() - (now.getMonth() ? 0 : 1);
if (NY) T.splice(5, 1, [`${Y} год не отвечает. Завершить принудительно?`, 'Завершить', 'Ещё пять минут']);
const msg = (icon, html, btns) => { const b = el('div', 'msg gray w-b', `${I[icon]}<div>${html}</div>`), w = el('div', 'row'); btns.forEach(([t, f], i) => { const x = el(typeof f === 'string' ? 'a' : 'button', 'b' + (i ? '' : ' def')); x.textContent = t; if (typeof f === 'string') x.href = f; else { x.type = 'button'; x.onclick = f; } w.append(x); }); b.append(w); return b; };
const first = () => { shown = 1; let w; const g = N4.guess ? `<p>Может, вам сюда: <a href="${esc(N4.guess[1])}">${esc(N4.guess[0])}</a></p>` : ''; const b = msg('err', `<p>Не удаётся найти страницу «${esc(A)}». Проверьте, правильно ли указан адрес, и повторите попытку.</p>${g}`, [['ОК', () => more(w)], ['На главную', HOME]]); w = win('er', 'Ошибка 404', '', [b], {err: 1}); snd('err'); return w; };
// новое окно встаёт туда, где на столе просторнее
const room = w => { const m = mobile.matches, W = dsk.clientWidth - w.offsetWidth - 6, H = dsk.clientHeight - w.offsetHeight - 6, L = m ? 4 : Math.min(112, W), U = m ? Math.min(150, H) : 6, o = wins.filter(q => q !== w && !q.hidden); let best = [L, U], far = -1;
  for (let i = 0; i < 18; i++) { const x = L + Math.random() * (W - L), y = U + Math.random() * (H - U), d = Math.min(1e4, ...o.map(q => Math.hypot(x + (w.offsetWidth - q.offsetWidth) / 2 - q.offsetLeft, (y + (w.offsetHeight - q.offsetHeight) / 2 - q.offsetTop) * 1.7))); if (d > far) { far = d; best = [x, y]; } } put(w, ...best); };
const next = () => { const t = T[(shown - 1) % T.length]; shown++; let w; const b = msg('err', `<p>${esc(t[0])}</p>`, t.slice(1).map(n => [n, () => more(w)])); w = win('er', 'Ошибка № ' + shown, '', [b], {err: 1}); room(w); return w; };
// каждое «ОК» открывает две новые ошибки, пока не кончится терпение
const more = w => { if (shown > T.length) return bsod(); w.remove(); wins = wins.filter(o => o !== w); snd('err'); let a = next(); if (shown <= T.length) { a = next(); later(() => snd('err'), 130); } $('.b', a).focus({preventScroll: true}); };

/* ---------- на весь экран: синий экран, выключение ---------- */
const cover = (cls, html, end) => { if (over) return; over = el('div', 'bs4 ' + cls, html); over.tabIndex = -1; over.setAttribute('role', 'dialog'); over.setAttribute('aria-label', 'Нажмите любую клавишу'); document.body.append(over); over.focus({preventScroll: true}); const t0 = performance.now();
  const go = e => { if (performance.now() - t0 < 450) return; e.preventDefault(); e.stopPropagation(); removeEventListener('keydown', go, true); over.remove(); over = null; end(); }; over._go = go; addEventListener('keydown', go, true); over.addEventListener('click', go); };
const bsod = () => { tm.forEach(clearTimeout); tm = []; snd('glitch'); cover('', `<div><p class="h">Windows</p><p>Возникла исключительная ситуация 404 по адресу ${esc(location.hostname === 'localhost' || !location.hostname ? 'knsbai.com' : location.hostname)}${esc(A)} в модуле ОПЕЧАТКА(01). Окон с ошибками стало больше, чем самих ошибок.</p><p class="s">* ${touch ? 'Коснитесь экрана' : 'Нажмите любую клавишу'}, чтобы закрыть все окна разом.</p><p class="s">* CTRL+ALT+DEL не поможет: страницы всё равно нет.</p><p>${touch ? 'Коснитесь экрана' : 'Нажмите любую клавишу'} для продолжения <u></u></p></div>`, () => { [...wins].filter(w => w._err).forEach(w => w.remove()); wins = wins.filter(w => !w._err); ghl.replaceChildren(); shown = 0; snd('ok');
  let w; const b = msg('info', '<p>Компьютер снова работает. Страница так и не нашлась, зато все работы на месте.</p>', [['Смотреть работы', WORKS], ['На главную', HOME]]); w = win('er', 'Восстановление системы', '', [b]); put(w, (dsk.clientWidth - w.offsetWidth) / 2, dsk.clientHeight * .3); into(w); }); };
const power = () => cover('off', '<div><p>Теперь питание компьютера можно отключить.</p><p style="font-size:.7em">Или вернуться и посмотреть работы.</p></div>', () => {});

/* ---------- поиск ---------- */
const find = () => once('fd', () => { const q = el('div', 'fd-q', `<span>Имя:</span><i>${esc(A)}</i><span>Где искать:</span><i>Весь сайт</i>${I.find.replace('class="px"', 'class="px fd-l"')}`), list = el('div', 'fd-r w-b', '<table><thead><tr><th>Имя</th><th>Адрес</th><th>Похоже</th></tr></thead><tbody></tbody></table>'), s = el('div', 'w-s', '<span>Идёт поиск…</span>'), w = win('fd go', 'Найти: ' + A, 'find', [q, list, s]); w._cls = 'fd';
  const rows = N4.near(), tb = $('tbody', list); let i = 0; const add = () => { if (!w.isConnected) return; if (i >= rows.length) { w.classList.remove('go'); const like = rows.filter(q => q[2] > 39).length; $('span', s).textContent = like ? `Точного совпадения нет. Похожих страниц: ${like}` : 'Ничего похожего. Вот что на сайте есть'; return; } const [n, u, p] = rows[i++], tr = el('tr', '', `<td><a href="${esc(u)}">${I.web}<span>${esc(n)}</span></a></td><td>${esc(u.replace(N4.home, '/').replace('index.html', ''))}</td><td>${p} %</td>`); tb.append(tr); later(add, RM ? 0 : 330); }; later(add, RM ? 0 : 700); return w; });

/* ---------- корзина ---------- */
const bin = () => once('bn', () => { const g = el('div', 'ex-g w-b'), s = el('div', 'w-s', '<span>Объектов: 6</span>'), w = win('bn', 'Корзина', 'bin', [g, s]);
  [[FILE, 'web', 'Пропавшая страница. Нажмите ещё раз, чтобы восстановить.'], NY ? [`Планы на ${Y}.txt`, 'txt', `Выполнен 1 пункт из 40. Остальные перенесены на ${Y + 1}.`] : ['Новый документ (48).txt', 'txt', 'Пусто. Как и в предыдущих сорока семи.'], ['Кнопка «Сделать красиво».exe', 'exe', 'Не работала. Пришлось делать руками.'], ['Тишина.wav', 'wav', 'Длина: 4 минуты 33 секунды.'], ['Comic Sans.ttf', 'font', 'Просили больше не доставать.'], ['Заставка с музыкой.swf', 'exe', 'Пропустить заставку? Уже пропустили.']].forEach(([n, ic, t], i) => { const f = el('button', 'fi', `${I[ic]}<span></span>`); f.type = 'button'; $('span', f).textContent = n; $('span', f).style.overflowWrap = 'anywhere';
    f.onclick = () => { const was = f.classList.contains('sel'); $$('.fi', g).forEach(o => o.classList.toggle('sel', o === f)); $('span', s).textContent = t; if (!i && was) back(); }; if (!i) f.ondblclick = back; g.append(f); }); return w; });
const back = () => once('cp', () => { const a = el('div', 'cp-a', I.bin + I.dir + I.web), p = el('p', '', `Восстановление «${esc(FILE)}» из корзины на сайт`), b = el('div', 'cp-b', '<i></i>'), w = win('cp', 'Восстановление…', '', [a, p, b]); put(w, (dsk.clientWidth - w.offsetWidth) / 2, dsk.clientHeight * .24); let v = 0; snd('open');
  const f = () => { if (!w.isConnected) return; v = Math.min(100, v + 3 + Math.random() * 9); $('i', b).style.width = v + '%'; if (v < 100) return later(f, 130); later(() => { if (!w.isConnected) return; const x = w.offsetLeft, y = w.offsetTop; shut(w); let m; const c = msg('info', '<p>Восстановлено 0 байт из 404. Внутри было написано только «не найдено».</p>', [['Жаль', () => shut(m)], ['Смотреть работы', WORKS]]); m = win('er', 'Готово', '', [c]); put(m, x, y); into(m); snd('ok'); }, 350); }; later(f, 200); return w; });

/* ---------- сапёр ---------- */
const FACE = {ok: r(5, 5, 2, 2, '#000') + r(9, 5, 2, 2, '#000') + r(4, 9, 1, 1, '#000') + r(5, 10, 1, 1, '#000') + r(6, 11, 4, 1, '#000') + r(10, 10, 1, 1, '#000') + r(11, 9, 1, 1, '#000'), win: r(3, 5, 10, 1, '#000') + r(4, 5, 3, 3, '#000') + r(9, 5, 3, 3, '#000') + r(5, 10, 1, 1, '#000') + r(6, 11, 4, 1, '#000') + r(10, 10, 1, 1, '#000'), bad: r(4, 4, 1, 1, '#000') + r(6, 4, 1, 1, '#000') + r(5, 5, 1, 1, '#000') + r(4, 6, 1, 1, '#000') + r(6, 6, 1, 1, '#000') + r(9, 4, 1, 1, '#000') + r(11, 4, 1, 1, '#000') + r(10, 5, 1, 1, '#000') + r(9, 6, 1, 1, '#000') + r(11, 6, 1, 1, '#000') + r(6, 10, 4, 1, '#000') + r(5, 11, 1, 1, '#000') + r(10, 11, 1, 1, '#000')};
const face = k => svg(r(5, 1, 6, 14, '#000') + r(3, 2, 10, 12, '#000') + r(2, 3, 12, 10, '#000') + r(1, 5, 14, 6, '#000') + r(5, 2, 6, 12, '#ffe600') + r(3, 3, 10, 10, '#ffe600') + r(2, 5, 12, 6, '#ffe600') + FACE[k]);
const game = () => once('mw', () => { const N = 9, M = 10, C = ['', '#0000ff', '#008000', '#ff0000', '#000080', '#800000', '#008080', '#000', '#808080']; const h = el('div', 'mw-h', '<b>010</b><button type="button" aria-label="Новая игра"></button><b>000</b>'), g = el('div', 'mw-g'), body = el('div', 'gray w-b'), s = el('div', 'w-s', '<span></span>'); body.append(h, g); g.setAttribute('role', 'grid'); g.setAttribute('aria-label', 'Поле 9 на 9, мин: 10');
  const w = win('mw', 'Сапёр', 'mine', [body, s]), [lc, fb, tc] = h.children, say = t => { $('span', s).textContent = t; }, pad = n => String(Math.max(0, Math.min(999, n))).padStart(3, '0'); let a, end, sec, iv = 0, foc = 40, lp = 0, held = false;
  const nb = i => { const x = i % N, y = Math.floor(i / N), o = []; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) if ((p || q) && x + p >= 0 && x + p < N && y + q >= 0 && y + q < N) o.push(i + p + q * N); return o; };
  const stop = () => { clearInterval(iv); iv = 0; }; w._end = stop;
  const draw = i => { const c = a[i], b = c.b; b.className = c.o ? 'o' : ''; b.innerHTML = c.f && !c.o ? I.flag : c.o && c.m ? I.boom : ''; if (c.o && !c.m && c.n) { b.textContent = c.n; b.style.color = C[c.n]; } b.setAttribute('aria-label', `Ряд ${Math.floor(i / N) + 1}, клетка ${i % N + 1}: ${c.o ? c.m ? 'мина' : c.n || 'пусто' : c.f ? 'флажок' : 'закрыта'}`); };
  const left = () => { lc.textContent = pad(M - a.filter(c => c.f).length); };
  const over = ok => { end = true; stop(); fb.innerHTML = face(ok ? 'win' : 'bad'); a.forEach((c, i) => { if (c.m && !ok) { c.o = true; draw(i); } else if (c.m) { c.f = true; draw(i); } }); left(); snd(ok ? 'ok' : 'glitch'); say(ok ? 'Чисто. Но страницы под минами нет.' : 'Бум. Страницы здесь тоже нет.'); };
  const open = i => { const c = a[i]; if (end || c.f || c.o) return; if (!iv) { const free = new Set([i, ...nb(i)]); let k = M; while (k) { const j = Math.floor(Math.random() * N * N); if (!a[j].m && !free.has(j)) { a[j].m = true; k--; } } a.forEach((q, j) => { q.n = nb(j).filter(p => a[p].m).length; }); iv = setInterval(() => { tc.textContent = pad(++sec); }, 1000); }
    if (c.m) { c.o = true; over(false); c.b.classList.add('x'); return; } const q = [i]; while (q.length) { const j = q.pop(), d = a[j]; if (d.o || d.f) continue; d.o = true; draw(j); if (!d.n) q.push(...nb(j)); } snd('key'); if (a.filter(d => !d.o).length === M) over(true); };
  const flag = i => { const c = a[i]; if (end || c.o) return; c.f = !c.f; draw(i); left(); snd('click'); };
  const fresh = () => { stop(); end = false; sec = 0; tc.textContent = '000'; fb.innerHTML = face('ok'); g.replaceChildren(); a = Array.from({length: N * N}, (_, i) => { const b = el('button'); b.type = 'button'; b.tabIndex = i === foc ? 0 : -1; b._i = i; g.append(b); return {b, m: false, o: false, f: false, n: 0}; }); a.forEach((c, i) => draw(i)); left(); say(touch ? 'Долгое нажатие ставит флажок' : 'Правая кнопка ставит флажок'); };
  const at = e => { const b = e.target.closest('.mw-g button'); return b ? b._i : -1; };
  g.addEventListener('click', e => { const i = at(e); if (held) { held = false; return; } if (i >= 0) open(i); }); g.addEventListener('contextmenu', e => { e.preventDefault(); e.stopPropagation(); if (!touch && at(e) >= 0) flag(at(e)); });
  g.addEventListener('pointerdown', e => { held = false; clearTimeout(lp); const i = at(e); if (e.pointerType === 'mouse' || i < 0) return; lp = setTimeout(() => { held = true; flag(i); try { navigator.vibrate && navigator.vibrate(25); } catch (x) {} }, 380); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => g.addEventListener(n, () => clearTimeout(lp)));
  g.addEventListener('keydown', e => { const i = at(e), d = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -N, ArrowDown: N}[e.key]; if (i < 0) return; if (d) { const j = i + d; if (j < 0 || j >= N * N || Math.abs(d) === 1 && Math.floor(j / N) !== Math.floor(i / N)) return; e.preventDefault(); a[i].b.tabIndex = -1; foc = j; a[j].b.tabIndex = 0; a[j].b.focus(); } else if (/^[fFаА]$/.test(e.key)) flag(i); });
  fb.onclick = fresh; fresh(); return w; });

/* ---------- стол ---------- */
const menu = (on, k) => { const was = !sm.hidden && sm.contains(document.activeElement); sm.hidden = !on; const a = $('#w98bar a'); if (a) { a.setAttribute('aria-expanded', on); if (was && !on) a.focus(); } if (on && k) $('a', sm).focus(); }; let cm = null; const ctx = e => { cm && cm.remove(); cm = null; if (!e) return; const k = zoom(), R = dsk.getBoundingClientRect(); cm = el('div', 'cm'); [['Обновить', () => ghl.replaceChildren()], ['Закрыть все окна', () => [...wins].forEach(shut)], 0, ['Свойства', () => window.SKIN && SKIN.open()]].forEach(q => { if (!q) return cm.append(el('hr')); const b = el('button'); b.type = 'button'; b.textContent = q[0]; b.onclick = () => { ctx(); q[1](); }; cm.append(b); }); dsk.append(cm); cm.style.left = Math.min((e.clientX - R.left) / k, dsk.clientWidth - 204) + 'px'; cm.style.top = Math.min((e.clientY - R.top) / k, dsk.clientHeight - cm.offsetHeight - 2) + 'px'; };
const spot = (w, x, y) => mobile.matches ? put(w, (dsk.clientWidth - w.offsetWidth) / 2, dsk.clientHeight * (y * .6 + .22)) : put(w, dsk.clientWidth * x, dsk.clientHeight * y);
const show = {find: () => { const n = wins.length, w = find(); if (wins.length > n) spot(w, .56, .45); }, bin: () => { const n = wins.length, w = bin(); if (wins.length > n) spot(w, .16, .47); }, game: () => { const n = wins.length, w = game(); if (wins.length > n) spot(w, .4, .12); }, err: () => { const w = first(); spot(w, .3, .16); }};
const build = () => { desk = el('div', 'd4'); desk.id = 'w98'; dsk = el('div', 'dsk nw'); const ics = el('div', 'ics'); ghl = el('div', 'ghl'); sm = el('div', 'sm'); sm.hidden = true; dsk.append(el('h1', 'd4-h', 'Ошибка 404: страница не найдена'), el('p', 'd4-w', '<span>Windows 98, сборка 404<br>Страница не найдена</span>'), ics, ghl); desk.append(dsk, sm); desk._z = 1;
  [['Мой сайт', 'home', HOME], ['Работы', 'dir', WORKS], ['Найти', 'find', show.find], ['Корзина', 'bin', show.bin], ['Сапёр', 'mine', show.game], ['Ошибка 404', 'sad', show.err]].forEach(([n, i, f]) => { const s = typeof f === 'string', b = el(s ? 'a' : 'button', 'ic', `${I[i]}<span>${n}</span>`); if (s) b.href = f; else { b.type = 'button'; b.onclick = () => { f(); into(wins.find(w => w.classList.contains('act'))); }; } ics.append(b); });
  [['Мой сайт', 'home', HOME], ['Работы', 'dir', WORKS], ['Найти', 'find', show.find], ['Корзина', 'bin', show.bin], ['Сапёр', 'mine', show.game], 0, ['Сменить дизайн…', 'skin', () => window.SKIN && SKIN.open()], ['Завершение работы…', 'off', power]].forEach((q, i) => { if (!q) return sm.append(el('hr')); const s = typeof q[2] === 'string', b = el(s ? 'a' : 'button', '', `${I[q[1]]}<span>${q[0]}</span>`); if (s) b.href = q[2]; else { b.type = 'button'; b.onclick = () => { menu(false); q[2](); if (i < 6) into(wins.find(w => w.classList.contains('act'))); }; } sm.append(b); });
  dsk.addEventListener('contextmenu', e => { if (e.target.closest('.w,.ic')) return; e.preventDefault(); ctx(e); }); st = el('style'); st.textContent = css; };
const away = e => { if (cm && !e.target.closest('.cm')) ctx(); if (!sm.hidden && !e.target.closest('.sm,#w98bar a')) menu(false); }, key = e => { if (e.key === 'Escape') { ctx(); menu(false); } };
// панель задач рисует w98.js: ставим туда свои окна, а «Пуск» открывает меню
const dock = () => { const bar = $('#w98bar'); if (!live) return; if (!bar) { poll = setTimeout(dock, 40); return; } if (tk && tk.isConnected) return; tk = el('div', 'tk4'); $('a', bar).after(tk); const a = $('a', bar); a.setAttribute('role', 'button'); a.setAttribute('aria-expanded', 'false'); a.addEventListener('click', e => { e.preventDefault(); menu(sm.hidden, !e.detail); }); a.addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); a.click(); } }); sync(); };
const lay = () => wins.forEach(w => put(w, w.offsetLeft, w.offsetTop));
// окно выскакивает и само проезжает по столу, оставляя хвост
const enter = () => { const w = first(); spot(w, .3, .16); if (!mobile.matches) later(() => { const a = wins.find(o => o._err && o.classList.contains('act')); show.find(); if (a) focus(a); }, RM ? 0 : 1900); if (RM) return; const X = w.offsetLeft, Y = w.offsetTop, m = mobile.matches, side = Math.max(...$$('.ic', desk).map(i => i.offsetLeft + i.offsetWidth)) + 12, x0 = m ? 4 : Math.min(X - 40, Math.max(side, X - 250)), y0 = Math.max(4, Y - 90), P = t => { const e = 1 - Math.pow(1 - t, 2.2); return [x0 + (X - x0) * e + Math.sin(t * Math.PI * 1.5) * (m ? 18 : 60) * (1 - t), y0 + (Y - y0) * e + Math.sin(t * Math.PI) * (m ? 40 : 110)]; };
  const at = t => { const [x, y] = P(t); w.style.left = x + 'px'; w.style.top = y + 'px'; }; at(0); let i = 0; const n = 22, f = () => { if (!w.isConnected || w._h) return; stamp(w); at(++i / n); if (i < n) later(f, 38); }; w.addEventListener('pointerdown', () => { w._h = 1; }, {once: true}); later(f, 800); };

N4.add('w98', {
  on() { if (live) return; live = true; const fresh = !desk; if (!desk) build(); document.head.append(st); document.body.append(desk); dock(); document.addEventListener('pointerdown', away); addEventListener('keydown', key); addEventListener('resize', lay); if (fresh) later(enter, 250); else sync(); },
  off() { if (!live) return; live = false; clearTimeout(poll); tm.forEach(clearTimeout); tm = []; if (over) { removeEventListener('keydown', over._go, true); over.remove(); over = null; } tk = null; desk.remove(); st.remove(); document.removeEventListener('pointerdown', away); removeEventListener('keydown', key); removeEventListener('resize', lay); }});
})();
