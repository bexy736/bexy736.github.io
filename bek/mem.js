/* «ОШИБКА 0xBEK» в «Мемах»: Бекдияр просит ИИ починить сайт, и сайт за перепиской меняется после каждого ответа.
   Реакции: свои фото из v/mm*.jpg. Файл грузится, только когда гость нашёл секрет; в конце страница такая же, как была. */
(() => {
const {SND, tone, RM, ROOT} = window.BEK, root = document.documentElement, body = document.body;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const SOFT = 'Inter,system-ui,sans-serif', FUN = '"Comic Sans MS","Comic Sans","Chalkboard SE","Marker Felt",cursive', A = ':root[data-bek=slop]', B = ':root[data-bek=fun]', C = ':root[data-bek=raw]';

document.head.append(el('style', '', `
.bk{position:fixed;z-index:130;right:20px;bottom:20px;width:360px;display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:#fff;color:#000;border:2px solid #000;font:400 16px/1.35 Arial,Helvetica,sans-serif;text-align:left;box-shadow:10px 10px 0 #0002}
.bk-h{display:flex;align-items:center;gap:10px;padding:9px 6px 9px 14px;border-bottom:2px solid #000}
.bk-h b{font-size:18px}.bk-h span{color:#3d3d3d;font-size:14px;flex:1}
.bk-h button{width:44px;height:36px;border:0;background:none;color:#000;font:400 26px/1 Arial,sans-serif;cursor:pointer}
.bk-l{overflow-y:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:8px;cursor:pointer}
.bk-l>:first-child{margin-top:auto}
.bk-l p{margin:0;max-width:86%;padding:8px 12px;border:2px solid #000;overflow-wrap:break-word}
.bk-l .ai{align-self:flex-start;background:#fff}
.bk-l .me{align-self:flex-end;background:#000;color:#fff}
.bk-l .sys{align-self:center;max-width:none;border:0;color:#e00000;font-weight:700;font-size:20px}
.bk-m{align-self:flex-end;position:relative;margin:0;width:78%;border:2px solid #000;overflow:hidden;container-type:inline-size}
.bk-m img{display:block;width:100%;height:auto}
.bk-m b{position:absolute;left:0;right:0;padding:0 3%;text-align:center;font:400 10.4cqw/1.04 Impact,"Arial Narrow",Arial,sans-serif;text-transform:uppercase;color:#fff;text-wrap:balance;text-shadow:.06em 0 #000,-.06em 0 #000,0 .06em #000,0 -.06em #000,.045em .045em #000,-.045em .045em #000,.045em -.045em #000,-.045em -.045em #000,.06em .025em #000,-.06em .025em #000,.06em -.025em #000,-.06em -.025em #000}
.bk-m b:nth-of-type(1){top:3%}.bk-m b:nth-of-type(2){bottom:3%}
.bk-l>*{flex:none;animation:bk-in .22s cubic-bezier(.2,1.4,.4,1)}
@keyframes bk-in{from{opacity:0;transform:translateY(12px) scale(.95)}}
.bk-d{display:inline-flex!important;gap:5px;padding:13px 14px!important}
.bk-d i{width:7px;height:7px;background:#000;border-radius:50%;animation:bk-dot .9s infinite}.bk-d i:nth-child(2){animation-delay:.15s}.bk-d i:nth-child(3){animation-delay:.3s}
@keyframes bk-dot{0%,60%,100%{transform:none}30%{transform:translateY(-6px)}}
.bk-n{margin:0;padding:0 14px 10px;color:#3d3d3d;font-size:14px}
.bk-f{display:flex;gap:8px;padding:0 14px 14px}
.bk-f>*{flex:1;min-height:48px;display:grid;place-items:center;border:2px solid #000;background:#fff;color:#000;font:700 16px/1.1 Arial,sans-serif;text-decoration:none;text-align:center;cursor:pointer;padding:6px 8px}
.bk-f .go{background:#000;color:#fff}.bk-f>:hover{background:#ffe600;color:#000}
.bk :focus-visible{outline:3px solid #0000ee;outline-offset:1px}
.bk-t{display:none}
@media(max-width:700px){.bk{left:0;right:0;bottom:0;width:auto;border-width:2px 0 0;box-shadow:none}.bk-m{width:58%}.bk-f{padding-bottom:calc(14px + env(safe-area-inset-bottom))}}

/* стили «не загрузились» */
${C} :is(header,main,footer),${C} :is(header,main,footer) *{font-family:"Times New Roman",Times,serif!important;letter-spacing:0!important;border-radius:0!important}
${C} .nav{background:#fff;border:0;display:block;padding:8px!important;position:static}${C} .nav b{font-size:16px;font-weight:400}${C} .nav nav{display:block}${C} .nav nav a,${C} .nav nav a.go{display:list-item;margin-left:40px;background:none;color:#0000ee;text-decoration:underline;padding:0;font-size:16px;font-weight:400}
${C} .band{max-width:none!important;padding:8px!important;margin:0!important}${C} main>*{border:0!important}
${C} :is(.name,main h1){font-size:32px!important;line-height:1.2;margin:21px 0!important}${C} .lead,${C} .lead b,${C} p{font-size:16px!important;line-height:1.2}
${C} .btn,${C} .btn.solid{display:inline;border:0;background:none;color:#0000ee;text-decoration:underline;font-weight:400;padding:0;margin-right:6px;font-size:16px}
${C} .log{display:block!important;border:0;list-style:disc;padding-left:40px}${C} .log li{display:list-item;border:0;padding:0}${C} .log b{font-size:16px!important}${C} :is(.nm-g,.nm-m,.nm-t){display:none!important}${C} .nm-row{display:block!important}${C} .mm{border:0!important;width:200px!important}

/* «современный сайт» */
${A} body{background:linear-gradient(135deg,#5b5bff,#a445f5 46%,#ff70d2) fixed!important;color:#fff}
${A} :is(header,main,footer),${A} :is(header,main,footer) :not(b *){font-family:${SOFT}!important}
${A} .nav{width:min(1060px,calc(100% - 24px));margin:12px auto 0;border:1px solid #fff7;border-radius:999px;background:#ffffff2b;backdrop-filter:blur(14px);box-shadow:0 12px 40px #3a0ca355;top:12px}
${A} .nav :is(b,nav a:not(.go)){color:#fff!important;text-decoration:none}${A} .nav nav a.go{background:#fff;color:#7a2ff2;border-radius:999px}${A} .nav-tools .ico{color:#fff;border-color:#fff7;border-radius:999px}
${A} main>section,${A} .card-s{width:min(900px,calc(100% - 24px));margin:22px auto!important;border:1px solid #ffffff73!important;border-radius:34px!important;background:#ffffff24!important;box-shadow:0 26px 70px #3a0ca34d!important;overflow:hidden!important}
${A} .hero{max-width:none;padding-inline:clamp(18px,4vw,44px)}${A} .nm-g{display:none}
${A} main :is(h2,h3,p,li,span,b,small,a:not(.btn)){color:#fff!important}${A} main h2::before{content:"✨ "}${A} main h3::before{content:"💎 "}
${A} :is(.name,main h1,.lead,.btns,.kicker){display:none!important}
${A} .bk-slop{display:grid;gap:16px;justify-items:center;text-align:center;padding:8px 0 26px}
${A} .bk-slop em{font:600 15px ${SOFT};padding:8px 16px;border-radius:99px;background:#ffffff30;border:1px solid #fff8}
${A} .bk-slop strong{font:800 clamp(34px,7.4vw,66px)/1.04 ${SOFT};letter-spacing:-.03em;background:linear-gradient(90deg,#fff,#ffe1fb 50%,#c9d6ff);-webkit-background-clip:text;background-clip:text;color:transparent;text-wrap:balance}
${A} .bk-slop u{text-decoration:none;font:400 19px/1.45 ${SOFT};max-width:30em;opacity:.92}
${A} .bk-slop div{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}${A} .bk-slop div i{font:700 17px ${SOFT};padding:14px 26px;border-radius:99px;background:#fff;color:#7a2ff2;box-shadow:0 12px 34px #3a0ca366}${A} .bk-slop div i+i{background:#ffffff26;color:#fff;border:1px solid #fff9}
${A} :is(.mm,.nm-t){border:1px solid #fff8!important;border-radius:26px;background:#ffffff2b!important;overflow:hidden}
${A} .log{border:0!important;gap:14px}${A} .log li{border:1px solid #fff7!important;border-radius:24px;background:#ffffff26;padding:18px!important}${A} .log li::before{content:"🚀"!important;position:static!important;transform:none!important;height:auto!important;background:none!important;display:block!important;font-size:30px}${A} .log li:nth-child(2)::before{content:"💡"!important}${A} .log li:nth-child(3)::before{content:"⚡️"!important}${A} .log li:nth-child(4)::before{content:"🎯"!important}

/* убрал фиолетовый вместе с сайтом */
:root[data-bek=void] body>:not(script):not(style){visibility:hidden}
:root[data-bek=void] .bk-void{display:block;visibility:visible;position:fixed;left:18px;top:16px;margin:0;font:400 16px/1.5 Menlo,Consolas,monospace;color:#008000}

/* «заодно поправил шрифты» */
${B} body{background:#fff48a repeating-linear-gradient(45deg,#ff9bd233 0 22px,#0000 22px 44px)!important}
${B} :is(header,main,footer),${B} :is(header,main,footer) *{font-family:${FUN}!important;letter-spacing:0!important}
${B} .nav{background:#7dff6b;border-color:#ff00c8}${B} main{text-align:center;overflow:clip}
${B} main>section{background:#fff48a!important;border-top:8px dashed #ff00c8!important}${B} .hero{background:none!important;border:0!important}
${B} :is(.name,main h1){font-size:clamp(52px,12vw,104px);color:#ff00c8;-webkit-text-stroke:2px #0000ee;text-shadow:5px 5px 0 #00e5ff,10px 10px 0 #ffe600;rotate:-4deg;overflow:visible!important}
${B} .kicker{justify-content:center;rotate:2deg;background:#00e5ff;display:inline-flex;padding:4px 14px}
${B} .lead{rotate:1.6deg;color:#0000ee;font-size:23px!important}${B} main h2{color:#e00000;rotate:-3deg;text-shadow:3px 3px 0 #7dff6b}
${B} .btns{justify-content:center;rotate:-1.6deg}${B} .btn{background:#7dff6b;color:#e00000;border:5px outset #ff00c8;font-size:21px}${B} .btn.solid{background:#ff00c8;color:#ffe600;border-color:#7dff6b}
${B} .mm{border:7px ridge gold!important;rotate:3deg}${B} .nm-t{border:6px dotted #0000ee!important;background:#7dff6b!important;rotate:-3deg}${B} .log li{rotate:-2deg;border-bottom-color:#ff00c8!important}${B} .log li:nth-child(even){rotate:2.4deg}${B} .log b{color:#e00000!important}

/* второй круг: кнопка, марка, темнота */
:root[data-bek=big] .bk-big{display:grid;place-items:center;position:fixed;inset:0;padding-right:400px;z-index:125;background:#000;color:#fff;font:700 min(calc((100vw - 400px)/4.5),50vh)/1 Arial,sans-serif;letter-spacing:-.05em;text-decoration:none;overflow:hidden}
@media(max-width:700px){:root[data-bek=big] .bk-big{padding:0 0 55vh;font-size:21vw}}
:root[data-bek=big] .bk-big:hover{background:#ffe600;color:#000}
:root[data-bek=dark],:root[data-bek=dark] body{background:#000!important}:root[data-bek=dark] body>:not(script):not(style){visibility:hidden}
:root[data-bek=dark] .bk-dark{display:grid;place-items:center;visibility:visible;position:fixed;inset:0;font:400 15px Arial,sans-serif;color:#262626}
:root:is([data-bek=dark],[data-bek=big]) .bk{border-color:#fff;outline:2px solid #000}
.bk-shake main,.bk-shake header{animation:bk-sh .36s linear}
@keyframes bk-sh{0%,100%{translate:0}20%{translate:-12px 5px}40%{translate:10px -6px}60%{translate:-8px -4px}80%{translate:5px 4px}}
@media(prefers-reduced-motion:reduce){.bk-l>*,.bk-d i,.bk-shake main,.bk-shake header{animation:none}}
`));

/* ---------- сценарий: кто, что, каким станет сайт ---------- */
const ALT = {3: 'Бекдияр плачет и смотрит вверх', 5: 'Бекдияр в костюме держится за переносицу', 9: 'Нарисованный солдат с лицом Бекдияра смотрит в пустоту', 4: 'Бекдияр надул щёки и молчит', 11: 'Бекдияр смотрит в телефон и выставил ладонь', 10: 'Бекдияр щурится в телефон', 8: 'Бекдияр в тёмных очках под дождём', 7: 'Бекдияр одобрительно поджал губы'};
const PLAY = [
  [['sys', 'ОШИБКА 0xBEK'], ['me', 'почини сайт. только ничего не сломай'], ['ai', 'Готово! Сделал сайт современным 🚀', 'slop'], ['mm', 3, 'просил починить', 'получил стартап'],
   ['me', 'убери фиолетовый'], ['ai', 'Вы абсолютно правы! Убрал всё фиолетовое', 'void'], ['mm', 5, 'убрал фиолетовый', 'вместе с сайтом'],
   ['me', 'ВЕРНИ САЙТ'], ['ai', 'Вернул! Заодно поправил шрифты', 'fun'], ['mm', 9, 'помню, как', 'сайт работал'],
   ['me', 'откати всё и больше ничего не трогай'], ['ai', 'Откатил. Всё работает ✅', ''], ['mm', 4, 'заработало', 'не дышим']],
  [['sys', 'ОШИБКА 0xBEK. ОПЯТЬ'], ['me', 'кнопку «Написать» никто не видит. сделай заметнее'], ['ai', 'Готово! Теперь её видно с самолёта ✈️', 'big'], ['mm', 11, 'кнопку вижу', 'сайт не вижу'],
   ['me', 'меньше!!!'], ['ai', 'Вы абсолютно правы! Уменьшил', 'tiny'], ['mm', 10, 'где-то тут', 'был сайт'],
   ['me', 'верни размер. и сделай тёмную тему'], ['ai', 'Сделал. Темнее в Алматы нет', 'dark'], ['mm', 8, 'даже в очках', 'слишком темно'],
   ['me', 'всё, откатывай'], ['ai', 'Откатил. Правок: 48. Изменений: 0', ''], ['mm', 7, 'ноль изменений', 'лучшая правка']]];

let cur = 0, on = false, round = 0, box = null, log = null, stat = null, skip = null, extra = [], z = 1, was = null, wasY = 0, size = '';
const STOP = {};
const wait = ms => new Promise((ok, no) => { const my = cur, end = () => { clearTimeout(t); skip = null; my === cur ? ok() : no(STOP); }, t = setTimeout(end, ms); skip = end; });
const pop = (f, d = .07) => tone(f, d, 'triangle', .05);

/* сайт за перепиской */
const look = k => { ['scale', 'transform-origin', 'clip-path'].forEach(p => body.style.removeProperty(p)); if (k) root.dataset.bek = k; else delete root.dataset.bek;
  if (k === 'tiny') { const vh = innerHeight / z, cy = vh * (innerWidth < 700 ? .22 : .46); body.style.transformOrigin = `${innerWidth < 1100 ? 50 : 38}% ${cy}px`; body.style.clipPath = `inset(0 0 calc(100% - ${vh}px) 0)`; body.style.scale = innerWidth < 700 ? '.3' : '.12'; }
  if (!RM) { root.classList.remove('bk-shake'); void body.offsetWidth; root.classList.add('bk-shake'); } dispatchEvent(new Event('resize')); };
const props = () => { const h = $('.hero .name') || $('main h1'), tg = ($('.hero .btn.solid') || {}).href || 'https://t.me/knsbai', add = (e, f) => { f(e); extra.push(e); };
  if (h) add(el('div', 'bk-t bk-slop', `<em>✨ Новинка: сайт 2.0</em><strong>${h.matches('.name') ? 'Раскройте свой потенциал вместе с ИИ' : 'Кейсы, которые меняют индустрию'} 🚀</strong><u>Бесшовная экосистема нового поколения. Быстро. Умно. Инновационно.</u><div><i>Начать бесплатно →</i><i>Смотреть демо</i></div>`), e => h.before(e));
  add(el('p', 'bk-t bk-void', '&lt;!-- TODO: вернуть сайт --&gt;'), e => body.append(e)); add(el('div', 'bk-t bk-dark', 'тёмная тема включена'), e => body.append(e));
  const b = el('a', 'bk-t bk-big', 'Написать'); b.href = tg; b.target = '_blank'; b.rel = 'noopener'; add(b, e => root.append(e)); };

/* переписка */
const put = e => { log.append(e); log.scrollTo({top: 1e6, behavior: RM ? 'auto' : 'smooth'}); return e; };
const say = async ([who, a, b, c]) => { if (who === 'sys') { SND.err(); put(el('p', 'sys', a)); return wait(900); }
  if (who === 'me') { stat.textContent = 'в сети'; await wait(420); pop(520); put(el('p', 'me', a)); return wait(560); }
  if (who === 'mm') { const i = new Image(); i.src = `${ROOT}v/mm${a}.jpg`; await Promise.race([i.decode ? i.decode().catch(() => {}) : 0, new Promise(r => setTimeout(r, 1500))]); await wait(0); const f = el('figure', 'bk-m'); i.alt = `${ALT[a]}. Подпись: «${b}, ${c}»`; f.append(i, el('b', '', b), el('b', '', c)); f.querySelectorAll('b').forEach(x => x.setAttribute('aria-hidden', 'true')); pop(660); put(f); return wait(1600); }
  stat.textContent = 'печатает…'; await wait(200); const d = put(el('p', 'ai bk-d', '<i></i><i></i><i></i>')); await wait(700); stat.textContent = 'выкладывает сразу на сайт…'; await wait(600); d.remove(); pop(390, .1); put(el('p', 'ai', a)); look(b); stat.textContent = 'в сети'; return wait(1000); };

const fit = () => { if (!box) return; const h = innerHeight / z; box.style.height = Math.round(innerWidth < 700 ? h * .55 : Math.min(620, h - 104)) + 'px'; const s = innerWidth + 'x'; if (size && s !== size || root.dataset.skin !== 'mem') return stop(); size = s; };
const keys = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stop(); } };
const stop = () => { if (!on) return; on = false; cur++; skip && skip(); look(''); root.classList.remove('bk-shake'); extra.forEach(e => e.remove()); extra = []; box.remove(); box = null; size = ''; removeEventListener('resize', fit); removeEventListener('keydown', keys, true); scrollTo({top: wasY, behavior: 'instant'}); was && was.focus && was.focus({preventScroll: true}); };
const start = async k => { if (on || root.dataset.skin !== 'mem') return; on = true; const my = ++cur, n = (k === undefined ? round++ : k) % PLAY.length; was = document.activeElement; wasY = scrollY; z = +getComputedStyle(body).zoom || 1;
  PLAY[n].forEach(s => { if (s[0] === 'mm') new Image().src = `${ROOT}v/mm${s[1]}.jpg`; }); props(); scrollTo({top: 0, behavior: 'instant'});
  box = el('div', 'bk', '<div class="bk-h"><b>ИИ</b><span role="status">в сети</span><button type="button" aria-label="Закрыть и вернуть сайт">×</button></div><div class="bk-l" role="log" aria-live="polite"></div><p class="bk-n">Нажмите на переписку, чтобы листать быстрее</p>'); box.dataset.native = ''; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'ИИ чинит сайт'); box.style.zoom = z; root.append(box); log = $('.bk-l', box); stat = $('.bk-h span', box); fit(); addEventListener('resize', fit); addEventListener('keydown', keys, true);
  $('button', box).addEventListener('click', stop); log.addEventListener('click', () => skip && skip()); if (n === 0) { SND.glitch(); look('raw'); }
  try { await wait(700); for (const s of PLAY[n]) await say(s); if (my !== cur) return; stat.textContent = 'больше ничего не трогает';
    const f = el('div', 'bk-f', '<button type="button">Ещё раз</button><a class="go" target="_blank" rel="noopener">Написать в Telegram</a>'); f.lastChild.href = ($('.hero .btn.solid') || {}).href || 'https://t.me/knsbai'; f.firstChild.addEventListener('click', () => { stop(); setTimeout(() => start(), 60); }); $('.bk-n', box).remove(); box.append(f); log.scrollTo({top: 1e6}); f.lastChild.focus({preventScroll: true}); } catch (e) { if (e !== STOP) { stop(); throw e; } } };
window.BEK.mem = {start, stop};
})();
