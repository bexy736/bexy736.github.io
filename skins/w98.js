// шкура «Windows 98»: собирает рабочий стол из текста страницы. Текст берётся из разметки index.html, здесь он не дублируется
(() => {
  if (window.W98) return;
  const root = document.documentElement, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const tx = (s, c = document) => { const e = $(s, c); return e ? e.textContent.trim() : ''; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  // пиксельные иконки 16×16
  const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const svg = b => `<svg class="px" viewBox="0 0 16 16" aria-hidden="true">${b}</svg>`;
  const page = (extra = '') => r(3, 1, 10, 14, '#000') + r(4, 2, 8, 12, '#fff') + extra;
  const lines = c => [5, 7, 9, 11].map((y, i) => r(5, y, i === 3 ? 4 : 6, 1, c)).join('');
  const I = {
    pc: svg(r(2, 1, 12, 10, '#000') + r(3, 2, 10, 8, '#c0c0c0') + r(4, 3, 8, 6, '#008080') + r(5, 4, 3, 2, '#fff') + r(6, 11, 4, 1, '#808080') + r(3, 12, 10, 3, '#000') + r(4, 13, 8, 1, '#c0c0c0')),
    win: svg(r(1, 2, 14, 12, '#000') + r(2, 3, 12, 10, '#fff') + r(2, 3, 12, 2, '#000080') + r(4, 7, 5, 1, '#c00000') + r(4, 9, 8, 1, '#808080') + r(4, 11, 6, 1, '#808080')),
    dir: svg(r(1, 3, 7, 3, '#000') + r(2, 4, 5, 2, '#f8d848') + r(1, 5, 14, 10, '#000') + r(2, 6, 12, 8, '#f8d848') + r(2, 6, 12, 1, '#fff8a0')),
    txt: svg(page(lines('#000'))),
    doc: svg(page(r(4, 2, 8, 2, '#000080') + lines('#000080'))),
    hlp: svg(page(r(4, 2, 8, 12, '#ffffa0') + r(6, 4, 4, 1, '#000080') + r(9, 5, 1, 2, '#000080') + r(7, 7, 2, 2, '#000080') + r(7, 11, 2, 1, '#000080'))),
    net: svg(r(5, 1, 6, 1, '#000') + r(3, 2, 10, 1, '#000') + r(2, 3, 12, 10, '#000') + r(3, 13, 10, 1, '#000') + r(5, 14, 6, 1, '#000') + r(3, 3, 10, 10, '#2060e0') + r(5, 2, 6, 12, '#2060e0') + r(4, 4, 4, 3, '#30b040') + r(6, 7, 3, 3, '#30b040') + r(10, 5, 2, 4, '#30b040') + r(9, 10, 2, 2, '#30b040')),
    bin: svg(r(4, 1, 8, 1, '#000') + r(3, 2, 10, 2, '#000') + r(4, 3, 8, 1, '#c0c0c0') + r(4, 4, 8, 11, '#000') + r(5, 5, 6, 9, '#c0c0c0') + r(6, 6, 1, 7, '#808080') + r(9, 6, 1, 7, '#808080')),
    avi: svg(r(1, 2, 14, 12, '#000') + [2, 5, 8, 11].map(x => r(x, 3, 2, 1, '#fff') + r(x, 12, 2, 1, '#fff')).join('') + r(3, 5, 10, 6, '#008080') + r(6, 7, 4, 4, '#fff') + r(7, 6, 2, 1, '#fff') + r(5, 9, 6, 2, '#f8d848')),
    exe: svg(r(1, 2, 14, 12, '#000') + r(2, 3, 12, 10, '#c0c0c0') + r(2, 3, 12, 2, '#000080') + r(3, 6, 10, 6, '#fff')),
    bomb: svg(r(5, 5, 6, 1, '#000') + r(4, 6, 8, 1, '#000') + r(3, 7, 10, 5, '#000') + r(4, 12, 8, 1, '#000') + r(5, 13, 6, 1, '#000') + r(7, 3, 2, 2, '#000') + r(9, 2, 2, 1, '#c0a060') + r(11, 1, 1, 1, '#c0a060') + r(12, 0, 2, 1, '#ffd800') + r(12, 1, 1, 2, '#ff6000') + r(13, 2, 2, 1, '#ffd800') + r(5, 7, 2, 2, '#fff')),
    flag: svg(r(1, 2, 6, 5, '#e03030') + r(8, 2, 6, 5, '#30a030') + r(1, 8, 6, 5, '#3090e0') + r(8, 8, 6, 5, '#f0c000')),
    err: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#e02020" stroke="#000" stroke-width="1.5"/><path d="M10 10l12 12M22 10L10 22" stroke="#fff" stroke-width="3.5"/></svg>'
  };

  // пиксельный текст: рисуем мелко без сглаживания и растягиваем
  const pix = (text, h, color = '#000080', px = 11) => {
    const c = document.createElement('canvas'), x = c.getContext('2d'), font = `900 ${px}px Arial, Helvetica, sans-serif`;
    x.font = font; const w = Math.ceil(x.measureText(text).width) + 2, H = px + 6;
    c.width = w; c.height = H; x.font = font; x.textBaseline = 'top'; x.fillText(text, 1, 2);
    const d = x.getImageData(0, 0, w, H), n = parseInt(color.slice(1), 16); let top = H, bot = 0;
    for (let i = 0; i < d.data.length; i += 4) { const on = d.data[i + 3] > 105;
      d.data[i] = n >> 16; d.data[i + 1] = n >> 8 & 255; d.data[i + 2] = n & 255; d.data[i + 3] = on ? 255 : 0;
      if (on) { const y = Math.floor(i / 4 / w); if (y < top) top = y; if (y > bot) bot = y; } }
    const o = document.createElement('canvas'); o.width = w; o.height = Math.max(1, bot - top + 1);
    o.getContext('2d').putImageData(d, 0, -top);
    o.className = 'pix'; o.style.height = h + 'px'; o.setAttribute('role', 'img'); o.setAttribute('aria-label', text); return o;
  };
  // картинка в грубых цветах, как в 16-цветном режиме
  const crush = (img, w, cv = document.createElement('canvas')) => {
    const k = img.naturalHeight / img.naturalWidth; cv.width = w; cv.height = Math.round(w * k);
    const x = cv.getContext('2d'); x.drawImage(img, 0, 0, cv.width, cv.height);
    try { const d = x.getImageData(0, 0, cv.width, cv.height);
      for (let i = 0; i < d.data.length; i += 4) { const dz = ((i / 4 % cv.width) + Math.floor(i / 4 / cv.width)) % 2 ? 18 : -18;
        for (let j = 0; j < 3; j++) d.data[i + j] = Math.max(0, Math.min(255, Math.round((d.data[i + j] + dz) / 85) * 85)); }
      x.putImageData(d, 0, 0); } catch (e) {}
    return cv; };
  const load = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  let desk = null, z = 10;
  const mobile = matchMedia('(max-width: 700px)');
  const W = {}; // id -> окно

  const build = () => {
    desk = el('div'); desk.id = 'w98';
    const dsk = el('div', 'dsk'), bar = el('div', 'bar'), ics = el('div', 'ics'), tk = el('div', 'tk');
    dsk.append(ics); desk.append(dsk, bar);

    // обои: фото в грубых цветах
    load('v/me.jpg').then(i => { if (i) dsk.style.backgroundImage = `url(${crush(i, 200).toDataURL()})`; });

    const focus = w => { $$('.w', dsk).forEach(o => o.classList.toggle('act', o === w)); w.style.zIndex = ++z; sync(); };
    const open = id => { const w = W[id]; if (!w) return;
      if (mobile.matches) { w.hidden = false; w.scrollIntoView({behavior: 'smooth', block: 'start'}); focus(w); return; }
      if (w.hidden) { w.hidden = false; place(w); } focus(w); };
    const close = w => { w.hidden = true; w.dataset.min = ''; const v = $('video', w); if (v) v.pause(); const top = $$('.w:not([hidden])', dsk).sort((a, b) => b.style.zIndex - a.style.zIndex)[0]; top ? focus(top) : sync(); };
    const place = w => { const p = w._p, dw = dsk.clientWidth, dh = dsk.clientHeight;
      const ww = Math.min(dw - 8, Math.max(260, Math.round(dw * p.w))); w.style.width = ww + 'px';
      if (p.h) w.style.height = Math.min(dh - 8, Math.round(dh * p.h)) + 'px';
      w.style.left = Math.max(0, Math.min(dw - ww, Math.round(dw * p.x))) + 'px';
      w.style.top = Math.max(0, Math.min(dh - 60, Math.round(dh * p.y))) + 'px'; };
    const sync = () => { tk.innerHTML = ''; Object.values(W).filter(w => !w.hidden || w.dataset.min).forEach(w => {
      const b = el('button', w.classList.contains('act') && !w.hidden ? 'on' : ''); b.type = 'button'; b.textContent = w._title;
      b.onclick = () => { if (w.hidden) { w.hidden = false; w.dataset.min = ''; focus(w); } else if (w.classList.contains('act')) { w.hidden = true; w.dataset.min = '1'; sync(); } else focus(w); };
      tk.append(b); }); };

    // окно
    const win = (id, title, p, body, o = {}) => {
      const w = el('section', 'w'); w.id = 'w-' + id; w.setAttribute('aria-label', title); w._title = title; w._p = p; w.hidden = !o.open;
      const t = el('div', 'w-t', `<b>${esc(title)}</b><button type="button" data-a="min" aria-label="Свернуть">_</button><button type="button" data-a="max" aria-label="Развернуть">□</button><button type="button" data-a="x" aria-label="Закрыть">×</button>`);
      w.append(t);
      if (o.menu) w.append(el('div', 'w-m', o.menu.map(m => `<span>${m}</span>`).join('')));
      (o.bars || []).forEach(b => w.append(b));
      body.classList.add('w-b'); w.append(body);
      (o.after || []).forEach(b => w.append(b));
      if (o.status) { const s = el('div', 'w-s', o.status.map(m => `<span>${esc(m)}</span>`).join('')); w.append(s); w._s = s; }
      t.addEventListener('click', e => { const a = e.target.dataset.a; if (!a) return;
        if (a === 'x') close(w); else if (a === 'min') { w.hidden = true; w.dataset.min = '1'; sync(); } else w.classList.toggle('max'); });
      // таскаем за заголовок
      t.addEventListener('pointerdown', e => { if (e.target.closest('button') || mobile.matches || w.classList.contains('max')) return;
        focus(w); const z = +getComputedStyle(desk).zoom || 1; const sx = e.clientX / z - w.offsetLeft, sy = e.clientY / z - w.offsetTop; t.setPointerCapture(e.pointerId);
        const mv = ev => { w.style.left = Math.max(-w.offsetWidth + 80, Math.min(dsk.clientWidth - 80, ev.clientX / z - sx)) + 'px'; w.style.top = Math.max(0, Math.min(dsk.clientHeight - 24, ev.clientY / z - sy)) + 'px'; };
        const up = () => { t.removeEventListener('pointermove', mv); t.removeEventListener('pointerup', up); t.removeEventListener('pointercancel', up); };
        t.addEventListener('pointermove', mv); t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up); });
      t.addEventListener('dblclick', e => { if (!e.target.closest('button')) w.classList.toggle('max'); });
      w.addEventListener('pointerdown', () => { if (!w.classList.contains('act')) focus(w); });
      dsk.append(w); W[id] = w; return w; };

    const tg = ($('.hero .btn.solid') || {}).href || 'https://t.me/knsbai', wa = ($('.hero .btn:not(.solid)') || {}).href || '#';

    // 1. Бекдияр.exe
    { const b = el('div'), g = el('div', 'exe'), l = el('div', 'exe-l'), name = ($('.name').getAttribute('aria-label') || tx('.name')).toUpperCase();
      const h = el('h1'); h.style.margin = '0'; h.append(pix(name, 60)); l.append(h); let k = 0, kt; h.onclick = () => { clearTimeout(kt); kt = setTimeout(() => k = 0, 1200); if (++k > 4) { k = 0; window.glitch && glitch(); } };
      const lead = el('p', 'lead', $('.lead').innerHTML); l.append(lead);
      l.append(el('div', 'row', `<a class="b def" href="${tg}">${esc(tx('.hero .btn.solid'))}</a><a class="b" href="${wa}">${esc(tx('.hero .btn:not(.solid)'))}</a>`));
      l.append(el('p', 'onl', esc(tx('.kicker'))));
      const ph = el('div', 'ph'), cv = document.createElement('canvas'), cap = el('span'), list = ['me', 'a1', 'a2', 'a3', 'a4', 'a5']; let n = 0;
      cv.setAttribute('role', 'img');
      const show = () => load(`v/${list[n]}.jpg`).then(i => { if (i) crush(i, 150, cv); cv.setAttribute('aria-label', n ? 'Архивное фото: Бекдияр в офисе девяностых' : 'Фото Бекдияра'); cap.textContent = `${list[n]}.bmp · ${n + 1} из ${list.length}`; });
      const nav = el('div', 'row', '<button type="button" class="b" data-d="-1">◄ Назад</button><button type="button" class="b" data-d="1">Далее ►</button>');
      nav.onclick = e => { const d = +e.target.dataset.d; if (!d) return; n = (n + d + list.length) % list.length; show(); };
      show(); ph.append(cv, cap, nav); g.append(l, ph); b.append(g);
      win('exe', 'Бекдияр.exe', {x: .105, y: .05, w: .55}, b, {open: 1, menu: ['Файл', 'Правка', 'Вид', 'Справка'], status: ['Готов к работе']}); }

    // 2. Статистика.xls
    { const b = el('div', 'xls', '<div class="hd">A</div><div class="hd">B</div>');
      (window.W98LOG || []).forEach(([n, t]) => { const a = el('div'); a.append(pix(n, 20)); b.append(a, el('div', '', esc(t))); });
      win('xls', 'Статистика.xls', {x: .67, y: .28, w: .3}, b, {open: 1}); }

    // 3. Обо мне.txt
    { const b = el('div', 'txt'); b.textContent = $$('.about .txt p').map(p => p.textContent.trim()).join('\n\n') + '\n\n' + $$('.about .tools span').map(s => s.textContent).join(', ');
      win('txt', 'Обо мне.txt — Блокнот', {x: .36, y: .64, w: .31, h: .33}, b, {open: 1, menu: ['Файл', 'Правка', 'Поиск', 'Справка']}); }

    // 4. Сообщение
    { const b = el('div', 'msg gray', `${I.err}<p>Есть задача? Расскажите о ней, и я назову срок.</p><div class="row"><a class="b def" href="${tg}">Написать</a><button type="button" class="b" data-later>Позже</button></div>`);
      const w = win('msg', 'Сообщение', {x: .1, y: .71, w: .21}, b, {open: 1}); $('[data-later]', b).onclick = () => close(w); }

    // 5. Кейсы: проводник
    { const cases = $$('#cases-show .sl').map(s => ({big: tx('.sl-big', s), lab: tx('.sl-lab', s), h: tx('h3', s), p: tx('.sl-text p', s), href: ($('.more', s) || {}).href, img: ($('.sl-media img', s) || {}).getAttribute('src'), alt: ($('.sl-media img', s) || {}).alt}));
      const types = [['avi', 'Видеозапись'], ['avi', 'Видеозапись'], ['doc', 'Документ'], ['exe', 'Программа']];
      const b = el('div', 'ex'), side = el('div', 'ex-s'), grid = el('div', 'ex-g'); b.append(side, grid);
      const pick = i => { const c = cases[i], t = types[i] || types[2]; $$('.fi', grid).forEach((f, j) => f.classList.toggle('sel', j === i));
        side.innerHTML = `${I.dir.replace('class="px"', 'class="px" style="width:54px;height:54px"')}<h2>Кейсы</h2><h3>${esc(c.h)}.${t[0]}</h3><small>${t[1]}</small>`;
        side.append(pix(c.big, 22)); side.append(el('p', '', `<b>${esc(c.lab)}</b>`), el('p', '', esc(c.p)));
        if (c.img) { const im = el('img'); im.src = c.img; im.alt = c.alt || ''; im.loading = 'lazy'; side.append(im); }
        const row = el('div', 'row', `<a href="${c.href || 'works.html#cases'}">Открыть кейс</a>`);
        if (i === 0) { const pb = el('button', 'b', '▶ Смотреть ролик'); pb.type = 'button'; pb.onclick = () => open('player'); row.prepend(pb); }
        side.append(row); if (w._s) w._s.innerHTML = `<span>Объектов: ${cases.length + 2}</span><span>Выделено: 1</span>`; };
      cases.forEach((c, i) => { const f = el('button', 'fi', `${I[(types[i] || types[2])[0]]}<span>${esc(c.h)}.${(types[i] || types[2])[0]}</span>`); f.type = 'button'; f.onclick = () => pick(i); grid.append(f); });
      const f1 = el('button', 'fi', `${I.dir}<span>Архив 1998</span>`); f1.type = 'button'; f1.onclick = () => open('bin');
      const f2 = el('button', 'fi', `${I.txt}<span>${esc(tx('.price h3').replace('?', ''))}.txt</span>`); f2.type = 'button'; f2.onclick = () => open('how'); grid.append(f1, f2);
      const tb = el('div', 'tb', '<span>← Назад</span><span>→ Вперёд</span><span>↑ Вверх</span><span>Вырезать</span><span>Копировать</span><span>Свойства</span>');
      const ad = el('div', 'ad', '<span>Адрес</span><i>C:\\Бекдияр\\Кейсы</i>');
      const w = win('cases', 'Кейсы', {x: .07, y: .035, w: .62, h: .9}, b, {menu: ['Файл', 'Правка', 'Вид', 'Переход', 'Избранное', 'Справка'], bars: [tb, ad], status: ['Объектов: 6', 'Выделено: 1']}); pick(0); }

    // 6. Работы
    { const b = el('div', 'ex-g'); $$('#works .tile').forEach(t => { const m = $('.tile-m', t), n = tx('.tile-m b', t);
      const a = el('a', 'fi', `${I.dir}<span>${esc(tx('.tile-t', t))}</span><small>${esc(m.textContent.trim())}</small>`); a.href = t.getAttribute('href'); b.append(a); });
      const all = $('#works .more'); const ad = el('div', 'ad', '<span>Адрес</span><i>C:\\Бекдияр\\Работы</i>');
      win('works', 'Работы', {x: .2, y: .12, w: .46}, b, {menu: ['Файл', 'Правка', 'Вид', 'Справка'], bars: [ad], status: ['Объектов: 4']}); }

    // 7. Что делаю.doc
    { const b = el('div', 'doc'); b.append(el('h2', '', esc($('#services h2').lastChild.textContent.trim())));
      $$('#services .svc > div').forEach(d => b.append(el('div', 'it', `<h3>${esc(tx(':scope > h3', d))}</h3><p>${esc(tx(':scope > p', d))}</p>`)));
      b.append(el('h2', '', esc($('.ai-intro h2').lastChild.textContent.trim()))); $$('.ai-intro > p').forEach(p => b.append(el('p', '', esc(p.textContent.trim()))));
      $$('.ai li').forEach(li => b.append(el('div', 'it', `<h3>${esc(tx('b', li))}</h3><p>${esc(tx('span', li))}</p>`)));
      win('svc', 'Что делаю.doc', {x: .24, y: .06, w: .5, h: .86}, b, {menu: ['Файл', 'Правка', 'Вид', 'Вставка', 'Формат', 'Справка'], status: ['Стр. 1', 'Рус']}); }

    // 8. Как работаю.hlp
    { const b = el('div', 'doc'); b.append(el('h2', '', esc($('#process h2').lastChild.textContent.trim())));
      b.append(el('ol', '', $$('.steps li').map(li => `<li><b>${esc(tx('b', li))}</b><span>${esc(tx('span', li))}</span></li>`).join('')));
      b.append(el('div', 'tip', `<b>${esc(tx('.price h3'))}</b><span>${esc(tx('.price > p'))}</span>`));
      b.append(el('div', 'row', `<a class="b def" href="${tg}">Написать в Telegram</a>`));
      win('how', 'Как работаю.hlp', {x: .3, y: .1, w: .4}, b, {menu: ['Файл', 'Правка', 'Закладка', 'Справка']}); }

    // 9. Интернет: контакты
    { const b = el('div', 'doc'); b.append(el('h2', '', 'Контакты'), el('p', '', esc(tx('.contact .plain'))));
      b.append(el('div', 'row', $$('.contact .btns a').map((a, i) => `<a class="b${i ? '' : ' def'}" href="${a.href}">${esc(a.textContent.trim())}</a>`).join('')));
      const ad = el('div', 'ad', `<span>Адрес</span><i>${esc(tg)}</i>`);
      win('net', 'Контакты — Обозреватель', {x: .34, y: .2, w: .36}, b, {menu: ['Файл', 'Правка', 'Вид', 'Избранное', 'Справка'], bars: [ad], status: ['Готово']}); }

    // 10. Корзина с мемами
    { const b = el('div', 'bin'); for (let i = 1; i <= 5; i++) { const im = el('img'); im.src = `v/a${i}.jpg`; im.alt = 'Архивное фото: Бекдияр в офисе девяностых'; im.loading = 'lazy'; b.append(im); }
      win('bin', 'Архив 1998', {x: .16, y: .08, w: .56, h: .84}, b, {menu: ['Файл', 'Правка', 'Вид', 'Справка'], status: ['Объектов: 5']}); }

    // 11. Проигрыватель
    { const b = el('div', 'pl'), v = el('video'); v.src = 'v/ring.mp4'; v.poster = 'v/ring.jpg'; v.preload = 'none'; v.playsInline = true; v.setAttribute('playsinline', ''); b.append(v);
      const pc = el('div', 'pc', '<button type="button" class="b" data-p aria-label="Воспроизвести">▶</button><button type="button" class="b" data-s aria-label="Стоп">■</button><i><u></u></i><span>0:00</span>');
      const u = $('u', pc), tm = $('span', pc);
      $('[data-p]', pc).onclick = () => v.paused ? v.play() : v.pause(); $('[data-s]', pc).onclick = () => { v.pause(); v.currentTime = 0; };
      v.addEventListener('timeupdate', () => { u.style.width = `calc(${v.duration ? v.currentTime / v.duration * 100 : 0}% - 4px)`; const s = Math.floor(v.currentTime); tm.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; });
      win('player', 'Ролик.avi — Проигрыватель', {x: .71, y: .12, w: .26}, b, {after: [pc], status: ['Кто главный на кольце']}); }

    // иконки стола и меню «Пуск»
    const items = [['exe', 'Мой компьютер', I.pc], ['cases', 'Кейсы', I.win], ['works', 'Работы', I.dir], ['svc', 'Что делаю.doc', I.doc], ['how', 'Как работаю.hlp', I.hlp], ['txt', 'Обо мне.txt', I.txt], ['net', 'Интернет', I.net], ['bin', 'Архив 1998', I.bin], ['bek', 'не_открывать.exe', I.bomb]];
    const go = id => id === 'bek' ? window.glitch && glitch({ask: 1}) : open(id);
    items.forEach(([id, name, ic]) => { const b = el('button', 'ic', `${ic}<span>${name}</span>`); b.type = 'button'; b.onclick = () => go(id); ics.append(b); });

    const st = el('button', 'st98', `${I.flag}Пуск`); st.type = 'button'; st.setAttribute('aria-expanded', 'false');
    const sm = el('div', 'sm'); sm.hidden = true;
    items.concat([['xls', 'Статистика.xls', I.doc], ['msg', 'Написать мне', I.net]]).forEach(([id, name, ic]) => { const b = el('button', '', `${ic}<span>${name}</span>`); b.type = 'button'; b.onclick = () => { menu(false); go(id); }; sm.append(b); });
    sm.append(el('hr')); const sd = el('button', '', `${I.exe}<span>Сменить дизайн…</span>`); sd.type = 'button'; sd.onclick = () => { menu(false); window.SKIN && SKIN.open(); }; sm.append(sd);
    const menu = on => { sm.hidden = !on; st.setAttribute('aria-expanded', on); };
    st.onclick = e => { e.stopPropagation(); menu(sm.hidden); };
    desk.addEventListener('click', e => { if (!sm.hidden && !e.target.closest('.sm')) menu(false); });
    const tr = el('div', 'tr', '<button type="button">Дизайн ▼</button><span></span>');
    $('button', tr).onclick = () => window.SKIN && SKIN.open();
    const clock = () => { $('span', tr).textContent = new Intl.DateTimeFormat('ru-RU', {timeZone: 'Asia/Almaty', hour: '2-digit', minute: '2-digit'}).format(new Date()); };
    clock(); desk._t = setInterval(clock, 20000);
    bar.append(st, tk, tr); desk.append(sm);

    document.body.append(desk);
    // на телефоне все окна открыты и идут подряд; на компьютере возвращаем как было
    const lay = () => { if (mobile.matches) Object.entries(W).forEach(([id, w]) => { if (id !== 'player' && w.hidden) { w._mh = 1; w.hidden = false; } });
      else Object.values(W).forEach(w => { if (w._mh) { w.hidden = true; w._mh = 0; } if (!w.hidden) place(w); });
      sync(); };
    lay(); focus(W.exe); desk._lay = lay; addEventListener('resize', lay); mobile.addEventListener('change', lay);
    addEventListener('keydown', desk._k = e => { if (e.key === 'Escape') menu(false); });
    // праздничные украшения стола живут в skins/ny-w98.js, им нужны наши окна
    W98.api = {desk, dsk, bar, ics, sm, st, W, win, open, close, focus, menu, place, pix, el, esc, r, svg, I, mobile}; dispatchEvent(new Event('w98'));
  };

  // остальные страницы: рамка проводника вокруг содержимого и панель задач
  let pt = 0;
  const shell = on => { root.classList.toggle('w98-page', on);
    let c = $('#w98c'), b = $('#w98bar');
    if (!on) { c && c.remove(); b && b.remove(); clearInterval(pt); return; }
    const main = $('main'); if (c || !main) return;
    const title = tx('main h1') || 'Страница', tabs = $('#wtabs');
    c = el('div'); c.id = 'w98c';
    c.innerHTML = `<div class="w-t">${I.dir}<b>${esc(title)} — Проводник</b></div><div class="w-m">${['Файл', 'Правка', 'Вид', 'Переход', 'Избранное', 'Справка'].map(m => `<span>${m}</span>`).join('')}</div><div class="tb"><a href="/">← На главную</a><span>→ Вперёд</span><span>↑ Вверх</span></div><div class="ad"><span>Адрес</span><i></i></div>`;
    main.prepend(c);
    const addr = () => { const t = tabs && $('[aria-selected=true]', tabs); $('.ad i', c).textContent = 'C:\\Бекдияр\\' + title + (t ? '\\' + t.firstChild.textContent.trim() : ''); };
    addr(); if (tabs) tabs.addEventListener('click', () => setTimeout(addr, 0)); addEventListener('hashchange', () => setTimeout(addr, 0));
    b = el('div'); b.id = 'w98bar'; b.innerHTML = `<a href="/">${I.flag}Пуск</a><b>${esc(title)}</b><i></i><span><button type="button">Дизайн ▼</button><em style="font-style:normal"></em></span>`;
    $('button', b).onclick = () => window.SKIN && SKIN.open();
    const clock = () => { $('em', b).textContent = new Intl.DateTimeFormat('ru-RU', {timeZone: 'Asia/Almaty', hour: '2-digit', minute: '2-digit'}).format(new Date()); };
    clock(); pt = setInterval(clock, 20000); document.body.append(b); };

  const home = !!document.getElementById('cases-show');
  window.W98 = { toggle(on) {
    if (!home) { shell(on); return; }
    if (on && !desk) { build(); root.classList.add('w98-on'); scrollTo(0, 0); }
    else if (!on && desk) { W98.api = null; dispatchEvent(new Event('w98')); clearInterval(desk._t); removeEventListener('resize', desk._lay); removeEventListener('keydown', desk._k); $$('video', desk).forEach(v => v.pause()); desk.remove(); desk = null; for (const k in W) delete W[k]; root.classList.remove('w98-on'); }
  } };
  W98.toggle(root.dataset.skin === 'w98');
})();
