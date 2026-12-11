/* Дополнение: языки, обучение, простой режим, конфиги, новые функции */
(()=>{
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('mega_x_'+k))??d}catch(e){return d}};
const put=(k,x)=>{try{localStorage.setItem('mega_x_'+k,JSON.stringify(x));return true}catch(e){return false}};
const el=(tag,text,fn)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(fn)e.onclick=fn;return e};

/* ---------- Языки: [русский, английский, украинский] ---------- */
const T=`Мега-плеер|Mega Player|Мега-плеєр
🎬 Мега-плеер|🎬 Mega Player|🎬 Мега-плеєр
📂 Файлы|📂 Files|📂 Файли
Пульт|Remote|Пульт
Звук|Sound|Звук
Цвет|Color|Колір
Файл|Save|Файл
Ещё|More|Ще
Файл не выбран|No file selected|Файл не вибрано
⏹ Стоп|⏹ Stop|⏹ Стоп
📊 Волны|📊 Waves|📊 Хвилі
🔇 Без звука|🔇 Mute|🔇 Без звуку
🗗 Мини-окно|🗗 Mini window|🗗 Міні-вікно
🔀 Вперемешку|🔀 Shuffle|🔀 Упереміш
📌 Закреп|📌 Pin|📌 Закріпити
⛶ Экран|⛶ Fullscreen|⛶ Екран
⋯ Меню|⋯ Menu|⋯ Меню
Бас|Bass|Бас
Высокие|Treble|Високі
Скорость|Speed|Швидкість
Тон|Pitch|Тон
Голос|Voice|Голос
Эффекты|Effects|Ефекти
Реверб|Reverb|Реверб
Эхо|Echo|Відлуння
Плейлист|Playlist|Плейлист
Очистить|Clear|Очистити
Таймер сна|Sleep timer|Таймер сну
Субтитры|Subtitles|Субтитри
Закладки|Bookmarks|Закладки
Прочее|Other|Інше
Мои настройки|My settings|Мої налаштування
💾 Сохранить все настройки|💾 Save all settings|💾 Зберегти все
📥 Загрузить|📥 Load|📥 Завантажити
Качество|Quality|Якість
Длина видео|Video length|Довжина відео
Скачать с настройками|Download with settings|Завантажити з налаштуваннями
⏺ Записать и скачать|⏺ Record and download|⏺ Записати й завантажити
💾 Сохранить фото|💾 Save photo|💾 Зберегти фото`.split('\n').map(r=>r.split('|'));
const LANG=['ru','en','uk'];
let lang=get('lang',LANG.includes(navigator.language.slice(0,2))?navigator.language.slice(0,2):'en');
const tr=(ru,en,uk)=>[ru,en,uk][LANG.indexOf(lang)];
const dict=new Map(T.map(r=>[r[0],r])),seen=new WeakMap();
function node(n){let s=seen.get(n);if(!s||n.nodeValue!==s.out)s={ru:n.nodeValue};
 const row=dict.get(s.ru.trim());if(!row)return;
 s.out=s.ru.replace(s.ru.trim(),row[LANG.indexOf(lang)]);seen.set(n,s);if(n.nodeValue!==s.out)n.nodeValue=s.out}
function walk(root){if(root.nodeType==3)return node(root);const w=document.createTreeWalker(root,4);let n;while(n=w.nextNode())node(n)}
rules(); /* плеер ищет разделы по русским заголовкам: запоминаем их до перевода */
document.querySelectorAll('option:not([value])').forEach(o=>o.value=o.textContent);
new MutationObserver(m=>m.forEach(x=>x.type=='characterData'?node(x.target):x.addedNodes.forEach(walk))).observe(document.body,{subtree:true,childList:true,characterData:true});

const touch=matchMedia('(pointer:coarse)').matches; /* телефон или планшет */

