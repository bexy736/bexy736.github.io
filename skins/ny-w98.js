/* Новый год в дизайне «Windows 98»: зимние обои, пиксельный снег на окнах, ёлочка с гирляндой,
   «установка» Нового года и синий экран в полночь. Грузится из ny.js, только когда выбран этот дизайн. */
(() => {
const NY = window.NY; if (!NY || !NY.add) return;
const {rnd, RM, $} = NY.h, root = document.documentElement;
const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`, svg = b => `<svg class="px" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
const css = `
:root[data-ny][data-skin=w98] #w98 .dsk.nw{background-image:var(--nw)!important;background-position:50% 100%}
:root[data-ny][data-skin=w98] .nw-f{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none}
:root[data-ny][data-skin=w98] #w98 .ics{z-index:1}
:root[data-ny][data-skin=w98] #w98 .nw .ic span{background:#000058}
:root[data-ny][data-skin=w98] #w98 .nw .ic:is(:hover,:focus-visible) span{background:#1038a8}
:root[data-ny][data-skin=w98] .nw-p{position:absolute;left:0;bottom:calc(100% - 3px);height:27px;image-rendering:pixelated;pointer-events:none}
:root[data-ny][data-skin=w98] .nw-e{position:absolute;right:22px;bottom:0;width:164px;height:216px;padding:0;border:0;background:none;cursor:pointer}
:root[data-ny][data-skin=w98] .nw-e canvas,:root[data-ny][data-skin=w98] .nw-s canvas{display:block;width:100%;height:100%;image-rendering:pixelated}
:root[data-ny][data-skin=w98] #w98 .nw-e:focus-visible{outline:1px dotted #fff}
:root[data-ny][data-skin=w98] #w98 .nw-hat{position:absolute;left:0;top:-13px;width:30px;height:24px;pointer-events:none}
:root[data-ny][data-skin=w98] #w98 .st98{position:relative;z-index:1}
:root[data-ny][data-skin=w98].w98-page body{background:#000028 var(--nw) 50% 100%/cover no-repeat fixed;image-rendering:auto}
:root[data-ny][data-skin=w98] #w98bar a{position:relative}
:root[data-ny][data-skin=w98] #w98bar .nw-hat{position:absolute;left:0;top:-13px;width:30px;height:24px;pointer-events:none}
:root[data-ny][data-skin=w98] #w98 .nw-s{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;padding:11px 14px 10px;align-items:center}
:root[data-ny][data-skin=w98] #w98 .nw-s>svg{width:44px;height:44px;align-self:start}
:root[data-ny][data-skin=w98] #w98 .nw-s h2{font:700 15px/1.3 var(--f);letter-spacing:0;text-transform:none;color:#000;margin:0 0 2px}
:root[data-ny][data-skin=w98] #w98 .nw-s p{font-size:13px;line-height:1.45}
:root[data-ny][data-skin=w98] #w98 .nw-bar{grid-column:1/-1;height:20px;margin:6px 0 4px;background:#fff;box-shadow:var(--field);padding:3px}
:root[data-ny][data-skin=w98] #w98 .nw-bar i{display:block;height:100%;background:repeating-linear-gradient(90deg,#000080 0 9px,#fff 9px 11px)}
:root[data-ny][data-skin=w98] #w98 .nw-s .t{grid-column:1/-1;font-variant-numeric:tabular-nums}
:root[data-ny][data-skin=w98] #w98 .nw-s .row{grid-column:1/-1;margin-top:4px;justify-content:flex-end}
:root[data-ny][data-skin=w98] #w98 .nw-dlg{position:fixed;inset:0;z-index:9500;display:grid;place-items:center;padding:16px}
:root[data-ny][data-skin=w98] #w98 .nw-dlg .w{position:relative;width:min(400px,100%)!important;order:0}
:root[data-ny][data-skin=w98] .nw-b{position:fixed;inset:0;z-index:9900;background:#0000aa;color:#fff;font:700 clamp(14px,1.7vw,21px)/1.5 "Lucida Console",Menlo,"Courier New",monospace;display:grid;place-items:center;padding:24px;cursor:pointer;user-select:none;-webkit-user-select:none}
:root[data-ny][data-skin=w98] .nw-b>div{max-width:66ch}
:root[data-ny][data-skin=w98] #w98 .nw-b p{margin:0 0 1.5em}
:root[data-ny][data-skin=w98] #w98 .nw-b h2{font:inherit;letter-spacing:0;text-transform:none;color:#0000aa;background:#c0c0c0;width:max-content;max-width:100%;padding:0 .6em;margin:0 auto 1.5em}
:root[data-ny][data-skin=w98] #w98 .nw-b ul{margin:0 0 1.5em;padding:0;list-style:none}
:root[data-ny][data-skin=w98] #w98 .nw-b li{padding-left:2ch;text-indent:-2ch}
:root[data-ny][data-skin=w98] #w98 .nw-b li::before{content:"* "}
:root[data-ny][data-skin=w98] #w98 .nw-b .k{text-align:center;margin:0}
:root[data-ny][data-skin=w98] .nw-b .k::after{content:"_";animation:w98-blink 1s steps(1) infinite}
:root[data-ny][data-skin=w98] .nw-b.go{background:#000;padding:0}
:root[data-ny][data-skin=w98] .nw-b.go>canvas:first-child{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
:root[data-ny][data-skin=w98] .nw-b.go>div{position:relative;display:grid;justify-items:center;gap:22px;max-width:92vw}
@media(max-width:700px){
  :root[data-ny][data-skin=w98] #w98:not(.d4) .w{position:relative;left:auto!important;top:auto!important}
  :root[data-ny][data-skin=w98] #w98 #w-ny{order:1;width:auto!important}
  :root[data-ny][data-skin=w98] .nw-e{position:static;width:90px;height:119px;grid-row:1/3;align-self:start}
  :root[data-ny][data-skin=w98] #w98 .nw-s>svg{display:none}
  :root[data-ny][data-skin=w98] .nw-p{height:18px}
}
@media(prefers-reduced-motion:reduce){
  .nw-b .k::after{animation:none!important}
}`;

/* ---------- обои: горы над Алматы и телебашня на Кок-Тобе, 16 цветов ---------- */
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (BAY[(y & 3) * 4 + (x & 3)] + .5) / 16;
const seed = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const wall = () => { const W = 480, H = 270, c = document.createElement('canvas'), g = c.getContext('2d'), R = seed(27); c.width = W; c.height = H; const im = g.createImageData(W, H), d = im.data, hex = {}, rgb = f => hex[f] || (hex[f] = [1, 3, 5].map(i => parseInt(f.slice(i, i + 2), 16)));
  const px = (x, y, f, w = 1, h = 1) => { const [r, q, b] = rgb(f); for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { const o = (j * W + i) * 4; d[o] = r; d[o + 1] = q; d[o + 2] = b; d[o + 3] = 255; } };
  const SKY = ['#000008', '#000028', '#000048', '#000070', '#102890', '#2848b0'];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = Math.min(4.99, Math.pow(y / 190, 1.2) * 5), i = Math.floor(v); px(x, y, SKY[v - i > bay(x, y) ? i + 1 : i]); }
  for (let i = 0; i < 230; i++) { const x = Math.floor(R() * W), y = Math.floor(R() * R() * 170); px(x, y, R() < .3 ? '#ffffff' : R() < .5 ? '#a0b0e0' : '#5068b8'); if (R() < .05) { px(x - 2, y, '#6880d0', 5); px(x, y - 2, '#6880d0', 1, 5); px(x - 1, y, '#ffffff', 3); px(x, y - 1, '#ffffff', 1, 3); } }
  // луна
  const mx = 404, my = 38, mr = 19; for (let y = -mr - 7; y <= mr + 7; y++) for (let x = -mr - 7; x <= mr + 7; x++) { const q = Math.sqrt(x * x + y * y); if (q > mr + .4) { if ((mr + 7 - q) / 11 > bay(x + 64, y + 64)) px(mx + x, my + y, '#283890'); continue; } const l = (x * .62 + y * .74) / mr; px(mx + x, my + y, l - .12 > bay(x + 64, y + 64) ? '#c8b468' : l + .5 > bay(x + 65, y + 66) ? '#f0e098' : '#fffce8'); }
  [[-8, -6, 5, 4], [3, 4, 7, 4], [-4, 9, 4, 2], [6, -8, 4, 3], [-11, 3, 3, 3]].forEach(([x, y, w, h]) => { px(mx + x, my + y, '#d8c478', w, h); px(mx + x + 1, my + y, '#b09c50', w - 2); });
  // хребет: горы стоят одна за другой, у каждой светлый и тёмный склон, наверху снег
  const ridge = (P, base, C, sn, rough) => { const n = Array.from({length: W + 8}, () => R());
    P.forEach(([q, h, s], k) => { const pk = base - h; for (let x = 0; x < W; x++) { const t = pk + Math.abs(x - q) * s * (1 + .1 * Math.sin((x - q) * .045 + k)) - (n[x] * .8 + n[(x >> 2) + k] * 2 + n[(x >> 4) + k * 3] * 3) * rough; if (t > base) continue; for (let y = Math.max(0, Math.floor(t)); y < H; y++) { const dy = y - pk, z = (Math.sin(y * .31 + q) * 3 + Math.sin(y * .13 + q * 2) * 6 + Math.sin(y * .9) * 1.2) * rough, lit = x < q + z + dy * .12;
        // снег языками спускается по рёбрам
        const rib = Math.sin((x - q) * .23 + Math.sin(y * .11 + k) * 1.6 + k) * .13 + Math.sin((x - q) * .61 + y * .07) * .05, v = dy / h + rib, a = v < sn ? 1 : v < sn + .16 ? 1 - (v - sn) / .16 : 0, hi = a > bay(x, y);
        px(x, y, hi ? (lit ? C[0] : C[1]) : (lit ? (Math.sin((x - q) * .5 + y * .4) > .55 ? C[4] : C[2]) : C[3])); } } }); };
  ridge([[266, 176, .98], [148, 152, .96], [394, 154, .98], [40, 128, .98], [500, 126, .92], [330, 112, .9], [206, 106, .92], [92, 90, .86], [450, 92, .88], [-10, 88, .84]], 244, ['#ffffff', '#7088c0', '#405080', '#202c58', '#58689c'], .4, 1);
  ridge([[104, 62, .42], [286, 58, .4], [470, 66, .42], [20, 48, .46], [196, 44, .44], [372, 50, .44]], 252, ['#8098c0', '#405078', '#142c38', '#0a1824', '#1c3c48'], .1, .7);
  // ёлки в предгорьях
  for (let y = 206; y < 246; y += 1) for (let i = 0; i < 9; i++) { const x = Math.floor(R() * W), h = 6 + Math.floor(R() * 6); if (R() < .35) continue; for (let j = 0; j < h; j++) { const w = Math.floor((j % 4) * .5 + j * .32); px(x - w, y + j - h, j % 4 === 3 ? '#0a3020' : '#04201a', w * 2 + 1); if (j % 4 === 0 && j) px(x - w, y + j - h, '#a8bcd8', Math.max(1, w)); } px(x, y - h - 1, '#d8e4f4'); }
  // телебашня
  const tx = 346, ty = 238; for (let j = 0; j < 44; j++) { const w = j > 34 ? 3 : j > 18 ? 2 : 1; px(tx - w, ty - 44 + j, '#c8d0e4', w + 1); px(tx + 1, ty - 44 + j, '#6474a0', w); }
  for (let j = 0; j < 16; j++) px(tx, ty - 60 + j, j % 5 < 2 ? '#e02828' : '#ffffff', 1); [[14, 5, 4], [25, 6, 4]].forEach(([j, w, h]) => { px(tx - w, ty - 44 + j, '#e8ecf8', w * 2 + 1, h); px(tx - w + 1, ty - 44 + j + h, '#5060a0', w * 2 - 1); for (let q = -w + 1; q < w; q += 2) px(tx + q, ty - 44 + j + 1, '#ffd840', 1, 2); }); px(tx, ty - 62, '#ff4040', 1, 2);
  // огни города
  for (let y = 240; y < H; y++) for (let x = 0; x < W; x++) if ((y - 236) / 12 > bay(x, y)) px(x, y, '#050a18');
  for (let b = 0; b < 74; b++) { const x = Math.floor(R() * W), w = 5 + Math.floor(R() * 9), h = 5 + Math.floor(R() * 15); px(x, H - h - 3, R() < .5 ? '#0c1430' : '#101a3c', w, h + 3); for (let y = H - h - 1; y < H; y += 3) for (let q = x + 1; q < x + w - 1; q += 2) if (R() < .42) px(q, y, ['#f8d848', '#f0a030', '#fff4c0', '#f8d848', '#78b0f8'][Math.floor(R() * 5)]); }
  g.putImageData(im, 0, 0); return c.toDataURL(); };

/* ---------- ёлочка ---------- */
const TW = 41, TH = 54, LAMPS = [], tree = document.createElement('canvas'); tree.width = TW; tree.height = TH; const tg = tree.getContext('2d'), pine = document.createElement('canvas'); pine.width = TW; pine.height = TH;
{ const g = pine.getContext('2d'), R = seed(11), px = (x, y, f, w = 1, h = 1) => { g.fillStyle = f; g.fillRect(x, y, w, h); }, m = Array.from({length: TH}, () => Array(TW).fill(''));
  [[33, 48, 7, 19], [22, 37, 5, 15], [13, 26, 3, 11], [5, 16, 0, 7]].forEach(([a, b, u, v], t) => { for (let y = a; y <= b; y++) { const k = (y - a) / (b - a), h = Math.round(u + (v - u) * Math.pow(k, .92)); for (let x = -h; x <= h; x++) { if (y > b - 3 && (Math.abs(x) + t) % 5 > (b - y) + 1) continue; const e = Math.abs(x) >= h - 1 || (y >= b - 1), l = -x / (h + 1) * .5 + .5 - k * .35;
    m[y][20 + x] = (y >= b - 2 && (Math.abs(x) + t) % 5 < 2 && R() < .8) ? '#ffffff' : e ? '#003818' : l > bay(x + 60, y) ? '#20a048' : k > .62 && bay(x + 61, y + 1) < .5 ? '#005020' : '#007830'; } }
    for (let i = 0, n = 2 + (3 - t) * 2; i < n; i++) { const p = (i + .5) / n * 2 - 1, y = Math.round(b - 5 - (1 - p * p) * -2.4 - (3 - t) * .3), h = u + (v - u) * ((y - a) / (b - a)); LAMPS.push([Math.round(20 + p * (h - 1.4)) , y]); } });
  m.forEach((r, y) => r.forEach((f, x) => f && px(x, y, f)));
  px(18, 48, '#402000', 6, 3); px(18, 48, '#804000', 3, 3); px(15, 50, '#a01010', 12, 4); px(15, 50, '#e03030', 5, 4); px(14, 50, '#ffffff', 14, 1); px(16, 53, '#600000', 10, 1);
  [[20, 0, 1, 7], [17, 3, 7, 1], [19, 1, 3, 5], [18, 2, 5, 3]].forEach(([x, y, w, h]) => px(x, y, '#ffe020', w, h)); px(20, 2, '#fffce0', 1, 3); px(19, 3, '#fffce0', 3, 1); px(22, 4, '#c09000', 1, 1); px(21, 5, '#c09000'); }
const ON = ['#ff3030', '#ffe840', '#50b0ff', '#ff60ff', '#ffffff'], OFF = ['#701010', '#786000', '#103878', '#701070', '#606060'];
const MODES = ['по очереди', 'бегущая', 'вспышки', 'по цветам', 'выключена']; let mode = 0, fr = 0;
const lit = i => mode === 0 ? (i + (fr >> 2)) % 2 === 0 : mode === 1 ? (i + fr) % 4 === 0 : mode === 2 ? fr % 6 < 3 : mode === 3 ? i % 5 === (fr >> 2) % 5 : false;
const drawTree = () => { tg.clearRect(0, 0, TW, TH); tg.drawImage(pine, 0, 0); LAMPS.forEach(([x, y], i) => { const o = lit(i), k = i % 5; if (o) { tg.globalAlpha = .45; tg.fillStyle = ON[k]; tg.fillRect(x - 1, y, 4, 2); tg.fillRect(x, y - 1, 2, 4); tg.globalAlpha = 1; } tg.fillStyle = o ? ON[k] : OFF[k]; tg.fillRect(x, y, 2, 2); if (o) { tg.fillStyle = '#ffffff'; tg.fillRect(x, y, 1, 1); } }); };

/* ---------- состояние ---------- */
let A = null, live = false, want = false, bag = [], timers = [], raf = 0;
const st = document.createElement('style'); st.textContent = css;
const HAT = svg([[6, 1, 5, 1], [5, 2, 7, 1], [4, 3, 8, 1], [3, 4, 9, 1], [3, 5, 9, 2]].map(([x, y, w, h]) => r(x - 1, y, w + 2, h, '#000')).join('') + r(6, 0, 5, 1, '#000') + r(6, 1, 5, 1, '#e02020') + r(5, 2, 7, 1, '#e02020') + r(4, 3, 8, 1, '#e02020') + r(3, 4, 9, 3, '#e02020') + r(9, 2, 3, 4, '#a01010') + r(1, 7, 13, 1, '#000') + r(0, 8, 15, 3, '#000') + r(1, 8, 13, 2, '#fff') + r(1, 10, 13, 1, '#c0c0c0') + r(1, 11, 13, 1, '#000') + r(1, 3, 3, 4, '#000') + r(1, 4, 2, 2, '#fff'));
const GIFT = svg(r(1, 5, 14, 4, '#000') + r(2, 8, 12, 7, '#000') + r(2, 6, 12, 2, '#ff5050') + r(3, 9, 10, 5, '#d02020') + r(10, 9, 3, 5, '#901010') + r(7, 6, 2, 8, '#ffe020') + r(3, 1, 4, 4, '#000') + r(9, 1, 4, 4, '#000') + r(4, 2, 3, 2, '#ffe020') + r(9, 2, 3, 2, '#ffe020') + r(7, 3, 2, 3, '#ffe020'));
const FILES = ['мандарины.dll', 'оливье.sys', 'ирония_судьбы.avi', 'бой_курантов.wav', 'снег_алматы.bmp', 'бенгальские_огни.scr', 'список_желаний.txt', 'холодец.vxd', 'планы_на_год.doc', 'дед_мороз.exe', 'шубу_снять.bat', 'салют.com'];

/* окошко с ошибкой */
const ask = (title, text, btns, icon) => { const {el, esc, I, desk} = A, back = document.activeElement, d = el('div', 'nw-dlg'), w = el('section', 'w act'); w.setAttribute('role', 'alertdialog'); w.setAttribute('aria-label', title);
  w.innerHTML = `<div class="w-t"><b>${esc(title)}</b><button type="button" data-x aria-label="Закрыть">×</button></div><div class="w-b msg gray">${icon || I.err}<p></p><div class="row">${btns.map((b, i) => `<button type="button" class="b${i ? '' : ' def'}" data-i="${i}">${esc(b[0])}</button>`).join('')}</div></div>`; $p(w).textContent = text; d.append(w); desk.append(d); bag.push(d);
  const off = i => { d.remove(); removeEventListener('keydown', key, true); btns[i] && btns[i][1] && btns[i][1](); back && back.focus && back.focus({preventScroll: true}); }, key = e => { if (e.key === 'Escape') { e.stopPropagation(); off(-1); } };
  d.addEventListener('click', e => { const b = e.target.closest('button'); if (b) off(b.dataset.i == null ? -1 : +b.dataset.i); }); addEventListener('keydown', key, true); w.querySelector('.def').focus({preventScroll: true}); NY.ring(392, .09, .5, [[1, 1], [1.26, .7], [1.5, .6], [2, .3]], 'triangle'); };
const $p = w => w.querySelector('p');

/* синий экран и пиксельный салют */
let blue = null; const endBlue = () => { if (!blue) return; blue.d.remove(); clearTimeout(blue.t); cancelAnimationFrame(blue.f); removeEventListener('keydown', blue.k, true); blue = null; };
const bsod = real => { if (blue || !A) return; const {el, desk} = A, d = el('div', 'nw-b', `<div><h2>Новый год</h2><p>Фатальное исключение ${NY.year} в модуле NEWYEAR.VXD. Программа «${NY.year - 1}» завершила свою работу и будет закрыта.</p><ul><li>Нажмите любую клавишу, чтобы перейти в ${NY.year} год.</li><li>Нажмите CTRL+ALT+DEL, чтобы вернуться в ${NY.year - 1}. Это не поможет.</li><li>Несделанные дела ${NY.year - 1} года будут потеряны.</li></ul><p class="k">Для продолжения нажмите любую клавишу </p></div>`);
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Полночь'); d.tabIndex = -1; desk.append(d); d.focus({preventScroll: true}); [174.6, 130.8].forEach((f, i) => setTimeout(() => NY.beep(f), i * 160));
  const next = e => { if (e) { e.preventDefault(); e.stopPropagation(); } if (!blue) return; if (blue.party) return endBlue(); party(); }; blue = {d, k: next, t: real ? setTimeout(next, (NY.left() || {ms: 6000}).ms + 40) : 0, f: 0}; d.addEventListener('click', next); addEventListener('keydown', next, true); };
const party = () => { const {pix, el} = A, d = blue.d; blue.party = 1; d.classList.add('go'); d.innerHTML = ''; const small = innerWidth < 700, c = document.createElement('canvas'), k = 5, w = c.width = Math.ceil(innerWidth / k), h = c.height = Math.ceil(innerHeight / k), g = c.getContext('2d'), box = el('div');
  box.append(pix('С Новым', small ? 34 : 62, '#ffffff'), pix(`${NY.year} годом!`, small ? 46 : 92, '#ffe020')); d.append(c, box); NY.play();
  const P = [], C = ['#ff3030', '#ffe020', '#40ff40', '#40c0ff', '#ff60ff', '#ffffff']; let last = 0, nx = 0; const t1 = performance.now() + 9000;
  const boom = () => { const x = rnd(.1, .9) * w, y = rnd(.1, .62) * h, f = C[Math.floor(rnd(0, C.length))], n = 34, v = rnd(.55, 1.05); for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = v * (i % 3 ? 1 : .55); P.push([x, y, Math.cos(a) * q, Math.sin(a) * q, Math.floor(rnd(20, 34)), f]); } };
  if (RM) { for (let i = 0; i < 5; i++) boom(); P.forEach(p => { g.fillStyle = p[5]; g.fillRect(Math.round(p[0] + p[2] * 14), Math.round(p[1] + p[3] * 14), 1, 1); }); return; }
  const f = t => { if (!blue || !blue.party) return; blue.f = requestAnimationFrame(f); if (t - last < 40) return; last = t; if (t > nx && t < t1) { nx = t + rnd(260, 620); boom(); NY.ring(rnd(70, 110), .05, .2, [[1, 1]], 'square'); }
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h); for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; if (--p[4] <= 0) { P.splice(i, 1); continue; } p[0] += p[2]; p[1] += p[3]; p[2] *= .95; p[3] = p[3] * .95 + .022; if (p[4] < 8 && p[4] % 2) continue; g.fillStyle = p[4] < 9 ? '#808080' : p[5]; g.fillRect(Math.round(p[0]), Math.round(p[1]), 1, 1); if (p[4] > 15) g.fillRect(Math.round(p[0] - p[2] * 1.6), Math.round(p[1] - p[3] * 1.6), 1, 1); }
    if (t > t1 && !P.length) endBlue(); }; blue.f = requestAnimationFrame(f); };

