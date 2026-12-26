// фишки: живой статус, терминал с помощником L, пасхалка, звуки
{
const $ = (s, r=document) => r.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const onWorks = location.pathname.endsWith('works.html');
// страница 404 открывается по любому адресу, поэтому ссылки там считаем от папки сайта
const on404 = document.documentElement.classList.contains('e404'), ROOT = on404 ? document.currentScript.src.replace(/[^/]*$/, '') : '';
const home = onWorks ? 'index.html' : on404 ? ROOT + 'index.html' : '', works = ROOT + 'works.html';

/* ---------- звуки: синтез в браузере, без файлов ---------- */
let ac = null, soundOn = true, gest = false;
['pointerdown','keydown'].forEach(t => addEventListener(t, () => { gest = true; }, {capture:true, passive:true}));
try { soundOn = localStorage.sound !== 'off'; } catch(e){}
const ctx = () => { if (!gest) return null; if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (A) ac = new A(); } if (ac && ac.state === 'suspended') ac.resume(); return ac; };
const tone = (f, d=.06, type='square', vol=.04, slide=0) => { if (!soundOn) return; const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f+slide), t+d);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t+d);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t+d+.02); };
const noise = (d=.25, vol=.05) => { if (!soundOn) return; const a = ctx(); if (!a) return;
  const b = a.createBuffer(1, a.sampleRate*d, a.sampleRate), ch = b.getChannelData(0);
  for (let i=0;i<ch.length;i++) ch[i] = (Math.random()*2-1) * (1 - i/ch.length);
  const s = a.createBufferSource(), g = a.createGain(); g.gain.value = vol; s.buffer = b; s.connect(g).connect(a.destination); s.start(); };
const SND = window.SND = {
  click: () => tone(900, .03, 'square', .025),
  key: () => tone(1400 + Math.random()*500, .015, 'square', .012),
  lampOn: () => { tone(2200, .02, 'square', .05); setTimeout(() => tone(110, .35, 'sine', .03), 30); },
  lampOff: () => { tone(1600, .02, 'square', .05); tone(220, .2, 'sine', .02, -150); },
  ok: () => { tone(660, .07, 'sine', .05); setTimeout(() => tone(990, .1, 'sine', .05), 80); },
  err: () => tone(160, .18, 'sawtooth', .04, -60),
  glitch: () => { noise(.5, .07); tone(80, .4, 'sawtooth', .05, 400); },
  open: () => tone(300, .12, 'triangle', .05, 500),
};
document.addEventListener('click', e => {
  if (e.target.closest('#lamp')) { (document.documentElement.dataset.theme === 'light' ? SND.lampOff : SND.lampOn)(); return; }
  if (e.target.closest('a,button')) SND.click();
}, true);

/* ---------- шапка: статус, терминал, звук ---------- */
const nav = $('.nav'), links = $('.nav nav');
const tools = document.createElement('div'); tools.className = 'nav-tools';
tools.innerHTML = `<button type="button" class="st" id="st" title="Время в Алматы"><i></i><span class="st-t"></span><span class="st-m"></span></button>
<button type="button" class="ico" id="termBtn" aria-label="Открыть терминал" title="Терминал с помощником L (клавиша ~)">&gt;_</button>
<button type="button" class="ico" id="sndBtn" aria-label="Звук"></button>`;
nav.insertBefore(tools, links);
const sndBtn = $('#sndBtn');
const setSnd = () => { sndBtn.innerHTML = soundOn
  ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none"/></svg>'
  : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none"/></svg>';
  sndBtn.setAttribute('aria-pressed', soundOn); sndBtn.title = soundOn ? 'Выключить звук' : 'Включить звук'; };
setSnd();
sndBtn.addEventListener('click', () => { soundOn = !soundOn; try { localStorage.sound = soundOn ? 'on' : 'off'; } catch(e){} setSnd(); if (soundOn) SND.ok(); });

// живой статус по часам Алматы
const almaty = () => { const p = new Intl.DateTimeFormat('ru-RU', {timeZone:'Asia/Almaty', hour:'2-digit', minute:'2-digit', hour12:false}).formatToParts(new Date());
  const h = +p.find(x => x.type==='hour').value % 24, m = p.find(x => x.type==='minute').value; return {h, m, s: `${String(h).padStart(2,'0')}:${m}`}; };
const doing = h => h < 7 ? ['сплю, отвечу утром', 0] : h < 9 ? ['просыпаюсь, кофе', 1] : h < 13 ? ['монтирую ролики', 1] :
  h < 14 ? ['обедаю', 1] : h < 19 ? ['вайбкожу с ИИ', 1] : h < 22 ? ['гуляю или доделываю проект', 1] : h < 23 ? ['ещё не сплю, пишите', 1] : ['возвращаю видеокассеты', 1];
const stT = $('.st-t'), stM = $('.st-m'), st = $('#st');
const tickSt = () => { const t = almaty(), [txt, on] = doing(t.h); stT.textContent = t.s; stM.textContent = txt; st.classList.toggle('off', !on); };
tickSt(); setInterval(tickSt, 20000);

/* ---------- пасхалка: сайт ломается и чинит себя ---------- */
let glitching = false;
const glitch = () => { if (glitching) return; glitching = true; SND.glitch();
  const ov = document.createElement('div'); ov.className = 'gl-ov';
  ov.innerHTML = '<b>ОШИБКА 0xBEK</b><span>система повреждена</span>';
  document.body.appendChild(ov); document.documentElement.classList.add('gl');
  setTimeout(() => { ov.innerHTML = '<b>ВОССТАНАВЛИВАЮ…</b><span>вайбкод чинит сам себя</span>'; SND.key(); }, 1400);
  setTimeout(() => { document.documentElement.classList.remove('gl'); ov.innerHTML = '<b>ГОТОВО ✓</b><span>всё снова работает</span>'; SND.ok(); }, 2600);
  setTimeout(() => { ov.remove(); glitching = false; }, 3600); };
window.glitch = glitch;
const name = $('.name');
if (name) { let n = 0, t; name.addEventListener('click', () => { n++; SND.key(); clearTimeout(t); t = setTimeout(() => n = 0, 1200); if (n >= 5) { n = 0; glitch(); } }); name.style.cursor = 'pointer'; }
const KON = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']; let kp = 0;
addEventListener('keydown', e => { kp = (e.key.toLowerCase?.() === KON[kp].toLowerCase()) ? kp+1 : (e.key === KON[0] ? 1 : 0); if (kp === KON.length) { kp = 0; glitch(); } });