/* ---------- Стили ---------- */
const css=el('style',`.xs{min-width:30px;min-height:26px;padding:0 6px;margin:0;font-size:13px}.xr{display:flex;gap:3px;justify-content:flex-end;margin:-2px 0 3px}.noh .xh{display:none}.nok .xk{display:none}.noh.nok .xr{display:none}.simple nav [data-t=t2],.simple nav [data-t=t3],.simple nav [data-t=t6],.simple nav [data-t=t4]{display:none}
.xbox{position:fixed;left:12px;right:12px;bottom:80px;max-width:440px;max-height:75vh;overflow:auto;margin:auto;z-index:9999;background:#1c1b22;color:#fff;border:2px solid #8f7bff;border-radius:14px;padding:16px}
.xbox.up{bottom:auto;top:12px}.xbox button,.xbox select,.xbox input{margin:4px 4px 0 0}.xbox{bottom:calc(80px + env(safe-area-inset-bottom,0px))}.xbox.up{bottom:auto;top:calc(12px + env(safe-area-inset-top,0px))}
.xbox button,.xbox select,.xbox input{min-height:44px;font-size:16px}
.xhi{outline:3px solid #ffd54a!important;outline-offset:3px}`);
document.head.append(css);
let box=null,hi=null,statsText=()=>'';
function close(){box?.remove();box=null;hi?.classList.remove('xhi');hi=null}
function open(title){close();box=el('div');box.className='xbox';box.append(el('b',title));document.body.append(box);return box}
const line=(...a)=>{const d=el('div');d.append(...a);box.append(d)};
function setSimple(on){put('simple',on);document.body.classList.toggle('simple',on);
 const a=document.querySelector('nav button.on');if(on&&['t2','t3','t4','t6'].includes(a?.dataset.t))document.querySelector('nav [data-t=t0]').click()}

/* ---------- Обучение ---------- */
function tour(i=0){
 const S=[['.top .file',tr('Нажми сюда и выбери музыку, видео или фото.','Tap here to pick music, video or photos.','Натисни тут і вибери музику, відео чи фото.')],
 ['.transport',tr('Пауза, перемотка и переключение файлов.','Play, seek and switch files.','Пауза, перемотування та перемикання файлів.')],
 ['#t0 .vbar',tr('Громкость до 1000%. Береги слух: начинай с малого.','Volume up to 1000%. Protect your ears: start low.','Гучність до 1000%. Бережи слух: починай з малого.')],
 ['nav.tabs',tr('Вкладки с инструментами.','Tabs with tools.','Вкладки з інструментами.')],
 ['#xhelp',tr('Тут язык, простой режим, конфиги и это обучение.','Language, simple mode, configs and this tour live here.','Тут мова, простий режим, конфіги та це навчання.')]];
 const done=()=>{put('tour',true);close()};
 if(i>=S.length)return done();
 if(i==0)document.querySelector('nav [data-t=t0]').click();
 const[sel,text]=S[i];open(`${i+1} / ${S.length}`);hi=document.querySelector(sel);
 if(hi){hi.classList.add('xhi');hi.scrollIntoView({block:'nearest'});if(hi.getBoundingClientRect().top>innerHeight/2)box.classList.add('up')}
 line(el('p',text));line(el('button',tr('Дальше','Next','Далі'),()=>tour(i+1)),el('button',tr('Пропустить','Skip','Пропустити'),done))}

/* ---------- Конфиги ---------- */
const snap=()=>Object.fromEntries(allIds().map(e=>[e.id,e.type=='checkbox'?e.checked:e.value]));
function apply(o){initAudio();allIds().forEach(e=>{if(!(e.id in o))return;const ck=e.type=='checkbox';
 if(ck)e.checked=o[e.id];else if(e.type=='range')setAny(e,+o[e.id]);else e.value=o[e.id];
 e.dispatchEvent(new Event(ck||e.tagName=='SELECT'?'change':'input'))})}
let cfgs=get('cfgs',{}),auto=get('auto','');
const save=()=>{if(!put('cfgs',cfgs))toast(tr('Не удалось сохранить','Could not save','Не вдалося зберегти'))};