/* ---------- снег: клетка 3 точки, копится на окнах и на панели задач ---------- */
const K = 3; let fc = null, fg = null, fl = [], cw = 0, ch = 0, piles = new Map(), bits = [], lastT = 0;
const pile = (host, max) => { const n = Math.floor(host.offsetWidth / K); if (!n) return null; let p = piles.get(host); if (p && p.n === n) return p; if (p) p.c.remove(); const R = seed(n * 13 + 7), s1 = R() * 9, s2 = R() * 9, c = document.createElement('canvas'); c.className = 'nw-p'; c.width = n; c.height = A.mobile.matches ? 6 : 9; c.style.width = n * K + 'px'; c.setAttribute('aria-hidden', 'true'); host.append(c);
  const cap = Array.from({length: n}, (_, i) => Math.max(0, Math.min(max, Math.round((.5 + .3 * Math.sin(i / 11 + s1) + .24 * Math.sin(i / 4.3 + s2)) * max * Math.min(1, Math.min(i + 1, n - i) / 7))))); p = {n, c, g: c.getContext('2d'), cap, h: cap.map(v => Math.round(v * rnd(.55, .9))), x: host.offsetLeft, y: host.offsetTop, hid: host.hidden, dirty: 1, drip: cap.map((v, i) => v > 1 && Math.sin(i / 2.7 + s2 * 3) > .45 ? 1 : 0)}; piles.set(host, p); return p; };