/* ---------- терминал ---------- */
const term = document.createElement('div'); term.className = 'term'; term.hidden = true;
term.setAttribute('role','dialog'); term.setAttribute('aria-label','Терминал с помощником L');
term.innerHTML = `<div class="term-bar"><span class="dots"><i></i><i></i><i></i></span><span>L · помощник Бекдияра</span><button type="button" class="term-x" aria-label="Закрыть терминал">×</button></div>
<div class="term-out" id="tout" aria-live="polite"></div>
<form class="term-in" id="tform" autocomplete="off"><label for="tin">guest@bekdiyar:~$</label><input id="tin" spellcheck="false" autocapitalize="off" enterkeyhint="send"></form>`;
document.body.appendChild(term);
const out = $('#tout'), tin = $('#tin');
const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const print = (html, cls='') => { const d = document.createElement('div'); d.className = 'tl ' + cls; d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; return d; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const typeLine = async (txt, cls='', speed=14) => { const d = print('', cls); if (RM) { d.innerHTML = txt; return; }
  const tmp = document.createElement('div'); tmp.innerHTML = txt; const plain = tmp.textContent;
  for (let i=1;i<=plain.length;i++) { d.textContent = plain.slice(0,i); if (i%3===0) SND.key(); out.scrollTop = out.scrollHeight; await wait(speed); }
  d.innerHTML = txt; };
const L = (href, t) => `<a href="${href}">${t}</a>`;
const TG = 'https://t.me/knsbai', WA = 'https://wa.me/77019414252', IG = 'https://instagram.com/knsbai.b';
const PAGES = {reels:'Ролики', cases:'Кейсы', covers:'Обложки', sites:'Сайты'};

// запасные ответы L, если нейросеть недоступна
const TWIN = [
  [/привет|салам|здравств|хай|hello|hi\b/, 'Привет! Я L, помощник Бекдияра. Спроси про его работы или скажи, что тебе нужно сделать.'],
  [/что это|что за сайт|куда я|зачем/, 'Это портфолио Бекдияра: его работы, кейсы с цифрами и контакты. Заказать можно ролики, сайты, ботов и рекламу.'],
  [/сколько|цен|стоит|прайс|деньг|бюджет|оплат/, 'Цена зависит от задачи и объёма. Напиши <span class="c">заявка</span>, я соберу задачу и Бекдияр ответит с ценой и сроком.'],
  [/срок|быстро|когда|долго|дедлайн/, 'Срок Бекдияр называет, когда поймёт задачу. Обычно отвечает в тот же день.'],
  [/ролик|видео|анимац|reels|рилс|тикток|tiktok|монтаж/, 'Бекдияр делает анимированные ролики для Reels и TikTok: сценарий, анимацию, озвучку и субтитры. Самый популярный набрал 899 тыс. просмотров. Смотри: ' + L(onWorks?'#reels':works+'#reels','ролики') + '.'],
  [/курс пдд|урок|методич|учител|обучен/, 'Он собрал курс ПДД под ключ: 15 уроков, 44 видеоурока в 3D, сценарий для учителя и тест с телефона. Подробно в ' + L(onWorks?'#cases':works+'#cases','кейсах') + '.'],
  [/сайт|лендинг|страниц/, 'Он собирает сайты под задачу: методичку курса, страницу-предложение, этот сайт тоже его. Примеры: ' + L(onWorks?'#sites':works+'#sites','сайты') + '.'],
  [/бот|автомат|автопост|рутин|скрипт/, 'Автопостинг с согласованием в Telegram, автоответы на «сколько стоит», скрипты для монтажа. Подробно в ' + L(onWorks?'#cases':works+'#cases','кейсах') + '.'],
  [/реклам|таргет|лид/, 'Он делает рекламу в Instagram и Facebook: ролики, тексты, настройку и автоответы. У автошколы вышло 35 переписок за первые дни при расходе $78.'],
  [/обложк|дизайн|профил/, 'Он сделал систему обложек для двух аккаунтов автошколы: 23 обложки и конструктор, чтобы новые делали сами.'],
  [/голос|озвуч|elevenlabs/, 'Он клонировал голос лица автошколы: новый текст звучит его голосом через несколько минут.'],
  [/кибер|безопас|взлом|хак/, 'Бекдияр несколько лет изучает кибербезопасность, поэтому следит, чтобы всё работало надёжно. А этот сайт взламывать не надо, он и так открытый :)'],
  [/кто ты|ты кто|бот|робот/, 'Я L, ИИ-помощник Бекдияра. Рассказываю про его работы и помогаю оставить заявку.'],
  [/о себе|расскажи|кто такой|бекдияр/, 'Бекдияр, вайбкодер из Алматы. Делает ролики, сайты, ботов и автоматизацию вместе с ИИ.'],
  [/где|город|алмат|страна|онлайн|удал/, 'Он живёт в Алматы. Работать можно онлайн, из любого города.'],
  [/клиент|опыт|работал|портфол/, 'Сейчас он ведёт контент автошколы ZARUL AUTO: ролики, обложки, курс ПДД, автоматизацию и рекламу.'],
  [/инструмент|чем дела|програм|стек|нейросет/, 'Claude, Remotion, ElevenLabs, DaVinci Resolve, CapCut, Figma, Python.'],
  [/ии|ai|вайбкод|нейро/, 'Вайбкодинг: человек ставит задачу и проверяет результат, ИИ помогает писать код и делать рутину.'],
  [/контакт|связ|написать|телег|ватсап|whatsapp|номер|звон|инст/, 'Пиши: ' + L(TG,'Telegram @knsbai') + ', ' + L(WA,'WhatsApp +7 701 941 42 52') + ' или ' + L(IG,'Instagram @knsbai.b') + '.'],
  [/спасиб|круто|класс|топ|база/, 'Спасибо! Будет задача, напиши <span class="c">заявка</span>.'],
];
const TWIN_URL = 'https://bek-twin.bek-twin.workers.dev';
const thist = [];
const localTwin = q => { const hit = TWIN.find(([r]) => r.test(q.toLowerCase()));
  return hit ? hit[1] : 'Тут не уверен, что отвечу правильно. Лучше спроси самого Бекдияра: ' + L(TG,'Telegram') + '.'; };
const linkify = t => esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,!?)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/@knsbai\.b/g, '\u0001').replace(/@knsbai/g, L(TG,'@knsbai')).replace(/\u0001/g, L(IG,'@knsbai.b'));
const twin = async q => {
  const typing = print('L печатает…', 'dim typing');
  let html = null, act = null;
  if (!TWIN_URL.startsWith('TWIN')) {
    try {
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 25000);
      const r = await fetch(TWIN_URL, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({q, history: thist.slice(-10)}), signal: ctl.signal});
      clearTimeout(to);
      if (r.ok) { const d = await r.json(); if (d.a) { html = linkify(d.a); act = d.act || null; thist.push({role:'user', content:q}, {role:'assistant', content:d.a}); thist.splice(0, thist.length - 10); } }
    } catch(e) {}
  } else await wait(RM ? 0 : 500 + Math.random()*500);
  if (html === null) html = localTwin(q);
  typing.remove();
  await typeLine('<b class="tw">L&gt;</b> ' + html, '', 10);
  if (act) doAct(act); };