/* ---------- Окно помощи ---------- */
function panel(){open(tr('Настройки','Settings','Налаштування'));
 const sel=el('select');['Русский','English','Українська'].forEach((n,i)=>sel.add(new Option(n,LANG[i])));sel.value=lang;
 sel.onchange=()=>{lang=sel.value;put('lang',lang);walk(document.body);panel()};line(sel);
 /* размер интерфейса: любое число 30–300 */
 const ui=get('ui',100),num=el('input');num.type='text';num.inputMode='numeric';num.value=ui;num.size=4;
 const setUi=n=>{n=Math.max(30,Math.min(300,Math.round(+n)||100));put('ui',n);applyOpts();panel()};
 num.onchange=()=>setUi(num.value);
 line(el('span',tr('Размер интерфейса, %: ','Interface size, %: ','Розмір інтерфейсу, %: ')),el('button','−',()=>setUi(ui-5)),num,el('button','+',()=>setUi(ui+5)),el('button','⟲',()=>setUi(100)));
 const tog=(k,d,t,f)=>{const c=el('input');c.type='checkbox';c.checked=get(k,d);c.onchange=()=>{put(k,c.checked);if(f)f(c.checked);applyOpts()};const l=el('label');l.append(c,' '+t);line(l)};
 tog('hint',true,tr('Кнопки ? с подсказками','? help buttons','Кнопки ? з підказками'));
 tog('sbtn',true,tr('Кнопки − + ⟲ у ползунков','− + ⟲ slider buttons','Кнопки − + ⟲ біля повзунків'));
 tog('simple',true,tr('Простой режим (меньше вкладок)','Simple mode (fewer tabs)','Простий режим (менше вкладок)'),setSimple);
 tog('asave',false,tr('Помнить последние настройки','Remember last settings','Пам’ятати останні налаштування'));
 tog('vwarn',true,tr('Предупреждать о большой громкости','Warn about high volume','Попереджати про велику гучність'));
 tog('vib',false,tr('Вибрация при нажатии','Vibrate on tap','Вібрація при натисканні'));
 line(el('button',tr('Обучение','Tutorial','Навчання'),()=>tour()),
  ...(touch?[]:[el('button',tr('Открыть папку','Open folder','Відкрити папку'),()=>{const f=el('input');f.type='file';f.webkitdirectory=true;f.onchange=()=>addFiles(f.files);f.click()})]));
 line(el('p',tr('Конфиги (звук, цвет, эффекты). ★ включается сам.','Configs (sound, color, effects). ★ loads automatically.','Конфіги (звук, колір, ефекти). ★ вмикається сам.')));
 const name=el('input');name.type='text';name.placeholder=tr('Название конфига','Config name','Назва конфігу');
 line(name,el('button',tr('Создать','Create','Створити'),()=>{const n=name.value.trim();if(!n)return name.focus();cfgs[n]=snap();save();panel()}));
 Object.keys(cfgs).forEach(n=>line(el('button','▶ '+n,()=>{apply(cfgs[n]);toast(n)}),
  el('button',auto==n?'★':'☆',()=>{auto=auto==n?'':n;put('auto',auto);panel()}),
  el('button','🗑',e=>{const b=e.target;if(b.textContent=='🗑')return b.textContent='🗑 ?';delete cfgs[n];save();panel()})));
 line(el('button',tr('Экспорт','Export','Експорт'),()=>saveBlob('player-configs.json',new Blob([JSON.stringify(cfgs)],{type:'application/json'}))),
  el('button',tr('Импорт','Import','Імпорт'),()=>{const f=el('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{const o=JSON.parse(await f.files[0].text());
   if(!o||Array.isArray(o)||!Object.values(o).every(x=>x&&typeof x=='object'))throw 0;Object.assign(cfgs,o);save();panel()}catch(e){toast(tr('Это не файл конфигов','Not a config file','Це не файл конфігів'))}};f.click()}));
 if(!touch)line(el('p',tr('Клавиши: пробел, ← →, ↑ ↓ громкость, M звук, F экран, N / P следующий / прошлый. Ctrl+V вставляет файл.','Keys: Space, ← →, ↑ ↓ volume, M mute, F fullscreen, N / P next / previous. Ctrl+V pastes a file.','Клавіші: пробіл, ← →, ↑ ↓ гучність, M звук, F екран, N / P наступний / попередній. Ctrl+V вставляє файл.')));
 line(el('p',statsText()));
 line(el('button',tr('Сбросить все мои настройки','Reset all my settings','Скинути всі мої налаштування'),e=>{const b=e.target;if(!b.w){b.w=1;return b.textContent+=' ?'}
  Object.keys(localStorage).filter(k=>k.startsWith('mega_x_')).forEach(k=>localStorage.removeItem(k));location.reload()}),
  el('button',tr('Закрыть','Close','Закрити'),close))}

