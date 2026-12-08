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
const css=el('style',`.simple nav [data-t=t2],.simple nav [data-t=t3],.simple nav [data-t=t6],.simple nav [data-t=t4]{display:none}
.xbox{position:fixed;left:12px;right:12px;bottom:80px;max-width:440px;max-height:75vh;overflow:auto;margin:auto;z-index:9999;background:#1c1b22;color:#fff;border:2px solid #8f7bff;border-radius:14px;padding:16px}
.xbox.up{bottom:auto;top:12px}.xbox button,.xbox select,.xbox input{margin:4px 4px 0 0}.xbox{bottom:calc(80px + env(safe-area-inset-bottom,0px))}.xbox.up{bottom:auto;top:calc(12px + env(safe-area-inset-top,0px))}
.xbox button,.xbox select,.xbox input{min-height:44px;font-size:16px}
.xhi{outline:3px solid #ffd54a!important;outline-offset:3px}`);
document.head.append(css);
let box=null,hi=null;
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
function panel(){open(tr('Помощь и настройки','Help and settings','Допомога та налаштування'));
 const sel=el('select');['Русский','English','Українська'].forEach((n,i)=>sel.add(new Option(n,LANG[i])));sel.value=lang;
 sel.onchange=()=>{lang=sel.value;put('lang',lang);walk(document.body);panel()};line(sel);
 const s=document.body.classList.contains('simple');
 line(el('button',s?tr('Показать все вкладки','Show all tabs','Показати всі вкладки'):tr('Простой режим','Simple mode','Простий режим'),()=>{setSimple(!s);panel()}),
  el('button',tr('Обучение','Tutorial','Навчання'),()=>tour()),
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
 line(el('button',tr('Закрыть','Close','Закрити'),close))}

const help=el('button','❔',panel);help.id='xhelp';document.querySelector('.top .row').append(help);

/* ---------- Клавиши и вставка ---------- */
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 const vol=d=>{const i=$('vol');i.value=Math.max(0,Math.min(1000,+i.value+d));i.dispatchEvent(new Event('input'))};
 const act={ArrowUp:()=>vol(10),ArrowDown:()=>vol(-10),KeyM:()=>$('mute').click(),KeyF:()=>$('fs').click(),KeyN:()=>$('next').click(),KeyP:()=>$('prev').click()}[e.code];
 if(act){e.preventDefault();act()}});
addEventListener('paste',e=>{if(e.clipboardData.files.length)addFiles(e.clipboardData.files)});

/* ---------- Запуск ---------- */
let applied=false;const first=()=>{if(!applied&&cfgs[auto]){applied=true;apply(cfgs[auto])}};
$('v').addEventListener('loadeddata',first);$('img').addEventListener('load',first);
setSimple(get('simple',true));walk(document.body);
if(!get('tour',false))tour();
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
$('xgo').parentElement.append(b);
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