/* ---------- L: кнопки, действия на сайте, заявка ---------- */
const chips = list => { const d = print(list.map(([t, r]) => `<button type="button" class="chip" data-run="${r}">${t}</button>`).join(''), 'chips'); return d; };
const SECT = {ai:'ИИ', services:'Что делаю', about:'Обо мне', contact:'Контакты'};
const isLight = () => document.documentElement.dataset.theme === 'light';
const doAct = k => {
  if (PAGES[k]) return chips([[`Открыть: ${PAGES[k]} →`, 'open ' + k]]);
  if (SECT[k]) return chips([[`Показать: ${SECT[k]} →`, 'go ' + k]]);
  if (k === 'light') { if (!isLight()) lampToggle(); return; }
  if (k === 'dark') { if (isLight()) lampToggle(); return; }
  if (k === 'sound') { if (!soundOn) sndBtn.click(); return; }
  if (k === 'skin') { close(); return setTimeout(() => window.SKIN && SKIN.open(), 300); }
  if (k === 'lead') return chips([['Оформить заявку', 'заявка']]);
  if (k === 'tour') return chips([['Показать, что тут есть', 'тур']]);
};
const LEADQ = ['Что нужно сделать? Ролики, сайт, бот, реклама или что-то своё.', 'Для чего это: что за бизнес или проект?', 'Когда нужно? Можно примерно.', 'Как с вами связаться? Ник в Telegram или Instagram, либо номер WhatsApp. Его увидит только Бекдияр.'];
let lead = null;
const leadAsk = () => typeLine(`<b class="tw">L&gt;</b> ${lead.a.length + 1}/${LEADQ.length}. ${LEADQ[lead.a.length]}`, '', 8);
const leadStart = async () => { lead = {a: []}; await typeLine('<b class="tw">L&gt;</b> Задам четыре вопроса и передам заявку Бекдияру. Передумаете, напишите <span class="c">отмена</span>.', '', 8); leadAsk(); };
const leadStep = async line => {
  if (/^(отмена|cancel|exit|стоп)$/i.test(line)) { lead = null; return print('Заявку отменил.', 'dim'); }
  if (lead.a.length === LEADQ.length - 1 && line.replace(/\s/g, '').length < 3) return print('Нужен ник или номер, иначе Бекдияр не сможет ответить.', 'err');
  lead.a.push(line.slice(0, lead.a.length === LEADQ.length - 1 ? 120 : 300));
  if (lead.a.length < LEADQ.length) return leadAsk();
  const [what, biz, when, contact] = lead.a; lead = null;
  const q = encodeURIComponent(`Здравствуйте! Заявка с сайта knsbai.com\nЗадача: ${what}\nПроект: ${biz}\nСрок: ${when}`);
  const self = `<a class="chip" href="${TG}?text=${q}" target="_blank" rel="noopener">Написать в Telegram</a><a class="chip" href="${WA}?text=${q}" target="_blank" rel="noopener">Написать в WhatsApp</a>`;
  print(`<b>Заявка</b>\nЗадача: ${esc(what)}\nПроект: ${esc(biz)}\nСрок: ${esc(when)}\nКонтакт: ${esc(contact)}`, 'pre');
  const sending = print('Передаю Бекдияру…', 'dim typing'); tin.disabled = true;
  let ok = false;
  try { const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
    const r = await fetch(TWIN_URL + '/lead', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({what, biz, when, contact}), signal: ctl.signal});
    clearTimeout(to); if (r.ok) ok = !!(await r.json()).delivered;
  } catch (e) {}
  sending.remove(); tin.disabled = false; tin.focus({preventScroll: true});
  if (ok) { SND.ok(); print('Заявка у Бекдияра. Он напишет вам сам, цену и срок назовёт в ответе.', 'ok');
    print('Не хотите ждать? Напишите ему сами, текст заявки уже подставлен:', 'dim'); print(self, 'chips'); }
  else { SND.err(); print('Сама заявка не ушла. Отправьте её одной кнопкой, текст уже подставлен:', 'err'); print(self.replace('class="chip"', 'class="chip go"'), 'chips'); }
};

/* ---------- счётчик гостей, вкладка, привет в консоли ---------- */
let guestN = 0;
(async () => { try {
  const day = new Date().toISOString().slice(0,10); let seen = false;
  try { seen = localStorage.hitDay === day; } catch(e){}
  const r = await fetch(TWIN_URL + (seen ? '/count' : '/hit')); if (!r.ok) return;
  guestN = (await r.json()).n || 0; try { localStorage.hitDay = day; } catch(e){}
  const f = $('footer'); if (f && guestN > 0) { const v = document.createElement('span'); v.className = 'vis'; v.textContent = `гостей на сайте: ${guestN.toLocaleString('ru-RU')}`; f.appendChild(v); }
} catch(e){} })();
const ttl = document.title; let ttlT = 0;
document.addEventListener('visibilitychange', () => { clearTimeout(ttlT);
  if (document.hidden) ttlT = setTimeout(() => { document.title = 'Лучше звоните Бекдияру!'; }, 4000); else document.title = ttl; });