function applyOpts(){const c=document.body.classList;c.toggle('noh',!get('hint',true));c.toggle('nok',!get('sbtn',true));document.body.style.zoom=get('ui',100)/100}
applyOpts();
document.addEventListener('click',e=>{if(get('vib',false)&&e.target.closest('button'))navigator.vibrate?.(8)});
let tm;const keep=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(get('asave',false))put('last',snap())},600)};['input','change'].forEach(t=>document.addEventListener(t,keep));

const help=el('button','⚙',panel);help.id='xhelp';document.querySelector('.top .row').append(help);

/* ---------- Клавиши и вставка ---------- */
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 const vol=d=>{const i=$('vol');i.value=Math.max(0,Math.min(1000,+i.value+d));i.dispatchEvent(new Event('input'))};
 const act={ArrowUp:()=>vol(10),ArrowDown:()=>vol(-10),KeyM:()=>$('mute').click(),KeyF:()=>$('fs').click(),KeyN:()=>$('next').click(),KeyP:()=>$('prev').click()}[e.code];
 if(act){e.preventDefault();act()}});
addEventListener('paste',e=>{if(e.clipboardData.files.length)addFiles(e.clipboardData.files)});

/* ---------- Запуск ---------- */
let applied=false;const first=()=>{if(applied)return;applied=true;const o=cfgs[auto]||(get('asave',false)&&get('last',null));if(o)apply(o)};
$('v').addEventListener('loadeddata',first);$('img').addEventListener('load',first);
setSimple(get('simple',true));walk(document.body);
if(!get('tour',false))tour();
/* ---------- Подсказки ? ---------- */
const H={anim:'Фон за плеером двигается в такт звуку. Выключи, если телефон греется.',boost:'Сжимает громкие и тихие места к одному уровню и добавляет громкости. Звук плотнее и громче. Включай для тихих записей.',bk:'Насколько сильно работает бустер. Больше значит громче, но выше риск хрипа.',keep:'При смене скорости голос не становится ниже или выше, как у «бурундука».',lim:'Не даёт звуку превышать предел, чтобы не хрипело. Взамен становится немного тише.',mono:'Складывает левый и правый каналы в один. Нужно, если в наушнике играет только одна сторона.',kar:'Убирает то, что звучит ровно по центру, обычно голос. Работает лучше на музыке, чем на речи.',d8:'Звук плавно кружит вокруг головы. Слушай только в наушниках.',xq:'Звук во время записи экспорта не играет в динамик, но в файл попадает. Удобно, если рядом люди.',hv:'Картинка прячется, остаётся только звук. Экономит заряд.',auto:'Когда трек закончился, сам включается следующий.',fade:'Звук в начале нарастает плавно, без резкого «удара».',bass:'Усиливает или убирает низкие частоты. 0 значит как в оригинале.',treb:'Усиливает или убирает высокие частоты: ясность, шипение. 0 значит как в оригинале.',pan:'Куда смещён звук: влево, в центр или вправо. 0 значит по центру.',spd:'Скорость воспроизведения. 1 значит обычная, 2 значит вдвое быстрее.',tone:'Меняет высоту звука в полутонах, не меняя скорость. Для подгонки песни под свой голос.',hp:'Отрезает низкие частоты ниже выбранной. Убирает гул и бубнёж. 20 значит ничего не режется.',lp:'Отрезает высокие частоты выше выбранной. Убирает шипение. 20000 значит ничего не режется.',adl:'Задерживает звук в миллисекундах. Нужно, если звук опережает картинку, например в Bluetooth-наушниках.',rev:'Эффект большого зала, звук как будто в просторном помещении.',echo:'Повтор звука, как в горах. Больше значит сильнее и дольше.',vol:'Громкость от 0 до 1000%. Всё выше 100% усиливает программно, береги слух и динамик.',vg:'Затемняет края картинки.',zm:'Приближает картинку. 100 значит без изменений.',wz:'Размер мем-текста на картинке.',dsz:'Толщина кисти для рисования поверх видео.',msz:'Размер украшений на видео.',ti:'Насколько сильно цветной оттенок ложится поверх картинки.',qr:'Своё число для качества картинки. Меньше значит быстрее и легче.',stop:'Останавливает и возвращает в начало.',loop:'Повторять один и тот же файл по кругу.',shuf:'Следующие файлы выбираются в случайном порядке.',vz:'Показывает волны звука вместо картинки или поверх неё.',mute:'Выключает звук. Настройки остаются.',pip:'Видео в маленьком окне поверх других приложений. Работает не везде.',pin:'Закрепляет видео сверху экрана, пока листаешь вкладки.',fs:'Видео на весь экран.',rnd:'Случайный стиль картинки. Не понравился, жми ещё раз.',calm:'Возвращает все настройки к начальным.',ereset:'Сбрасывает эффект на картинке.',vreset:'Сбрасывает настройки картинки.',flip:'Отражает картинку слева направо.',rot:'Поворачивает картинку на 90°.',fit:'Вписать значит видно всё, с полосами. Заполнить значит без полос, но края обрезаются.',cmp:'Пока держишь палец, видно картинку без эффектов. Отпустил, снова с эффектами.',auto2:'Сам подбирает яркость и контраст. Одно касание.',phsave:'Сохраняет фото с текущими эффектами.',tsb:'Ставит начало обрезки на текущий момент видео.',teb:'Ставит конец обрезки на текущий момент видео.',tlb:'Подбирает скорость так, чтобы выбранный отрезок шёл ровно заданное время.',xgo:'Записывает видео или звук с эффектами и скачивает. Идёт в реальном времени: 3 минуты видео значит 3 минуты ожидания.',xfast:'Быстро режет или вытаскивает звук без эффектов, по сути копированием, за секунды. Эффекты и скорость не учитываются.',xshare:'Отправляет последний экспорт, а если его нет, исходный файл, через «Поделиться»: в мессенджер, по почте и т.д.',xst:'Останавливает запись раньше времени и сохраняет то, что успело записаться.',orig:'Скачивает исходный файл без изменений.',snap:'Сохраняет текущий кадр видео как PNG-картинку.',ma:'Ставит точку A: начало повторяемого отрезка.',mb:'Ставит точку B: конец. Между A и B видео крутится по кругу.',mc:'Сбрасывает точки A и B.',sd1:'Если субтитры опаздывают, сдвигает их на полсекунды назад.',sd2:'Если субтитры спешат, сдвигает их на полсекунды вперёд.',fb:'Шаг назад на один кадр.',ff:'Шаг вперёд на один кадр.',gtb:'Переходит к времени, которое ты ввёл.',bm:'Запоминает текущее место, потом можно вернуться одним нажатием.',svs:'Запоминает все настройки звука и картинки. В «Помощи» можно сохранять несколько конфигов с названиями.',lds:'Загружает настройки, сохранённые кнопкой слева.',clr:'Очищает список файлов.',dundo:'Отменяет последний нарисованный штрих.',dclr:'Стирает всё нарисованное.',ddone:'Закончить рисование.',phrot:'Поворачивает фото на 90°.',phflip:'Отражает фото.',qb:'Меняет качество показа. Меньше значит легче для слабого телефона.'};
const hintBtn=id=>{const b=el('button','?',()=>{open(H[id].split('.')[0].slice(0,0)||(($(id).closest('.ctl,.chk')||$(id)).textContent||'').replace(/[?−+⟲]/g,'').trim().slice(0,60));line(el('p',H[id]));line(el('button',tr('Закрыть','Close','Закрити'),close))});b.className='xs xh';return b};
const rowFor=e=>{const a=e.closest('.ctl')||(e.classList.contains('chk')?e:e.parentElement);let r=a.nextElementSibling;if(!r||!r.classList.contains('xr')){r=el('div');r.className='xr';a.after(r)}return r};
Object.keys(H).forEach(id=>{const e=$(id);if(!e)return;(e.closest('.chk')||e.type=='range')?rowFor(e.closest('.chk')||e).append(hintBtn(id)):e.after(hintBtn(id))});

