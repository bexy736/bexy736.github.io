/* Страница 404: у каждого дизайна своя. Здесь общее: какой адрес набрали, куда, похоже, шли и какой дизайн показать */
(() => {
const root = document.documentElement, base = document.currentScript.src.replace(/[^/]*$/, ''), home = base.replace(/404\/$/, '');
const demo = location.protocol === 'file:', ver = (document.currentScript.src.match(/\?.*/) || [''])[0];
let p = location.pathname; try { p = decodeURIComponent(p); } catch (e) {}
if (demo) p = (location.search.match(/[?&]adr=([^&]+)/) ? decodeURIComponent(RegExp.$1) : '/rabbots');
// управляющие и разворачивающие текст знаки выбрасываем, длинное сокращаем посередине
p = p.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '');
const adr = p.length > 34 ? p.slice(0, 20) + '…' + p.slice(-13) : p;
const KUDA = [
  ['Работы', 'works.html', 'works work raboty rabota roboty portfolio portfel proekty projects cases keisy keysy reels roliki video sites sajty saity covers oblozhki работы работа портфолио проекты кейсы ролики видео сайты обложки'],
  ['Контакты', 'index.html#contact', 'contact contacts kontakty kontakt svyaz zayavka telegram whatsapp контакты контакт связь заявка написать телефон'],
  ['Сколько стоит', 'index.html#price', 'price prices pricing ceny cena prais stoimost цены цена прайс стоимость сколько'],
  ['Обо мне', 'index.html#about', 'about about-me obo-mne resume cv bekdiyar bekdiiar обо-мне о-себе резюме бекдияр'],
  ['Работаю с ИИ', 'index.html#ai', 'neural neiro neiroseti нейросети нейро'],
  ['Что делаю', 'index.html#services', 'services service uslugi usluga bots boty услуги услуга боты бот'],
  ['Главная', 'index.html', 'index home main glavnaya главная']];
const lev = (a, b) => { let r = Array.from({length: b.length + 1}, (_, i) => i); for (let i = 1; i <= a.length; i++) { let q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(r[j] + 1, q[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); r = q; } return r[b.length]; };
let guess = null, best = 9; const word = p.toLowerCase().replace(/\.(html?|php|aspx?)$/, '').split('/').filter(Boolean).pop() || '';
if (word.length > 2 && word !== '404') KUDA.forEach(([n, u, w]) => w.split(' ').forEach(x => { const d = lev(word, x), max = x.length < 5 ? 1 : x.length < 8 ? 2 : 3; if (d <= max && d < best && d < x.length / 2) { best = d; guess = [n, home + u]; } }));
// насколько набранное слово похоже на каждую из страниц, в процентах: честный счёт по буквам
const near = () => KUDA.map(([n, u, w]) => [n, home + u, word ? Math.max(...w.split(' ').map(x => Math.round((1 - lev(word, x) / Math.max(word.length, x.length)) * 100))) : 0]).sort((a, b) => b[2] - a[2]).slice(0, 5);
const skins = {}, files = {'': 'delo.js', mem: 'memy.js', w98: 'okna.js'}; let cur = null;
const N4 = window.N4 = {base, home, adr, guess, near, skins, add(k, o) { skins[k] = o; if (k === cur) { o.on(); root.classList.add('n4'); } }};
document.querySelectorAll('.dl-adr b').forEach(b => { b.textContent = adr; });
document.querySelectorAll('.dl-adr').forEach(e => { if (!guess) return; const a = document.createElement('a'); a.href = guess[1]; a.textContent = guess[0]; e.append(' Может, вам сюда: ', a); });
const sync = () => { const k = root.dataset.skin || ''; if (k === cur) return; if (skins[cur]) skins[cur].off(); cur = k; root.classList.toggle('n4', !!skins[k]); if (skins[k]) return skins[k].on(); if (files[k] && !document.getElementById('n4-' + k)) { const j = document.createElement('script'); j.id = 'n4-' + k; j.src = base + files[k] + ver; document.body.append(j); } };
new MutationObserver(sync).observe(root, {attributes: true, attributeFilter: ['data-skin']}); sync();
})();