console.log('%cБЕКДИЯР', 'font:700 42px Oswald,Impact,sans-serif;color:#ff3b2f');
console.log('%cСмотрите код? Свой человек. На сайте есть терминал: нажмите ~ и наберите help.\nЕсть задача: https://t.me/knsbai', 'font:13px monospace;color:#b8a7a1');

const lampToggle = () => $('#lamp').click();
let sudoWait = false;
const CMDS = {
  help: () => print(`<b>Команды</b>
<span class="c">whoami</span>   кто вы и кто я
<span class="c">about</span>    коротко обо мне
<span class="c">ls</span>       мои работы
<span class="c">open</span>     открыть раздел: open cases
<span class="c">ask</span>      спросить L: ask сколько стоит ролик?
<span class="c">заявка</span>   оставить заявку Бекдияру
<span class="c">тур</span>      показать, что есть на сайте
<span class="c">status</span>   что я сейчас делаю
<span class="c">contact</span>  как связаться
<span class="c">light</span> / <span class="c">dark</span>  тема
<span class="c">sound</span>    звук вкл/выкл
<span class="c">clear</span>    очистить экран
<span class="c">exit</span>     закрыть
<span class="dim">Можно просто написать вопрос, ответит L. Есть и секретные команды: <span class="c">secrets</span></span>`, 'pre'),
  whoami: () => print('Вы: <b>guest</b>' + (guestN ? ' №' + guestN : '') + ', гость сайта.\nЯ: <b>Бекдияр</b>, вайбкодер из Алматы. Ролики, сайты, боты и автоматизация с ИИ.', 'pre'),
  about: () => print('Год вайбкожу, то есть создаю вещи вместе с ИИ. Несколько лет изучаю кибербезопасность.\nСейчас веду контент автошколы ZARUL AUTO. Самый популярный ролик набрал 899 тыс. просмотров.', 'pre'),
  ls: () => print(Object.entries(PAGES).map(([k,v]) => `drwxr-xr-x  <a href="${onWorks?'#'+k:works+'#'+k}">${k}/</a>  <span class="dim">${v}</span>`).join('\n'), 'pre'),
  open: a => { const k = (a[0]||'').replace(/\/$/,''); if (!PAGES[k]) return print('Какой раздел? ' + Object.keys(PAGES).join(', '), 'err');
    print('Открываю ' + PAGES[k] + '…', 'ok'); setTimeout(() => { location.href = onWorks ? '#'+k : works+'#'+k; if (onWorks) close(); }, 400); },
  cd: a => CMDS.open(a),
  go: a => { const k = a[0]; if (!SECT[k]) return print('Какой блок? ' + Object.keys(SECT).join(', '), 'err');
    print('Показываю: ' + SECT[k] + '…', 'ok'); setTimeout(() => { close(); if (onWorks || on404) location.href = home + '#' + k; else document.getElementById(k)?.scrollIntoView({behavior: RM ? 'auto' : 'smooth'}); }, 350); },
  'заявка': () => leadStart(), lead: () => leadStart(), order: () => leadStart(),
  'тур': () => { close(); setTimeout(() => window.LTOUR ? LTOUR.start() : (location.href = 'index.html#tour'), 300); }, tour: () => CMDS['тур'](),
  skin: () => doAct('skin'), 'дизайн': () => doAct('skin'),
  ask: a => a.length ? twin(a.join(' ')) : print('Спросите что-нибудь: ask сколько стоит сайт?', 'dim'),
  status: () => { const t = almaty(); print(`В Алматы ${t.s}. Сейчас: ${doing(t.h)[0]}.`); },
  date: () => CMDS.status(), time: () => CMDS.status(),
  contact: () => print(`Telegram   ${L(TG,'@knsbai')}\nWhatsApp   ${L(WA,'+7 701 941 42 52')}\nInstagram  ${L(IG,'@knsbai.b')}`, 'pre'),
  light: () => { if (document.documentElement.dataset.theme !== 'light') lampToggle(); print('Свет включён.', 'ok'); },
  dark: () => { if (document.documentElement.dataset.theme === 'light') lampToggle(); print('Свет выключен.', 'ok'); },
  theme: () => { lampToggle(); print('Щёлк.', 'ok'); },
  sound: () => { sndBtn.click(); print(soundOn ? 'Звук включён.' : 'Звук выключен.', 'ok'); },
  clear: () => { out.innerHTML = ''; },
  exit: () => close(), quit: () => close(),
  echo: a => print(esc(a.join(' '))),
  pwd: () => print('/home/guest/bekdiyar'),
  saul: () => print('<b class="saulline">Лучше звоните Бекдияру!</b>\n' + L(TG,'Telegram') + ' · ' + L(WA,'WhatsApp'), 'pre'),
  hack: async () => { for (const s of ['обход файрвола', 'подбор пароля', 'доступ к базе']) { await typeLine(`[${'#'.repeat(3)}${'.'.repeat(7)}] ${s}…`, 'dim', 8); await wait(250); }
    await typeLine('Ладно, взламывать нечего: сайт открытый и без базы. Лучше напишите мне: ' + L(TG,'Telegram'), 'ok'); },
  matrix: () => { print('Следуй за белым кроликом…', 'ok'); close(); setTimeout(glitch, 300); },
  // кино: Бейл и Тарантино
  card: () => print(`<span class="bcard"><b>БЕКДИЯР</b>
вайбкодер

Алматы · t.me/knsbai</span>
Цвет «кость». Шрифт Oswald. Посмотрите на эту тонкую работу.
<span class="dim">Боже, у него даже терминал есть.</span>`, 'pre'),
  bateman: async () => { await typeLine('У меня встреча. И ещё нужно вернуть видеокассеты.', '', 18); print('Пока не ушёл, гляньте визитку: <span class="c">card</span>', 'dim'); },
  bale: () => CMDS.bateman(), psycho: () => CMDS.bateman(),
  batman: async () => { if (document.documentElement.dataset.theme === 'light') lampToggle(); await typeLine('Я Бекдияр.', 'ok', 60); await typeLine('Важно не то, что я говорю о себе, а то, что я делаю:', '', 14); CMDS.ls(); },
  prestige: async () => { await typeLine('Вы смотрите внимательно?', '', 30); await wait(500);
    await typeLine('Наживка: обычная лампочка.', 'dim', 20); await wait(400); lampToggle();
    await typeLine('Превращение: свет меняет весь сайт.', 'dim', 20); await wait(900); lampToggle();
    await typeLine('Престиж: всё вернулось, а вы всё ещё здесь.', 'ok', 20); },
  pulp: async () => { await typeLine('Открываю чемодан…', 'dim', 30); term.classList.add('gold'); SND.ok(); await wait(700);
    await typeLine('Мы счастливы?', 'gold', 40); await typeLine('Да. Мы счастливы.', 'gold', 40); setTimeout(() => term.classList.remove('gold'), 2500); },
  briefcase: () => CMDS.pulp(), tarantino: () => CMDS.pulp(),
  royale: () => print('Знаешь, как в Алматы называют сайт-визитку с терминалом?\n— Портфолио с сыром.', 'pre'),
  django: () => print('Бекдияр. Буква «ъ» не произносится. Её там и нет.'),
  sigma: () => print('Буквально я.', 'ok'),
  secrets: () => print('Секретных команд больше десяти. Подсказка: хозяин сайта любит Кристиана Бейла и Тарантино.\nПопробуйте имена, фильмы и то, что лежит в чемодане.', 'pre dim'),
  coffee: () => print('  ( (\n   ) )\n ........\n |      |]\n \\      /\n  `----\'\nКофе готов. Теперь можно и поработать.', 'pre'),
};
const SECRET_HINT = ['sudo hire bekdiyar', 'hack', 'saul', 'coffee', 'matrix', 'rm -rf /'];
const hist = []; let hi = 0;
const run = async raw => {
  const line = raw.trim(); print(`<span class="pr">guest@bekdiyar:~$</span> ${sudoWait ? '•'.repeat(line.length) : esc(line)}`, 'cmd');
  if (!line && !sudoWait) return;
  if (!sudoWait) { hist.push(line); hi = hist.length; }
  if (sudoWait) { sudoWait = false; SND.ok(); const w = open(TG, '_blank'); await typeLine('Доступ разрешён. Бекдияр нанят. ' + (w ? 'Telegram открыт в новой вкладке.' : 'Жмите: ' + L(TG,'Telegram @knsbai')), 'ok'); return; }
  const low = line.toLowerCase();
  if (lead) return leadStep(line);
  if (/^sudo\s+hire(\s+bek|\s*$)/.test(low)) { sudoWait = true; print('[sudo] пароль для guest: <span class="dim">(любой подойдёт)</span>'); tin.type = 'password'; return; }
  if (low.startsWith('sudo')) { SND.err(); return print('guest нет в списке sudoers. Об этом будет доложено. Шучу. Попробуйте: sudo hire bekdiyar', 'err'); }
  if (/^rm\s+-rf/.test(low)) { print('Удаляю всё…', 'err'); close(); setTimeout(glitch, 250); return; }
  const [c, ...a] = line.split(/\s+/); const f = CMDS[c.toLowerCase()];
  if (f) return f(a);
  if (line.split(/\s+/).length >= 2 || /[?а-яё]/i.test(line)) return twin(line);
  SND.err(); print(`${esc(c)}: команда не найдена. ${['Напишите help','Это не баг, это фича. Напишите help','Хорошая попытка. Напишите help'][Math.floor(Math.random()*3)]}`, 'err');
};
$('#tform').addEventListener('submit', e => { e.preventDefault(); const v = tin.value; tin.value = ''; tin.type = 'text'; run(v); });
tin.addEventListener('keydown', e => {
  if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) tin.value = hist[--hi]; }
  else if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(hist.length, hi+1); tin.value = hist[hi] || ''; }
  else if (e.key === 'Tab') { e.preventDefault(); const m = Object.keys(CMDS).filter(k => k.startsWith(tin.value)); if (m.length === 1) tin.value = m[0] + ' '; else if (m.length) print(m.join('  '), 'dim'); }
  else if (e.key === 'Escape') close();
  else if (e.key.length === 1) SND.key();
});
let booted = false, lastFocus = null, hideT = 0;
const openT = async () => { clearTimeout(hideT); if (!term.hidden && term.classList.contains('on')) return; lastFocus = document.activeElement; term.hidden = false; requestAnimationFrame(() => term.classList.add('on')); SND.open(); tin.focus({preventScroll:true});
  if (booted) return; booted = true; tin.disabled = true;
  for (const [t, cls] of [['Подключаюсь к bekdiyar… ok','dim'],['Шифрование… включено','dim'],['L… на связи','dim']]) await typeLine(t, cls, 8);
  await typeLine('<b class="tw">L&gt;</b> Я L, ИИ-помощник Бекдияра. Спросите о его работах или оставьте заявку. Команды: <span class="c">help</span>', '', 8);
  chips([['что это за сайт?', 'что это за сайт?'], ['что умеет Бекдияр?', 'что умеет Бекдияр?'], ['показать работы', 'ls'], ['оставить заявку', 'заявка'], ['что тут можно нажать?', 'тур']]);
  tin.disabled = false; tin.focus({preventScroll:true}); };