/* ---------- Кнопки −1 +1 Норма у ползунков ---------- */
document.querySelectorAll('input[type=range]').forEach(e=>{if(e.id=='seek')return;
 const go=v=>{const lo=+e.min,hi=+e.max,n=Math.max(lo,Math.min(hi,+v.toFixed(3)));setAny(e,n);e.dispatchEvent(new Event('input'))},st=+e.step||1;
 const mk=(t,f)=>{const b=el('button',t,f);b.className='xs xk';return b};
 rowFor(e).prepend(mk('−',()=>go(+e.value-st)),mk('+',()=>go(+e.value+st)),mk('⟲',()=>go(+e.defaultValue)))});

window._hint=hintBtn;
/* ---------- Быстрые пресеты, перемотка, скорость ---------- */
const base={bass:0,treb:0,pan:0,spd:1,tone:0,hp:20,lp:20000,adl:0,rev:0,echo:0,boost:false,mono:false,kar:false,d8:false,lim:false};
const P=[[tr('Норма','Normal','Норма'),{}],[tr('🔊 Бас','🔊 Bass','🔊 Бас'),{bass:12,treb:2,boost:true}],[tr('🎙 Голос','🎙 Voice','🎙 Голос'),{hp:120,treb:4,bass:-3,lp:12000,boost:true}],
 [tr('🌙 Ночь','🌙 Night','🌙 Ніч'),{bass:-6,treb:-2,lim:true,lp:9000}],[tr('🏟 Концерт','🏟 Concert','🏟 Концерт'),{rev:40,echo:15,treb:3}],[tr('📢 Громко','📢 Loud','📢 Гучно'),{boost:true,lim:true,bass:6,mono:true}],
 [tr('🎧 8D','🎧 8D','🎧 8D'),{d8:true,rev:15}],[tr('🎤 Караоке','🎤 Karaoke','🎤 Караоке'),{kar:true}]];