const drawPile = p => { const g = p.g, H = p.c.height; p.dirty = 0; g.clearRect(0, 0, p.n, H); for (let i = 0; i < p.n; i++) { const h = p.h[i]; if (!h) continue; g.fillStyle = '#ffffff'; g.fillRect(i, H - 1 - h, 1, h); if (h > 1) { g.fillStyle = '#b8cce8'; g.fillRect(i, H - 2, 1, 1); } if (p.drip[i]) { g.fillStyle = '#e8f0fc'; g.fillRect(i, H - 1, 1, 1); } } };
const shake = (p, x, y) => { for (let i = 0; i < p.n; i++) { for (let j = 0; j < p.h[i]; j++) if (bits.length < 420 && Math.random() < .5) bits.push([(x / K) + i, (y / K) - j, rnd(-.7, .7), rnd(-1.1, .1)]); p.h[i] = 0; } p.dirty = 1; };
const add = (p, i) => { for (let s = 0; s < 6; s++) { const a = i > 0 ? p.h[i - 1] : 9, b = i < p.n - 1 ? p.h[i + 1] : 9; if (a < p.h[i] - 1) i--; else if (b < p.h[i] - 1) i++; else break; } if (p.h[i] < p.cap[i] + 1 && p.h[i] < 7) { p.h[i]++; p.dirty = 1; } };
const fresh = top => { const big = Math.random() < .28; return {x: rnd(-8, cw + 8), y: top ? -3 : rnd(0, ch), v: big ? rnd(.55, .85) : rnd(.28, .55), s: big, p: rnd(0, 6.3), k: rnd(.3, 1)}; };
const sizeW = () => { if (!A || !fc) return; const w = Math.ceil(A.dsk.clientWidth / K), h = Math.ceil(A.dsk.clientHeight / K); if (w === cw && h === ch) return; cw = fc.width = w; ch = fc.height = h; fg = fc.getContext('2d'); fl = Array.from({length: Math.min(150, Math.round(w * h / 950))}, () => fresh(false)); };
const settle = () => { Object.values(A.W).forEach(w => { if (!w.hidden && w.offsetWidth) { const p = pile(w, A.mobile.matches ? 3 : 5); p && p.dirty && drawPile(p); } }); const b = pile(A.bar, A.mobile.matches ? 3 : 6); b && b.dirty && drawPile(b); };
const flake = f => { fg.fillStyle = f.s ? '#ffffff' : f.k > .6 ? '#d0dcf4' : '#90a4d4'; const x = Math.round(f.x), y = Math.round(f.y); if (f.s) { fg.fillRect(x - 1, y, 3, 1); fg.fillRect(x, y - 1, 1, 3); } else fg.fillRect(x, y, 1, 1); };
const frame = t => { raf = 0; if (!live) return; raf = requestAnimationFrame(frame); if (document.hidden || t - lastT < 45 || A.mobile.matches) return; lastT = t; const wins = Object.values(A.W).map(w => { const p = w.hidden ? piles.get(w) : pile(w, 5); if (p) { const x = w.offsetLeft, y = w.offsetTop; if (w.hidden) { if (!p.hid) { shake(p, p.x, p.y); p.hid = true; } } else { if (!p.hid && (Math.abs(x - p.x) > 2 || Math.abs(y - p.y) > 2)) shake(p, x, y); p.hid = false; p.x = x; p.y = y; } } return w.hidden || !p ? null : p; }).filter(Boolean), bp = pile(A.bar, 6);
  fg.clearRect(0, 0, cw, ch); const wind = Math.sin(t / 5200) * .22;
  fl.forEach((f, i) => { f.p += .11; f.x += wind + Math.sin(f.p) * .24; const y0 = f.y; f.y += f.v; for (const p of wins) { const c = Math.floor(f.x - p.x / K); if (c < 0 || c >= p.n) continue; const e = p.y / K - p.h[c]; if (y0 < e && f.y >= e) { add(p, c); fl[i] = fresh(true); return; } }
    if (f.y >= ch - (bp ? bp.h[Math.max(0, Math.min(bp.n - 1, Math.floor(f.x)))] : 0)) { if (bp && f.x >= 0 && f.x < bp.n) add(bp, Math.floor(f.x)); fl[i] = fresh(true); return; } flake(f); });
  fg.fillStyle = '#ffffff'; for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b[3] += .13; b[0] += b[2]; b[1] += b[3]; if (b[1] > ch) { bits.splice(i, 1); continue; } fg.fillRect(Math.round(b[0]), Math.round(b[1]), 1, 1); }
  wins.forEach(p => p.dirty && drawPile(p)); bp && bp.dirty && drawPile(bp); };