const close = () => { term.classList.remove('on'); clearTimeout(hideT); hideT = setTimeout(() => { term.hidden = true; }, RM ? 0 : 250); lastFocus?.focus?.({preventScroll:true}); };
const isOpen = () => !term.hidden && term.classList.contains('on');
$('#termBtn').addEventListener('click', () => isOpen() ? close() : openT());
st.addEventListener('click', () => { openT().then(() => run('status')); });
$('.term-x').addEventListener('click', close);
addEventListener('keydown', e => { if ((e.key === '`' || e.key === '~' || e.key === 'ё' || e.key === 'Ё') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); isOpen() ? close() : openT(); } });
out.addEventListener('click', e => { const c = e.target.closest('[data-run]'); if (c && !tin.disabled) { run(c.dataset.run); return; } if (!e.target.closest('a') && !getSelection().toString()) tin.focus({preventScroll:true}); });
/* ---------- оценка сайта под контактами ---------- */
{ const f = $('#rate');
  if (f) { f.hidden = false;
    const NAMES = ['Плохо', 'Так себе', 'Нормально', 'Хорошо', 'Отлично'];
    const stars = [...f.querySelectorAll('[data-s]')], more = $('.rate-more', f), nm = $('.rate-n', f), msg = $('.rate-m', f), sub = $('button[type=submit]', f);
    let val = 0, busy = false;
    const done = t => { f.innerHTML = `<p class="rate-q">${t}</p>`; };
    let was = false; try { was = !!localStorage.rated; } catch (e) {}
    if (was) done('Спасибо, ваша оценка уже у Бекдияра.');
    else {
      const badL = $('.rate-bl', f), enough = t => t.length >= 6 && new Set(t.toLowerCase().replace(/[^a-zа-яёәіңғүұқөһ]/g, '')).size >= 3;
      const need = () => { const low = val <= 2; badL.textContent = low ? 'Что не понравилось, пару слов. Без этого низкая оценка не засчитается' : 'Что не понравилось'; f.bad.placeholder = low ? 'Например: долго грузится, мелкий текст' : 'Можно не заполнять'; f.bad.required = low; if (!low) { f.bad.removeAttribute('aria-invalid'); msg.textContent = ''; } };
      const paint = n => stars.forEach((b, i) => b.classList.toggle('on', i < n));
      const pick = n => { val = n; paint(n); stars.forEach((b, i) => { b.setAttribute('aria-checked', i + 1 === n); b.tabIndex = i + 1 === n ? 0 : -1; }); nm.textContent = `${n} из 5. ${NAMES[n - 1]}`; more.hidden = false; need(); };
      stars.forEach((b, i) => { b.tabIndex = i ? -1 : 0;
        b.addEventListener('click', () => pick(i + 1));
        b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') paint(i + 1); });
        b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0; if (!d) return; e.preventDefault(); const n = Math.min(5, Math.max(1, (val || i + 1) + d)); pick(n); stars[n - 1].focus(); }); });
      $('.rate-s', f).addEventListener('pointerleave', () => paint(val));
      f.addEventListener('submit', async e => { e.preventDefault(); if (busy || !val) return;
        if (val <= 2 && !enough(f.bad.value.trim())) { SND.err(); f.bad.setAttribute('aria-invalid', 'true'); msg.textContent = 'Напишите пару слов, что не понравилось. Без этого низкая оценка не засчитается.'; f.bad.focus(); return; }
        f.bad.removeAttribute('aria-invalid'); busy = true; sub.disabled = true; msg.textContent = 'Отправляю…';
        let ok = false;
        try { const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
          const r = await fetch(TWIN_URL + '/rate', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({stars: val, good: f.good.value.trim(), bad: f.bad.value.trim()}), signal: ctl.signal});
          clearTimeout(to); ok = r.ok; } catch (e) {}
        if (ok) { SND.ok(); try { localStorage.rated = '1'; } catch (e) {} done('Спасибо! Оценка у Бекдияра.'); }
        else { SND.err(); busy = false; sub.disabled = false; msg.textContent = 'Не отправилось. Попробуйте ещё раз чуть позже.'; } });
    } } }