const bar=el('div');bar.className='row';P.forEach(([n,o])=>bar.append(el('button',n,()=>{apply({...base,...o});toast(n)})));
[.5,.75,1,1.25,1.5,2].forEach(x=>bar.append(el('button',x+'×',()=>apply({spd:x}))));
$('boost').closest('.chk').before(bar);
const sk=el('div');sk.className='row';[-30,-10,10,30].forEach(d=>sk.append(el('button',(d>0?'+':'−')+Math.abs(d)+tr('с','s','с'),()=>{v.currentTime=Math.max(0,Math.min(v.duration||0,v.currentTime+d))})));
document.querySelector('.transport').after(sk);
$('vol').addEventListener('input',()=>{if(get('vwarn',true)&&+$('vol').value>300&&!$('vol').w){$('vol').w=1;toast(tr('Громко! Береги слух и динамик','Loud! Protect your ears and speaker','Гучно! Бережи слух і динамік'))}});

/* ---------- Поделиться ---------- */
let last=null;const sb=window.saveBlob;window.saveBlob=(n,b)=>{last=new File([b],n,{type:b.type});return sb(n,b)};
const sh=el('button','📤 '+tr('Поделиться','Share','Поділитися'),async()=>{const f=last||pl[idx]?.file;if(!f)return toast(tr('Сначала откройте файл','Open a file first','Спершу відкрийте файл'));
 try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f]});else toast(tr('Здесь «Поделиться» недоступно. Скачай файл и отправь из галереи.','Share is unavailable here. Download the file and send it from your gallery.','Тут «Поділитися» недоступне. Завантаж файл і надішли з галереї.'))}catch(e){}});