/* ---------- собираем ---------- */
// страница работ и 404: те же обои и шапка на «Пуске»
let phat = null; const inner = on => { if ($('#cases-show')) return; phat && phat.remove(); phat = null; if (!on) { st.remove(); root.style.removeProperty('--nw'); return; }
  document.head.append(st); root.style.setProperty('--nw', `url(${wall()})`); let n = 0; const put = () => { const a = $('#w98bar a'); if (!want) return; if (!a) { if (n++ < 40) setTimeout(put, 150); return; } phat = document.createElement('i'); phat.innerHTML = HAT; phat.firstChild.classList.add('nw-hat'); a.append(phat); }; put(); };
const start = () => { if (live || !want || !window.W98 || !W98.api) return; live = true; A = W98.api; const {el, dsk, bar, ics, sm, st: go, win, open, W, mobile} = A; document.head.append(st);
  dsk.classList.add('nw'); root.style.setProperty('--nw', `url(${wall()})`);
  fc = el('canvas', 'nw-f'); fc.setAttribute('aria-hidden', 'true'); dsk.prepend(fc);
  const hat = el('i', '', HAT); hat.firstChild.classList.add('nw-hat'); hat.style.display = 'contents'; go.append(hat);
  // установка
  const b = el('div', 'nw-s gray', `${GIFT}<div><h2>Устанавливается Новый год ${NY.year}</h2><p class="f"></p></div><div class="nw-bar" role="img"><i></i></div><p class="t"></p><div class="row"><button type="button" class="b def" data-now>Установить сейчас</button><button type="button" class="b" data-no>Отмена</button></div>`);
  const w = win('ny', `Новый год ${NY.year}: установка`, {x: .67, y: .026, w: .3}, b, {open: 1}), f = b.querySelector('.f'), t = b.querySelector('.t'), i = b.querySelector('i'), nb = b.querySelector('.nw-bar');
  const y0 = +new Date(NY.year - 1, 0, 1), y1 = +new Date(NY.year, 0, 1); let n = Math.floor(rnd(0, FILES.length));
  const tick = () => { const l = NY.left(), k = Math.max(0, Math.min(1, (NY.now() - y0) / (y1 - y0))), pc = l ? Math.min(99, Math.floor(k * 100)) : 100; i.style.width = pc + '%'; nb.setAttribute('aria-label', `Готово ${pc}%`); t.textContent = l ? `Готово ${pc}%. Осталось ${l.days ? l.days + ' ' : ''}${l.hms}` : 'Установка завершена. С Новым годом!'; if (!l) { b.querySelector('h2').textContent = `Новый год ${NY.year} установлен`; f.textContent = 'Перезагрузка не требуется'; } };
  const file = () => { if (NY.left()) f.textContent = 'Копирование файла ' + FILES[n++ % FILES.length]; }; file(); tick(); addEventListener('ny-tick', tick); timers.push(setInterval(file, 2600));
  b.querySelector('[data-now]').onclick = () => bsod(false);
  b.querySelector('[data-no]').onclick = () => ask(`Новый год ${NY.year}`, 'Невозможно отменить Новый год. Он используется другой программой: Дед\u00a0Мороз.exe', [['ОК']]);
  // ёлочка: на компьютере стоит на панели задач, на телефоне в окне установки
  const e = el('button', 'nw-e'); e.type = 'button'; e.append(tree); const label = () => { e.title = 'Гирлянда: ' + MODES[mode]; e.setAttribute('aria-label', 'Ёлочка. Гирлянда ' + MODES[mode] + '. Нажмите, чтобы сменить режим'); }; label();
  e.onclick = () => { mode = (mode + 1) % MODES.length; fr = 0; label(); drawTree(); NY.next(); };
  const put = () => { if (!live) return; if (!mobile.matches && !w.hidden) { A.place(w); const x = W.xls, b = w.offsetTop + w.offsetHeight + 24; if (x && !x.hidden && x.offsetTop < b && x.offsetLeft < w.offsetLeft + w.offsetWidth) x.style.top = b + 'px'; } mobile.matches ? b.prepend(e) : fc.after(e); const x = W.xls, z = mobile.matches ? 0 : Math.max(2, Math.min(4, Math.round((dsk.clientHeight - (x && !x.hidden ? x.offsetTop + x.offsetHeight : dsk.clientHeight * .7)) / TH))); e.style.width = z ? TW * z + 'px' : ''; e.style.height = z ? TH * z + 'px' : ''; sizeW(); settle(); };
  // значок на столе и строка в меню «Пуск»
  const ic = el('button', 'ic', `${GIFT}<span>Новый год.exe</span>`), mi = el('button', '', `${GIFT}<span>Новый год ${NY.year}</span>`); ic.type = mi.type = 'button'; ic.onclick = () => open('ny'); mi.onclick = () => { A.menu(false); open('ny'); }; ics.append(ic); sm.prepend(mi);
  bag.push(fc, hat, e, ic, mi, w); mobile.matches || A.place(w); A.focus(W.exe);
  addEventListener('resize', put); timers.push(() => { removeEventListener('resize', put); removeEventListener('ny-tick', tick); });
  put(); drawTree(); if (!RM) { timers.push(setInterval(() => { if (document.hidden) return; fr++; drawTree(); }, 170)); raf = requestAnimationFrame(frame); } else { sizeW(); fl.forEach(flake); } };
const stop = () => { if (!live) return; live = false; cancelAnimationFrame(raf); endBlue(); timers.forEach(t => typeof t === 'function' ? t() : clearInterval(t)); timers = []; bag.forEach(x => x.remove()); bag = []; piles.forEach(p => p.c.remove()); piles.clear(); bits = []; cw = ch = 0; st.remove();
  if (A && A.dsk.isConnected) { delete A.W.ny; A.dsk.classList.remove('nw'); A.focus(A.W.exe); } root.style.removeProperty('--nw'); A = null; };
addEventListener('w98', () => { if (!W98.api) stop(); start(); });
NY.add('w98', {on() { want = true; start(); inner(true); }, off() { want = false; stop(); inner(false); }, mid() { bsod(true); },
  card(text, by) { const go = () => A ? ask('Вам открытка', text + (by ? ' От кого: ' + by : ''), [['Спасибо']], GIFT) : setTimeout(go, 300); go(); }});
})();