/* ---------- тур по сайту и приветствие от L ---------- */
const noirNow = () => !document.documentElement.dataset.skin;
const STEPS = [
  ['#termBtn', 'Терминал', 'Здесь живу я, L, ИИ-помощник Бекдияра. Отвечу на вопросы о его работах и соберу заявку.'],
  ['#sndBtn', 'Звук', 'Включает и выключает звуки сайта: щелчки, лампочку, терминал.'],
  ['[aria-label="Сменить дизайн"]', 'Дизайн', 'У сайта три вида: Нуар, Мемы и Windows 98. Переключаются здесь.'],
  ['#lamp', 'Лампочка', 'Нажмите на неё, и сайт станет светлым. Ещё раз, и снова тёмным.'],
  ['.nav nav a.go', 'Написать', 'Кнопка ведёт к контактам: Telegram, WhatsApp и Instagram. Ниже на странице работы и кейсы с цифрами.'],
];
let tourEl = null, tourI = 0, tourSteps = [];
const tourPlace = () => { if (!tourEl) return; const [sel] = tourSteps[tourI], t = $(sel); if (!t) return;
  const z = +getComputedStyle(document.body).zoom || 1, r = t.getBoundingClientRect(), pad = 6, ring = tourEl.firstChild, card = tourEl.lastChild;
  const x = (r.left - pad) / z, y = (r.top - pad) / z, w = (r.width + pad * 2) / z, h = Math.min(r.height + pad * 2, 150) / z, vw = innerWidth / z;
  Object.assign(ring.style, {left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px'});
  const cw = Math.min(320, vw - 24); card.style.width = cw + 'px';
  card.style.left = Math.max(12, Math.min(vw - cw - 12, x + w / 2 - cw / 2)) + 'px'; card.style.top = (y + h + 14) + 'px'; };
const tourShow = () => { const [, ttl2, txt] = tourSteps[tourI], card = tourEl.lastChild, last = tourI === tourSteps.length - 1;
  card.innerHTML = `<p class="lt-h"><b>L</b><span>${esc(ttl2)}</span><i>${tourI + 1}/${tourSteps.length}</i></p><p class="lt-t">${esc(txt)}</p><div class="lt-b"><button type="button" data-t="skip">${last ? 'Спросить L' : 'Пропустить'}</button><button type="button" class="go" data-t="next">${last ? 'Понятно' : 'Дальше'}</button></div>`;
  tourPlace(); card.querySelector('.go').focus({preventScroll: true}); };
const tourEnd = () => { if (!tourEl) return; tourEl.remove(); tourEl = null; removeEventListener('resize', tourPlace); try { localStorage.lhi = '1'; } catch (e) {} };
const tourStart = () => { if (tourEl || !noirNow()) return; hiEnd(); if (isOpen()) close(); $('.skinp')?.classList.remove('on');
  tourSteps = STEPS.filter(([sel]) => { const t = $(sel); return t && t.getBoundingClientRect().width > 0; }); if (!tourSteps.length) return;
  scrollTo({top: 0, behavior: 'auto'}); tourI = 0;
  tourEl = document.createElement('div'); tourEl.className = 'ltour'; tourEl.setAttribute('role', 'dialog'); tourEl.setAttribute('aria-label', 'Тур по сайту');
  tourEl.innerHTML = '<i class="lt-ring"></i><div class="lt-card"></div>'; document.body.append(tourEl);
  tourEl.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return;
    if (b.dataset.t === 'next' && tourI < tourSteps.length - 1) { tourI++; return tourShow(); }
    const ask = b.dataset.t === 'skip' && tourI === tourSteps.length - 1; tourEnd(); if (ask) openT(); });
  addEventListener('resize', tourPlace); tourShow(); };