sh.id='xshare';$('xgo').parentElement.append(sh);hintBtn('xshare')&&sh.after(hintBtn('xshare'));

/* ---------- Статистика ---------- */
setInterval(()=>{if(!v.paused)put('sec',get('sec',0)+5)},5000);
statsText=()=>tr('Прослушано всего: ','Total played: ','Прослухано всього: ')+Math.round(get('sec',0)/60)+tr(' мин',' min',' хв');
})();

/* ---------- Экспорт: правильная длительность и быстрое сохранение ---------- */
(()=>{
let lib;const load=()=>lib||(lib=import('https://cdn.jsdelivr.net/npm/mediabunny@1.39.1/+esm').catch(e=>{lib=null;throw e}));
/* пересобирает файл без перекодирования, где это возможно */
async function rebuild(blob,webm,extra={}){const M=await load();
 const input=new M.Input({source:new M.BlobSource(blob),formats:M.ALL_FORMATS});
 const output=new M.Output({format:webm?new M.WebMOutputFormat():new M.Mp4OutputFormat({fastStart:'in-memory'}),target:new M.BufferTarget()});
 const c=await M.Conversion.init({input,output,...extra});
 if(!c.isValid||c.discardedTracks.some(d=>d.reason!='discarded_by_user'))throw new Error('unsupported');
 c.onProgress=p=>{$('xb').value=p*100};await c.execute();
 return new Blob([output.target.buffer],{type:(extra.video?.discard?'audio/':'video/')+(webm?'webm':'mp4')})}
window.fixDuration=async blob=>{try{$('xp').textContent='Исправляю длительность…';
  const out=await rebuild(blob,/webm/.test(blob.type));$('xp').textContent='Готово: '+(out.size/1048576).toFixed(1)+' МБ';
  return blob.type.startsWith('audio/')?new Blob([out],{type:blob.type}):out}
 catch(e){toast('Длительность не исправлена: нужен интернет или формат не подошёл');return blob}};

const b=document.createElement('button');b.id='xfast';b.textContent='⚡ Быстро, без эффектов';
$('xgo').parentElement.append(b);b.after(window._hint('xfast'));
b.onclick=async()=>{const p=pl[idx];if(!p||isPhoto())return toast('Сначала откройте видео или музыку');if(rec||b.disabled)return;
 const rng=$('xr').value,mode=$('xm').value;let start=0,end=v.duration;
 if(rng=='ab'&&abA!=null){start=abA;if(abB!=null)end=abB}else if(rng=='cur')start=v.currentTime;else if(rng=='trim'){start=+$('ts').value||0;end=+$('te').value||v.duration}
 end=Math.min(end,v.duration);if(!(end>start+.1))return toast('Неверный диапазон');
 const extra={};if(rng!='all')extra.trim={start,end};if(mode=='a')extra.video={discard:true};if(mode=='v')extra.audio={discard:true};
 b.disabled=true;$('xp').textContent='Сохраняю…';
 try{const out=await rebuild(p.file,false,extra);$('xp').textContent='Готово';
  await saveBlob(p.name.replace(/\.[^.]+$/,'')+'_fast.'+(mode=='a'?'m4a':'mp4'),out)}
 catch(e){$('xp').textContent='Быстро не получилось. Используйте «Записать и скачать».'}
 b.disabled=false};
})();