addEventListener('keydown', e => { if (e.key === 'Escape') tourEnd(); });
window.LTOUR = {start: tourStart};
let hiEl = null;
const hiEnd = () => { if (!hiEl) return; hiEl.remove(); hiEl = null; try { localStorage.lhi = '1'; } catch (e) {} };
const hiShow = () => { if (hiEl || tourEl || !noirNow() || isOpen()) return;
  hiEl = document.createElement('div'); hiEl.className = 'lhi'; hiEl.setAttribute('role', 'dialog'); hiEl.setAttribute('aria-label', 'Приветствие от L');
  hiEl.innerHTML = '<button type="button" class="lhi-x" data-h="x" aria-label="Закрыть">×</button><p class="lhi-h"><b>L</b><span>ИИ-помощник Бекдияра</span></p><p class="lhi-t">Это портфолио Бекдияра. Он делает ролики, сайты и ботов на заказ, здесь его работы и контакты. Показать, что тут есть?</p><div class="lt-b"><button type="button" data-h="ask">Спросить L</button><button type="button" class="go" data-h="tour">Показать</button></div>';
  document.body.append(hiEl); requestAnimationFrame(() => hiEl && hiEl.classList.add('on'));
  hiEl.addEventListener('click', e => { const b = e.target.closest('[data-h]'); if (!b) return; const k = b.dataset.h; hiEnd(); if (k === 'tour') tourStart(); else if (k === 'ask') openT(); }); };
if (!onWorks && !on404) { let seen = false; try { seen = !!localStorage.lhi; } catch (e) {}
  if (location.hash === '#tour') setTimeout(tourStart, 1200); else if (!seen) {
    // на низких экранах карточка закрыла бы кнопки первого экрана: ждём, пока человек начнёт листать
    if (innerHeight < 620) addEventListener('scroll', () => setTimeout(hiShow, 500), {once: true, passive: true});
    else setTimeout(hiShow, RM ? 1200 : innerWidth <= 700 ? 2600 : 6500); } }

}

/* стопка полароидов в «Обо мне»: клик листает мемы */
(() => {
  const ph = document.querySelector('.pstack .photo'); if (!ph) return;
  const img = ph.querySelector('img'), cap = ph.querySelector('.ph-n');
  const L = [
    ['v/me.webp', '1/1', img.alt],
    ['v/m1.webp', '1/1', 'Мем: селфи снизу, подпись «Заработало с первого раза»'],
    ['v/m2.webp', '4/3', 'Мем: лежу на ковре, подпись «А давайте вернём первый вариант»'],
    ['v/m3.webp', '4/3', 'Мем: в большом пиджаке у телевизора с графиком, подпись «Вайбы растут»'],
    ['v/m4.webp', '4/3', 'Мем: сижу в ванне и говорю с собакой, подпись «Вот такая фигня, собачка»'],
    ['v/m5.webp', '4/3', 'Мем: кот сидит на ноутбуке, подпись «Код-ревью. Старший разработчик недоволен»'],
    ['v/m6.webp', '4/3', 'Мем: во дворе дымит мусорный бак, подпись «Кто трогал сервер? Не я»'],
    ['v/m7.webp', '4/3', 'Мем: пью чай на кухне в дыму, подпись «Прод упал. Всё нормально»'],
  ];
  let i = 0, busy = false;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pre = n => { const im = new Image(); im.src = L[n % L.length][0]; return im; };
  const show = () => { const [src, ar, alt] = L[i]; img.src = src; img.alt = alt; img.style.setProperty('--ar', ar); cap.textContent = `${i + 1}/${L.length}`; pre(i + 1); };
  const next = () => {
    if (busy) return; busy = true; i = (i + 1) % L.length;
    const im = pre(i), swap = () => { show(); ph.classList.remove('fly'); setTimeout(() => busy = false, still ? 0 : 320); };
    if (still) return swap();
    ph.classList.add('fly');
    const ready = im.decode ? im.decode().catch(() => {}) : Promise.resolve();
    Promise.all([ready, new Promise(r => setTimeout(r, 300))]).then(swap);
  };
  ph.addEventListener('click', next);
  ph.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } });
  ph.addEventListener('pointerenter', () => pre(1), {once: true});
})();

/* терминал на телефоне: поднимаем над клавиатурой */
(() => {
  const t = document.querySelector('.term'), vv = window.visualViewport; if (!t || !vv) return;
  const fit = () => {
    const kb = Math.max(0, document.documentElement.clientHeight - vv.height - vv.offsetTop);
    if (kb > 80) { t.style.top = (vv.offsetTop + 6) + 'px'; t.style.bottom = 'auto'; t.style.height = Math.max(180, vv.height - 12) + 'px'; const o = t.querySelector('.term-out'); if (o) o.scrollTop = o.scrollHeight; }
    else { t.style.top = ''; t.style.bottom = ''; t.style.height = ''; }
  };
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
})();

/* выбор дизайна: плашка при первом заходе и кнопка в шапке */
(() => {
  const SK = [['noir', 'Нуар'], ['mem', 'Мемы'], ['w98', 'Windows 98']], V = 12, root = document.documentElement, ROOT = root.classList.contains('e404') ? document.currentScript.src.replace(/[^/]*$/, '') : '';
  // цифры первого экрана запоминаем до того, как страница начнёт их отсчитывать с нуля
  window.W98LOG = [...document.querySelectorAll('.log li')].map(li => [li.querySelector('b').textContent.trim(), li.querySelector('span').textContent.trim()]);
  const w98 = on => { if (window.W98) return W98.toggle(on); if (!on) return;
    const sc = document.createElement('script'); sc.src = ROOT + 'skins/w98.js?v=' + V; sc.onerror = () => apply('noir'); document.head.append(sc); };
  let saved = null; try { saved = localStorage.skin || null; } catch (e) {}
  const cur = () => root.dataset.skin || 'noir';
  const apply = k => {
    let l = document.getElementById('skin-css');
    if (k === 'noir') { l && l.remove(); delete root.dataset.skin; }
    else { if (!l) { l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'skin-css'; document.head.append(l); }
      l.href = ROOT + 'skins/' + k + '.css?v=' + V; root.dataset.skin = k; }
    try { localStorage.skin = k; } catch (e) {}
    p.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    w98(k === 'w98');
    dispatchEvent(new Event('resize'));
  };
  const p = document.createElement('div'); p.className = 'skinp'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Выбор дизайна');
  p.innerHTML = '<div class="skinp-h"><b>Выберите дизайн</b><button type="button" aria-label="Закрыть">×</button></div><div class="skinp-g">' +
    SK.map(([k, n]) => `<button type="button" data-k="${k}"${k === 'soon' ? ' disabled' : ''} aria-pressed="${k === cur()}"><i class="sk-${k}"></i>${n}</button>`).join('') + '</div>';
  document.body.append(p);
  const open = () => p.classList.add('on'); window.SKIN = {open}; const close = () => { p.classList.remove('on'); try { localStorage.skin = cur(); } catch (e) {} };
  p.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.dataset.k ? apply(b.dataset.k) : close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') p.classList.remove('on'); });
  const tools = document.querySelector('.nav-tools');
  if (tools) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ico'; b.setAttribute('aria-label', 'Сменить дизайн'); b.title = 'Дизайн';
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg>';
    b.addEventListener('click', () => p.classList.contains('on') ? p.classList.remove('on') : open()); tools.append(b); }
  if (cur() === 'w98') w98(true);
})();

/* мемы для дизайна «Мемы»: подпись вшита в саму картинку (v/mc*.jpg, исходники без текста v/mm*.jpg). В остальных дизайнах скрыты */
(() => {
  const M = [
    ['.hero .name', 'after', 8, 'Я, когда спрашивают, кто делал этот сайт', 'Бекдияр в тёмных очках стоит под струями воды с каменным лицом'],
    ['.sl[data-i="0"]', 'in', 3, 'Клиент открыл статистику ролика', 'Бекдияр смотрит вверх со слезами на глазах'],
    ['.sl[data-i="1"]', 'in', 7, 'Смотрю отчёт по рекламе:\n35 переписок за $78', 'Бекдияр в зале одобрительно поджал губы'],
    ['.sl[data-i="2"]', 'in', 9, 'Я после 44 видеоуроков по ПДД', 'Нарисованный солдат с лицом Бекдияра смотрит в пустоту'],
    ['.sl[data-i="3"]', 'in', 10, 'Клиент читает пост, который пришёл на согласование', 'Бекдияр щурится в телефон, прижав кулак ко рту'],
    ['#works .tiles', 'before', 6, 'Мы с клиентом за минуту до публикации ролика', 'Два Бекдияра молятся с закрытыми глазами'],
    ['.ai-intro', 'in', 12, 'Я, пока ИИ делает рутину', 'Бекдияр лежит на траве, закинув ноги за спину'],
    ['.svc > div:nth-child(2)', 'in', 5, 'Текст в ролике уехал под кнопки Instagram', 'Бекдияр в костюме устало держится за переносицу'],
    ['.svc > div:nth-child(4)', 'in', 1, 'Прощаюсь с таблицей, по которой посты выкладывали вручную', 'Бекдияр радостно смотрит, как горит лист бумаги'],
    ['.svc > div:nth-child(6)', 'in', 11, '— Можно спросить цену?\n— Вам уже ответили', 'Бекдияр смотрит в телефон и останавливает собеседницу ладонью'],
    ['.price', 'in', 4, 'Я, когда спрашивают цену, а задачу ещё не описали', 'Бекдияр с раздутыми щеками молчит'],
    ['.contact .bb', 'before', 2, 'Давайте сюда вашу задачу', 'Бекдияр в кожаной куртке протягивает руку ладонью вверх']
  ];
  M.forEach(([sel, how, n, cap, alt]) => {
    const t = document.querySelector(sel); if (!t) return;
    const f = document.createElement('figure'); f.className = 'mm';
    const i = document.createElement('img'); i.src = 'v/mc' + n + '.jpg' + (n === 9 ? '?v=2' : ''); i.alt = alt + '. Подпись: «' + cap.replace('\n', ' ') + '»'; i.loading = 'lazy'; i.decoding = 'async';
    f.append(i);
    how === 'in' ? t.append(f) : how === 'after' ? t.after(f) : t.before(f);
  });
  // заголовок контактов вместо билборда (билборд остаётся только в «Нуаре»)
  const bb = document.querySelector('.contact .bb');
  if (bb) { const h = document.createElement('h2'); h.className = 'mm-h'; h.textContent = 'Есть задача? Пишите'; document.querySelector('.contact .mm').before(h); }
  // фото в «Обо мне» вместо полароида
  const ps = document.querySelector('.about .pstack');
  if (ps) { const f = document.createElement('figure'); f.className = 'mm mm-ph'; const i = new Image(); i.src = 'v/m3.webp'; i.loading = 'lazy'; i.decoding = 'async';
    i.alt = 'Бекдияр в большом пиджаке у телевизора с графиком, подпись «Вайбы растут»'; f.append(i); ps.after(f); }
  // как в чате: блоки приходят сообщениями, заголовки и подписи печатаются по буквам
  const root = document.documentElement;
  if (window.S && !S.RM && window.IntersectionObserver) {
    [['.mm'], ['.sl-text > *', .07], ['.sl-media'], ['#works .head']].forEach(([sel, step]) => S.mark(sel, step, 'mrv'));
    const T = [...document.querySelectorAll('main h2:not(.bb-h)')].map(el => {
      const tn = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).pop(); return tn && {el, tn, txt: tn.textContent}; }).filter(Boolean);
    const type = ({el, tn, txt}) => { el.style.minHeight = el.offsetHeight + 'px'; tn.textContent = ''; el.classList.add('typing'); let i = 0;
      const id = setInterval(() => { i++; tn.textContent = txt.slice(0, i);
        if (i >= txt.length) { clearInterval(id); el.classList.remove('typing'); el.style.minHeight = ''; } }, 26); };
    const tio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; tio.unobserve(e.target);
      if (root.dataset.skin === 'mem') type(T.find(x => x.el === e.target)); }), {threshold: .6});
    T.forEach(t => tio.observe(t.el));
  }
})();
