const $=id=>document.getElementById(id),R=Math.random,isTouch='ontouchstart' in window||navigator.maxTouchPoints>0;if(isTouch)document.body.classList.add('touch');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
// ---------- audio ----------
let AC,muted=false;const ac=()=>AC||(AC=new(window.AudioContext||window.webkitAudioContext)());
function tone(f,d,ty='sine',v=.12,sl=0,dl=0){if(muted)return;try{const a=ac(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime+dl;o.type=ty;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+sl),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d)}catch(e){}}
function noise(d,v=.15){if(muted)return;try{const a=ac(),n=a.sampleRate*d|0,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(R()*2-1)*(1-i/n);const s=a.createBufferSource(),g=a.createGain();g.gain.value=v;s.buffer=b;s.connect(g);g.connect(a.destination);s.start()}catch(e){}}
const SFX={bell(){for(let i=0;i<8;i++)tone(i%2?1500:1800,.12,'square',.07,0,i*.13)},coo(){tone(300,.25,'triangle',.12,-100);tone(260,.2,'triangle',.1,-60,.15)},flap(){noise(.07,.03)},whistle(){tone(1400,.5,'sine',.06,-1000)},splat(){noise(.34,.32);tone(90,.22,'sawtooth',.14,-40);tone(180,.12,'square',.07,-90,.02)},laser(){tone(1300,.15,'sawtooth',.07,-1000)},alarm(){for(let i=0;i<10;i++)tone(i%2?640:1050,.16,'square',.07,0,i*.13);tone(320,.5,'sawtooth',.03,90)},siren(){tone(500,.7,'sawtooth',.05,500)},scream(){tone(900,.3,'sawtooth',.05,400)},door(){noise(.12,.3);tone(160,.12,'square',.08)},horn(){tone(330,.3,'square',.04);tone(262,.3,'square',.035)},chirp(){tone(2200,.08,'sine',.025,600);tone(2600,.08,'sine',.025,-500,.1)},fanfare(){[523,659,784,1047].forEach((f,i)=>tone(f,.25,'square',.06,0,i*.14))},march(){[392,392,523,523,659,523,392].forEach((f,i)=>tone(f,.2,'triangle',.09,0,i*.22))},scan(){tone(600,.5,'sine',.08,900)},combo(){[880,1174,1568].forEach((f,i)=>tone(f,.12,'triangle',.07,0,i*.07))},bonus(){[660,990,1320,1980].forEach((f,i)=>tone(f,.1,'square',.05,0,i*.06))},meow(){tone(700,.35,'sawtooth',.06,-350);tone(900,.2,'triangle',.05,-500,.1)}};
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'🔇':'🔊';try{if(muted&&typeof voxStop==='function')voxStop()}catch(e){}};
// ---------- озвучка: записанные голосовые клипы (папка snd/) ----------
// Играют поверх синтезированных звуков; выключаются той же кнопкой 🔇, что и музыка.
const VOXF={start:'snd/start.mp3',combo2:'snd/combo2.mp3',combo3:'snd/combo3.mp3',combo4:'snd/combo4.mp3',
 bonus:'snd/bonus.mp3',alarm:'snd/alarm.mp3',daily:'snd/daily.mp3',challenge:'snd/challenge.mp3',
 police:'snd/police.mp3',lose:'snd/lose.mp3'};
const VOX={};let voxUntil=0,voxOn=true;
// Роботский синтез выключен: все реплики — записанные голоса. Флаг оставлен как аварийный (для отладки).
let VOX_TTS=false;
function voxInit(){try{if(typeof Audio==='undefined')return;for(const k in VOXF){if(VOX[k])continue;
 const a=new Audio(VOXF[k]);a.preload='auto';a.volume=.85;VOX[k]=a}}catch(e){}}
function vox(k,force){try{
 if(muted||!voxOn)return;
 const now=(typeof performance!=='undefined'?performance.now():Date.now());
 if(!force&&now<voxUntil)return;
 voxInit();const a=VOX[k];if(!a)return;
 voxUntil=now+1200;                       // не даём фразам наезжать друг на друга
 try{a.currentTime=0}catch(e){}
 const p=a.play();if(p&&p.catch)p.catch(()=>{});
}catch(e){}}
function voxStop(){for(const k in VOX){try{VOX[k].pause();VOX[k].currentTime=0}catch(e){}}}
// записанные реплики NPC: id -> [файл, длительность мс]
// записи реплик NPC: id -> [файл, мс, текст] (пузырь и голос берутся из одной реплики)
const VOXS={
'PH.g.ph0':['snd/say/PH_g_ph0.mp3',2352,'Ах ты чорт окаянный!'],
'PH.g.ph1':['snd/say/PH_g_ph1.mp3',1800,'Батюшки светы!'],
'PH.g.ph10':['snd/say/PH_g_ph10.mp3',1728,'Хулиганьё пернатое!'],
'PH.g.ph11':['snd/say/PH_g_ph11.mp3',2088,'Помогите, люди добрые!'],
'PH.g.ph12':['snd/say/PH_g_ph12.mp3',1560,'Тапком тебя, тапком!'],
'PH.g.ph13':['snd/say/PH_g_ph13.mp3',1608,'Ща сумкой огрею!'],
'PH.g.ph2':['snd/say/PH_g_ph2.mp3',2016,'Сумку не урони, ирод!'],
'PH.g.ph3':['snd/say/PH_g_ph3.mp3',2808,'Караул, голубь взбесился!'],
'PH.g.ph4':['snd/say/PH_g_ph4.mp3',1608,'Креста на тебе нет!'],
'PH.g.ph5':['snd/say/PH_g_ph5.mp3',1896,'Ой, внучок, спасай!'],
'PH.g.ph6':['snd/say/PH_g_ph6.mp3',1536,'Пенсию не отдам!'],
'PH.g.ph7':['snd/say/PH_g_ph7.mp3',2592,'Я вас всех в подъезде запомнила!'],
'PH.g.ph8':['snd/say/PH_g_ph8.mp3',2328,'Участковый, где ты?!'],
'PH.g.ph9':['snd/say/PH_g_ph9.mp3',1296,'Ой, давление!'],
'PH.gh.ph0':['snd/say/PH_gh_ph0.mp3',2136,'Тьфу ты, окаянный!'],
'PH.gh.ph1':['snd/say/PH_gh_ph1.mp3',1512,'Платок новый был!'],
'PH.gh.ph2':['snd/say/PH_gh_ph2.mp3',1464,'Ироды пернатые!'],
'PH.gh.ph3':['snd/say/PH_gh_ph3.mp3',2424,'Чистила, чистила — и на тебе!'],
'PH.gh.ph4':['snd/say/PH_gh_ph4.mp3',2256,'Прачечная закрыта, ирод!'],
'PH.gh.ph5':['snd/say/PH_gh_ph5.mp3',2256,'Чтоб тебя ястреб склевал!'],
'PH.gh.ph6':['snd/say/PH_gh_ph6.mp3',1632,'Новая кофта была!'],
'PH.gh.ph7':['snd/say/PH_gh_ph7.mp3',1704,'Совести у тебя нет!'],
'PH.m.ph0':['snd/say/PH_m_ph0.mp3',2184,'Ты чё творишь, пернатый?!'],
'PH.m.ph1':['snd/say/PH_m_ph1.mp3',1680,'Э, поставь на место!'],
'PH.m.ph10':['snd/say/PH_m_ph10.mp3',5448,'Мне на созвон через пять минут!'],
'PH.m.ph11':['snd/say/PH_m_ph11.mp3',1728,'Да что за день такой!'],
'PH.m.ph12':['snd/say/PH_m_ph12.mp3',600,'Я это в сторис выложу!'],
'PH.m.ph13':['snd/say/PH_m_ph13.mp3',1224,'Лечу?! Почему я лечу?!'],
'PH.m.ph14':['snd/say/PH_m_ph14.mp3',1800,'Верните меня на землю!'],
'PH.m.ph2':['snd/say/PH_m_ph2.mp3',840,'Мама!'],
'PH.m.ph3':['snd/say/PH_m_ph3.mp3',1848,'Я ж на работу опаздываю!'],
'PH.m.ph4':['snd/say/PH_m_ph4.mp3',1200,'Это что за дела?!'],
'PH.m.ph5':['snd/say/PH_m_ph5.mp3',1464,'Отпусти, пернатый!'],
'PH.m.ph6':['snd/say/PH_m_ph6.mp3',1080,'Да ладно!'],
'PH.m.ph7':['snd/say/PH_m_ph7.mp3',768,'Это что, прямая трансляция?!'],
'PH.m.ph8':['snd/say/PH_m_ph8.mp3',1392,'Я телефон дома забыл!'],
'PH.m.ph9':['snd/say/PH_m_ph9.mp3',1992,'Птица, ты в своём уме?!'],
'PH.mh.ph0':['snd/say/PH_mh_ph0.mp3',1032,'Фу, да что ж такое!'],
'PH.mh.ph1':['snd/say/PH_mh_ph1.mp3',1080,'Рубашка новая!'],
'PH.mh.ph2':['snd/say/PH_mh_ph2.mp3',1080,'Я в суд подам!'],
'PH.mh.ph3':['snd/say/PH_mh_ph3.mp3',1392,'Опять голуби!'],
'PH.mh.ph4':['snd/say/PH_mh_ph4.mp3',1512,'Я только из химчистки!'],
'PH.mh.ph5':['snd/say/PH_mh_ph5.mp3',1320,'Это точно не к деньгам!'],
'PH.mh.ph6':['snd/say/PH_mh_ph6.mp3',2472,'Вот это попадание!'],
'PH.mh.ph7':['snd/say/PH_mh_ph7.mp3',1656,'Мой новый телефон!'],
'PH.mh.ph8':['snd/say/PH_mh_ph8.mp3',1152,'Да чтоб тебя!'],
'PH.mh.ph9':['snd/say/PH_mh_ph9.mp3',1584,'Где мои салфетки?!'],
'PHX.c.px0':['snd/say/PHX_c_px0.mp3',2140,'Сержант, оцепляй периметр!'],
'PHX.c.px1':['snd/say/PHX_c_px1.mp3',2020,'Граждане, это не кино!'],
'PHX.c.px2':['snd/say/PHX_c_px2.mp3',2250,'Птица, у вас есть адвокат?!'],
'PHX.c.px3':['snd/say/PHX_c_px3.mp3',2230,'Нарушитель воздушного кодекса!'],
'PHX.c.px4':['snd/say/PHX_c_px4.mp3',2490,'Работаем, не расслабляемся!'],
'PHX.c.px5':['snd/say/PHX_c_px5.mp3',2270,'Не бойтесь, мы вас защитим!'],
'PHX.c.px6':['snd/say/PHX_c_px6.mp3',1560,'Вызываю подкрепление!'],
'PHX.c.px7':['snd/say/PHX_c_px7.mp3',2010,'Просьба не кормить подозреваемого!'],
'PHX.c.px8':['snd/say/PHX_c_px8.mp3',2080,'Перекройте воздушное пространство!'],
'PHX.ch.px0':['snd/say/PHX_ch_px0.mp3',3770,'Огонь... сетью!'],
'PHX.ch.px1':['snd/say/PHX_ch_px1.mp3',1790,'Ловите нарушителя!'],
'PHX.ch.px2':['snd/say/PHX_ch_px2.mp3',1040,'Брось помёт и выходи!'],
'PHX.ch.px3':['snd/say/PHX_ch_px3.mp3',1760,'Бегом за ним!'],
'PHX.ch.px4':['snd/say/PHX_ch_px4.mp3',1140,'Последнее предупреждение!'],
'PHX.ch.px5':['snd/say/PHX_ch_px5.mp3',670,'Цель на двенадцать!'],
'PHX.ch.px6':['snd/say/PHX_ch_px6.mp3',830,'Мимо! Перезаряжай!'],
'PHX.d.px0':['snd/say/PHX_d_px0.mp3',2840,'Уважаемые родители и учащиеся!'],
'PHX.d.px1':['snd/say/PHX_d_px1.mp3',1780,'Прошу минуту внимания!'],
'PHX.d.px2':['snd/say/PHX_d_px2.mp3',2570,'Дисциплина — основа порядка!'],
'PHX.d.px3':['snd/say/PHX_d_px3.mp3',1750,'Кто опять пропустил звонок?!'],
'PHX.d.px4':['snd/say/PHX_d_px4.mp3',1770,'Директор всё видит!'],
'PHX.d.px5':['snd/say/PHX_d_px5.mp3',1110,'Завхоза ко мне!'],
'PHX.d.px6':['snd/say/PHX_d_px6.mp3',1580,'Не толпимся у входа!'],
'PHX.d.px7':['snd/say/PHX_d_px7.mp3',2700,'Поздравляю вас с началом года!'],
'PHX.dh.px0':['snd/say/PHX_dh_px0.mp3',1440,'Только не на галстук!'],
'PHX.dh.px1':['snd/say/PHX_dh_px1.mp3',1670,'Это личное оскорбление!'],
'PHX.dh.px2':['snd/say/PHX_dh_px2.mp3',1900,'Срочно педсовет!'],
'PHX.dh.px3':['snd/say/PHX_dh_px3.mp3',1460,'Мой лучший костюм!'],
'PHX.dh.px4':['snd/say/PHX_dh_px4.mp3',1940,'Голубя — на педсовет!'],
'PHX.dh.px5':['snd/say/PHX_dh_px5.mp3',2150,'Это всё сквозняк, не волнуйтесь!'],
'PHX.dh.px6':['snd/say/PHX_dh_px6.mp3',2280,'Сегодня без премии всем!'],
'PHX.f.px0':['snd/say/PHX_f_px0.mp3',2260,'Пятьдесят приседаний, голубь!'],
'PHX.f.px1':['snd/say/PHX_f_px1.mp3',1860,'Равняйсь! Смирно!'],
'PHX.f.px2':['snd/say/PHX_f_px2.mp3',2070,'Свисток — и ты в штрафниках!'],
'PHX.f.px3':['snd/say/PHX_f_px3.mp3',2190,'Я вас всех на кросс отправлю!'],
'PHX.f.px4':['snd/say/PHX_f_px4.mp3',2030,'Без разминки не взлетают!'],
'PHX.f.px5':['snd/say/PHX_f_px5.mp3',1520,'Где мой секундомер?!'],
'PHX.f.px6':['snd/say/PHX_f_px6.mp3',2250,'Даже голуби сдают нормативы!'],
'PHX.fh.px0':['snd/say/PHX_fh_px0.mp3',2150,'Мой спортивный костюм!'],
'PHX.fh.px1':['snd/say/PHX_fh_px1.mp3',2620,'Кросс отменяется, всем мыться!'],
'PHX.fh.px2':['snd/say/PHX_fh_px2.mp3',1820,'Это нарушение формы!'],
'PHX.fh.px3':['snd/say/PHX_fh_px3.mp3',1460,'Свисток испачкал!'],
'PHX.fh.px4':['snd/say/PHX_fh_px4.mp3',1720,'Голубь, на ковёр!'],
'PHX.g.px0':['snd/say/PHX_g_px0.mp3',1920,'Ой, мамочки, лечу!'],
'PHX.g.px1':['snd/say/PHX_g_px1.mp3',2328,'Я на рынок шла, ирод!'],
'PHX.g.px2':['snd/say/PHX_g_px2.mp3',1320,'Скорую вызывайте!'],
'PHX.g.px3':['snd/say/PHX_g_px3.mp3',2040,'А ну поставь, бесстыжий!'],
'PHX.g.px4':['snd/say/PHX_g_px4.mp3',1872,'Я твоей маме позвоню!'],
'PHX.g.px5':['snd/say/PHX_g_px5.mp3',1656,'Чтоб тебя в суп!'],
'PHX.g.px6':['snd/say/PHX_g_px6.mp3',2088,'Ой, мои внучата!'],
'PHX.g.px7':['snd/say/PHX_g_px7.mp3',1464,'Ща полицию вызову!'],
'PHX.g.px8':['snd/say/PHX_g_px8.mp3',1464,'Отпусти авоську!'],
'PHX.g.px9':['snd/say/PHX_g_px9.mp3',1848,'Кошелёк мой, не трожь!'],
'PHX.gh.px0':['snd/say/PHX_gh_px0.mp3',1944,'Ой, мой платочек!'],
'PHX.gh.px1':['snd/say/PHX_gh_px1.mp3',1560,'Только что гладила!'],
'PHX.gh.px2':['snd/say/PHX_gh_px2.mp3',2736,'Вот ведь паразит крылатый!'],
'PHX.gh.px3':['snd/say/PHX_gh_px3.mp3',2016,'Я тебе семечек не дам!'],
'PHX.gh.px4':['snd/say/PHX_gh_px4.mp3',1536,'Все соседи видели!'],
'PHX.gh.px5':['snd/say/PHX_gh_px5.mp3',2016,'Позорище на седую голову!'],
'PHX.gh.px6':['snd/say/PHX_gh_px6.mp3',1944,'Теперь стирать полдня!'],
'PHX.gh.px7':['snd/say/PHX_gh_px7.mp3',1752,'Хоть бы сказал «извините»!'],
'PHX.m.px0':['snd/say/PHX_m_px0.mp3',1296,'Это розыгрыш, да?!'],
'PHX.m.px1':['snd/say/PHX_m_px1.mp3',2160,'Только не лицо!'],
'PHX.m.px2':['snd/say/PHX_m_px2.mp3',1272,'Я вообще мимо шёл!'],
'PHX.s.px0':['snd/say/PHX_s_px0.mp3',1510,'Я не готов к уроку!'],
'PHX.s.px1':['snd/say/PHX_s_px1.mp3',1650,'Училка идёт, прячемся!'],
'PHX.s.px10':['snd/say/PHX_s_px10.mp3',2470,'Я вообще из параллельного!'],
'PHX.s.px2':['snd/say/PHX_s_px2.mp3',970,'Можно в туалет?!'],
'PHX.s.px3':['snd/say/PHX_s_px3.mp3',1980,'Кто взял мою сменку?!'],
'PHX.s.px4':['snd/say/PHX_s_px4.mp3',1550,'Я это в чат выложу!'],
'PHX.s.px5':['snd/say/PHX_s_px5.mp3',1550,'Мы вообще не знакомы!'],
'PHX.s.px6':['snd/say/PHX_s_px6.mp3',2940,'Мне плохо, отпустите домой!'],
'PHX.s.px7':['snd/say/PHX_s_px7.mp3',4780,'У меня справка есть!'],
'PHX.s.px8':['snd/say/PHX_s_px8.mp3',730,'Ура, линейка срывается!'],
'PHX.s.px9':['snd/say/PHX_s_px9.mp3',1110,'Голубь, ты наш герой!'],
'PHX.sh.px0':['snd/say/PHX_sh_px0.mp3',1770,'Мой белый верх!'],
'PHX.sh.px1':['snd/say/PHX_sh_px1.mp3',1730,'Меня заставят стирать!'],
'PHX.sh.px2':['snd/say/PHX_sh_px2.mp3',1730,'Это не я, это голубь!'],
'PHX.sh.px3':['snd/say/PHX_sh_px3.mp3',1830,'Фу, мне на бант!'],
'PHX.sh.px4':['snd/say/PHX_sh_px4.mp3',1550,'Скажу, что собака съела!'],
'PHX.sh.px5':['snd/say/PHX_sh_px5.mp3',2060,'Теперь отменят линейку!'],
'PHX2.c.px0':['snd/say/PHX2_c_px0.mp3',1670,'Всем оставаться на местах!'],
'PHX2.c.px1':['snd/say/PHX2_c_px1.mp3',1640,'Проверка документов, граждане!'],
'PHX2.c.px10':['snd/say/PHX2_c_px10.mp3',1350,'Вызываем кинолога!'],
'PHX2.c.px11':['snd/say/PHX2_c_px11.mp3',1200,'Птица в розыске!'],
'PHX2.c.px12':['snd/say/PHX2_c_px12.mp3',1380,'Нужно оцепить двор!'],
'PHX2.c.px13':['snd/say/PHX2_c_px13.mp3',1910,'У нас приказ задержать голубя!'],
'PHX2.c.px14':['snd/say/PHX2_c_px14.mp3',2410,'Спокойно, мы профессионалы!'],
'PHX2.c.px15':['snd/say/PHX2_c_px15.mp3',1610,'Не создавайте паники!'],
'PHX2.c.px16':['snd/say/PHX2_c_px16.mp3',1630,'Зафиксировать нарушение!'],
'PHX2.c.px17':['snd/say/PHX2_c_px17.mp3',2090,'Просим не приближаться к птице!'],
'PHX2.c.px18':['snd/say/PHX2_c_px18.mp3',2210,'Ориентировка совпадает, это он!'],
'PHX2.c.px19':['snd/say/PHX2_c_px19.mp3',1460,'Ловим по инструкции!'],
'PHX2.c.px2':['snd/say/PHX2_c_px2.mp3',1820,'Поступил сигнал на голубя!'],
'PHX2.c.px20':['snd/say/PHX2_c_px20.mp3',1620,'Вызывайте группу захвата!'],
'PHX2.c.px21':['snd/say/PHX2_c_px21.mp3',1960,'Командир, объект в небе!'],
'PHX2.c.px22':['snd/say/PHX2_c_px22.mp3',1660,'Вижу цель, приступаю!'],
'PHX2.c.px23':['snd/say/PHX2_c_px23.mp3',1360,'Опергруппа на месте!'],
'PHX2.c.px24':['snd/say/PHX2_c_px24.mp3',1500,'Мы вас предупреждали!'],
'PHX2.c.px25':['snd/say/PHX2_c_px25.mp3',1780,'Закон превыше всего!'],
'PHX2.c.px3':['snd/say/PHX2_c_px3.mp3',1530,'Приступаем к задержанию!'],
'PHX2.c.px4':['snd/say/PHX2_c_px4.mp3',2290,'Работает полиция, не мешайте!'],
'PHX2.c.px5':['snd/say/PHX2_c_px5.mp3',2080,'Объект замечен, готовимся!'],
'PHX2.c.px6':['snd/say/PHX2_c_px6.mp3',2540,'Граждане, отойдите на безопасное расстояние!'],
'PHX2.c.px7':['snd/say/PHX2_c_px7.mp3',2210,'Требуем прекратить бомбардировку!'],
'PHX2.c.px8':['snd/say/PHX2_c_px8.mp3',2780,'Гражданин голубь, вы нарушаете порядок!'],
'PHX2.c.px9':['snd/say/PHX2_c_px9.mp3',1970,'Повторяю: это полиция!'],
'PHX2.ch.px0':['snd/say/PHX2_ch_px0.mp3',1440,'Огонь по готовности!'],
'PHX2.ch.px1':['snd/say/PHX2_ch_px1.mp3',1170,'Цель в прицеле!'],
'PHX2.ch.px10':['snd/say/PHX2_ch_px10.mp3',1680,'Работаем по крылатому!'],
'PHX2.ch.px11':['snd/say/PHX2_ch_px11.mp3',2890,'Стой, стрелять буду сеткой!'],
'PHX2.ch.px12':['snd/say/PHX2_ch_px12.mp3',1640,'Ага, промазал!'],
'PHX2.ch.px13':['snd/say/PHX2_ch_px13.mp3',1720,'Не уйдёшь от закона!'],
'PHX2.ch.px14':['snd/say/PHX2_ch_px14.mp3',1640,'Перезарядка, прикрывай!'],
'PHX2.ch.px15':['snd/say/PHX2_ch_px15.mp3',1580,'Берём его в клещи!'],
'PHX2.ch.px16':['snd/say/PHX2_ch_px16.mp3',2400,'Целься выше, он летит!'],
'PHX2.ch.px17':['snd/say/PHX2_ch_px17.mp3',2240,'Лови подарок от полиции!'],
'PHX2.ch.px18':['snd/say/PHX2_ch_px18.mp3',2070,'Ну давай, голубь, сдавайся!'],
'PHX2.ch.px19':['snd/say/PHX2_ch_px19.mp3',1400,'Тебе не скрыться!'],
'PHX2.ch.px2':['snd/say/PHX2_ch_px2.mp3',1210,'Сеть полетела!'],
'PHX2.ch.px20':['snd/say/PHX2_ch_px20.mp3',1100,'Есть касание!'],
'PHX2.ch.px3':['snd/say/PHX2_ch_px3.mp3',1260,'Лови, нарушитель!'],
'PHX2.ch.px4':['snd/say/PHX2_ch_px4.mp3',1530,'Приземляйся, голубь!'],
'PHX2.ch.px5':['snd/say/PHX2_ch_px5.mp3',1630,'Не двигайся, птица!'],
'PHX2.ch.px6':['snd/say/PHX2_ch_px6.mp3',1770,'Бросай все свои бомбы!'],
'PHX2.ch.px7':['snd/say/PHX2_ch_px7.mp3',2170,'Ещё раз, цель уходит!'],
'PHX2.ch.px8':['snd/say/PHX2_ch_px8.mp3',1120,'Держи сетку!'],
'PHX2.ch.px9':['snd/say/PHX2_ch_px9.mp3',1220,'Ложись, голубь!'],
'PHX2.f.ex0':['snd/say/PHX2_f_ex0.mp3',1260,'Кто разрешил?!'],
'PHX2.s.ex0':['snd/say/PHX2_s_ex0.mp3',2090,'Меня Тетерев толкнул!'],
'PHX2.s.ex1':['snd/say/PHX2_s_ex1.mp3',2270,'Землеройка всё видела!'],
'PHX2.s.ex2':['snd/say/PHX2_s_ex2.mp3',2420,'Меня Осёл толкнул!'],
'PHX2.s.px0':['snd/say/PHX2_s_px0.mp3',1810,'Это не я кидал мел!'],
'PHX2.s.px1':['snd/say/PHX2_s_px1.mp3',1030,'Можно я выйду?!'],
'PHX2.s.px10':['snd/say/PHX2_s_px10.mp3',1670,'Меня Осёл толкнул!'],
'PHX2.s.px11':['snd/say/PHX2_s_px11.mp3',2000,'Я не виноват, оно само!'],
'PHX2.s.px12':['snd/say/PHX2_s_px12.mp3',1700,'Лучше голубь, чем алгебра!'],
'PHX2.s.px13':['snd/say/PHX2_s_px13.mp3',1070,'А где мой портфель?!'],
'PHX2.s.px14':['snd/say/PHX2_s_px14.mp3',1980,'Давайте скажем, что так и было!'],
'PHX2.s.px15':['snd/say/PHX2_s_px15.mp3',1610,'Директор, это не мы!'],
'PHX2.s.px16':['snd/say/PHX2_s_px16.mp3',2530,'Я вам всё прощаю, только отпустите!'],
'PHX2.s.px17':['snd/say/PHX2_s_px17.mp3',1990,'Ура, сегодня без уроков!'],
'PHX2.s.px18':['snd/say/PHX2_s_px18.mp3',1950,'Всем стоять, я снимаю!'],
'PHX2.s.px19':['snd/say/PHX2_s_px19.mp3',1660,'Можно мне тоже полетать?!'],
'PHX2.s.px2':['snd/say/PHX2_s_px2.mp3',1710,'У нас сегодня сокращённый день?!'],
'PHX2.s.px20':['snd/say/PHX2_s_px20.mp3',1490,'А когда мороженое?!'],
'PHX2.s.px21':['snd/say/PHX2_s_px21.mp3',2010,'Только бы не заставили читать стих!'],
'PHX2.s.px22':['snd/say/PHX2_s_px22.mp3',1420,'Передайте записку Лейке!'],
'PHX2.s.px23':['snd/say/PHX2_s_px23.mp3',1750,'Вот это начало года!'],
'PHX2.s.px24':['snd/say/PHX2_s_px24.mp3',1790,'Жаль, что нельзя так каждый год!'],
'PHX2.s.px3':['snd/say/PHX2_s_px3.mp3',1330,'А контрольной не будет?!'],
'PHX2.s.px4':['snd/say/PHX2_s_px4.mp3',1780,'Я забыл дневник дома!'],
'PHX2.s.px5':['snd/say/PHX2_s_px5.mp3',1660,'Нас вообще кормить будут?!'],
'PHX2.s.px6':['snd/say/PHX2_s_px6.mp3',2830,'Ну вот, опять линейка затянулась!'],
'PHX2.s.px7':['snd/say/PHX2_s_px7.mp3',2100,'Хочу домой, играть!'],
'PHX2.s.px8':['snd/say/PHX2_s_px8.mp3',1790,'Давайте сбежим, пока не видят!'],
'PHX2.s.px9':['snd/say/PHX2_s_px9.mp3',2010,'Голубь, давай вместе в столовую!'],
'PHX2.sh.px0':['snd/say/PHX2_sh_px0.mp3',1710,'Фу, это на бант попало!'],
'PHX2.sh.px1':['snd/say/PHX2_sh_px1.mp3',1080,'Теперь не отстираю!'],
'PHX2.sh.px10':['snd/say/PHX2_sh_px10.mp3',2280,'Класс, теперь можно уйти!'],
'PHX2.sh.px11':['snd/say/PHX2_sh_px11.mp3',2170,'Голубь, ты предатель!'],
'PHX2.sh.px12':['snd/say/PHX2_sh_px12.mp3',2030,'Зато запомнится на всю жизнь!'],
'PHX2.sh.px13':['snd/say/PHX2_sh_px13.mp3',1940,'Я теперь самый заметный!'],
'PHX2.sh.px14':['snd/say/PHX2_sh_px14.mp3',1910,'Это что, награда?!'],
'PHX2.sh.px15':['snd/say/PHX2_sh_px15.mp3',1970,'Ну спасибо за внимание!'],
'PHX2.sh.px16':['snd/say/PHX2_sh_px16.mp3',1870,'Моя гордость пострадала!'],
'PHX2.sh.px17':['snd/say/PHX2_sh_px17.mp3',1490,'Пошёл оттираться!'],
'PHX2.sh.px18':['snd/say/PHX2_sh_px18.mp3',1500,'Хоть не на галстук!'],
'PHX2.sh.px19':['snd/say/PHX2_sh_px19.mp3',1570,'Моя школьная форма!'],
'PHX2.sh.px2':['snd/say/PHX2_sh_px2.mp3',1680,'Эй, это вообще-то форма!'],
'PHX2.sh.px20':['snd/say/PHX2_sh_px20.mp3',1570,'Это знак, пора домой!'],
'PHX2.sh.px3':['snd/say/PHX2_sh_px3.mp3',2010,'Меня теперь домой не пустят!'],
'PHX2.sh.px4':['snd/say/PHX2_sh_px4.mp3',1410,'Скажу, что сам упал!'],
'PHX2.sh.px5':['snd/say/PHX2_sh_px5.mp3',1770,'Это новая рубашка была!'],
'PHX2.sh.px6':['snd/say/PHX2_sh_px6.mp3',1410,'Меня все заметили!'],
'PHX2.sh.px7':['snd/say/PHX2_sh_px7.mp3',1880,'Мама точно устроит допрос!'],
'PHX2.sh.px8':['snd/say/PHX2_sh_px8.mp3',1100,'Я пойду умоюсь!'],
'PHX2.sh.px9':['snd/say/PHX2_sh_px9.mp3',1580,'Хорошо хоть не на дневник!'],
'PHX3.o.zo0':['snd/say/PHX3_o_zo0.mp3',2290,'Граждане, не толпимся!'],
'PHX3.o.zo1':['snd/say/PHX3_o_zo1.mp3',1860,'Проход закрыт, назад!'],
'PHX3.o.zo2':['snd/say/PHX3_o_zo2.mp3',1810,'Территория охраняется!'],
'PHX3.o.zo3':['snd/say/PHX3_o_zo3.mp3',2170,'Я на посту, всё под контролем!'],
'PHX3.o.zo4':['snd/say/PHX3_o_zo4.mp3',1360,'Пропуск покажите!'],
'PHX3.o.zo5':['snd/say/PHX3_o_zo5.mp3',1690,'Никого не пропускать!'],
'PHX3.o.zo6':['snd/say/PHX3_o_zo6.mp3',2770,'Голубь, это школа, не вокзал!'],
'PHX3.o.zo7':['snd/say/PHX3_o_zo7.mp3',1880,'Периметр под контролем!'],
'PHX3.o.zo8':['snd/say/PHX3_o_zo8.mp3',1770,'Стоять, нарушитель!'],
'PHX3.o.zo9':['snd/say/PHX3_o_zo9.mp3',2550,'Кто пустил птицу без пропуска?!'],
'PHX3.oh.zo0':['snd/say/PHX3_oh_zo0.mp3',1780,'Мой форменный китель!'],
'PHX3.oh.zo1':['snd/say/PHX3_oh_zo1.mp3',1610,'Это нападение на охрану!'],
'PHX3.oh.zo2':['snd/say/PHX3_oh_zo2.mp3',2480,'Оставаться на местах, я в порядке!'],
'PHX3.oh.zo3':['snd/say/PHX3_oh_zo3.mp3',2500,'Вызываю подкрепление из столовой!'],
'PHX3.oh.zo4':['snd/say/PHX3_oh_zo4.mp3',1770,'Это не по уставу!'],
'PHX3.oh.zo5':['snd/say/PHX3_oh_zo5.mp3',2000,'Срочно рапорт директору!'],
'PHX3.oh.zo6':['snd/say/PHX3_oh_zo6.mp3',1990,'Такого в инструкции нет!'],
'PHX3.z.zo0':['snd/say/PHX3_z_zo0.mp3',2260,'Дети, строимся парами!'],
'PHX3.z.zo1':['snd/say/PHX3_z_zo1.mp3',1710,'Не толкаемся, пожалуйста!'],
'PHX3.z.zo10':['snd/say/PHX3_z_zo10.mp3',1780,'Голубь, в журнал тебя!'],
'PHX3.z.zo11':['snd/say/PHX3_z_zo11.mp3',1900,'Не бегаем, не бегаем!'],
'PHX3.z.zo12':['snd/say/PHX3_z_zo12.mp3',2290,'Я завуч, меня слушать надо!'],
'PHX3.z.zo13':['snd/say/PHX3_z_zo13.mp3',2240,'Дети, только без паники!'],
'PHX3.z.zo14':['snd/say/PHX3_z_zo14.mp3',2350,'Опять нарушение дисциплины!'],
'PHX3.z.zo2':['snd/say/PHX3_z_zo2.mp3',1000,'Бантик поправь!'],
'PHX3.z.zo3':['snd/say/PHX3_z_zo3.mp3',1990,'Журнал у меня, всё запишу!'],
'PHX3.z.zo4':['snd/say/PHX3_z_zo4.mp3',1790,'Тихо, директор говорит!'],
'PHX3.z.zo5':['snd/say/PHX3_z_zo5.mp3',2150,'Родители, отойдите от линии!'],
'PHX3.z.zo6':['snd/say/PHX3_z_zo6.mp3',1520,'Первоклашки, за мной!'],
'PHX3.z.zo7':['snd/say/PHX3_z_zo7.mp3',1920,'Кто опять без сменки?!'],
'PHX3.z.zo8':['snd/say/PHX3_z_zo8.mp3',1610,'Где мой список классов?!'],
'PHX3.z.zo9':['snd/say/PHX3_z_zo9.mp3',1520,'Это не по расписанию!'],
'PHX3.zh.zo0':['snd/say/PHX3_zh_zo0.mp3',1650,'Мой любимый жакет!'],
'PHX3.zh.zo1':['snd/say/PHX3_zh_zo1.mp3',2360,'Это хулиганство, я запишу!'],
'PHX3.zh.zo2':['snd/say/PHX3_zh_zo2.mp3',1570,'Хорошо, что не на журнал!'],
'PHX3.zh.zo3':['snd/say/PHX3_zh_zo3.mp3',2120,'Вызовите уборщицу, срочно!'],
'PHX3.zh.zo4':['snd/say/PHX3_zh_zo4.mp3',1780,'Директор, вы это видели?!'],
'PHX3.zh.zo5':['snd/say/PHX3_zh_zo5.mp3',2340,'Придётся вызывать родителей птицы!'],
'PHX3.zh.zo6':['snd/say/PHX3_zh_zo6.mp3',2030,'Я только из химчистки!'],
'PHX3.zh.zo7':['snd/say/PHX3_zh_zo7.mp3',2580,'Какой кошмар, прямо на линейке!'],
'VOX.m2.0_0':['snd/say/VOX_m2_0_0.mp3',1110,'Это розыгрыш, да?!'],
'VOX.m2.0_1':['snd/say/VOX_m2_0_1.mp3',1210,'Только не лицо!'],
'VOX.m2.0_2':['snd/say/VOX_m2_0_2.mp3',1290,'Я вообще мимо шёл!'],
'VOX.m2.0_3':['snd/say/VOX_m2_0_3.mp3',1530,'Ты чё творишь, пернатый?!'],
'VOX.m2.0_4':['snd/say/VOX_m2_0_4.mp3',1430,'Э, поставь на место!'],
'VOX.m2.0_5':['snd/say/VOX_m2_0_5.mp3',1870,'Мне на созвон через пять минут!'],
'VOX.m2.0_6':['snd/say/VOX_m2_0_6.mp3',1780,'Да что за день такой!'],
'VOX.m2.1_0':['snd/say/VOX_m2_1_0.mp3',1830,'Я это в сторис выложу!'],
'VOX.m2.1_1':['snd/say/VOX_m2_1_1.mp3',680,'Лечу?! Почему я лечу?!'],
'VOX.m2.1_2':['snd/say/VOX_m2_1_2.mp3',1160,'Верните меня на землю!'],
'VOX.m2.1_3':['snd/say/VOX_m2_1_3.mp3',1610,'Мама!'],
'VOX.m2.1_4':['snd/say/VOX_m2_1_4.mp3',3180,'Я ж на работу опаздываю!'],
'VOX.m2.1_5':['snd/say/VOX_m2_1_5.mp3',1040,'Это что за дела?!'],
'VOX.m2.1_6':['snd/say/VOX_m2_1_6.mp3',1740,'Отпусти, пернатый!'],
'VOX.m2.2_0':['snd/say/VOX_m2_2_0.mp3',1300,'Да ладно!'],
'VOX.m2.2_1':['snd/say/VOX_m2_2_1.mp3',1810,'Это что, прямая трансляция?!'],
'VOX.m2.2_2':['snd/say/VOX_m2_2_2.mp3',1720,'Я телефон дома забыл!'],
'VOX.m2.2_3':['snd/say/VOX_m2_2_3.mp3',1740,'Птица, ты в своём уме?!'],
'VOX.m2.2_4':['snd/say/VOX_m2_2_4.mp3',1970,'Фу, да что ж такое!'],
'VOX.m2.2_5':['snd/say/VOX_m2_2_5.mp3',1340,'Рубашка новая!'],
'VOX.m2.2_6':['snd/say/VOX_m2_2_6.mp3',1190,'Я в суд подам!'],
'VOX.m2.3_0':['snd/say/VOX_m2_3_0.mp3',1920,'Опять голуби!'],
'VOX.m2.3_1':['snd/say/VOX_m2_3_1.mp3',1890,'Я только из химчистки!'],
'VOX.m2.3_2':['snd/say/VOX_m2_3_2.mp3',2170,'Это точно не к деньгам!'],
'VOX.m2.3_3':['snd/say/VOX_m2_3_3.mp3',1930,'Вот это попадание!'],
'VOX.m2.3_4':['snd/say/VOX_m2_3_4.mp3',1420,'Мой новый телефон!'],
'VOX.m2.3_5':['snd/say/VOX_m2_3_5.mp3',1550,'Да чтоб тебя!'],
'VOX.m2.3_6':['snd/say/VOX_m2_3_6.mp3',1570,'Где мои салфетки?!'],
'VOX.m3.0_0':['snd/say/VOX_m3_0_0.mp3',1310,'Это розыгрыш, да?!'],
'VOX.m3.0_1':['snd/say/VOX_m3_0_1.mp3',950,'Только не лицо!'],
'VOX.m3.0_2':['snd/say/VOX_m3_0_2.mp3',1460,'Я вообще мимо шёл!'],
'VOX.m3.0_3':['snd/say/VOX_m3_0_3.mp3',1570,'Ты чё творишь, пернатый?!'],
'VOX.m3.0_4':['snd/say/VOX_m3_0_4.mp3',1450,'Э, поставь на место!'],
'VOX.m3.0_5':['snd/say/VOX_m3_0_5.mp3',1820,'Мне на созвон через пять минут!'],
'VOX.m3.0_6':['snd/say/VOX_m3_0_6.mp3',1650,'Да что за день такой!'],
'VOX.m3.1_0':['snd/say/VOX_m3_1_0.mp3',1820,'Я это в сторис выложу!'],
'VOX.m3.1_1':['snd/say/VOX_m3_1_1.mp3',690,'Лечу?! Почему я лечу?!'],
'VOX.m3.1_2':['snd/say/VOX_m3_1_2.mp3',1300,'Верните меня на землю!'],
'VOX.m3.1_3':['snd/say/VOX_m3_1_3.mp3',1450,'Мама!'],
'VOX.m3.1_4':['snd/say/VOX_m3_1_4.mp3',1110,'Я ж на работу опаздываю!'],
'VOX.m3.1_5':['snd/say/VOX_m3_1_5.mp3',2030,'Это что за дела?!'],
'VOX.m3.1_6':['snd/say/VOX_m3_1_6.mp3',3640,'Отпусти, пернатый!'],
'VOX.m3.2_0':['snd/say/VOX_m3_2_0.mp3',1050,'Да ладно!'],
'VOX.m3.2_1':['snd/say/VOX_m3_2_1.mp3',1810,'Это что, прямая трансляция?!'],
'VOX.m3.2_2':['snd/say/VOX_m3_2_2.mp3',1840,'Я телефон дома забыл!'],
'VOX.m3.2_3':['snd/say/VOX_m3_2_3.mp3',1780,'Птица, ты в своём уме?!'],
'VOX.m3.2_4':['snd/say/VOX_m3_2_4.mp3',1680,'Фу, да что ж такое!'],
'VOX.m3.2_5':['snd/say/VOX_m3_2_5.mp3',1450,'Рубашка новая!'],
'VOX.m3.2_6':['snd/say/VOX_m3_2_6.mp3',1250,'Я в суд подам!'],
'VOX.m3.3_0':['snd/say/VOX_m3_3_0.mp3',1820,'Опять голуби!'],
'VOX.m3.3_1':['snd/say/VOX_m3_3_1.mp3',1830,'Я только из химчистки!'],
'VOX.m3.3_2':['snd/say/VOX_m3_3_2.mp3',1430,'Это точно не к деньгам!'],
'VOX.m3.3_3':['snd/say/VOX_m3_3_3.mp3',1960,'Вот это попадание!'],
'VOX.m3.3_4':['snd/say/VOX_m3_3_4.mp3',1540,'Мой новый телефон!'],
'VOX.m3.3_5':['snd/say/VOX_m3_3_5.mp3',1310,'Да чтоб тебя!'],
'VOX.m3.3_6':['snd/say/VOX_m3_3_6.mp3',1350,'Где мои салфетки?!']};
// кто что говорит: персонаж -> обычные и «попал помётом» реплики
const VOXC={
'c':{n:['PHX2.c.px0','PHX2.c.px1','PHX2.c.px2','PHX2.c.px3','PHX2.c.px4','PHX2.c.px5','PHX2.c.px6','PHX2.c.px7','PHX2.c.px8','PHX2.c.px9','PHX2.c.px10','PHX2.c.px11','PHX2.c.px12','PHX2.c.px13','PHX2.c.px14','PHX2.c.px15','PHX2.c.px16','PHX2.c.px17','PHX2.c.px18','PHX2.c.px19','PHX2.c.px20','PHX2.c.px21','PHX2.c.px22','PHX2.c.px23','PHX2.c.px24','PHX2.c.px25','PHX.c.px0','PHX.c.px1','PHX.c.px2','PHX.c.px3','PHX.c.px4','PHX.c.px5','PHX.c.px6','PHX.c.px7','PHX.c.px8'],h:['PHX2.ch.px0','PHX2.ch.px1','PHX2.ch.px2','PHX2.ch.px3','PHX2.ch.px4','PHX2.ch.px5','PHX2.ch.px6','PHX2.ch.px7','PHX2.ch.px8','PHX2.ch.px9','PHX2.ch.px10','PHX2.ch.px11','PHX2.ch.px12','PHX2.ch.px13','PHX2.ch.px14','PHX2.ch.px15','PHX2.ch.px16','PHX2.ch.px17','PHX2.ch.px18','PHX2.ch.px19','PHX2.ch.px20','PHX.ch.px0','PHX.ch.px1','PHX.ch.px2','PHX.ch.px3','PHX.ch.px4','PHX.ch.px5','PHX.ch.px6']},
'd':{n:['PHX.d.px0','PHX.d.px1','PHX.d.px2','PHX.d.px3','PHX.d.px4','PHX.d.px5','PHX.d.px6','PHX.d.px7'],h:['PHX.dh.px0','PHX.dh.px1','PHX.dh.px2','PHX.dh.px3','PHX.dh.px4','PHX.dh.px5','PHX.dh.px6']},
'f':{n:['PHX2.f.ex0','PHX.f.px0','PHX.f.px1','PHX.f.px2','PHX.f.px3','PHX.f.px4','PHX.f.px5','PHX.f.px6'],h:['PHX.fh.px0','PHX.fh.px1','PHX.fh.px2','PHX.fh.px3','PHX.fh.px4']},
'g':{n:['PHX.g.px0','PHX.g.px1','PHX.g.px2','PHX.g.px3','PHX.g.px4','PHX.g.px5','PHX.g.px6','PHX.g.px7','PHX.g.px8','PHX.g.px9','PH.g.ph0','PH.g.ph1','PH.g.ph10','PH.g.ph11','PH.g.ph12','PH.g.ph13','PH.g.ph2','PH.g.ph3','PH.g.ph4','PH.g.ph5','PH.g.ph6','PH.g.ph7','PH.g.ph8','PH.g.ph9'],h:['PHX.gh.px0','PHX.gh.px1','PHX.gh.px2','PHX.gh.px3','PHX.gh.px4','PHX.gh.px5','PHX.gh.px6','PHX.gh.px7','PH.gh.ph0','PH.gh.ph1','PH.gh.ph2','PH.gh.ph3','PH.gh.ph4','PH.gh.ph5','PH.gh.ph6','PH.gh.ph7']},
'm':{n:['VOX.m2.0_0','VOX.m2.0_1','VOX.m2.0_2','VOX.m2.0_3','VOX.m2.0_4','VOX.m2.0_5','VOX.m2.0_6','VOX.m2.1_0','VOX.m2.1_1','VOX.m2.1_2','VOX.m2.1_3','VOX.m2.1_4','VOX.m2.1_5','VOX.m2.1_6','VOX.m2.2_0','VOX.m2.2_1','VOX.m2.2_2','VOX.m2.2_3','VOX.m3.0_0','VOX.m3.0_1','VOX.m3.0_2','VOX.m3.0_3','VOX.m3.0_4','VOX.m3.0_5','VOX.m3.0_6','VOX.m3.1_0','VOX.m3.1_1','VOX.m3.1_2','VOX.m3.1_3','VOX.m3.1_4','VOX.m3.1_5','VOX.m3.1_6','VOX.m3.2_0','VOX.m3.2_1','VOX.m3.2_2','VOX.m3.2_3','PHX.m.px0','PHX.m.px1','PHX.m.px2','PH.m.ph0','PH.m.ph1','PH.m.ph10','PH.m.ph11','PH.m.ph12','PH.m.ph13','PH.m.ph14','PH.m.ph2','PH.m.ph3','PH.m.ph4','PH.m.ph5','PH.m.ph6','PH.m.ph7','PH.m.ph8','PH.m.ph9'],h:['VOX.m2.2_4','VOX.m2.2_5','VOX.m2.2_6','VOX.m2.3_0','VOX.m2.3_1','VOX.m2.3_2','VOX.m2.3_3','VOX.m2.3_4','VOX.m2.3_5','VOX.m2.3_6','VOX.m3.2_4','VOX.m3.2_5','VOX.m3.2_6','VOX.m3.3_0','VOX.m3.3_1','VOX.m3.3_2','VOX.m3.3_3','VOX.m3.3_4','VOX.m3.3_5','VOX.m3.3_6','PH.mh.ph0','PH.mh.ph1','PH.mh.ph2','PH.mh.ph3','PH.mh.ph4','PH.mh.ph5','PH.mh.ph6','PH.mh.ph7','PH.mh.ph8','PH.mh.ph9']},
'o':{n:['PHX3.o.zo0','PHX3.o.zo1','PHX3.o.zo2','PHX3.o.zo3','PHX3.o.zo4','PHX3.o.zo5','PHX3.o.zo6','PHX3.o.zo7','PHX3.o.zo8','PHX3.o.zo9'],h:['PHX3.oh.zo0','PHX3.oh.zo1','PHX3.oh.zo2','PHX3.oh.zo3','PHX3.oh.zo4','PHX3.oh.zo5','PHX3.oh.zo6']},
's':{n:['PHX2.s.ex0','PHX2.s.ex1','PHX2.s.ex2','PHX2.s.px0','PHX2.s.px1','PHX2.s.px2','PHX2.s.px3','PHX2.s.px4','PHX2.s.px5','PHX2.s.px6','PHX2.s.px7','PHX2.s.px8','PHX2.s.px9','PHX2.s.px10','PHX2.s.px11','PHX2.s.px12','PHX2.s.px13','PHX2.s.px14','PHX2.s.px15','PHX2.s.px16','PHX2.s.px17','PHX2.s.px18','PHX2.s.px19','PHX2.s.px20','PHX2.s.px21','PHX2.s.px22','PHX2.s.px23','PHX2.s.px24','PHX.s.px0','PHX.s.px1','PHX.s.px2','PHX.s.px3','PHX.s.px4','PHX.s.px5','PHX.s.px6','PHX.s.px7','PHX.s.px8','PHX.s.px9','PHX.s.px10'],h:['PHX2.sh.px0','PHX2.sh.px1','PHX2.sh.px2','PHX2.sh.px3','PHX2.sh.px4','PHX2.sh.px5','PHX2.sh.px6','PHX2.sh.px7','PHX2.sh.px8','PHX2.sh.px9','PHX2.sh.px10','PHX2.sh.px11','PHX2.sh.px12','PHX2.sh.px13','PHX2.sh.px14','PHX2.sh.px15','PHX2.sh.px16','PHX2.sh.px17','PHX2.sh.px18','PHX2.sh.px19','PHX2.sh.px20','PHX.sh.px0','PHX.sh.px1','PHX.sh.px2','PHX.sh.px3','PHX.sh.px4','PHX.sh.px5']},
'z':{n:['PHX3.z.zo0','PHX3.z.zo1','PHX3.z.zo2','PHX3.z.zo3','PHX3.z.zo4','PHX3.z.zo5','PHX3.z.zo6','PHX3.z.zo7','PHX3.z.zo8','PHX3.z.zo9','PHX3.z.zo10','PHX3.z.zo11','PHX3.z.zo12','PHX3.z.zo13','PHX3.z.zo14'],h:['PHX3.zh.zo0','PHX3.zh.zo1','PHX3.zh.zo2','PHX3.zh.zo3','PHX3.zh.zo4','PHX3.zh.zo5','PHX3.zh.zo6','PHX3.zh.zo7']}};
// голоса персонажей по тембрам (у прохожих их несколько, чтобы толпа звучала по-разному)
const VOXP={
'c':{'sc':{n:['PHX2.c.px0','PHX2.c.px1','PHX2.c.px2','PHX2.c.px3','PHX2.c.px4','PHX2.c.px5','PHX2.c.px6','PHX2.c.px7','PHX2.c.px8','PHX2.c.px9','PHX2.c.px10','PHX2.c.px11','PHX2.c.px12','PHX2.c.px13','PHX2.c.px14','PHX2.c.px15','PHX2.c.px16','PHX2.c.px17','PHX2.c.px18','PHX2.c.px19','PHX2.c.px20','PHX2.c.px21','PHX2.c.px22','PHX2.c.px23','PHX2.c.px24','PHX2.c.px25','PHX.c.px0','PHX.c.px1','PHX.c.px2','PHX.c.px3','PHX.c.px4','PHX.c.px5','PHX.c.px6','PHX.c.px7','PHX.c.px8'],h:['PHX2.ch.px0','PHX2.ch.px1','PHX2.ch.px2','PHX2.ch.px3','PHX2.ch.px4','PHX2.ch.px5','PHX2.ch.px6','PHX2.ch.px7','PHX2.ch.px8','PHX2.ch.px9','PHX2.ch.px10','PHX2.ch.px11','PHX2.ch.px12','PHX2.ch.px13','PHX2.ch.px14','PHX2.ch.px15','PHX2.ch.px16','PHX2.ch.px17','PHX2.ch.px18','PHX2.ch.px19','PHX2.ch.px20','PHX.ch.px0','PHX.ch.px1','PHX.ch.px2','PHX.ch.px3','PHX.ch.px4','PHX.ch.px5','PHX.ch.px6']}},
'd':{'sd':{n:['PHX.d.px0','PHX.d.px1','PHX.d.px2','PHX.d.px3','PHX.d.px4','PHX.d.px5','PHX.d.px6','PHX.d.px7'],h:['PHX.dh.px0','PHX.dh.px1','PHX.dh.px2','PHX.dh.px3','PHX.dh.px4','PHX.dh.px5','PHX.dh.px6']}},
'f':{'sf':{n:['PHX2.f.ex0','PHX.f.px0','PHX.f.px1','PHX.f.px2','PHX.f.px3','PHX.f.px4','PHX.f.px5','PHX.f.px6'],h:['PHX.fh.px0','PHX.fh.px1','PHX.fh.px2','PHX.fh.px3','PHX.fh.px4']}},
'g':{'sg':{n:['PHX.g.px0','PHX.g.px1','PHX.g.px2','PHX.g.px3','PHX.g.px4','PHX.g.px5','PHX.g.px6','PHX.g.px7','PHX.g.px8','PHX.g.px9','PH.g.ph0','PH.g.ph1','PH.g.ph10','PH.g.ph11','PH.g.ph12','PH.g.ph13','PH.g.ph2','PH.g.ph3','PH.g.ph4','PH.g.ph5','PH.g.ph6','PH.g.ph7','PH.g.ph8','PH.g.ph9'],h:['PHX.gh.px0','PHX.gh.px1','PHX.gh.px2','PHX.gh.px3','PHX.gh.px4','PHX.gh.px5','PHX.gh.px6','PHX.gh.px7','PH.gh.ph0','PH.gh.ph1','PH.gh.ph2','PH.gh.ph3','PH.gh.ph4','PH.gh.ph5','PH.gh.ph6','PH.gh.ph7']}},
'm':{'m':{n:['PHX.m.px0','PHX.m.px1','PHX.m.px2','PH.m.ph0','PH.m.ph1','PH.m.ph10','PH.m.ph11','PH.m.ph12','PH.m.ph13','PH.m.ph14','PH.m.ph2','PH.m.ph3','PH.m.ph4','PH.m.ph5','PH.m.ph6','PH.m.ph7','PH.m.ph8','PH.m.ph9'],h:['PH.mh.ph0','PH.mh.ph1','PH.mh.ph2','PH.mh.ph3','PH.mh.ph4','PH.mh.ph5','PH.mh.ph6','PH.mh.ph7','PH.mh.ph8','PH.mh.ph9']},'m2':{n:['VOX.m2.0_0','VOX.m2.0_1','VOX.m2.0_2','VOX.m2.0_3','VOX.m2.0_4','VOX.m2.0_5','VOX.m2.0_6','VOX.m2.1_0','VOX.m2.1_1','VOX.m2.1_2','VOX.m2.1_3','VOX.m2.1_4','VOX.m2.1_5','VOX.m2.1_6','VOX.m2.2_0','VOX.m2.2_1','VOX.m2.2_2','VOX.m2.2_3'],h:['VOX.m2.2_4','VOX.m2.2_5','VOX.m2.2_6','VOX.m2.3_0','VOX.m2.3_1','VOX.m2.3_2','VOX.m2.3_3','VOX.m2.3_4','VOX.m2.3_5','VOX.m2.3_6']},'m3':{n:['VOX.m3.0_0','VOX.m3.0_1','VOX.m3.0_2','VOX.m3.0_3','VOX.m3.0_4','VOX.m3.0_5','VOX.m3.0_6','VOX.m3.1_0','VOX.m3.1_1','VOX.m3.1_2','VOX.m3.1_3','VOX.m3.1_4','VOX.m3.1_5','VOX.m3.1_6','VOX.m3.2_0','VOX.m3.2_1','VOX.m3.2_2','VOX.m3.2_3'],h:['VOX.m3.2_4','VOX.m3.2_5','VOX.m3.2_6','VOX.m3.3_0','VOX.m3.3_1','VOX.m3.3_2','VOX.m3.3_3','VOX.m3.3_4','VOX.m3.3_5','VOX.m3.3_6']}},
'o':{'so':{n:['PHX3.o.zo0','PHX3.o.zo1','PHX3.o.zo2','PHX3.o.zo3','PHX3.o.zo4','PHX3.o.zo5','PHX3.o.zo6','PHX3.o.zo7','PHX3.o.zo8','PHX3.o.zo9'],h:['PHX3.oh.zo0','PHX3.oh.zo1','PHX3.oh.zo2','PHX3.oh.zo3','PHX3.oh.zo4','PHX3.oh.zo5','PHX3.oh.zo6']}},
's':{'ss':{n:['PHX2.s.ex0','PHX2.s.ex1','PHX2.s.ex2','PHX2.s.px0','PHX2.s.px1','PHX2.s.px2','PHX2.s.px3','PHX2.s.px4','PHX2.s.px5','PHX2.s.px6','PHX2.s.px7','PHX2.s.px8','PHX2.s.px9','PHX2.s.px10','PHX2.s.px11','PHX2.s.px12','PHX2.s.px13','PHX2.s.px14','PHX2.s.px15','PHX2.s.px16','PHX2.s.px17','PHX2.s.px18','PHX2.s.px19','PHX2.s.px20','PHX2.s.px21','PHX2.s.px22','PHX2.s.px23','PHX2.s.px24','PHX.s.px0','PHX.s.px1','PHX.s.px2','PHX.s.px3','PHX.s.px4','PHX.s.px5','PHX.s.px6','PHX.s.px7','PHX.s.px8','PHX.s.px9','PHX.s.px10'],h:['PHX2.sh.px0','PHX2.sh.px1','PHX2.sh.px2','PHX2.sh.px3','PHX2.sh.px4','PHX2.sh.px5','PHX2.sh.px6','PHX2.sh.px7','PHX2.sh.px8','PHX2.sh.px9','PHX2.sh.px10','PHX2.sh.px11','PHX2.sh.px12','PHX2.sh.px13','PHX2.sh.px14','PHX2.sh.px15','PHX2.sh.px16','PHX2.sh.px17','PHX2.sh.px18','PHX2.sh.px19','PHX2.sh.px20','PHX.sh.px0','PHX.sh.px1','PHX.sh.px2','PHX.sh.px3','PHX.sh.px4','PHX.sh.px5']}},
'z':{'sz':{n:['PHX3.z.zo0','PHX3.z.zo1','PHX3.z.zo2','PHX3.z.zo3','PHX3.z.zo4','PHX3.z.zo5','PHX3.z.zo6','PHX3.z.zo7','PHX3.z.zo8','PHX3.z.zo9','PHX3.z.zo10','PHX3.z.zo11','PHX3.z.zo12','PHX3.z.zo13','PHX3.z.zo14'],h:['PHX3.zh.zo0','PHX3.zh.zo1','PHX3.zh.zo2','PHX3.zh.zo3','PHX3.zh.zo4','PHX3.zh.zo5','PHX3.zh.zo6','PHX3.zh.zo7']}}};

// первый жест пользователя — разрешение браузера на звук + предзагрузка клипов
try{const kick=()=>{voxInit();document.removeEventListener('pointerdown',kick);document.removeEventListener('keydown',kick)};
 document.addEventListener('pointerdown',kick);document.addEventListener('keydown',kick)}catch(e){}

// ---------- three ----------
// если WebGL нет — показываем понятное сообщение, а не пустой экран
if(typeof THREE==='undefined'){try{const f=document.getElementById('fatalmsg');if(f){f.textContent='Не загрузилась three.js — проверьте файл three.min.js рядом с игрой и интернет';document.getElementById('fatal').style.display='block'}}catch(e){}throw new Error('THREE не загружен')}
let renderer=null;try{renderer=new THREE.WebGLRenderer({antialias:!isTouch,powerPreference:'high-performance',stencil:false,alpha:false});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=!isTouch;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;document.body.prepend(renderer.domElement);
}catch(e){try{const f=document.getElementById('fatalmsg');if(f){f.textContent='Браузер не дал создать WebGL-контекст (устаревший браузер, отключено аппаратное ускорение или блокировщик). Попробуйте Chrome/Edge, включите аппаратное ускорение или обновите драйверы видеокарты.';document.getElementById('fatal').style.display='block'}}catch(x){}throw e}
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,500);
const hemi=new THREE.HemisphereLight(0xffffff,0x667766,.95);scene.add(hemi);const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(40,90,30);sun.castShadow=!isTouch;sun.shadow.mapSize.set(isTouch?512:1024,isTouch?512:1024);Object.assign(sun.shadow.camera,{left:-55,right:55,top:55,bottom:-55,far:220});scene.add(sun);
let PRmax=isTouch?1.5:2,GQ='a',VIB=true;try{GQ=localStorage.pg_gq||'a';VIB=localStorage.pg_vib!=='0'}catch(e){}
function applyGQ(){const low=GQ==='l'||(GQ==='a'&&isTouch);renderer.shadowMap.enabled=!low;sun.castShadow=!low;renderer.shadowMap.needsUpdate=true;PRmax=GQ==='h'?2:(low?1:1.5)}
const vib=ms=>{try{VIB&&navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
// переключатель озвучки в меню
try{const vb=$('bVox');if(vb){try{voxOn=localStorage.pg_vox!=='0'}catch(e){}
 const up=()=>{vb.textContent=voxOn?'🗣 Голос: вкл':'🗣 Голос: выкл';vb.classList.toggle('on',voxOn)};
 up();vb.onclick=()=>{voxOn=!voxOn;try{localStorage.pg_vox=voxOn?1:0}catch(e){}if(!voxOn)voxStop();else vox('start');up()}}}catch(e){}
$('gq').value=GQ;$('gq').onchange=()=>{GQ=$('gq').value;try{localStorage.pg_gq=GQ}catch(e){}};$('bVib').classList.toggle('on',VIB);$('bVib').textContent=VIB?'📳 Вибро: вкл':'📳 Вибро: выкл';$('bVib').onclick=()=>{VIB=!VIB;try{localStorage.pg_vib=VIB?1:0}catch(e){}$('bVib').classList.toggle('on',VIB);$('bVib').textContent=VIB?'📳 Вибро: вкл':'📳 Вибро: выкл';vib(40)};
const TUT=[['🐦 Полёт',isTouch?'Левый джойстик задаёт направление, кнопки ВВЕРХ и ВНИЗ меняют высоту. Не врезайся в здания и не теряй скорость: на малой скорости голубь сваливается!':'W/A/S/D или стрелки — направление, Пробел — вверх, Shift — вниз. Не врезайся в здания и не теряй скорость: на малой скорости голубь сваливается!'],
['💩 Бомбёжка','Красный круг на земле показывает, куда упадёт помёт. '+(isTouch?'Жми СБРОС':'Жми F или ПКМ')+' и попадай в людей: +50 очков за каждого. Попадание в машину: +300.'],
['🦅 Подъём человека','Подлети к человеку ближе чем на 7 метров и '+(isTouch?'нажми СХВАТИТЬ':'нажми E или ЛКМ')+'. Чем выше поднимешь, тем больше очков. Повторное нажатие отпускает. Подъём тратит силу, следи за шкалой.'],
['⭐ Розыск','Чем больше очков, тем больше звёзд. С трёх звёзд людей на земле могут поймать тебя — не садись рядом с ними. С пяти звёзд приезжает полиция с сетями.'],
['🍔 Бонусы и бегуны','Еда на земле даёт патроны и турбо. Бирюзовые бегуны убегают от голубя, зато дают x2 очков. Стрелка вверху экрана показывает ближайшего человека.'],
['🔫 Охота 1 на 1','Один игрок — голубь, другой — охотник с ружьём. Охотник ходит по земле: прицел сам подтягивается к голубю, если тот перед ним (ЛКМ / E — выстрел, Shift — бег). Голубь бомбит помётом (F / ПКМ): 4 попадания — охотник зашкварен. Побеждает тот, кто первым набрал 3 победы, либо у кого больше за 150 секунд.'],
['🔥 Комбо',isTouch?'Попадай по людям подряд — множитель растёт: 3 попадания = x2, 6 = x3, 10 = x4. Промах или 6 секунд без попаданий сбрасывают серию.':'Попадай по людям подряд — множитель растёт: 3 попадания = x2, 6 = x3, 10 = x4. Промах или 6 секунд без попаданий сбрасывают серию.'],
['🎯 Особые цели',isTouch?'На карте есть кормушка (x4), свадебный стол (x3), толстый кот (x2, мяукает), лужа (x2) и люк (x2). Попадёшь — много очков, потом цель «остывает» и гаснет.':'На карте есть кормушка (x4), свадебный стол (x3), толстый кот (x2, мяукает), лужа (x2) и люк (x2). Попадёшь — много очков, потом цель «остывает» и гаснет.'],
['⭐ Очки и скины',isTouch?'За каждый раунд и за задания дня дают очки ⭐. В меню «Магазин скинов» на них покупаются скины — всего 11 штук. Часть скинов (Пират, Космонавт, Золотой король) требует ещё и выполненных заданий.':'За каждый раунд и за задания дня дают очки ⭐. В меню «Магазин скинов» на них покупаются скины — всего 11 штук. Часть скинов (Пират, Космонавт, Золотой король) требует ещё и выполненных заданий.'],
['👥 Игра с друзьями',isTouch?'В комнате до 4 игроков. Способ связи «Связь» переключается: сервер PeerJS по ID комнаты или прямой обмен кодами без сервера.':'В комнате до 4 игроков. Способ связи «Связь» переключается: сервер PeerJS по ID комнаты или прямой обмен кодами без сервера.']];
let tI=0;const tutDone=()=>{$('tut').style.display='none';try{localStorage.pg_tut=1;localStorage.pg_tip=1}catch(e){}};
function tutShow(){const t=TUT[tI];$('tt').textContent=t[0];$('tp').textContent=t[1];$('tk').textContent=(tI+1)+' / '+TUT.length;$('tn').textContent=tI<TUT.length-1?'Дальше':'Понятно!';$('tut').style.display='flex'}
function startTut(){tI=0;tutShow()}
$('tn').onclick=()=>{if(tI<TUT.length-1){tI++;tutShow()}else tutDone()};$('ts').onclick=tutDone;$('bTut').onclick=startTut;
$('bLogin').addEventListener('click',()=>{try{if($('login').style.display==='none'&&!localStorage.pg_tut)startTut()}catch(e){}});
let LH=false;try{LH=localStorage.pg_lh==='1'}catch(e){}
const setLH=()=>{document.body.classList.toggle('lh',LH);$('bLH').classList.toggle('on',LH);$('bLH').textContent=LH?'🖐 Левша: вкл':'🖐 Левша: выкл'};setLH();$('bLH').onclick=()=>{LH=!LH;try{localStorage.pg_lh=LH?1:0}catch(e){}setLH()};
function fit(force){const vv=window.visualViewport,w=Math.round(Math.max(1,innerWidth||(vv&&vv.width)||1)),h=Math.round(Math.max(1,innerHeight||(vv&&vv.height)||1)),a=w/h;if(!force&&w===_fw&&h===_fh)return;_fw=w;_fh=h;
renderer.setPixelRatio(Math.min(devicePixelRatio||1,PRmax,PRcur));renderer.setSize(w,h);
const r=Math.PI/180,hf=Math.min(105*r,Math.max(85*r,2*Math.atan(Math.tan(35*r)*a)));cam.fov=2*Math.atan(Math.tan(hf/2)/a)/r;cam.aspect=a;cam.updateProjectionMatrix()}
let _fw=0,_fh=0,PRcur=2;fit();let _ft;const fitLater=()=>{fit();clearTimeout(_ft);_ft=setTimeout(fit,250);setTimeout(fit,600)};
addEventListener('resize',fitLater);addEventListener('orientationchange',fitLater);document.addEventListener('fullscreenchange',fitLater);document.addEventListener('webkitfullscreenchange',fitLater);if(window.visualViewport)visualViewport.addEventListener('resize',fitLater);
let world,col=[],cars=[],mode='yard',LV=0,CAMPAIGN=0,cgCarMk=null;
// ---- кэш геометрий/материалов: одинаковые блоки больше не плодят тысячи объектов ----
const _bg={},_cyg={};
let SB=null,SB_LOCK=false;const q3=v=>Math.round(v*1000)/1000;
const SB_ADD=(geo,c,x,y,z,rx,ry,rz)=>{if(!SB)return null;SB.push({geo,c,x:q3(x||0),y:q3(y||0),z:q3(z||0),rx:rx||0,ry:ry||0,rz:rz||0});return null};
// «заглушка» вместо меша: код может дописать rotation/scale/visible, геометрия уйдёт в общий меш
const SB_STUB={rotation:{x:0,y:0,z:0,set(a,b,c){this.x=a;this.y=b;this.z=c}},scale:{x:1,y:1,z:1,set(){}},position:{x:0,y:0,z:0,set(){}},visible:true,castShadow:true,receiveShadow:true,material:{}};
const SB_BOX=(w,h,d,c,x,y,z)=>{if(!SB)return null;const q={geo:bg(w,h,d),c,x:q3(x),y:q3(y),z:q3(z),rx:0,ry:0,rz:0,stub:SB_STUB};SB.push(q);return SB_STUB};
const mat=c=>_mc[c]||(_mc[c]=new THREE.MeshLambertMaterial({color:c}));
const bg=(w,h,d)=>{const k=w+'|'+h+'|'+d;return _bg[k]||(_bg[k]=new THREE.BoxGeometry(w,h,d))};
const cylG=(r,h)=>{const k=r+'|'+h;return _cyg[k]||(_cyg[k]=new THREE.CylinderGeometry(r,r,h,14))};
function box(w,h,d,c,x,y,z,p=world){
if(p&&p.__vn)return vpush(p,bg(w,h,d),c,x,y,z,1,1,1);
if(SB&&p===world&&!SB_LOCK)return SB_BOX(w,h,d,c,x,y,z);
const m=new THREE.Mesh(bg(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function winTex(c,rx,ry){const k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d');g.fillStyle=c;g.fillRect(0,0,64,64);g.fillStyle='#8bd';g.fillRect(10,10,20,24);g.fillRect(38,10,16,24);g.fillStyle='#0003';g.fillRect(0,58,64,6);const t=new THREE.CanvasTexture(k);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t}
function block(w,h,d,x,z,c,y0=0){
 col.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,t:y0+h});
 if(SB){const k=c+'|'+w+'|'+h+'|'+d;let T=BLK[k];
  if(!T){const wv=winTex(c,w/8,h/8);wv.repeat.set(1,1);// repeat уже «запечён» в UV ниже
   T=BLK[k]={tex:wv,geo:upgradeUV(new THREE.BoxGeometry(w,h,d),w/8,h/8)}}
  SB_TEX.push({geo:T.geo,x,y:y0+h/2,z,tex:T.tex});return null}
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({map:winTex(c,w/8,h/8)}));m.position.set(x,y0+h/2,z);m.castShadow=true;world.add(m);return m}
const BLK={},SB_TEX=[];
// стены зданий: окна рисуются текстурой с repeat -> переводим repeat в UV, чтобы здание стало частью общего меша
function upgradeUV(geo,rx,ry){const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*rx,uv.getY(i)*ry);uv.needsUpdate=true;return geo}
function sbFlushTex(){if(!SB_TEX.length)return;const byTex=new Map();
for(const q of SB_TEX){let a=byTex.get(q.tex);if(!a)byTex.set(q.tex,a=[]);a.push(q)}
for(const [tex,list] of byTex.entries()){let total=0;const parts=list.map(q=>{const I=q.geo.index,n=I?I.count:q.geo.attributes.position.count;total+=n;return{q,n}});
 const pos=new Float32Array(total*3),nor=new Float32Array(total*3),uv=new Float32Array(total*2),idx=new Uint32Array(total);let o=0;
 for(const {q,n} of parts){const g=q.geo,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index;
  for(let v=0;v<n;v++){const vi=I?I.getX(v):v;
   pos[(o+v)*3]=P.getX(vi)+q.x;pos[(o+v)*3+1]=P.getY(vi)+q.y;pos[(o+v)*3+2]=P.getZ(vi)+q.z;
   nor[(o+v)*3]=N.getX(vi);nor[(o+v)*3+1]=N.getY(vi);nor[(o+v)*3+2]=N.getZ(vi);
   uv[(o+v)*2]=U?U.getX(vi):0;uv[(o+v)*2+1]=U?U.getY(vi):0;idx[o+v]=o+v}
  o+=n}
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));
 geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));
 geo.setIndex(new THREE.BufferAttribute(idx,1));geo.computeBoundingSphere();
 const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex}));m.castShadow=m.receiveShadow=true;world.add(m)}
SB_TEX.length=0}
function cyl(r,h,c,x,y,z,p=world){if(p&&p.__vn)return vpush(p,cylG(r,h),c,x,y,z);if(SB&&p===world&&!SB_LOCK)return SB_ADD(cylG(r,h),c,x,y,z);const m=new THREE.Mesh(cylG(r,h),mat(c));m.position.set(x,y,z);p.add(m);return m}
// ---- статичная геометрия мира: сливаем однотипные объекты в один меш на цвет ----
// (было ~1000 отдельных draw call на мир — это главный тормоз на телефонах)
function sbFlush(){if(!SB||!SB.length)return;
const list=SB,ByG=new Map();
for(const q of list){const g=q.geo;let a=ByG.get(g);if(!a)ByG.set(g,a=[]);a.push(q)}
let total=0;for(const [g,a] of ByG.entries()){const I=g.index;a.total=I?I.count:g.attributes.position.count;a.total*=a.length;total+=a.total}
const pos=new Float32Array(total*3),nor=new Float32Array(total*3),uv=new Float32Array(total*2),col=new Float32Array(total*3),idx=new Uint32Array(total);
const M=new THREE.Matrix4(),E=new THREE.Euler(),V=new THREE.Vector3(),C=new THREE.Color();let o=0;
const N3=new THREE.Matrix3(),NV=new THREE.Vector3();
for(const [g,a] of ByG.entries()){const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index,n=I?I.count:P.count;
 for(const q of a){const rot=(q.rx||q.ry||q.rz);M.makeRotationFromEuler(E.set(q.rx||0,q.ry||0,q.rz||0));M.setPosition(q.x,q.y,q.z);
  if(rot)N3.getNormalMatrix(M);C.setHex(q.c);
  for(let v=0;v<n;v++){const vi=I?I.getX(v):v;
   // ВАЖНО: поворот детали (например, колёс машин) раньше терялся при слиянии — теперь применяем матрицу
   NV.set(P.getX(vi),P.getY(vi),P.getZ(vi));if(rot)NV.applyMatrix4(M);else NV.set(P.getX(vi)+q.x,P.getY(vi)+q.y,P.getZ(vi)+q.z);
   pos[(o+v)*3]=NV.x;pos[(o+v)*3+1]=NV.y;pos[(o+v)*3+2]=NV.z;
   NV.set(N.getX(vi),N.getY(vi),N.getZ(vi));if(rot)NV.applyMatrix3(N3).normalize();
   nor[(o+v)*3]=NV.x;nor[(o+v)*3+1]=NV.y;nor[(o+v)*3+2]=NV.z;
   if(U){uv[(o+v)*2]=U.getX(vi);uv[(o+v)*2+1]=U.getY(vi)}
   col[(o+v)*3]=C.r;col[(o+v)*3+1]=C.g;col[(o+v)*3+2]=C.b;idx[o+v]=o+v}
  o+=n}}
const geo=new THREE.BufferGeometry();
geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));
geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));
geo.setAttribute('color',new THREE.BufferAttribute(col,3));
geo.setIndex(new THREE.BufferAttribute(idx,1));geo.computeBoundingSphere();
// весь статичный мир — ОДИН draw call (вершинные цвета вместо отдельных материалов)
const m=new THREE.Mesh(geo,VC_MAT);m.castShadow=m.receiveShadow=true;world.add(m);
SB=null}
// детали машины: в SB-режиме у всех машин одинаковый упрощённый набор (сливается в 1-2 меша),
// у «живой» машины с сигнализацией — полный набор мешей
function carParts(col,r){const g=[],add=(geo,c,x,y,z,rx)=>g.push({geo,c:c==='body'?col:c,x:x||0,y:y||0,z:z||0,rx:rx||0});
 add(bg(4.4,.65,2),'body',0,.78,0);add(bg(2.4,.7,1.84),'body',-.3,1.48,0);add(bg(2.44,.46,1.86),0x8fc4e0,-.3,1.52,0);
 add(bg(4.5,.12,2.05),0x222222,0,.46,0);
 for(const sx of[-1.46,.86])for(const sz of[-.9,.9])add(bg(.1,.62,.1),'body',sx,1.5,sz);
 for(const sx of[-1.4,1.4])for(const sz of[-.92,.92]){add(cylG(.42,.3),0x111111,sx,.42,sz,Math.PI/2);add(cylG(.22,.32),0xbbbbbb,sx,.42,sz,Math.PI/2)}
 for(const s of[-.65,.65]){add(bg(.08,.24,.42),0xfff2b0,2.21,.85,s);add(bg(.08,.22,.4),0xcc1111,-2.21,.85,s)}
 add(bg(.1,.2,.8),0xdddddd,2.22,.5,0);add(bg(.04,.18,.5),0xeeeeee,-2.21,.62,0);
// поворот вдоль дороги делаем группой (g.rotation.y), поэтому детали оставляем как есть:
// раньше здесь обнулялся наклон колёс, и они становились вертикальными «монетами»
 return g}
// машина: либо вливается в статичный мир, либо один-два меша, которые можно двигать
function car(x,z,c,r){const g=new THREE.Group(),L=carParts(c,r);
// БАГ: раньше припаркованные машины вливались в общий меш мира, из-за чего их нельзя было
// подсветить сигнализацией. Теперь у каждой машины свои меши (тело + детали) — мигание работает.
{const body=[],rest=[];for(const q of L)(q.c===c?body:rest).push(q);
 const bm=bakeNode(g,body,true),rm=bakeNode(g,rest,true);
 if(bm)bm.material=mat(c);
 g.userData.bm=bm;g.userData.rm=rm;g.position.set(x,0,z);if(r)g.rotation.y=Math.PI/2;world.add(g)}
const ce={x,z,g,c,gx:x,gz:z,gr:r?1:0,gc:c,bm:g.userData.bm,al:0};cars.push(ce);const a=r?1.2:2.4,b=r?2.4:1.2;col.push({x0:x-a,x1:x+a,z0:z-b,z1:z+b,t:2.2});g.userData.base=c}
function labelPlane(t,w,h,bg,fg,x,y,z,ry){const k=document.createElement('canvas');k.width=w*40|0;k.height=h*40|0;const c=k.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,k.width,k.height);c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(4,4,k.width-8,k.height-8);c.fillStyle=fg;let f=k.height*.55;c.font='bold '+f+'px Arial';while(c.measureText(t).width>k.width-30&&f>12){f-=2;c.font='bold '+f+'px Arial'}c.textAlign='center';c.fillText(t,k.width/2,k.height/2+f*.35);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry||0;world.add(m)}
const TREE_CR={};function tree2(x,z){cyl(.35,3.4,0x6b4a2a,x,1.7,z);const k='2.1|'+LM(0x2e8b3a).id;(TREE_CR[k]||(TREE_CR[k]={g:GEO('t',()=>new THREE.IcosahedronGeometry(1,1)),m:LM(0x2e8b3a),s:2.1,l:[]})).l.push([x,4.4,z,1])}
function treeCrFlush(){for(const k in TREE_CR){const T=TREE_CR[k];if(!T.l.length)continue;const im=new THREE.InstancedMesh(T.g,T.m,T.l.length);const M=new THREE.Matrix4();
 T.l.forEach((q,i)=>{M.makeScale(T.s*q[3],T.s*q[3],T.s*q[3]);M.setPosition(q[0],q[1],q[2]);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true;im.castShadow=true;world.add(im)}for(const k in TREE_CR)delete TREE_CR[k]}
function playground(x,z){const W=world;box(4,.35,4,0xd8c27a,x,.18,z);
for(const s of[-.7,.7])box(.2,2.4,.2,0x444444,x+5+s,1.2,z);box(1.8,.15,1.8,0xdd3333,x+5,2.4,z);const r=SB?SB_ADD(bg(3.4,.1,1.2),0xffcc00,x+5,1.3,z+2.4,.6):box(1.2,.1,3.4,0xffcc00,x+5,1.3,z+2.4);if(!SB)r.rotation.x=.6;for(let j=0;j<4;j++)box(.8,.06,.1,0x999999,x+5,.5+j*.5,z-1);
box(4,.15,.15,0x666666,x-6,3,z);for(const px of[-7.9,-4.1])cyl(.1,3,0x555555,x+px,1.5,z);for(const sx of[-7.2,-4.8]){box(.7,.08,.3,0x8b5a2b,x+sx,.8,z);for(const d of[-.3,.3])cyl(.015,2.2,0x999999,x+sx+d,1.9,z)}
cyl(1.5,.25,0x2e9b4f,x,.3,z+6);cyl(.1,1.2,0x888888,x,.9,z+6);for(let j=0;j<4;j++){const a=j*Math.PI/2;box(.1,.7,.1,[0xdd3333,0xffd23f,0x3377dd,0xffffff][j],x+Math.cos(a)*1.3,.8,z+6+Math.sin(a)*1.3)}}
function crossStreet(){const W=world;box(214,.07,18,0x30363b,0,.035,0);for(let x=-104;x<=104;x+=6)if(Math.abs(x)>11)box(3,.02,.25,0xffe14a,x,.09,0);for(const x of[-30,30])for(let z=-7;z<=7;z+=2)box(4,.02,1,0xffffff,x,.09,z);
for(const t of[-1,1])for(const q of[-1,1])box(90,.14,3,0x9d9d97,t*57,.07,q*10.5);
for(const x of[-60,-35,35,60]){cyl(.12,6,0x333333,x,3,11.5);SP(W,0xffee99,x,6.1,11.5,.4)}car(-45,-3.5,0x7a3b6a);car(55,3.5,0x2a7a8a);car(-80,3.5,0xcc9922)}
function yardExtra(s){const W=world,X=s*76,P=(w,d,x,z,c,y)=>box(w,.04,d,c,x,y||.05,z),solid=(w,h,d,x,z,c,t)=>{box(w,h,d,c,x,h/2,z);col.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,t:t||h})},bn=(x,z)=>{box(2.2,.1,.7,0x8b5a2b,x,.6,z);box(2.2,.6,.1,0x6b4a2a,x,.9,z-.3)};
for(const gz of[-70,-35,35,70]){P(48,6,s*70,gz,0x4a4f55,.055);cyl(.1,5,0x333333,s*62,2.5,gz+4);SP(W,0xffee99,s*62,5.1,gz+4,.35)}
P(20,18,X,-20.5,0x5a8a4a,.052);P(20,18,X,20.5,0x5a8a4a,.052);P(20,22,X,52.5,0x5a8a4a,.052);
playground(X,-97);bn(X,-80);
for(let j=0;j<5;j++){const z=-62+j*5;solid(6,3.2,4.8,s*90,z,[0x8a8f98,0x9a8f80,0x7f8a7a,0x98907a,0x8a8f98][j],3.2);box(.1,2.4,4,0x555e6a,s*86.9,1.2,z)}
car(X-4,-48,0xcc3333,1);car(X-4,-56,0x2266cc,1);
tree2(X-6,-22);tree2(X+6,-18);bn(X,-14.5);for(let j=0;j<3;j++){solid(1.5,1.3,1.1,s*90,-26+j*2.2,0x2e7d32,1.3);box(1.6,.1,1.2,0x1b5e20,s*90,1.35,-26+j*2.2)}
for(const z of[17,24]){box(2.7,.1,1.5,0x2255aa,X,.8,z);for(const a of[[-1.2,-.6],[1.2,-.6],[-1.2,.6],[1.2,.6]])box(.1,.8,.1,0x333333,X+a[0],.4,z+a[1]);box(.04,.2,1.5,0xffffff,X,.95,z)}
for(const px of[X-4,X+4])cyl(.08,3,0x555555,px,1.5,30);box(8,.02,.02,0xbbbbbb,X,2.9,30);for(let j=0;j<5;j++)box(.5,.8,.04,[0xdd3333,0xffffff,0x3377dd,0xffd23f,0x44aa44][j],X-3+j*1.5,2.4,30);car(s*66,27,0xeeeeee,1);
tree2(X-8,46);tree2(X+8,58);tree2(X-8,60);solid(3,2.6,2.4,X,52.5,0xe8d8a8,2.6);box(3.4,.2,2.8,0xcc3333,X,2.7,52.5);labelPlane('ЛАРЁК',2.6,.8,'#2255aa','#ffffff',X,1.9,51.25,0);bn(X+5,48);
tree2(X-6,78);tree2(X+6,78);P(20,14,X,92,0x3a6a8a,.06);box(.15,.05,14,0xffffff,X,.09,92);
for(const q of[-1,1]){cyl(.1,3.4,0x444444,X+q*9.6,1.7,92);box(.1,1,1.4,0xffffff,X+q*9.4,3.4,92);const rg=new THREE.Mesh(new THREE.TorusGeometry(.35,.05,6,14),LM(0xff6600));rg.rotation.x=Math.PI/2;rg.position.set(X+q*8.8,3.1,92);W.add(rg)}}
function streetExtra(){const W=world,P=(w,d,x,z,c,y)=>box(w,.04,d,c,x,y||.05,z),solid=(w,h,d,x,z,c,t)=>{box(w,h,d,c,x,h/2,z);col.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,t:t||h})};
P(88,38,0,-81,0x4c9a4a,.045);cyl(9.8,.05,0xb8a98a,-30,.05,-82);cyl(9,.07,0x3a8fd0,-30,.07,-82);
for(const q of[[-33,-79],[-27,-85],[-24,-79],[-35,-86],[-30,-90]]){SP(W,0xffffff,q[0],.2,q[1],.28,.2,.36);SP(W,0x2e7d32,q[0],.42,q[1]+.28,.14);BX(W,0xffa000,q[0],.4,q[1]+.46,.08,.04,.14)}
cyl(4,.6,0xcccccc,30,.3,-82);cyl(3.6,.62,0x3a8fd0,30,.31,-82);cyl(.5,2.4,0xdddddd,30,1.5,-82);cyl(1.4,.3,0xcccccc,30,2.7,-82);CO(W,0x9fd8ff,30,3.5,-82,.5,1.3);col.push({x0:26,x1:34,z0:-86,z1:-78,t:3});
cyl(2.8,.2,0xc8b89a,-30,.1,-66);for(const a of[[-1,-1],[1,-1],[-1,1],[1,1]])cyl(.18,3,0xeeeeee,-30+a[0]*2.3,1.6,-66+a[1]*2.3);CO(W,0xb04030,-30,4.2,-66,3.6,1.8);
for(const q of[[-40,-95],[-20,-96],[40,-95],[20,-90],[-44,-72],[-8,-90]])tree2(q[0],q[1]);
for(const q of[[-39,-82],[-21,-82],[-30,-74]]){box(2.2,.1,.7,0x8b5a2b,q[0],.6,q[1]);box(2.2,.6,.1,0x6b4a2a,q[0],.9,q[1]-.3)}
for(const x of[-13,13])cyl(.15,6,0x555555,x,3,-62);labelPlane('ПАРК «ГОЛУБИНЫЙ»',26,2,'#2e7d32','#ffffff',0,5.6,-62,0);playground(33,-73);
P(22,28,34,79,0x2a2e33,.05);for(const a of[[28,73],[40,73],[28,85],[40,85]])cyl(.25,5,0xdddddd,a[0],2.5,a[1]);box(14,.5,14,0xd62828,34,5.25,79);box(14.2,.15,14.2,0xffffff,34,4.95,79);
for(const px of[31,37]){solid(.9,1.7,.6,px,79,0xcc2222,1.7);box(.6,.4,.05,0x223344,px,1.4,78.65)}solid(8,4.5,6,39,91,0xe8e0c8,4.5);box(8.2,.4,6.2,0xd62828,39,4.7,91);labelPlane('АЗС',3.6,1.2,'#d62828','#ffffff',39,3.3,87.9,0);cyl(.15,8,0x555555,25,4,69);labelPlane('БЕНЗИН 95',3.2,1.8,'#ffcc00','#222222',25,8.5,69,0);car(34,83,0x777777,1);
P(22,28,-34,79,0xc9b68a,.05);for(let i=0;i<6;i++){const x=-40+(i%2)*10,z=69+(i>>1)*8.5,cc=[0xdd3333,0x33aa55,0xf0a020,0x3377dd,0xaa44cc,0xeeeeee][i];solid(3.4,1,1.6,x,z,0x8b5a2b,2.8);for(let j=0;j<4;j++)box(.9,.12,2.4,j%2?0xffffff:cc,x-1.35+j*.9,2.8,z);for(const a of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])cyl(.07,2.8,0x666666,x+a[0],1.4,z+a[1]);for(let j=0;j<3;j++)box(.7,.35,.6,[0xdd2222,0xff8800,0x44aa33][(i+j)%3],x-1+j,1.2,z)}
for(const x of[-37,-31])cyl(.15,6,0x555555,x,3,65);labelPlane('РЫНОК',6,1.6,'#c0392b','#ffffff',-34,6,65,0);crossStreet();yardExtra(-1);yardExtra(1)}
function schoolExtra2(){const W=world,P=(w,d,x,z,c,y)=>box(w,.04,d,c,x,y||.05,z),solid=(w,h,d,x,z,c,t)=>{box(w,h,d,c,x,h/2,z);col.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,t:t||h})};
P(15,38,54,-2,0x3a3f44,.05);for(let z=-18;z<=14;z+=8)box(14,.04,.15,0xffffff,54,.07,z);[[51,-14,0x2255cc],[57,-14,0xcc3333],[51,2,0xeeeeee],[57,10,0x228844],[51,10,0xddcc22]].forEach(a=>car(a[0],a[1],a[2],1));
for(const x of[51.5,56.5])cyl(.1,2.6,0x555555,x,1.3,-22);labelPlane('ПАРКОВКА',5,.9,'#2255aa','#ffffff',54,2.6,-22,0);
for(let j=0;j<3;j++){box(8,.35,1.5,0x5a3a22,-54,.18,-12+j*3);for(let k=0;k<8;k++)SP(W,0x4caf50,-57.5+k,.5,-12+j*3,.25)}
solid(6,3,4.5,-54,8,0xcfeaf2,3);box(6.2,.3,4.7,0x88aabb,-54,3.1,8);labelPlane('ТЕПЛИЦА',4,.8,'#2e7d32','#ffffff',-54,1.6,5.7,0);
P(14,10,-54,30,0xb85a3a,.055);for(const x of[-57,-51]){for(const d of[-1.4,1.4])cyl(.08,2.5,0x555555,x+d,1.25,30);box(2.8,.08,.08,0xdddddd,x,2.5,30)}
solid(12,5,8,54,34,0xd9a066,5);box(12.4,.5,8.4,0x7a3b2a,54,5.2,34);labelPlane('СТОЛОВАЯ',7,1.3,'#c0392b','#ffffff',54,3.6,29.95,0);
P(140,12,0,78,0x30363b,.045);for(let x=-66;x<=66;x+=6)box(3,.02,.25,0xffe14a,x,.09,78);P(140,3,0,70.5,0x9d9d97,.05);P(140,3,0,85.5,0x9d9d97,.05);car(-30,75,0xcc2222);car(25,81,0x2266cc);car(50,75,0xddcc22);
box(4,.15,2,0x2255aa,-8,3.2,72);for(const x of[-9.8,-6.2])cyl(.07,3.2,0x888888,x,1.6,72.8);box(3,.1,.6,0x8b5a2b,-8,.6,72.4);labelPlane('АВТОБУС',2.4,.7,'#2255aa','#ffffff',-8,3.8,72,0);
for(const q of[[-40,'АПТЕКА',0xe8f0e8,0x2e7d32,'#2e7d32'],[-22,'МАГАЗИН',0xe8d8a8,0x2255aa,'#2255aa'],[0,'КАФЕ',0xf0d0d0,0xc0392b,'#c0392b'],[22,'КИОСК',0xd8e0f0,0x7a3b6a,'#7a3b6a'],[44,'ПЕКАРНЯ',0xf0e0c0,0xa0522d,'#a0522d']]){solid(10,5.5,7,q[0],92,q[2],5.5);box(10.4,.4,7.4,q[3],q[0],5.7,92);labelPlane(q[1],6,1.1,q[4],'#ffffff',q[0],3.4,88.45,0)}
cyl(3,.5,0xcccccc,44,.25,62);cyl(2.7,.52,0x3a8fd0,44,.26,62);cyl(.4,2,0xdddddd,44,1.2,62);CO(W,0x9fd8ff,44,2.8,62,.4,1);col.push({x0:41,x1:47,z0:59,z1:65,t:3});tree2(40,66);tree2(48,66);tree2(-45,50);tree2(-60,60)}
function schoolExtra(){const W=world,P=(w,d,x,z,c,y)=>box(w,.04,d,c,x,y||.05,z);
P(40,26,0,50,0x3f8f45,.05);for(const z of[37,50,63])box(40,.05,.2,0xffffff,0,.08,z);for(const x of[-20,20])box(.2,.05,26,0xffffff,x,.08,50);
const rg=new THREE.Mesh(new THREE.RingGeometry(3.6,3.8,28),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));rg.rotation.x=-Math.PI/2;rg.position.set(0,.09,50);W.add(rg);
for(const z of[36.5,63.5]){for(const s of[-1,1])cyl(.1,2.4,0xffffff,s*3.5,1.2,z);box(7,.12,.12,0xffffff,0,2.4,z)}
for(let j=0;j<4;j++)box(2,.6+j*.6,24,0x8a8a92,25+j*2,(.6+j*.6)/2,50);col.push({x0:24,x1:33,z0:38,z1:62,t:3.6});
for(const x of[-3.6,3.6])cyl(.15,5,0x555555,x,2.5,33);labelPlane('СТАДИОН',7.2,1.4,'#1565c0','#ffffff',0,5,33,0);
playground(-24,34);box(7,3.6,5,0xe8d8a8,-27,1.8,56);col.push({x0:-30.5,x1:-23.5,z0:53.5,z1:58.5,t:3.6});box(7.4,.3,5.4,0xcc3333,-27,3.8,56);labelPlane('ПРОДУКТЫ',5.2,1,'#2255aa','#ffffff',-27,2.8,53.4,0);
for(const x of[-18,-12,12,18]){box(4,.4,1.4,0x5a3a22,x,.2,-25.5);for(let j=0;j<4;j++)SP(W,[0xff4466,0xffd23f,0xffffff,0xff88cc][j],x-1.4+j*.9,.5,-25.5,.2)}
for(const q of[[-26,24],[26,24],[-26,66],[26,70],[0,70],[-12,24],[12,24]])tree2(q[0],q[1]);schoolExtra2()}
function schoolDeco(){const W=world,tex=(t,w,h,bg,fg,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=fg;x.lineWidth=6;x.strokeRect(5,5,w-10,h-10);x.fillStyle=fg;x.font='bold '+f+'px Arial';x.textAlign='center';x.fillText(t,w/2,h/2+f*.35);return new THREE.CanvasTexture(k)},
pl=(t,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);W.add(m)};
pl(tex('ШКОЛА №13',512,100,'#2a4a7a','#ffffff',56),14,2.7,0,15.2,-28.9);pl(tex('С 1 СЕНТЯБРЯ!',512,100,'#c62828','#ffe85a',56),14,2.7,0,11,-28.9);
box(71,.9,15,0x7a3b2a,0,18.4,-36);box(4.4,5,.4,0x4a2a1a,0,2.5,-28.85);box(6,.4,2,0x7a3b2a,0,5.4,-28.2);
box(1.6,1.4,.8,0x6b4a2a,1.9,.7,-23);box(1.7,.12,.9,0x8b5a2b,1.9,1.45,-23);cyl(.03,.5,0x222222,1.9,1.75,-23.1);
const bc=[0xff3b3b,0xffd23f,0x3b8bff,0x44cc66,0xff7ad9,0xffffff];for(const s of[-1,1])for(let j=0;j<6;j++){const x=s*(7+(j%3)*.9),y=3.4+(j>>1)*.5+(j%2)*.3,z=-26+(j%2);cyl(.015,y-1,0xdddddd,x,(y-1)/2+1,z);const b=new THREE.Mesh(new THREE.SphereGeometry(.45,8,6),LM(bc[(j+(s>0?2:0))%6]));b.scale.y=1.2;b.position.set(x,y+.2,z);W.add(b)}
cyl(.1,10,0xcccccc,-12,5,-25);box(2.2,.5,.05,0xffffff,-10.9,9.6,-25);box(2.2,.5,.05,0x2255cc,-10.9,9.1,-25);box(2.2,.5,.05,0xcc2222,-10.9,8.6,-25);schoolExtra()}
function build(m){mode=m;world=new THREE.Group();scene.add(world);col=[];cars=[];SB=[];scene.background=new THREE.Color(m==='duel'?0x8fc4ff:0x9ac8e8);scene.fog=new THREE.Fog(scene.background,120,320);
const gr=new THREE.Mesh(new THREE.PlaneGeometry(500,500),mat(m==='duel'?0x6a8a5a:0x6d7a74));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;world.add(gr);
if(SM(m))street();
else if(m==='school'){block(70,18,14,0,-36,'#d9a066');box(10,1,6,0x999,0,.5,-27);block(14,22,50,-38,0,'#c9b89a');block(14,22,50,38,0,'#b9c3c9');cyl(.2,4,0x444,18,2,10);box(2.4,1.6,.2,0xfff,18,4.6,10);const rg=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,6,14),mat(0xf60));rg.rotation.x=Math.PI/2;rg.position.set(18,3.6,10.7);world.add(rg);car(-18,14,0x2255cc);for(let i=0;i<8;i++)box(.2,.02,10,0xffffff,-14+i*4,.03,-12);schoolDeco();}
else{block(24,40,24,-32,0,'#b8a690');block(24,40,24,32,0,'#a9b4bd');for(const s of[-1,1]){col.push(...[[s*32+6*s,-6,2.2,2.2,3],[s*32-5*s,7,2.2,2.2,2.5]].map(a=>{box(a[2],a[4],a[3],0x888,a[0],40+a[4]/2,a[1]);return{x0:a[0]-a[2]/2,x1:a[0]+a[2]/2,z0:a[1]-a[3]/2,z1:a[1]+a[3]/2,t:40+a[4]}}));cyl(.1,5,0x333,s*32,42.5,0);box(3,.1,.1,0x333,s*32,44,0)}
box(24,.1,.1,0xeee,0,41.5,10);box(24,.1,.1,0xeee,0,41.5,-10);for(const l of[[-4,5],[4,5]])cyl(.3,6,0x555,32+l[0]*0,43,l[1]*2,world);cyl(2.5,3,0x964,-32,43.5,-9);col.push({x0:-34.5,x1:-29.5,z0:-11.5,z1:-6.5,t:45})}}
// pigeon
// [название, цена в очках, сколько заданий нужно ВДОБАВОК (0 — только за очки)]
const SKINS=[['Обычный сизый',0,0],['Голубь-гопник',300,0],['Голубь-мажор',800,0],['Кибер-голубь',1500,0],
 ['Пират',2500,3],['Космонавт',4000,6],['Золотой король',6000,10],
 ['Ниндзя',900,3],['Радужный',1200,5],['Пожарный',1600,7],['Самурай',2200,9]];
let skin=0;
const SKC=[{b:0x8a94a8,h:0x6d7890,w:0x7a859b,n:0x3a9a7a,i:0xff8a1a},{b:0x8a94a8,h:0x6d7890,w:0x7a859b,n:0x3a9a7a,i:0xff8a1a},{b:0xdadde8,h:0xc4c8d6,w:0xc8ccd8,n:0x6a4a9a,i:0xff8a1a},{b:0x3a4252,h:0x2b3240,w:0x2d3544,n:0x1f2633,i:0xff2020},{b:0x8a94a8,h:0x6d7890,w:0x7a859b,n:0x3a9a7a,i:0xff8a1a},{b:0xeef1f7,h:0xdfe3ee,w:0xdfe3ee,n:0xdfe3ee,i:0x222222},{b:0xe2b43a,h:0xd1a02a,w:0xc89a25,n:0x8a2fa0,i:0x222222},
 {b:0x2b2f3a,h:0x22262e,w:0x353a47,n:0x4a525f,i:0xff3344},
 {b:0xf2f2f6,h:0xd8dcea,w:0xe8eaf2,n:0xff5aa8,i:0x2266ff},
 {b:0xc0392b,h:0x8e2a20,w:0xa93226,n:0xf2c14e,i:0x222222},
 {b:0xe8e2d0,h:0xd6cfbb,w:0xc8c1ab,n:0x8a1f2a,i:0x2b2b2b}];
const dk=c=>(((c>>16&255)*.7|0)<<16)|(((c>>8&255)*.7|0)<<8)|((c&255)*.7|0),lt=c=>(Math.min(255,(c>>16&255)+34)<<16)|(Math.min(255,(c>>8&255)+34)<<8)|Math.min(255,(c&255)+34);
const _sr={},_cr={},_nr={};
const sgG=r=>_sr[r]||(_sr[r]=new THREE.SphereGeometry(r,8,6));
const torG=(R,r)=>{const k=R+'|'+r;return _cr[k]||(_cr[k]=new THREE.TorusGeometry(R,r,6,16))};
const cnG=(r,h)=>{const k=r+'|'+h;return _nr[k]||(_nr[k]=new THREE.ConeGeometry(r,h,6))};
function makePigeon(skin){const Q=SKC[skin]||SKC[0],g=new THREE.Group(),gl=c=>new THREE.MeshBasicMaterial({color:c}),
_ML=[],_SG={},_mk=geo=>_SG[geo]||(_SG[geo]=[]),vp=(geo,c,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{_mk(geo).push({geo,c,x,y,z,sx,sy,sz,rx,ry,rz});return SB_STUB},
sp=(r,c,x,y,z,sx=1,sy=1,sz=1,bs=0,p=g)=>{const geo=sgG(r);if(!bs&&p===g)return vp(geo,c,x,y,z,sx,sy,sz);const m=new THREE.Mesh(geo,bs?gl(c):mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);p.add(m);return m},
tor=(RR,r,c,x,y,z,rx=0,ry=0,rz=0,bs=0)=>{const geo=torG(RR,r);if(!bs)return vp(geo,c,x,y,z,1,1,1,rx,ry,rz);const m=new THREE.Mesh(geo,bs?gl(c):mat(c));m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m},
cn=(r,h,c,x,y,z,rx=0,rz=0,bs=0)=>{const geo=cnG(r,h);if(!bs)return vp(geo,c,x,y,z,1,1,1,rx,0,rz);const m=new THREE.Mesh(geo,bs?gl(c):mat(c));m.position.set(x,y,z);m.rotation.set(rx,0,rz);g.add(m);return m},
bb=(w,h,d,c,x,y,z,p=g)=>p===g?vp(bg(w,h,d),c,x,y,z):(box(w,h,d,c,x,y,z,p)),
// «узел» крыла/ноги: локальные координаты -> мировые при слиянии
_ND=(px,py,pz)=>({l:[],px:px||0,py:py||0,pz:pz||0}),_np=(n,geo,c,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{if(!n||!n.l)return SB_STUB;n.l.push({geo,c,x:x+ (n.px||0),y:y+(n.py||0),z:z+(n.pz||0),sx,sy,sz,rx,ry,rz});return SB_STUB},
nb=(n,w,h,d,c,x,y,z,rx=0,ry=0,rz=0)=>_np(n,bg(w,h,d),c,x,y,z,1,1,1,rx,ry,rz);
// тело: основное + грудка + «седло» + белый подхвостник
sp(.6,Q.b,0,0,0,1,.8,1.5);sp(.36,lt(Q.b),0,-.03,.66,1,.95,.85);sp(.34,dk(Q.b),0,.2,-.2,1.25,.3,1.9);sp(.3,0xf2f2f6,0,.12,-.72,1,.7,.8);
// шея с переливом
sp(.4,Q.n,0,.3,.55,1,.6,.8);for(const s of[-1,1])sp(.16,skin===8?[0xff5aa8,0x2266ff][s>0?0:1]:skin===3?0x00e5ff:0x9a5aa8,s*.28,.28,.55,1,.8,1);
// голова, клюв, восковица, глаза
sp(.32,Q.h,0,.45,.8);cn(.1,.35,0xf90,0,.4,1.15,Math.PI/2);cn(.045,.12,0x6b4a2a,0,.39,1.3,Math.PI/2);sp(.09,0xf4f4f4,0,.5,1.0);
for(const s of[-1,1]){sp(.085,Q.i,s*.2,.52,.98,1,1,.6);sp(.045,0x000000,s*.215,.53,1.03,1,1,.6)}
// крылья
const mk=s=>{const w=_ND(s*.4,.25,0);nb(w,1.8,.08,.8,Q.w,s*.95,0,0);nb(w,1.5,.07,.28,dk(Q.w),s*.9,-.02,-.5);nb(w,.12,.09,.8,0x2a2f3a,s*.62,.01,0);nb(w,.12,.09,.8,0x2a2f3a,s*1.0,.01,0);nb(w,.35,.085,.7,skin===6?0xffd700:dk(dk(Q.w)),s*1.72,0,-.05);
if(skin===1){nb(w,1.7,.095,.05,0xffffff,s*.95,.005,.24);nb(w,1.7,.095,.05,0xffffff,s*.95,.005,.1)}
if(skin===3){nb(w,1.7,.1,.06,0x00e5ff,s*.95,.01,.3);nb(w,1.3,.1,.04,0x00e5ff,s*.9,.01,-.2)}
if(skin===5){nb(w,1.6,.09,.1,0xff7a1a,s*.95,.005,.25);nb(w,.3,.095,.3,0x2255cc,s*.4,.005,-.1)}
if(skin===8){[0xff5aa8,0xffd23f,0x22cc66].forEach((c,j)=>nb(w,1.75,.095,.09,c,s*.95,.005,-.3+j*.24))}
if(skin===9){nb(w,1.7,.1,.12,0xf2f2f2,s*.95,.005,.2);nb(w,1.5,.1,.1,0xf2c14e,s*.92,.005,-.35)}
return w};
const wl=mk(-1),wr=mk(1);
// хвост веером
for(let i=-1;i<=1;i++)nb(g,.2,.06,.8,i?dk(Q.b):Q.w,i*.22,.08,-1.25,0,-i*.28,0);
// лапы с пальцами
const _legs=[];for(const s of[-1,1]){const L=_ND(0,0,0);
if(skin===4&&s===1){_np(L,cylG(.05,.5),0x6b4a2a,s*.2,-.42,.2);_np(L,cylG(.09,.04),0x6b4a2a,s*.2,-.68,.2);_legs.push(L);continue}
nb(L,.06,.3,.06,0xe0707a,s*.2,-.5,.2);nb(L,.04,.03,.2,0xe0707a,s*.2,-.66,.32);nb(L,.04,.03,.18,0xe0707a,s*.27,-.66,.26,0,.4,0);nb(L,.04,.03,.18,0xe0707a,s*.13,-.66,.26,0,-.4,0);nb(L,.04,.03,.12,0xe0707a,s*.2,-.66,.1);_legs.push(L)}
if(skin===1){sp(.35,0x2b2f45,0,.62,.78,1,.62,1);var v2=nb(g,.52,.04,.34,0x2b2f45,0,.62,1.08,.25);sp(.05,0xffffff,0,.83,.78);tor(.34,.025,0xffd700,0,.2,.58,1.3);nb(g,.05,.04,.12,0x2a2a2a,0,.36,1.34)}
if(skin===2){_np(g,cylG(.38,.04),0x111111,0,.78,.78);_np(g,cylG(.22,.4),0x111111,0,.98,.78);_np(g,cylG(.225,.07),0xaa1122,0,.86,.78);for(const s of[-1,1]){nb(g,.2,.13,.05,0x0a0a0a,s*.18,.53,1.07);nb(g,.03,.03,.3,0x0a0a0a,s*.34,.55,.9);nb(g,.05,.02,.02,0xffffff,s*.18+.05,.57,1.1)}nb(g,.16,.03,.04,0x0a0a0a,0,.56,1.08);tor(.34,.03,0xffd700,0,.2,.58,1.3);sp(.08,0xffd700,0,.08,.93);tor(.07,.02,0xffd700,.2,-.45,.2,Math.PI/2)}
if(skin===3){nb(g,.52,.13,.22,0xff2020,0,.53,1.0);_np(g,cylG(.02,.4),0x888888,.2,.95,.7);sp(.05,0xff2020,.2,1.17,.7,1,1,1);for(const s of[-1,1]){_np(g,cylG(.12,.5),0x555d6b,s*.3,.3,-.5,1,1,1,Math.PI/2,0,0);cn(.1,.28,0x00e5ff,s*.3,.3,-.9,-Math.PI/2)}sp(.09,0x00e5ff,0,-.05,.88,1,1,.6);nb(g,.6,.08,.9,0x6b7488,0,.45,-.1)}
if(skin===4){_np(g,cylG(.5,.06),0x1b1b1b,0,.8,.76);_np(g,cylG(.3,.24),0x1b1b1b,0,.93,.76);for(const y of[.6,-.6])nb(g,.9,.08,.3,0x1b1b1b,0,.82,.76,0,y,0);tor(.3,.015,0xffd700,0,.85,.76,Math.PI/2);nb(g,.14,.12,.02,0xffffff,0,.9,1.04);nb(g,.03,.03,.025,0x111111,-.03,.91,1.05);nb(g,.03,.03,.025,0x111111,.03,.91,1.05);nb(g,.15,.15,.04,0x111111,.2,.52,1.02);nb(g,.66,.035,.12,0x111111,0,.58,.84,0,0,.2);tor(.05,.012,0xffd700,-.3,.38,.8,0,Math.PI/2);var sh=tor(.52,.04,0xaa1122,0,0,-.15);sh.scale.set(1.12,.9,1)}
if(skin===5){const hm=new THREE.Mesh(sgG(.52),new THREE.MeshLambertMaterial({color:0x99ddff,transparent:true,opacity:.3}));hm.position.set(0,.45,.82);g.add(hm);tor(.36,.06,0xcfd4de,0,.22,.68,1.0);nb(g,.7,.5,.4,0xcfd4de,0,.3,-.55);for(const s of[-1,1])_np(g,cylG(.09,.5),0xaab2c0,s*.2,.3,-.82);_np(g,cylG(.02,.35),0xff8800,.25,.65,-.55)}
if(skin===7){_np(g,cylG(.46,.05),0x15181d,0,.55,.86);nb(g,.9,.03,.16,0x15181d,0,.56,.86,0,0,0);for(const s of[-1,1])nb(g,.05,.5,.16,0x15181d,s*.42,.78,.86,0,0,.25);nb(g,.5,.9,.08,0x22262e,0,.3,-.95);nb(g,.16,.06,.5,0x15181d,0,.42,1.0);for(const s of[-1,1])nb(g,.06,.16,.16,0xffffff,s*.2,.85,.95);tor(.4,.05,0x15181d,0,.15,.55,1.25)}
if(skin===9){_np(g,cylG(.5,.07),0xf2c14e,0,.72,.78);_np(g,cylG(.16,.34),0xf2c14e,0,.95,.78);for(const s of[-1,1]){nb(g,.06,.3,.1,0xf2c14e,s*.12,1.18,.72,0,0,s*.3);nb(g,.28,.2,.05,0xf2c14e,s*.2,.85,1.03,0,0,s*.2);nb(g,.6,.16,.5,0x8e2a20,s*.45,.02,.1,0,0,s*.1)}nb(g,.34,.26,.26,0x8e2a20,0,.1,.95);nb(g,1.0,.05,.09,0x8e2a20,0,.5,.2);nb(g,.2,.2,.2,0xf2c14e,0,-.05,1.05)}
if(skin===6){_np(g,cylG(.3,.14),0xffd700,0,.8,.78);for(let i=0;i<5;i++){const a=i/5*Math.PI*2,sx=Math.sin(a),cz=Math.cos(a);cn(.07,.22,0xffd700,sx*.27,.97,.78+cz*.27);sp(.045,[0xff2244,0x2266ff,0x22cc66][i%3],sx*.3,.82,.78+cz*.3,1,1,1)}tor(.36,.07,0xfafafa,0,.2,.58,1.3);nb(g,1.0,.04,1.2,0xaa1122,0,.5,-.3);nb(g,1.04,.05,.1,0xfafafa,0,.5,-.92);nb(g,1.04,.05,.1,0xfafafa,0,.5,.32)}
// слияние: тело + хвост + аксессуары в один меш, каждое крыло и нога — свой меш (анимация)
for(const geo in _SG)bakeNode(g,_SG[geo],false);
// крылья печём в отдельные узлы с началом в суставе — иначе махать нечем
const wlg=new THREE.Group(),wrg=new THREE.Group();wlg.position.set(-.4,.25,0);wrg.position.set(.4,.25,0);
g.add(wlg,wrg);g.wl=wlg;g.wr=wrg;
bakeOff(wlg,wl.l,-.4,.25,0);bakeOff(wrg,wr.l,.4,.25,0);
for(const L of _legs){const lg=new THREE.Group();lg.position.set(0,0,0);bakeNode(lg,L.l,false);g.add(lg);(g.legs||(g.legs=[])).push(lg)}
g.userData.t=V();g.userData.i=0;g.userData.yaw=0;g.userData.ph=R()*6;return g}
// ---------- модели v2 (общие геометрии/материалы, мелкие детали) ----------
const _gc={},_mc={},GEO=(k,f)=>_gc[k]||(_gc[k]=f()),LM=c=>_mc[c]||(_mc[c]=new THREE.MeshLambertMaterial({color:c}));
const SPH=GEO('s',()=>new THREE.SphereGeometry(1,10,8)),CYL=GEO('c',()=>new THREE.CylinderGeometry(1,1,1,10)),BOXG=GEO('b',()=>new THREE.BoxGeometry(1,1,1)),CONE=GEO('n',()=>new THREE.ConeGeometry(1,1,12)),TOR=GEO('o',()=>new THREE.TorusGeometry(1,.14,6,14));
// ---- сборка персонажа одним мешем (вершинные цвета): 25 draw call -> 1 на человека ----
const VC_MAT=new THREE.MeshLambertMaterial({vertexColors:true});
// пул материалов для подсветки NPC (один материал на цвет, а не новый каждый кадр)
const NPC_MC={};const npcMat=c=>NPC_MC[c]||(NPC_MC[c]=new THREE.MeshLambertMaterial({vertexColors:true,color:c}));
// слияние частей «узла» (тело NPC / конечность) в один меш с вершинными цветами
function bakeNode(node,list,cast){if(!list||!list.length)return null;
 const byG=new Map();let total=0;
 for(const q of list){const g=q.geo,I=g.index,n=I?I.count:g.attributes.position.count;let a=byG.get(g);if(!a)byG.set(g,a=[]);a.push(q);total+=n}
 const pos=new Float32Array(total*3),nor=new Float32Array(total*3),col=new Float32Array(total*3),uv=new Float32Array(total*2),idx=new Uint32Array(total);
 const M=new THREE.Matrix4(),E=new THREE.Euler(),V=new THREE.Vector3(),N3=new THREE.Matrix3(),cc=new THREE.Color();
 let o=0;
 for(const [g,arr] of byG.entries()){const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index,n=I?I.count:P.count;
  for(const q of arr){const rx=q.stub?q.stub.rotation.x:(q.rx||0),ry=q.stub?q.stub.rotation.y:(q.ry||0),rz=q.stub?q.stub.rotation.z:(q.rz||0);
   M.makeRotationFromEuler(E.set(rx,ry,rz));M.scale(V.set(q.sx===undefined?1:q.sx,q.sy===undefined?1:q.sy,q.sz===undefined?1:q.sz));M.setPosition(q.x||0,q.y||0,q.z||0);
   N3.getNormalMatrix(M);cc.setHex(q.c);
   for(let v=0;v<n;v++){const vi=I?I.getX(v):v;
    V.set(P.getX(vi),P.getY(vi),P.getZ(vi)).applyMatrix4(M);
    pos[(o+v)*3]=V.x;pos[(o+v)*3+1]=V.y;pos[(o+v)*3+2]=V.z;
    V.set(N.getX(vi),N.getY(vi),N.getZ(vi)).applyMatrix3(N3).normalize();
    nor[(o+v)*3]=V.x;nor[(o+v)*3+1]=V.y;nor[(o+v)*3+2]=V.z;
    if(U){uv[(o+v)*2]=U.getX(vi);uv[(o+v)*2+1]=U.getY(vi)}
    col[(o+v)*3]=cc.r;col[(o+v)*3+1]=cc.g;col[(o+v)*3+2]=cc.b;
    idx[o+v]=o+v}
   o+=n}}
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));
 geo.setAttribute('color',new THREE.BufferAttribute(col,3));
 geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));
 geo.setIndex(new THREE.BufferAttribute(idx,1));geo.computeBoundingSphere();
 const m=new THREE.Mesh(geo,VC_MAT);m.castShadow=!!cast;node.add(m);return m}
// печём список в узел со сдвигом (деталь вращается вокруг своего сустава)
function bakeOff(node,list,dx,dy,dz){if(!list||!list.length)return null;
 const shifted=list.map(q=>({geo:q.geo,c:q.c,x:q.x-dx,y:q.y-dy,z:q.z-dz,sx:q.sx,sy:q.sy,sz:q.sz,rx:q.rx,ry:q.ry,rz:q.rz,stub:q.stub}));
 return bakeNode(node,shifted,false)}
const vpush=(p,geo,c,x,y,z,sx,sy,sz)=>{const vn=p&&p.__vn;if(!vn)return null;const q={geo,c,x:vn.bx+(x||0),y:vn.by+(y||0),z:vn.bz+(z||0),sx,sy,sz};vn.list.push(q);q.stub=SB_STUB;return SB_STUB};
const part=(p,geo,c,x,y,z,sx,sy,sz)=>{const st=vpush(p,geo,c,x,y,z,sx,sy,sz);if(st)return st;const m=new THREE.Mesh(geo,LM(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);p.add(m);return m},
SP=(p,c,x,y,z,a,b=a,d=a)=>part(p,SPH,c,x,y,z,a,b,d),BX=(p,c,x,y,z,w,h,d)=>part(p,BOXG,c,x,y,z,w,h,d),CY=(p,c,x,y,z,r,h,r2=r)=>part(p,CYL,c,x,y,z,r,h,r2),CO=(p,c,x,y,z,r,h)=>part(p,CONE,c,x,y,z,r,h,r),TR=(p,c,x,y,z,r)=>part(p,TOR,c,x,y,z,r,r,r);
const armG=(g,s,sl,fo,sk)=>{const a=new THREE.Group();a.position.set(s*.46,1.62,0);if(g.__vn)a.__vn={list:[],bx:0,by:0,bz:0};CY(a,sl,0,-.25,0,.11,.5);CY(a,fo,0,-.62,0,.085,.4);SP(a,sk,0,-.86,0,.095);g.add(a);return a},
legG=(g,s,pc,sh)=>{const l=new THREE.Group();l.position.set(s*.17,.8,0);if(g.__vn)l.__vn={list:[],bx:0,by:0,bz:0};CY(l,pc,0,-.4,0,.14,.8);BX(l,sh,0,-.78,.07,.22,.12,.36);g.add(l);return l};
// анимация людей: ходьба, паника при помёте, барахтанье в лапах голубей
function humAnim(m,dt){const L=m.lm;if(!L)return;if(m.visible===false)return;const u=m.userData,x=m.position.x,z=m.position.z,v=u.px===undefined?0:Math.hypot(x-u.px,z-u.pz)/Math.max(dt,.001);u.px=x;u.pz=z;u.wp=(u.wp||0)+Math.min(v,12)*dt*.9;u.vs=(u.vs||0)+(Math.min(1,v/2.5)-(u.vs||0))*Math.min(1,dt*10);
const st=u.st|0,a=u.vs*.75,w=Math.sin(u.wp*3.2),f=Math.sin(tm*16);
if(st===2||st===3){L[0].rotation.set(0,0,2.7+f*.3);L[1].rotation.set(0,0,-2.7-f*.3);L[2].rotation.x=f*.5;L[3].rotation.x=-f*.5}
else if(st===1||st===4){L[0].rotation.set(Math.sin(tm*20)*.5,0,2.3);L[1].rotation.set(-Math.sin(tm*20)*.5,0,-2.3);L[2].rotation.x=w*a;L[3].rotation.x=-w*a}
else{L[0].rotation.set(w*a,0,.08);L[1].rotation.set(-w*a,0,-.08);L[2].rotation.x=-w*a;L[3].rotation.x=w*a}}
function mkHunter(){const g=new THREE.Group(),sk=0xf0c8a0,ol=0x4a6b3a,BM=typeof bakeNode==='function';
if(BM){g.__vn={list:[],bx:0,by:0,bz:0};const T={geo:CYL,c:ol,x:0,y:1.2,z:0,sx:.38,sy:.95,sz:.26,stub:null};g.__vn.list.push(T)}
else{const T=new THREE.Mesh(CYL,new THREE.MeshLambertMaterial({color:ol}));T.scale.set(.38,.95,.26);T.position.y=1.2;g.add(T)}
CY(g,0xff7a1a,0,1.3,0,.4,.5,.28);for(const y of[1.15,1.45])BX(g,0xeeee66,0,y,0,.82,.05,.58);CY(g,0x2a1a0a,0,.82,0,.37,.08,.26);CY(g,0x3a3a2a,0,.72,0,.34,.24,.23);
const rl=legG(g,1,0x3a3a2a,0x2a1a0a),ll=legG(g,-1,0x3a3a2a,0x2a1a0a),ra=armG(g,1,ol,ol,sk),la=armG(g,-1,ol,ol,sk);ra.rotation.x=-1.25;la.rotation.x=-1.1;la.rotation.z=.35;
CY(g,sk,0,1.72,0,.09,.14);SP(g,sk,0,1.98,0,.26,.29,.26);for(const s of[-1,1]){SP(g,0x1a1a1a,s*.095,2.02,.235,.03);SP(g,sk,s*.26,1.98,0,.045,.075,.04)}SP(g,sk,0,1.95,.25,.04,.05,.04);BX(g,0x6b4a2a,0,1.87,.24,.16,.05,.03);
SP(g,0xff7a1a,0,2.15,0,.29,.15,.29);BX(g,0xff7a1a,0,2.1,.3,.4,.03,.24);BX(g,0x6b5a30,0,1.3,-.34,.5,.65,.24);
BX(g,0x6b4a2a,.28,1.5,.35,.1,.14,.55);BX(g,0x222222,.28,1.58,1.2,.07,.07,1.3);BX(g,0x444444,.28,1.5,.9,.05,.05,.5);BX(g,0x555555,.28,1.67,.9,.05,.07,.3);
g.lm=[new THREE.Group(),new THREE.Group(),rl,ll];
if(BM){bakeNode(g,g.__vn.list,false);delete g.__vn}
for(const a of g.lm)if(a.__vn){bakeNode(a,a.__vn.list,false);delete a.__vn}
return g}
// ================= КАМПАНИЯ =================
// 8 уровней: у каждого своя цель («босс»), свои условия и награда-скин.
// Цель уровня — снять «звёзды» уровня (см. cgTick): 3 сняты — уровень пройден.
const CG=[
 {id:0,mode:'yard',name:'УЛИЦА',boss:'ПОГРОМ',bossKey:'riot',goal:40,time:0,
  sub:'Закидай 40 человек помётом. Счёт идёт за каждое попадание.',skin:0,
  tip:'Лети над людьми и жми СБРОС (F / ПКМ).'},
 {id:1,mode:'yard',name:'ДЕТСКАЯ ПЛОЩАДКА',boss:'ДВОРНИКИ',bossKey:'e',goal:6,time:0,
  sub:'Дворники с ОРАНЖЕВЫМ кольцом над головой — их и обливай. 6 дворников.',skin:0,
  tip:'Дворник с метлой не убегает: бей сверху, кольцо горит только на нём.'},
 {id:2,mode:'yard',name:'РЫНОК',boss:'БЕГУНЫ',bossKey:'r',goal:6,time:0,
  sub:'Бирюзовые бегуны убегают. Попади в каждого — дают x2.',skin:0,
  tip:'Бегуна догнать сложно: бросай на опережение.'},
 {id:3,mode:'yard',name:'ДВОР-КОЛОДЕЦ',boss:'БАБКИ',bossKey:'g',goal:6,time:0,
  sub:'Бабки в ПЛАТКАХ и с СУМКОЙ, кольцо над ними. Физиономии другие — не перепутаешь.',skin:0,
  tip:'Бабка с сумкой опасна вблизи. Бей тех, у кого кольцо.'},
 {id:4,mode:'school',name:'ШКОЛА',boss:'ДИРЕКТОР, ЗАВУЧ, ОХРАННИК',bossKey:'staff',goal:3,time:0,
  sub:'Сорви линейку: закидай директора, завуча, охранника и физрука. Каждый срыв — +200.',skin:0,
  tip:'Школа: директор, завуч и охранник — особые цели.'},
 {id:5,mode:'yard',name:'ПЕРЕКРЁСТОК',boss:'МАШИНЫ',bossKey:'car',goal:6,time:0,
  sub:'Подними сигнализацию у 5 машин. Осторожно: поток!',skin:0,
  tip:'Попадание в машину — сигнализация и +300.'},
 {id:6,mode:'yard',name:'ОБЛАВА',boss:'ПОЛИЦИЯ',bossKey:'cop',goal:3,time:0,
  sub:'Полиция приезжает через 12 секунд. Сбей 3 копов, пока они не сняли тебя сетью.',skin:0,
  tip:'5 звёзд — приезжает полиция. Не садись на сеть.'},
 {id:7,mode:'yard',name:'ФИНАЛ: ГОРОД',boss:'ВСЁ СРАЗУ',bossKey:'boss',goal:12,time:0,
  sub:'Последний уровень: всё и все против тебя. Продержись!',skin:0,
  tip:'Финал: копи очки, снимай звёзды, не падай.'}
];
// прогресс текущего захода (нужен и меню, и HUD)
function cgTick(dt){const h=H;if(!h||h.over||h.cgWin)return;const c=cgCur(),k=c.bossKey;
 // цели уровня должны быть на карте с первых секунд, независимо от розыска
 if(k==='e'||k==='g'||k==='boss'){
  // у каждой цели свой облик: дворник с метлой (e), бабка в платке с сумкой (g), физрук со свистком
  const isG=k!=='e',need=Math.max(2,c.goal-(h.cg|0)),have=h.npcs.filter(q=>q.e&&!q.cop&&!q.cgDone&&(isG?q.g:!q.g)).length;
  for(let i=have;i<need+1;i++)h.npcs.push({x:(R()-.5)*40,y:0,z:-22,st:6,tx:0,tz:0,h:[],fz:0,pt:0,pk:0,vy:0,lh:[],e:1,cd:2,boss:isG?1:0,g:isG?1:0})}
 if(k==='riot'){h.cg=Math.min(c.goal,h.riot|0);if(h.cg>=c.goal)cgWinLevel();return}
 if(k==='car'){h.cg=Math.min(c.goal,h.cg||0);if((h.cg|0)>=c.goal){cgWinLevel()};return}
 if(k==='cop'){
  // на уровне с полицией копы приезжают сразу, а «снятие» — попадание по копу
  if(!h.npcs.some(q=>q.cop)&&(h.cg|0)<c.goal&&h.t>=12){
   if(!h.pc){h.pc={x:3,z:mode==='school'?-66:-105,d:0}}
   if(!h.copT0)h.copT0=h.t;
   // копы выходят сразу после приезда машины (или через 2 c, если она ещё в пути)
   if(h.t-h.copT0>2||(h.pc&&h.pc.d)){h.pc=h.pc||{x:3,z:-30,d:1};h.pc.d=1;
    for(let k=0;k<3;k++)h.npcs.push({x:3+(k-1)*2,y:0,z:-26,st:6,tx:0,tz:0,h:[],fz:0,pt:0,pk:0,vy:0,lh:[],e:1,cop:1,cd:1+k*.7,wt:.9+k*1,dx:k%2?1.6:-1.6,dz:(k-1)*1.1});
    ev('m','*','КОПЫ НА УЛИЦЕ! СНИМИ ИХ: '+c.goal);ev('snd','siren')}
  }
  h.cg=Math.min(c.goal,h.cg|0);if(h.cg>=c.goal)cgWinLevel();return}
 if(k==='staff'){
  h.cg=Math.min(c.goal,h.cg|0);
  const tg=h.npcs.filter(q=>q.cgTgt);
  if(tg.length<Math.min(3,c.goal-h.cg)){const cand=h.npcs.filter(q=>q.sp&&!q.cgTgt&&!q.cgDone);if(cand.length)cand[(R()*cand.length)|0].cgTgt=1}
  if(h.cg>=c.goal)cgWinLevel();return}
 if(k==='r'){
  // бегуны: считаем сбитых, а не оставшихся (бегунов на карте больше, чем нужно)
  if(!h.cgMarks)h.cgMarks=0;
  h.cg=Math.min(c.goal,h.cgMarks|0);
  // подсвечиваем ближайших бегунов как цели
  const tg=h.npcs.filter(q=>q.cgTgt);
  if(tg.length<Math.min(3,c.goal-h.cg)){const cand=h.npcs.filter(q=>q.r&&!q.cgTgt&&!q.cgHit);if(cand.length)cand[0].cgTgt=1}
  if(h.cg>=c.goal)cgWinLevel();return}
 // 'e' (дворники/физрук) и 'g' (бабки): цели — особые NPC, которых надо облить
 const list=h.npcs.filter(q=>q.cgTgt);
 h.cg=Math.min(c.goal,h.cg||0);if(h.cg>=c.goal){cgWinLevel();return}
 if(list.length<Math.min(3,c.goal-h.cg)){ // авторотация: держим на карте 3 цели
  // тип цели строго по уровню: на уровне дворников не подсвечиваем бабок и наоборот
  const want=k==='r'?'r':k==='staff'?'staff':k==='g'?'g':k==='boss'?'boss':'e';
  const okKind=q=>want==='boss'?((q.e||q.g)&&!q.cop):want==='r'?(q.r&&!q.cop):want==='staff'?(q.sp&&!q.cop):want==='g'?(q.g&&!q.cop):(q.e&&!q.g&&!q.cop);
  const cand=h.npcs.filter(q=>okKind(q)&&!q.cgTgt&&!q.cgDone);
  const pick=cand.length?cand[(R()*cand.length)|0]:null;
  if(pick){pick.cgTgt=1;pick.cgLife=0;pick.cgName=c.boss}
 }else for(const q of list){q.cgLife=(q.cgLife||0)+dt;if(q.cgLife>60){q.cgTgt=0;q.cgLife=0}}
}
function cgWinLevel(){const h=H;if(!h||h.cgWin)return;try{if(LV>=CGDONE){CGDONE=LV+1;cgSave(CGDONE)}}catch(e){}h.cgWin=1;h.over=1;h.win='УРОВЕНЬ ПРОЙДЕН!';try{if(cur)addPts(200+LV*150)}catch(e){}ev('snd','fanfare');ev('m','*','УРОВЕНЬ ПРОЙДЕН!')}
// отметка «цель снята» — вызывается из boom() и из взрыва машин
function cgHitNpc(n){const h=H;if(!CAMPAIGN||!h||!n)return;if(typeof n==='number')n=h.npcs[n]||{};
 const kk=cgCur().bossKey;
 // на уровне дворников бабка целью не считается (и наоборот) — иначе кольцо висит «не на том»
 if(n.cgTgt&&kk==='e'&&n.g){n.cgTgt=0;return}
 if(n.cgTgt&&kk==='g'&&!n.g){n.cgTgt=0;return}
 if(n.cgTgt&&!n.cgDone){n.cgDone=1;n.cgTgt=0;h.cg=Math.min(cgCur().goal,(h.cg|0)+1);h.score+=400;ev('snd','bonus');ev('m','*','ЦЕЛЬ СНЯТА '+h.cg+'/'+cgCur().goal+' +400')}
 if(n.cop&&cgCur().bossKey==='cop'&&!n.cgDone){n.cgDone=1;h.cg=Math.min(cgCur().goal,(h.cg|0)+1);h.score+=300;const i=h.npcs.indexOf(n);if(i>=0){h.npcs.splice(i,1);ev('sp',n.x,n.z,1.6,0)}ev('snd','siren');ev('m','*','КОП СНЯТ '+h.cg+'/'+cgCur().goal)}
 if(n.r&&!n.cgHit&&cgCur().bossKey==='r'){n.cgHit=1;n.cgTgt=0;h.cgMarks=(h.cgMarks|0)+1;h.cg=Math.min(cgCur().goal,h.cgMarks);h.score+=200;ev('m','*','БЕГУН '+h.cg+'/'+cgCur().goal)}}
function cgHitCar(){const h=H;if(!CAMPAIGN||!h||cgCur().bossKey!=='car')return;h.cg=Math.min(cgCur().goal,(h.cg|0)+1);ev('m','*','МАШИНА '+h.cg+'/'+cgCur().goal)}
// общий экран конца раунда для обычных режимов: причина, жизни, счёт, рекорд
function endHtmlCommon(s,reason){
 const mm=s.p&&s.p.find(a=>a[0]===net.id);const sc=mm?mm[6]:((s.sc|0)||(H?H.score|0:0)),best=(()=>{try{return best()}catch(e){return 0}})();
 const hearts=(mm&&mm[19]!==undefined)?('💚'.repeat(Math.max(0,mm[19]|0))||'💀'):'';
 let h='<h1>'+esc(reason||'РАУНД ОКОНЧЕН')+'</h1>';
 h+='<h2>Счёт: '+sc+'  '+(sc>best?'🏆 НОВЫЙ РЕКОРД!':'рекорд '+best)+'</h2>';
 if(hearts)h+='<div>Жизни: '+hearts+'</div>';
 if(s&&s.rg!==undefined)h+='<div>Погром: '+s.rg+'/'+riotGoal()+'</div>';
 return h}
function cgEndHtml(s){const c=cgCur();
 return '<h2>УРОВЕНЬ ПРОВАЛЕН</h2><div>'+esc(c.name)+' — цель: '+esc(c.boss)+'</div>'+
  '<div>Снято целей: <b>'+(H&&H.cg?H.cg:0)+'/'+c.goal+'</b></div><div>Очки: <b>'+s.sc+'</b></div>'}
function cgEndBtns(win){const c=cgCur();
 let h='<div class="row" style="justify-content:center;margin:10px 0">';
 h+='<button onclick="cgRestart()">'+(win?'Ещё раз':'Повторить')+'</button>';
 if(win&&c.id<CG.length-1)h+='<button style="background:#7f7" onclick="cgNext()">Уровень '+(c.id+2)+' ▶</button>';
 h+='<button onclick="cgToMenu()">Меню</button></div>';
 return h}
// мгновенный рестарт: не перезагружаем страницу, просто строим мир заново
function restartGame(){
 const m0=mode;
 try{
  $('end').style.display='none';$('end').dataset.d='';
  if(net.host){H=null} S=null;
  if(world&&world.parent){try{scene.remove(world)}catch(e){}}
  if(myMesh&&myMesh.parent)try{scene.remove(myMesh)}catch(e){}
  if(pcar&&pcar.parent)try{scene.remove(pcar)}catch(e){}pcar=null;
  TRL.forEach(o=>{try{scene.remove(o.g)}catch(e){}});TRL.length=0;
  PTS.forEach(o=>{try{scene.remove(o.sp)}catch(e){}});PTS.length=0;
  if(pcar){try{scene.remove(pcar)}catch(e){}pcar=null}
  if(cgCarMk){try{scene.remove(cgCarMk)}catch(e){}cgCarMk=null}
  for(const g of BZART)try{scene.remove(g)}catch(e){};BZART.length=0;
  syncBonusArt.sig=null;
  cutT=0;shakeT=0;me.land=false;me.y=20;me.x=0;me.z=0;me.vy=0;cr=null;bc=null;auto=null;role=0;
  playing=false;
 }catch(e){}
 if(CAMPAIGN)cgStart(LV);else{net.id='h';lobby={h:{name:nick(),skin:skin}};startHost2(m0)}
}
function cgRestart(){restartGame()}
function cgNext(){if(LV>=cgUnlocked()){cgSave(Math.max(CGDONE,LV+1));CGDONE=Math.max(CGDONE,LV+1)}LV=Math.min(CG.length-1,LV+1);try{localStorage.pg_cglv=LV}catch(e){}location.href=location.pathname}
function cgToMenu(){CAMPAIGN=0;location.href=location.pathname}
const cgKey=()=>'pg_cg_'+(cur||'guest');
function cgLoad(){try{return Math.max(0,Math.min(CG.length-1,(JSON.parse(localStorage[cgKey()]||'{"done":0}')).done|0))}catch(e){return 0}}
function cgSave(n){try{localStorage[cgKey()]=JSON.stringify({done:n})}catch(e){}}
let CGDONE=0; // сколько уровней пройдено (загружается при входе)
const cgUnlocked=()=>Math.min(CG.length-1,CGDONE);
const cgCur=()=>CG[Math.max(0,Math.min(CG.length-1,LV))];
// «боссы» уровня: сколько целей снято у хоста (H.cg) / у клиента (S.cg)
const STG_OK=()=>mode==='school'||(LV>0);
function cgPanel(){const un=cgUnlocked();let h='<div style="margin-bottom:6px">Уровень '+(LV+1)+' из '+CG.length+' — <b>'+esc(cgCur().name)+'</b></div>';
 h+='<div style="color:#fc6;font-size:14px;margin-bottom:8px">🎯 '+esc(cgCur().boss)+': снять целей '+Math.max(0,Math.min(3-(H&&H.cg?H.cg:0),3))+'</div>';
 h+='<div style="font-size:13px;color:#9ff">'+esc(cgCur().sub)+'</div>';return h}
function cgMenuHtml(){const un=cgUnlocked();let h='';
 for(let i=0;i<CG.length;i++){const done=i<CGDONE,open=i<=un;
  h+='<div style="display:flex;align-items:center;gap:8px;margin:3px 0;opacity:'+(open?1:.45)+'">'
   +'<span style="width:22px">'+(done?'✅':open?'▶️':'🔒')+'</span>'
   +'<b style="flex:1;text-align:left">'+(i+1)+'. '+esc(CG[i].name)+'</b>'
   +'<span style="font-size:12px;color:#9ff">'+esc(CG[i].boss)+'</span>'
   +(open?'<button data-buy="'+i+'" data-mode="lvl" style="font-size:12px;padding:3px 8px">'+(done?'Повторить':'Играть')+'</button>':'')+'</div>'}
 return h}
// ---------- net / state ----------
const net={host:true,peer:null,conns:{},conn:null,id:'h',code:''};let lobby={},playing=false,H=null,S=null,myMesh,maxP=2;
const me={x:0,y:20,z:0,yaw:0,sp:12,vy:0,roll:0};
const stat=t=>$('stat').textContent=t||'';
function newP(id,name,sk,bot){return{id,name,skin:sk,hp:100,sc:0,stam:100,lives:3,ammo:mode==='duel'?8:3,food:0,fn:0,boost:0,cd:0,at:0,dead:0,grab:null,hits:0,lifts:0,al:0,rs:0,x:0,y:20,z:0,yaw:0,bot}}
function spawn(p,i){if(mode==='hunt'){if(p.role===2){p.x=(R()-.5)*20;p.z=-34;p.y=.65;p.yaw=0}else{p.x=(R()-.5)*20;p.z=34;p.y=16;p.yaw=Math.PI}return}
if(mode==='duel'){p.x=i?32:-32;p.z=0;p.y=44;p.yaw=i?-Math.PI/2:Math.PI/2}else{const k=i%4;p.x=[-6,6,-2,2][k];p.z=[18,18,26,26][k];p.y=12;p.yaw=Math.PI}}
function startGame(){if(CAMPAIGN)mode=cgCur().mode;else LV=0;applyGQ();fit();cutT=0;build(mode);deco(mode);if(ST(mode))mkTraffic();freezeWorld();renderer.shadowMap.needsUpdate=true;D0=null;T0=tm;$('menu').style.display='none';$('hud').style.display='block';try{$('cgl').style.display=(CAMPAIGN||mode==='yard'||mode==='school')?'block':'none'}catch(e){}$('bg').textContent=mode==='duel'?'ОГОНЬ 🦅':mode==='hunt'?'СБРОС 💩':'СХВАТИТЬ 🦅';$('aim').style.display=isTouch?'none':(mode==='duel'?'block':'none');
myMesh=makePigeon(lobby[net.id]?lobby[net.id].skin:skin);scene.add(myMesh);playing=true;if(net.host){hostInit();const p=H.players.h;Object.assign(me,{x:p.x,y:p.y,z:p.z,yaw:p.yaw})}else if(mode==='duel')Object.assign(me,{x:32,y:44,z:0,yaw:-Math.PI/2});else Object.assign(me,{x:4,y:12,z:18,yaw:Math.PI});if(mode==='school'){SFX.bell();for(let i=0;i<7;i++){const f=makePigeon(i%4);f.userData.fl=1;scene.add(f);flock.push(f)}}
if(CAMPAIGN){const c=cgCur();msg('УРОВЕНЬ '+(c.id+1)+'/'+CG.length+': '+c.name,2600)}
SFX.coo();vox('start');msg(mode==='duel'?'Дуэль! До 5 фрагов':mode==='hunt'?'Охота! До 3 побед':mode==='school'?'СРЫВ ЛИНЕЙКИ: бомби сотрудников!':'ЗАКИДАЙ ЛЮДЕЙ: жми СБРОС над толпой. Кольцо зелёное — попадёшь',4200);
try{if(!localStorage.pg_tip){localStorage.pg_tip=1;setTimeout(()=>msg(isTouch?'💩 СБРОС — бомбишь людей (это и есть очки). СХВАТИТЬ — поднимаешь человека, если подлетишь на 5 м':'СБРОС — F/ПКМ — бомбишь людей, это и есть очки. СХВАТИТЬ — E/ЛКМ — поднять человека, подлетев на 5 м',6500),4300)}}catch(e){}}
const flock=[];
const CHAT=['Помоги!','Иди сюда!','Осторожно, полиция!','Красава! 👍'],STG=['ЭТАП 1: ГИМН — срывай линейку!','ЭТАП 2: РЕЧЬ ДИРЕКТОРА — не дай договорить!','ЭТАП 3: ВРУЧЕНИЕ ГРАМОТ — сорви награды!','ФИНАЛ: ПОСТРОЕНИЕ — устрой хаос!'];
let D0=null,T0=0,mmT=0,mmOn=true,ambT=3,dT=0;const traffic=[];
// ---- ЦЕЛЬ РАУНДА: «ПОГРОМ» 0/25 — прогресс виден всегда, за 25 дают ⭐ ----
function riotGoal(){return 90}
function riotAdd(h,n){h.riot=Math.min(riotGoal(),(h.riot|0)+n)
 if(h.riot>=riotGoal()&&!h.riotDone){h.riotDone=1;h.score+=1500;for(const p of Object.values(h.players))p.sc+=1500/Math.max(1,Object.keys(h.players).length)|0;
  ev('m','*','ПОГРОМ СОБРАН! +1500 ⭐');ev('snd','fanfare');netVox('daily');
  try{if(cur){addPts(150);goalsInc()}}catch(e){}}
}
function stageBreak(){const h=H;if(!STG_OK()||!h||h.stg===undefined)return;h.stb=h.stb||{};if(h.stb[h.stg])return;h.stb[h.stg]=1;h.score+=200;const ps=Object.values(h.players).filter(p=>!p.bot);ps.forEach(p=>p.sc+=200/(ps.length||1)|0);ev('m','*','СРЫВ ЭТАПА! +200');ev('snd','fanfare')}
function scan(p){if(mode!=='hide'||(p.scd||0)>H.t)return;p.scd=H.t+12;let best=null,bd=1e9;for(const q of Object.values(H.players))if(q.role===1&&!q.out){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd){bd=d;best=q}}for(const n of H.npcs)if(n.hum){const d=Math.hypot(n.x-p.x,n.z-p.z);if(d<bd){bd=d;best=n}}
if(!best){ev('m',p.id,'📡 Сканер: людей не найдено');return}let rel=Math.atan2(best.x-p.x,best.z-p.z)-p.yaw;rel=Math.atan2(Math.sin(rel),Math.cos(rel));const w=Math.abs(rel)<.5?'прямо перед тобой':Math.abs(rel)>2.6?'позади':rel<0?'справа':'слева';ev('m',p.id,'📡 Человек примерно в '+Math.max(5,Math.round(bd/5)*5)+' м, '+w+' (сканер через 12 с)');ev('snd','scan')}
// NPC в «замороженном» состоянии (status 4 = в шоке) — подсвечиваем цветом материала, а не подменой меша
const NPC_TINT_CR={};
function tintNpc(d){return NPC_TINT_CR[d]||(NPC_TINT_CR[d]=npcMat(d))}
// видимые метки бонусных целей (кормушка, свадьба, кот, лужа, люк) — одинаково у хоста и клиента
const BZART=[];
function bzMake(bz){const g=new THREE.Group();g.position.set(bz.x,0,bz.z);
 // плавающий маркер: особую цель видно издалека
 {const mk=new THREE.Group(),ic=new THREE.Mesh(new THREE.OctahedronGeometry(.55,0),new THREE.MeshBasicMaterial({color:0xffd23f}));
  mk.add(ic);const rg=new THREE.Mesh(new THREE.TorusGeometry(.85,.07,6,16),new THREE.MeshBasicMaterial({color:0xffffff}));
  rg.rotation.x=Math.PI/2;mk.add(rg);mk.position.y=5.2;mk.name='mk';g.add(mk)}
 if(bz.k==='feeder'){cyl(.09,3.2,0x6b4a2a,-1.1,1.6,0,g);cyl(.09,3.2,0x6b4a2a,1.1,1.6,0,g);box(2.6,.12,1.4,0x8b5a2b,0,3.2,0,g);box(2.4,.1,1.2,0x2e8b3a,0,3.05,0,g);for(let i=0;i<5;i++)SP(g,0xf5deb3,(i-2)*.4,3.3,0,.09)}
 else if(bz.k==='wed'){for(const a of[[-1,-1],[1,-1],[-1,1],[1,1]])cyl(.06,2.4,0xdddddd,a[0]*1.5,1.2,a[1]*1.2,g);
  box(3.4,.12,3,0xffffff,0,2.4,0,g);box(3.5,.4,.15,0xff88aa,0,2.65,-1.5,g);box(3.5,.4,.15,0xff88aa,0,2.65,1.5,g);
  for(const a of[[-1,-1],[1,-1],[-1,1],[1,1]])SP(g,0xffccdd,a[0]*1.4,1.3,a[1]*1.1,.35,.4,.35)}
 else if(bz.k==='cat'){ // толстый чёрный кот: тело, голова, уши, лапы, зелёные глаза
  const body=new THREE.Mesh(new THREE.SphereGeometry(.85,10,8),mat(0x2b2b2b));body.scale.set(1,.75,1.25);body.position.y=.8;g.add(body);
  box(1.5,.55,.75,0x2b2b2b,0,.42,0,g);box(1.45,.2,.8,0x3a3a3a,.02,.7,0,g);
  for(const s of[-1,1])for(const l of[-1,1]){const pw=new THREE.Mesh(bg(.16,.34,.16),mat(0x2b2b2b));pw.position.set(s*.5,.2,l*.26);g.add(pw)}
  SP(g,0x2b2b2b,0,1.15,-.75,.44,.42,.44);SP(g,0x1e1e1e,0,1.28,-1.02,.32,.30,.32);
  for(const s of[-1,1]){const e=new THREE.Mesh(cnG(.12,.28),mat(0x2b2b2b));e.position.set(s*.26,1.60,-.78);g.add(e)}
  for(const s of[-1,1])SP(g,0xffe14d,s*.14,1.30,-1.33,.11,.11,.07);
  const tl=new THREE.Mesh(bg(.16,.16,.9),mat(0x2b2b2b));tl.position.set(0,1.05,.45);tl.rotation.x=.7;g.add(tl)}
 else if(bz.k==='puddle'){const pd=new THREE.Mesh(new THREE.CircleGeometry(bz.r||3,14),new THREE.MeshBasicMaterial({color:0x4a7fb5,transparent:true,opacity:.8}));pd.rotation.x=-Math.PI/2;pd.position.y=.07;g.add(pd)}
 else if(bz.k==='hatch'){const hh=new THREE.Mesh(new THREE.CircleGeometry(.7,12),new THREE.MeshBasicMaterial({color:0x111111}));hh.rotation.x=-Math.PI/2;hh.position.y=.08;g.add(hh);
  for(let i=0;i<8;i++){const b=new THREE.Mesh(bg(.9,.06,.12),mat(0x666666));b.position.set(Math.cos(i)*.5,.1,Math.sin(i)*.5);b.rotation.y=i;g.add(b)}}
 scene.add(g);return g}
// list: [{x,z,cd,k,r}] — у хоста это H.bonuses, у клиента — расшифрованный снапшот
function syncBonusArt(list){const L=list||[];const sig=L.map(b=>b.k+':'+b.x+':'+b.z).join('|');
 if(sig===syncBonusArt.sig){const tt=(typeof performance!=='undefined'?performance.now():Date.now())/1000;for(let i=0;i<L.length;i++){const g=BZART[i];if(!g)continue;const mk=g.getObjectByName('mk');if(mk){mk.position.y=5.2+Math.sin(tt*2+i)*.35;mk.rotation.y=tt*1.6+i;mk.visible=!L[i].cd}const ready=!L[i].cd;
  g.traverse(o=>{if(o.material&&o.material.transparent!==undefined){o.material.transparent=!ready;o.material.opacity=ready?1:.3}})}return}
 syncBonusArt.sig=sig;for(const g of BZART)scene.remove(g);BZART.length=0;
 for(const b of L)BZART.push(bzMake(b))}
function freezeWorld(){const bzl=H?H.bonuses:[];for(const bz of bzl)bz.art=bzMake(bz);syncBonusArt.sig=bzl.map(b=>b.k+':'+b.x+':'+b.z).join('|');BZART.length=0;for(const bz of bzl)if(bz.art)BZART.push(bz.art);treeCrFlush();sbFlushTex();sbFlush();treeCrFlush();sbFlushTex();sbFlush();world.traverse(o=>{if(o!==world){o.matrixAutoUpdate=false;o.updateMatrix()}})}
function mkTraffic(){SB_LOCK=true;traffic.length=0;const cs=[0xcc3333,0x2266cc,0xeeeeee,0xddcc22,0x22aa66,0x884488,0xff8800,0x333333];for(let i=0;i<8;i++){car(0,0,cs[i]);const o=cars.pop();col.pop();world.remove(o.g);scene.add(o.g);const t={g:o.g,v:8+R()*4,hn:0};if(i<5){const sd=i%2?1:-1;t.ax='z';t.lane=sd*3.5;t.dir=-sd;t.p=-90+i*40;o.g.rotation.y=t.dir<0?Math.PI/2:-Math.PI/2}else{const sd=i%2?1:-1;t.ax='x';t.lane=sd*6.5;t.dir=-sd;t.p=-80+(i-5)*60;o.g.rotation.y=t.dir>0?0:Math.PI}traffic.push(t)}SB_LOCK=false}
function trafficTick(dt){for(const t of traffic){t.p+=t.dir*t.v*dt;if(t.dir>0&&t.p>104)t.p=-104;else if(t.dir<0&&t.p<-104)t.p=104;// лёгкое покачивание кузова на неровностях — машины не «едут по рельсам»
if(t.ax==='z')t.g.position.set(t.lane,0,t.p);else t.g.position.set(t.p,0,t.lane);
t.g.position.y=Math.abs(Math.sin(t.p*.35))*0.03;
if(t.ax==='z')t.g.rotation.z=Math.sin(t.p*.55)*0.012;else t.g.rotation.x=Math.sin(t.p*.55)*0.012;t.hn-=dt;if(t.hn<=0&&Math.hypot(t.g.position.x-me.x,t.g.position.z-me.z)<12&&R()<.02){t.hn=8;SFX.horn()}}}
function ambTick(dt){ambT-=dt;if(ambT>0)return;ambT=2.5+R()*4;if(mode==='duel')return;if(R()<.7)SFX.chirp();else if(ST(mode)&&R()<.5)SFX.horn()}
function dayTick(dt){dT-=dt;if(dT>0)return;dT=.5;if(mode==='duel'||mode==='hunt'||!scene.background)return;if(!D0)D0={bg:scene.background.clone()};const k=Math.min(1,Math.max(0,(S?S.tm:tm-T0)/180)),cc=D0.bg.clone().lerp(new THREE.Color(0xf0a060),Math.min(1,k*1.5)*.8);if(k>.7)cc.lerp(new THREE.Color(0x2c3358),(k-.7)/.3*.6);scene.background.copy(cc);if(scene.fog)scene.fog.color.copy(cc);hemi.intensity=.95-.4*k;sun.intensity=.55-.25*k;sun.color.setRGB(1,1-.25*k,1-.5*k)}
const mmW=isTouch?120:160,mmC=document.createElement('canvas');mmC.width=mmC.height=mmW;mmC.style.cssText='position:fixed;right:8px;top:'+(isTouch?70:90)+'px;width:'+mmW+'px;height:'+mmW+'px;border-radius:10px;border:2px solid rgba(255,255,255,.55);pointer-events:none;z-index:6;display:none';document.body.appendChild(mmC);const mmX=mmC.getContext('2d');
const xb=document.createElement('div');xb.style.cssText='position:fixed;left:50%;top:6px;transform:translateX(-50%);display:none;gap:6px;z-index:7';
const mkB=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='font-size:18px;padding:4px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.5);background:rgba(0,0,0,.45);color:#fff';b.onclick=e=>{e.stopPropagation();f()};b.ontouchstart=e=>e.stopPropagation();xb.appendChild(b);return b};
const chatP=document.createElement('div');chatP.style.cssText='position:fixed;left:50%;top:46px;transform:translateX(-50%);display:none;flex-direction:column;gap:4px;z-index:7';
CHAT.forEach((t,i)=>{const b=document.createElement('button');b.textContent=(i+1)+'. '+t;b.style.cssText='font-size:14px;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.4);background:rgba(0,0,0,.6);color:#fff';b.onclick=()=>{send('chat'+(i+1));chatP.style.display='none'};b.ontouchstart=e=>e.stopPropagation();chatP.appendChild(b)});
mkB('💬',()=>{chatP.style.display=chatP.style.display==='flex'?'none':'flex'});const scB=mkB('📡',()=>send('scan'));mkB('🗺',()=>{mmOn=!mmOn});document.body.append(xb,chatP);
function MB(){return ST(mode)?[-118,118,-114,114]:mode==='school'?[-75,75,-50,100]:[-62,62,-68,68]}
// статичный слой мини-карты (фон + дома) рисуется один раз, поверх — только точки
const mmBase=document.createElement('canvas');mmBase.width=mmBase.height=mmW;let mmBaseFor='';
function drawMMBase(b,w,d,sc,X,Z){const c=mmBase.getContext('2d');
c.clearRect(0,0,mmW,mmW);c.fillStyle='rgba(20,30,25,.55)';c.fillRect(0,0,mmW,mmW);c.fillStyle='rgba(40,55,65,.75)';c.fillRect(X(b[0]),Z(b[2]),w*sc,d*sc);
c.fillStyle='rgba(150,150,160,.8)';for(const q of col)if(q.t>=3)c.fillRect(X(q.x0),Z(q.z0),Math.max(1,(q.x1-q.x0)*sc),Math.max(1,(q.z1-q.z0)*sc))}
function drawMM(){xb.style.display=playing?'flex':'none';scB.style.display=mode==='hide'&&role!==1?'':'none';if(!playing||!S||!mmOn||mode==='duel'||mode==='hunt'){mmC.style.display='none';return}mmC.style.display='block';
const b=MB(),w=b[1]-b[0],d=b[3]-b[2],sc=Math.min(mmW/w,mmW/d),ox=(mmW-w*sc)/2-b[0]*sc,oz=(mmW-d*sc)/2-b[2]*sc,X=x=>x*sc+ox,Z=z=>z*sc+oz,c=mmX,dot=(x,z,r,cl)=>{c.fillStyle=cl;c.beginPath();c.arc(X(x),Z(z),r,0,7);c.fill()};
const bf=mode+'|'+w+'|'+d+'|'+col.length;if(mmBaseFor!==bf){mmBaseFor=bf;drawMMBase(b,w,d,sc,X,Z)}
c.clearRect(0,0,mmW,mmW);c.drawImage(mmBase,0,0);
for(const n of S.n){if(n[8])continue;dot(n[0],n[2],1.6,n[6]?'#4aa3ff':n[4]?'#ff9a1f':n[5]?'#ff7ad9':n[7]?'#2de0c0':'rgba(255,255,255,.85)')}
const pl=1+Math.sin(tm*6)*.4;for(const n of S.n)if(n[8])dot(n[0],n[2],3*pl,n[8]===1?'#ffd23f':'#ffa04a');
for(const a of S.p){if(a[0]===net.id||a[12])continue;if(mode==='hide'&&a[18]===1&&role!==1)continue;dot(a[1],a[3],2.4,'#5cff7a')}
if(S.pc)dot(S.pc[0],S.pc[1],3,'#4aa3ff');
c.save();c.translate(X(me.x),Z(me.z));c.rotate(Math.PI-me.yaw);c.fillStyle='#ff3b3b';c.beginPath();c.moveTo(0,-5);c.lineTo(3.5,4);c.lineTo(-3.5,4);c.closePath();c.fill();c.restore()}
const ST=m=>m==='yard'||m==='hide',SM=m=>m==='yard'||m==='hide'||m==='hunt',ICE=[{urls:'stun:stun.yandex.ru:3478'},{urls:'stun:stun.sipnet.ru:3478'},{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'},{urls:['turn:free.expressturn.com:3478','turn:free.expressturn.com:3478?transport=tcp'],username:'000000002110108863',credential:'XpcVA1FUXc8kTXrXWpO9/zVCU08='}];let role=0,auto=null,pcar=null,cur='';
// ---- login / profile ----
const US=()=>{try{return JSON.parse(localStorage.pg_users||'{}')}catch(e){return{}}},hs=s=>{let x=5381;for(const c of s)x=(x*33^c.charCodeAt(0))>>>0;return x.toString(36)},nick=()=>cur||$('nick').value||'Голубь';
// очки за каждый раунд: 1 за 4 очка хаоса (минимум 5); на них покупаются скины
function addCoins(n){if(!cur||!n)return;try{const u=US();if(u[cur]){u[cur].coins=Math.max(0,(u[cur].coins|0)+n);localStorage.pg_users=JSON.stringify(u)}}catch(e){}}
// «Очки» — внутренняя валюта магазина. Начисляются за раунды и задания, тратятся на скины.
function addPts(n){if(!cur||!n)return;try{const u=US();if(u[cur]){u[cur].pts=Math.max(0,(u[cur].pts|0)+Math.round(n));(u[cur].ptsLive=(u[cur].ptsLive|0)+Math.round(n));localStorage.pg_users=JSON.stringify(u)}}catch(e){}}
function coins(){try{const u=US();return cur&&u[cur]?u[cur].pts|0:0}catch(e){return 0}}
function owned(){try{const u=US();return cur&&u[cur]?(u[cur].own||[0]):[0]}catch(e){return[0]}}
// купить скин за очки (кроме того, для части скинов нужно выполнить задания)
function buySkin(i){if(i<=0||i>=SKINS.length)return false;
 const o=owned();if(o.includes(i))return false;
 if(goalsDone()<(SKINS[i][2]||0))return false;
 const c=coins(),price=SKINS[i][1]|0;if(c<price)return false;
 try{const u=US();u[cur].pts=c-price;u[cur].own=o.concat([i]);localStorage.pg_users=JSON.stringify(u)}catch(e){return false}
 return true}
const PTEST=()=>{try{return !net.host||net.id==='h'}catch(e){return false}};
function saveRec(sc){if(!cur)return;try{const u=US();if(u[cur]&&sc>u[cur].best){u[cur].best=sc;localStorage.pg_users=JSON.stringify(u)}}catch(e){}
 addPts(Math.max(5,Math.round((sc||0)/4)));stInc({games:1});dailyProgress(null,sc||0)}
// статистика профиля
function st(){try{const u=US();return cur&&u[cur]?(u[cur].st||{}):{}}catch(e){return{}}}
function stInc(obj){if(!cur)return;try{const u=US();if(u[cur]){const q=u[cur].st||(u[cur].st={});for(const k in obj)q[k]=(q[k]|0)+obj[k];localStorage.pg_users=JSON.stringify(u)}}catch(e){}}
// ----- ежедневные задания (3 штуки, обновляются раз в сутки) -----
// n — сколько нужно для выполнения задания; q — сколько даёт одно игровое событие
const DAILY_POOL=[
 {k:'hits',n:20,q:1,txt:'Облить 20 человек',rw:150},
 {k:'cars',n:3,q:1,txt:'Облить 3 машины',rw:120},
 {k:'combo',n:5,q:1,txt:'Сделать комбо из 5 попаданий',rw:130},
 {k:'lift',n:3,q:1,txt:'Поднять 3 человек в воздух',rw:120},
 {k:'bonus',n:3,q:1,txt:'Попасть по особой цели 3 раза',rw:100},
 {k:'score',n:2500,q:0,txt:'Набрать 2500 очков за раунд',rw:200},
 {k:'feed',n:4,q:1,txt:'Склевать 4 вкусняшки',rw:80}
];
function dayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function dailyLoad(){if(!cur)return null;try{const u=US(),q=u[cur];if(!q)return null;
 if(!q.daily||q.daily.day!==dayKey()){const pool=DAILY_POOL.slice().sort(()=>R()-.5).slice(0,3);
  q.daily={day:dayKey(),items:pool.map(p=>({k:p.k,need:p.n,q:p.q||1,rw:p.rw,txt:p.txt,got:0,ok:0})),done:0};
  localStorage.pg_users=JSON.stringify(u)}
 return q.daily}catch(e){return null}}
function dailyProgress(k,val){const d=dailyLoad();if(!d||!cur)return;
 let changed=false;
 for(const it of d.items){if(it.ok)continue;
  if(k&&it.k===k)it.got+=(val||1)*(it.q||1);
  else if(!k&&it.k==='score'&&val>=it.need)it.got=Math.max(it.got,val);
  if(it.got>=it.need){it.ok=1;it.got=it.need;d.done++;changed=true;addPts(it.rw);
   goalsInc();
   msg('ЗАДАНИЕ ВЫПОЛНЕНО: '+it.txt+' +'+it.rw+'⭐ — загляни в магазин скинов!',3000);SFX.fanfare();try{vox('daily',true)}catch(e){}}}
 if(k!==null||changed){try{const u=US();u[cur].daily=d;localStorage.pg_users=JSON.stringify(u)}catch(e){}}}
function dailyPanel(){const d=dailyLoad();if(!d)return '<div>Войдите в профиль, чтобы получать задания.</div>';
 const rows=d.items.map(it=>'<div style="margin:4px 0">'+(it.ok?'✅':'▫️')+' '+esc(it.txt)+' — <b>'+Math.min(it.got,it.need)+'/'+it.need+'</b> <span style="color:#9f9">(+'+it.rw+'⭐)</span></div>').join('');
 const nx=SKINS.findIndex((k,i)=>i>0&&!skinOk(i));
 return '<div style="margin-bottom:8px">Серия дня: выполнено <b>'+d.done+' из '+d.items.length+'</b>. Новые задания — после полуночи.</div>'+rows+
 '<div style="margin-top:8px;color:#fc6">Очки ⭐: <b>'+coins()+'</b> | Заданий всего: <b>'+goalsDone()+'</b></div>'+
 '<div style="margin-top:6px;color:#9ff">'+(nx>0?'Следующий скин «'+esc(SKINS[nx][0])+'»: '+needTxt(nx)+'.':'Все скины открыты! 🎉')+'</div>'}
try{$('lg').value=localStorage.pg_cur||''}catch(e){}
const best=()=>{try{const u=US();return cur&&u[cur]?u[cur].best|0:0}catch(e){return 0}};
function recText(){const nx=SKINS.findIndex((k,i)=>i>0&&!skinOk(i)),q=st();
 return 'Профиль: '+cur+' | 🎯 заданий: '+goalsDone()+' | ⭐ очки: '+coins()
 +' | Рекорд: '+best()+(nx>0?' | след. скин «'+SKINS[nx][0]+'» — '+needTxt(nx):' | все скины открыты!')
 +((q.lifts||q.cars)?' | поднято: '+(q.lifts|0)+', машин: '+(q.cars|0):'')}
// скины открываются за закрытые задания дня (всего за всё время)
function goalsDone(){try{const u=US();return cur&&u[cur]?(u[cur].goals|0):0}catch(e){return 0}}
function goalsInc(){if(!cur)return;try{const u=US();if(u[cur]){u[cur].goals=(u[cur].goals|0)+1;localStorage.pg_users=JSON.stringify(u)}}catch(e){}}
const skinOk=i=>i===0||owned().includes(i);
// подсказка «чего не хватает до скина»
function needTxt(i){const g=SKINS[i][2]||0,left=g-goalsDone();
 if(left>0)return 'нужно заданий: '+goalsDone()+'/'+g;
 const miss=(SKINS[i][1]|0)-coins();return miss>0?'не хватает '+miss+'⭐':'можно купить';}
function renderSkins(){const bs=best(),box_=$('skins');box_.innerHTML='';if(skin>0&&!skinOk(skin))skin=0;
 SKINS.forEach((k,i)=>{const b=document.createElement('button'),ok=skinOk(i);
  b.textContent=ok?k[0]:'🔒 '+k[0]+' — '+(SKINS[i][1]|0)+'⭐'+(SKINS[i][2]?' + '+SKINS[i][2]+' зад.':'');
  b.disabled=!ok;b.classList.toggle('on',i===skin);
  b.onclick=()=>{if(!ok)return;skin=i;try{localStorage.pg_skin=skin}catch(e){}renderSkins()};box_.appendChild(b)})}
try{const sv=+localStorage.pg_skin;if(sv>=0&&sv<SKINS.length&&skinOk(sv))skin=sv}catch(e){}
// ---- магазин скинов: покупка за очки, часть — ещё и за задания ----
function shopPanel(){
 let h='<div style="margin-bottom:6px">⭐ Очки: <b>'+coins()+'</b> <span style="color:#9ff">(даются за каждый раунд и за задания дня)</span></div>';
 h+='<div style="margin-bottom:8px">🎯 Заданий выполнено: <b>'+goalsDone()+'</b></div>';
 SKINS.forEach((k,i)=>{const has=skinOk(i),price=k[1]|0,g=k[2]|0;
  const canG=goalsDone()>=g,canP=coins()>=price,canBuy=!has&&canG&&canP;
  h+='<div style="display:flex;align-items:center;gap:8px;margin:5px 0">'+
   '<div style="flex:1">'+(has?'✅ ':'🔒 ')+esc(k[0])+(i===skin?' <span style="color:#7f7">(выбран)</span>':'')+
    (has?' <span style="color:#9f9;font-size:13px">куплен</span>'
        :' <span style="color:#9ff;font-size:13px">'+price+'⭐'+(g?' + заданий '+Math.min(goalsDone(),g)+'/'+g:'')+'</span>')+'</div>'+
   (has
     ?(i===skin?'':'<button data-buy="'+i+'" data-mode="pick" style="font-size:13px;padding:4px 10px">Выбрать</button>')
     :'<button data-buy="'+i+'" data-mode="buy" '+(canBuy?'':'disabled')+' style="font-size:13px;padding:4px 10px">'+
        (canG?(canP?('Купить '+price+'⭐'):('нужно '+(price-coins())+'⭐')):('нужно зад. '+g))+'</button>')+
   '</div>'});
 h+='<div style="margin-top:8px;font-size:13px;color:#9ff">Очки начисляются за каждый раунд (задания дают ещё больше). Скины «Пират», «Космонавт» и «Золотой король» дополнительно требуют выполненных заданий.</div>';
 return h}
function cgStart(n){LV=Math.max(0,Math.min(CG.length-1,n|0));CAMPAIGN=1;try{localStorage.pg_cglv=LV;localStorage.pg_cg=1}catch(e){}
 try{fs()}catch(e){}net.id='h';lobby={h:{name:nick(),skin}};startHost2()}
function startHost2(m){mode=m||cgCur().mode;startGame();refreshMP()}
function cgOpen(){openPanel('🎮 Кампания: '+CG.length+' уровней',cgMenuHtml()+'<div style="margin-top:10px;font-size:13px;color:#9ff">Пройди уровень — откроется следующий. За каждый уровень дают ⭐ очки.</div>')}
function openPanel(title,html){
 $('ptl').textContent=title;$('pbody').innerHTML=html;$('panel').style.display='block';
 $('pbody').querySelectorAll('button[data-buy]').forEach(b=>{b.onclick=()=>{
  const i=+b.dataset.buy;
  if(b.dataset.mode==='lvl'){cgStart(i);return}
  if(b.dataset.mode==='buy'){
   if(buySkin(i)){msg('Куплено: '+SKINS[i][0],1800);skin=i;try{localStorage.pg_skin=skin}catch(e){}renderSkins();openPanel(title,shopPanel());return}
   msg(goalsDone()<(SKINS[i][2]||0)?('Нужно заданий: '+goalsDone()+'/'+SKINS[i][2]):'Не хватает очков',1700);return}
  if(!skinOk(i))return;
  skin=i;try{localStorage.pg_skin=skin}catch(e){}msg('Скин выбран: '+SKINS[i][0],1500);
  renderSkins();openPanel(title,shopPanel())}})}
renderSkins();
$('bCamp').onclick=()=>cgOpen();
$('bDaily').onclick=()=>{openPanel('📅 Задания дня',dailyPanel())};
$('bShop').onclick=()=>{openPanel('🛒 Магазин скинов',shopPanel())};
$('pclose').onclick=()=>{$('panel').style.display='none'};
$('bLogin').onclick=()=>{const l=$('lg').value.trim().slice(0,12),p=$('pw').value;if(l.length<2||p.length<3){$('lerr').textContent='Логин от 2 символов, пароль от 3';return}const u=US();if(u[l]&&u[l].h!==hs(p)){$('lerr').textContent='Неверный пароль';return}if(!u[l])u[l]={h:hs(p),best:0};try{localStorage.pg_users=JSON.stringify(u);localStorage.pg_cur=l}catch(e){}cur=l;CGDONE=cgLoad();try{const sv=localStorage.pg_cg;if(sv){const nv=+(localStorage.pg_cglv||0);if(sv==='1'&&nv>=0&&nv<=cgUnlocked())setTimeout(()=>cgStart(nv),400)}}catch(e){}$('nick').value=l;$('nick').readOnly=true;$('login').style.display='none';$('rec').textContent=recText();renderSkins();startMP()};
$('pw').addEventListener('keydown',e=>{if(e.key==='Enter')$('bLogin').click()});
function fs(){try{const e=document.documentElement;e.requestFullscreen&&e.requestFullscreen().catch(()=>{})}catch(e){}try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}
function lose(t){if($('end').dataset.d)return;if(bc){bc.pend=t;return}vox('lose');try{stat('')}catch(e){}$('end').dataset.d=1;
 const m=S&&S.p.find(a=>a[0]===net.id);m&&saveRec(m[6]);
 if(!CAMPAIGN&&H)try{saveRec(H.score|0)}catch(e){}
 const html=CAMPAIGN?'<h1>'+esc(t)+'</h1>':endHtmlCommon(S,t);
 $('end').innerHTML=html+'<h2 style="color:#ffd23f">'+esc(CAMPAIGN?'':loseLine(t))+'</h2>'+(CAMPAIGN?cgEndBtns(0):'<div class="row" style="justify-content:center"><button onclick="restartGame()">ЕЩЁ РАЗ</button><button onclick="cgToMenu()">Меню</button></div>');
 $('end').style.display='flex'}
// ---- network: PeerJS (WebRTC P2P, без своего сервера) ----
// Хост (тот, кто даёт свой ID) считает мир и шлёт снапшоты; клиент шлёт свою позицию и действия.
const NETMAX=4;let peer=null,hostConn=null,connT=0,idTries=0,autoJoin=null;
var MANL=[],MANCUR=null;const manAnyOpen=()=>MANL.some(s=>s.open);
function tx(d,id){try{if(net.host){if(id){const c=net.conns[id];c&&c.open&&c.send(d)}else for(const k in net.conns){const c=net.conns[k];c&&c.open&&c.send(d)}}else hostConn&&hostConn.open&&hostConn.send(d)}catch(e){}}
net.conn={get open(){return !!(hostConn&&hostConn.open)},send:d=>{try{hostConn.send(d)}catch(e){}}};
function mpNote(t){stat(t)}
function showLobby(v){try{const man=$('nmethod').value==='manual';$('lobby').style.display=v?'block':'none';if(v&&man&&typeof manShow==='function')manShow(true)}catch(e){}}
function refreshMP(){const man=manIsOn(),n=Object.keys(net.conns).length,linked=net.host?(n>0||manAnyOpen()):!!(hostConn&&hostConn.open),up=!!(peer&&!peer.destroyed&&!peer.disconnected),st=linked?'on':(man||up)?'wait':'off';
const s=$('mpSt');s.textContent=st==='on'?'🟢 В сети':st==='wait'?'🟡 Ожидание':'🔴 Отключен';
const cl=!net.host;['bSolo','bHost','bJoin'].forEach(i=>$(i).disabled=cl);$('bStart').style.display=cl?'none':'';
if(cl||n>0||(net.host&&man)){showLobby(true);$('lcode').textContent=cl?'Подключено к '+net.hostId:(man?'Прямое подключение (без сервера)':'ID комнаты: '+(peer?peer.id:''))}updLobby()}
function updLobby(){const l=$('lpl');if(!l)return;
if(!net.host){l.innerHTML='✅ Подключено к хосту. Ждём, пока хост нажмёт СТАРТ…';return}
const names=Object.keys(net.conns).map(k=>lobby[k]?esc(lobby[k].name):'друг');if(manAnyOpen()&&lobby['man-guest'])names.push(esc(lobby['man-guest'].name)+' (прямое)');
{const mm=$('mode')?$('mode').value:'',tot=1+names.length;
 const w=document.getElementById('mpw');if(w)w.textContent=((mm==='duel'||mm==='hunt')&&tot>2)?'⚠️ Дуэль и охота — на двоих. Втроём-вчетвером играйте в «Улицу», «Линейку» или «Прятки».':''}
l.innerHTML='Игроков: '+(1+names.length)+' из '+NETMAX+(names.length?'<br>Друзья: <b>'+names.join(', ')+'</b>':'<br>Ждём друзей… отправьте им ID комнаты')}
function initPeer(){if(peer)return;
if(typeof Peer==='undefined'){mpNote('Библиотека PeerJS не загрузилась (CDN недоступен). Смените сеть и обновите страницу');refreshMP();return}
const id='golub-'+(10000+Math.floor(R()*90000));let p;
try{p=peer=new Peer(id,{debug:0,config:{iceServers:ICE}})}catch(e){peer=null;mpNote('Ошибка PeerJS: '+e.message);refreshMP();return}
p.on('open',pid=>{mpNote('Готово! ID комнаты: '+pid);refreshMP();if(autoJoin){const a=autoJoin;autoJoin=null;$('code').value=a;connectTo(a)}});
p.on('connection',onIncoming);
p.on('disconnected',()=>{refreshMP();setTimeout(()=>{try{if(peer===p&&!p.destroyed)p.reconnect()}catch(e){}},2000)});
p.on('close',refreshMP);
p.on('error',e=>{if(e.type==='unavailable-id'&&idTries++<5){peer=null;try{p.destroy()}catch(x){}initPeer();return}
if(e.type==='peer-unavailable'){clearTimeout(connT);if(hostConn&&!hostConn.open)hostConn=null;mpNote('Комната не найдена. Проверьте ID: хост должен быть онлайн')}
else if(['network','server-error','socket-error','socket-closed'].includes(e.type))mpNote('Нет связи с сервером PeerJS. Проверьте интернет');
else if(e.type==='browser-incompatible')mpNote('Браузер не поддерживает WebRTC');else mpNote('Ошибка сети: '+e.type);refreshMP()})}
function connectTo(fid){fid=String(fid||'').trim().toLowerCase();
if(!peer||!peer.open){mpNote('Ждём подключения к серверу PeerJS…');return}
if(!/^golub-\d{5}$/.test(fid)){mpNote('ID должен быть вида golub-12345');return}
if(fid===peer.id){mpNote('Это ваш собственный ID — введите ID друга');return}
if(playing){mpNote('Идёт игра: подключаться можно только из меню. Пусть друг подключится к вам');return}
if(hostConn||Object.keys(net.conns).length){mpNote('Соединение уже есть');return}
mpNote('Подключаемся к '+fid+'…');let c;
try{c=hostConn=peer.connect(fid,{reliable:true,serialization:'json'})}catch(e){hostConn=null;mpNote('Ошибка: '+e.message);return}
clearTimeout(connT);connT=setTimeout(()=>{if(hostConn===c&&!c.open){try{c.close()}catch(e){}hostConn=null;mpNote('Не удалось соединиться (сеть/NAT). Повторите или смените сеть');refreshMP()}},20000);
c.on('open',()=>{clearTimeout(connT);if(hostConn!==c)return;net.host=false;net.id=peer.id;net.hostId=fid;lobby={};try{c.send({t:'hello',name:nick(),skin})}catch(e){}mpNote('Соединено! Ждём ответа хоста…');refreshMP()});
c.on('data',d=>onMsg(d,fid,c));c.on('close',()=>onLeave(fid,c));c.on('error',()=>onLeave(fid,c));refreshMP()}
function onIncoming(c){
if(!net.host||hostConn){c.on('open',()=>{try{c.send({t:'full',r:'Этот игрок сам подключён к другой комнате'})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},400)});return}
c.on('open',()=>{setTimeout(()=>{if(!lobby[c.peer]&&c.open){try{c.close()}catch(e){}}},8000)});
c.on('data',d=>onMsg(d,c.peer,c));c.on('close',()=>onLeave(c.peer,c));c.on('error',()=>onLeave(c.peer,c))}
// второй игрок заходит в уже идущую игру хоста (соло -> совместный режим)
function lateJoin(id){if(!H||H.over)return false;
if(mode==='hunt'){const b=H.players.bot,r=b?b.role|0:0;delete H.players.bot;for(const q of Object.values(H.players)){q.sc=0;q.hp=100;q.dead=0;q.ammo=cap(q);spawn(q,0)}const p=H.players[id]=newP(id,lobby[id].name,lobby[id].skin);p.role=r;p.ammo=cap(p);spawn(p,1);H.t=0;for(const q of Object.values(H.players))ev('tp',q.id,q.x,q.y,q.z,q.yaw);return true}
if(mode==='duel'){delete H.players.bot;for(const q of Object.values(H.players)){q.sc=0;q.hp=100;q.dead=0;q.ammo=8}}
const p=H.players[id]=newP(id,lobby[id].name,lobby[id].skin);spawn(p,1);
if(mode==='hide'){H.npcs.forEach(n=>n.hum=0);p.role=1;p.x=(R()-.5)*30;p.z=(R()-.5)*50;p.y=.65;p.yaw=R()*6;H.ev.push(['tp',p.id,p.x,p.y,p.z,p.yaw])}return true}
function onMsg(d,id,c){if(!d||typeof d!=='object')return;
if(d.t==='hello'&&net.host&&c){const known=!!net.conns[id];
if(!known&&Object.keys(net.conns).length>=NETMAX-1){try{c.send({t:'full',r:'В комнате уже '+(NETMAX-1)+' друга'})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},400);return}
lobby[id]={name:String(d.name||'Гость').slice(0,12),skin:Math.max(0,Math.min(SKINS.length-1,d.skin|0))};
if(playing&&!known&&!lateJoin(id)){delete lobby[id];try{c.send({t:'full',r:'Раунд уже закончился, начните новый'})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},400);return}
net.conns[id]=c;try{c.send({t:'hi'});if(playing)c.send({t:'start',m:mode})}catch(e){}mpNote('Друг подключился: '+lobby[id].name);refreshMP()}
else if(d.t==='hi'&&!net.host){mpNote('Подключено! Ждём старта хоста…');updLobby()}
else if(d.t==='vox'){vox(d.k);return}else if(d.t==='full'){mpNote(d.r||'Комната занята');if(!net.host&&hostConn){const h=hostConn;onLeave(id,h);try{h.close()}catch(e){}}}
else if(d.t==='s'&&net.host&&H&&H.players[id]){const p=H.players[id];p.ack=1;p.x=+d.x;p.y=+d.y;p.z=+d.z;p.yaw=+d.yaw;p.land=d.l|0}
else if(d.t==='a'&&net.host&&H&&H.players[id])act(H.players[id],d.a);
else if(d.t==='start'&&!net.host&&!playing&&['yard','school','duel','hide','hunt','cg'].includes(d.m)){CAMPAIGN=d.m==='cg'?1:0;if(d.lv!==undefined)LV=d.lv;mode=d.m==='cg'?'yard':d.m;lobby={};lobby[net.id]={name:nick(),skin};startGame();refreshMP()}
else if(d.t==='w'&&!net.host)applySnap(d.s)}
function onLeave(id,c){
if(net.host){if(!net.conns[id]||(c&&net.conns[id]!==c))return;delete net.conns[id];delete lobby[id];const lp=H&&H.players[id];if(H)delete H.players[id];
if(playing){msg('Друг отключился',2500);if(H&&mode==='hunt'&&lp&&!Object.values(H.players).some(q=>q.bot)){const b=H.players.bot=newP('bot',lp.role===2?'Бот-Охотник':'Бот-Голубь',1,1);b.role=lp.role|0;b.ammo=cap(b);spawn(b,1)}if(H&&mode==='duel'&&!Object.values(H.players).some(q=>q.bot)){const b=H.players.bot=newP('bot','Бот-Гопник',1,1);spawn(b,1)}}
mpNote('Друг отключился')}
else{if(c&&hostConn!==c)return;hostConn=null;
if(playing){stat('Связь с хостом потеряна');msg('Хост отключился…',2000);setTimeout(()=>location.href=location.pathname,1800);refreshMP();return}
net.host=true;net.id='h';net.hostId=null;lobby={};mpNote('Соединение с хостом закрыто')}
refreshMP()}
function copyTxt(t,ok){if(!t||t==='…')return;(navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t):Promise.reject()).then(()=>mpNote(ok),()=>prompt('Скопируйте:',t))}
function startMP(){try{manWire()}catch(e){}if(!manIsOn())initPeer();refreshMP()}
function startHost(){if(!net.host)return;fs();CAMPAIGN=0;mode=$('mode').value;net.id='h';const old=lobby;lobby={h:{name:nick(),skin}};for(const k in net.conns)lobby[k]=old[k]||{name:'Друг',skin:0};
// прямое (без сервера) подключение тоже считаем гостем хоста
if(manAnyOpen()&&old['man-guest'])lobby['man-guest']=old['man-guest'];
if(Object.keys(net.conns).length||manAnyOpen())tx({t:'start',m:mode,cg:CAMPAIGN?1:0,lv:LV});startGame();refreshMP();
try{const man=$('nmethod').value==='manual';if(man)showLobby(false)}catch(e){}}
function _hostBtns(){
$('bSolo').onclick=$('bStart').onclick=startHost;
$('bHost').onclick=()=>{if(!net.host)return;mode=$('mode').value;
if(manIsOn()){showLobby(true);$('lcode').textContent='Прямое подключение (без сервера)';mpNote('Прямой режим: нажмите «1. Я ХОСТ — создать код-приглашение»');refreshMP();return}
if(!peer||!peer.open){mpNote('Ждём подключения к серверу PeerJS…');return}showLobby(true);$('lcode').textContent='ID комнаты: '+peer.id;refreshMP()};
$('bCopy').onclick=()=>{if(manIsOn()){const c=$('offer')&&$('offer').value;copyTxt(c||'','Код-приглашение скопировано');return}copyTxt(location.origin+location.pathname+'?room='+(peer?peer.id:''),'Ссылка-приглашение скопирована')};}
_hostBtns();
$('bJoin').onclick=()=>{let v=$('code').value.trim().toLowerCase();if(/^\d{5}$/.test(v))v='golub-'+v;connectTo(v)};
{const q=new URLSearchParams(location.search).get('room');if(q&&/^golub-\d{5}$/i.test(q.trim()))autoJoin=q.trim().toLowerCase()}
// ================= ВТОРОЙ СПОСОБ СВЯЗИ: прямой WebRTC без сервера =================
// Хост генерирует код-приглашение (SDP+ICE) и присылает другу; друг возвращает код-ответ,
// хост вставляет ответ — канал открыт. Сигнальный сервер не нужен. Слотов у хоста до 3
// (итого 4 игрока). PeerJS остаётся: способ переключается в списке «Связь».
// MANL — все прямые подключения этой вкладки, MANCUR — слот, с которым работает UI.
const enc=s=>{try{return btoa(unescape(encodeURIComponent(s)))}catch(e){return s}};
const dec=s=>{try{return decodeURIComponent(escape(atob(s)))}catch(e){return s}};
const manIsOn=()=>{try{return $('nmethod').value==='manual'}catch(e){return false}};
function manShow(on){const e=$('man');if(e)e.style.display=on?'block':'none'}
function manNote(t){mpNote(t)}
function manUnpack(txt){try{return JSON.parse(dec(String(txt||'').trim()))}catch(e){return null}}
// один слот = одно соединение; интерфейс как у PeerJS DataConnection (open/send/close/id)
function manSlot(asHost){
 const slot={pc:null,ch:null,isHost:!!asHost,id:'man-'+(MANL.length+1),open:false,
  send(d){try{if(slot.ch&&slot.ch.readyState==='open')slot.ch.send(JSON.stringify(d))}catch(e){}},
  close(){try{slot.ch&&slot.ch.close();slot.pc&&slot.pc.close()}catch(e){}}};
 MANL.push(slot);return slot}
function manNewPc(slot){
 if(typeof RTCPeerConnection==='undefined'){manNote('Браузер не поддерживает WebRTC — используйте PeerJS');return null}
 const pc=new RTCPeerConnection({iceServers:ICE});slot.pc=pc;
 pc.onconnectionstatechange=()=>{const st=pc.connectionState;
  if(st==='connected')manNote('Прямое соединение '+slot.id+' установлено!');
  else if(st==='failed')manNote('Прямое соединение '+slot.id+' не удалось — создайте код заново')};
 pc.ondatachannel=e=>{slot.ch=e.channel;manBind(slot,e.channel,false)};
 return pc}
// ждём полный сбор ICE, иначе в коде не будет адресов и друг не подключится
function manWaitIce(pc){return new Promise(res=>{if(pc.iceGatheringState==='complete')return res();
 let done=false;const fin=()=>{if(!done){done=true;res()}};
 pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete')fin()});
 setTimeout(fin,4000)})}
function manMakeOffer(){
 if(MANL.filter(s=>s.isHost).length>=NETMAX-1){manNote('Уже максимум друзей ('+(NETMAX-1)+')');return}
 const slot=manSlot(true);MANCUR=slot;
 slot.pc=manNewPc(slot);if(!slot.pc)return;
 slot.ch=slot.pc.createDataChannel('golub',{ordered:true});manBind(slot,slot.ch,true);
 net.host=true;net.id='h';showLobby(true);
 (async()=>{try{
  const o=await slot.pc.createOffer();await slot.pc.setLocalDescription(o);await manWaitIce(slot.pc);
  $('offer').value=enc(JSON.stringify({t:'offer',v:1,i:slot.id,sdp:slot.pc.localDescription}));
  $('offer').style.display='block';$('bCopyOffer').style.display='inline-block';
  manNote('Код-приглашение для друга '+slot.id+' готов — скопируйте и отправьте');
 }catch(e){manNote('Ошибка WebRTC: '+e.message)}})()}
function manAcceptOffer(){
 const o=manUnpack($('code').value||$('answerIn').value);
 if(!o||!o.sdp||o.t!=='offer'){manNote('Вставьте код-приглашение от хоста в поле «ID комнаты» выше');return}
 const slot=manSlot(false);MANCUR=slot;
 slot.pc=manNewPc(slot);if(!slot.pc)return;
 (async()=>{try{
  await slot.pc.setRemoteDescription(o.sdp);const a=await slot.pc.createAnswer();
  await slot.pc.setLocalDescription(a);await manWaitIce(slot.pc);
  $('answerOut').value=enc(JSON.stringify({t:'answer',v:1,i:o.i,sdp:slot.pc.localDescription}));
  $('answerOut').style.display='block';$('bCopyAnswer').style.display='inline-block';
  manNote('Код-ответ готов — отправьте его хосту');
 }catch(e){manNote('Ошибка WebRTC: '+e.message)}})()}
function manApplyAnswer(){
 const slot=MANCUR&&MANCUR.isHost?MANCUR:MANL.filter(s=>s.isHost).pop();
 if(!slot||!slot.pc){manNote('Сначала создайте код-приглашение (кнопка 1)');return}
 const a=manUnpack($('answerIn').value);
 if(!a||!a.sdp||a.t!=='answer'){manNote('Это не код-ответ — попросите друга прислать его код');return}
 (async()=>{try{await slot.pc.setRemoteDescription(a.sdp);manNote('Ответ принят, ждём соединения…')}
  catch(e){manNote('Ошибка: '+e.message)}})()}
// мост в общую сетевую логику (ту же, что использует PeerJS)
function manBind(slot,ch,asHost){
 try{ch.binaryType='arraybuffer'}catch(e){}
 ch.onopen=()=>{slot.open=true;
  if(asHost){
   if(!net.conns[slot.id])net.conns[slot.id]=slot;
   if(!lobby[slot.id])lobby[slot.id]={name:'Друг',skin:0};
   mpNote('Друг подключился напрямую ('+slot.id+')');updLobby();
  }else{
   net.host=false;net.id='man-guest';net.hostId='man';hostConn=slot;lobby={};
   try{slot.send({t:'hello',name:nick(),skin})}catch(e){}
   mpNote('Соединены напрямую! Ждём старта хоста…');
  }
  refreshMP()};
 ch.onmessage=e=>{let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(x){return}}onMsg(d,asHost?slot.id:'man-host',slot)};
 ch.onclose=()=>{slot.open=false;
  if(asHost)onLeave(slot.id,slot);
  else{lobby={};hostConn=null;net.host=true;net.id='h';net.hostId=null;mpNote('Прямое соединение закрыто')}
  refreshMP()};
 ch.onerror=()=>{};
}
function manWire(){
 if(manWire.done){const sel=$('nmethod');if(sel)sel.onchange&&sel.onchange();return}manWire.done=1;
 const bind=(id,fn)=>{const e=$(id);if(e)e.onclick=fn};
 bind('bOffer',manMakeOffer);
 bind('bAcceptOffer',manAcceptOffer);
 bind('bApplyAnswer',manApplyAnswer);
 bind('bCopyOffer',()=>copyTxt($('offer').value,'Код-приглашение скопировано'));
 bind('bCopyAnswer',()=>copyTxt($('answerOut').value,'Код-ответ скопирован'));
 const sel=$('nmethod');if(!sel)return;
 const onMode=()=>{const man=sel.value==='manual';
  $('bJoin').textContent=man?'Принять код':'Присоединиться';
  $('code').placeholder=man?'Вставьте код-приглашение от хоста':'ID комнаты (golub-12345)';
  $('bHost').textContent=man?'Создать код-приглашение':'Создать комнату (Хост)';
  $('bJoin').disabled=!man&&!net.host;$('bHost').disabled=!man&&!net.host;
  if(man)manNote('Прямой режим: без сервера. Код длинный — передайте его любым мессенджером')
  try{localStorage.pg_nm=sel.value}catch(e){}};
 sel.onchange=onMode;try{if(localStorage.pg_nm==='manual')sel.value='manual'}catch(e){}onMode();
 $('bJoin').onclick=()=>{if(sel.value==='manual'){manAcceptOffer();return}
  let v=$('code').value.trim().toLowerCase();if(/^\d{5}$/.test(v))v='golub-'+v;connectTo(v)};
 $('bHost').onclick=()=>{if(sel.value==='manual'){mode=$('mode').value;showLobby(true);$('lcode').textContent='Прямое подключение (без сервера)';manMakeOffer();return}
  if(!net.host)return;mode=$('mode').value;
  if(!peer||!peer.open){mpNote('Ждём подключения к серверу PeerJS…');return}
  showLobby(true);$('lcode').textContent='ID комнаты: '+peer.id;refreshMP()};
}
// ---- street map ----
function street(){const cB=['#c9b89a','#b9c3c9','#d6c9a8','#c0b0a0','#cdb8a0','#a9b4bd'],seg=[[-105,-76,22],[-64,-41,26],[-29,-12,18],[12,29,24],[41,64,20],[76,105,28]];seg.forEach((q,i)=>{for(const s of[-1,1]){const h=q[2]+(s>0?2:-2)*(i%2?1:-1);block(14,h,q[1]-q[0],s*52,(q[0]+q[1])/2,cB[(i+(s>0?3:0))%6]);for(let y=4;y<h-2;y+=4)for(let z=q[0]+4;z<=q[1]-4;z+=8){box(1.4,.15,2.6,0x777777,s*44.4,y,z);box(.05,.9,2.6,0x444444,s*43.8,y+.5,z)}}});for(const s of[-1,1]){block(14,26,93,s*100,-58.5,'#b8a690');block(14,26,93,s*100,58.5,'#a9b4bd');block(12,20,24,s*112,0,'#9a8f80')}block(214,24,12,0,-108,'#d6c9a8');block(214,20,12,0,108,'#c0b0a0');
box(20,.08,220,0x30363b,0,.04,0);
// БАГ: тротуары и газоны продольной улицы рисовались сплошной полосой 220 м — насквозь через
// поперечную дорогу. На перекрёстке машины ехали прямо по тротуару (и утопали в нём).
// Теперь полосы разбиты на два отрезка, а перекрёсток остаётся чистым асфальтом.
for(const s of[-1,1])for(const zc of[-64.5,64.5]){const L=103;box(16,.14,L,0x9d9d97,s*18.5,.07,zc);box(.5,.24,L,0xc8c8c0,s*10.2,.12,zc);box(.15,.02,L,0xffffff,s*9,.09,zc);box(18,.03,L,0x5a8a4a,s*36,.03,zc)}
for(let z=-102;z<102;z+=6)box(.25,.02,3,0xffe14a,0,.09,z);for(let x=-8;x<=8;x+=2)box(1,.02,4,0xffffff,x,.09,14);
for(const s of[-1,1]){for(let z=-100;z<=100;z+=25){if(Math.abs(z)<12)continue;cyl(.12,6,0x333333,s*11.5,3.1,z);box(1.6,.12,.12,0x333333,s*10.8,6.1,z);box(.5,.2,.5,0xffee99,s*10,6,z)}
for(let z=-80;z<=80;z+=20){if(Math.abs(z)<14)continue;cyl(.3,3,0x6b4a2a,s*15,1.6,z);SP(world,0x2e8b3a,s*15,4.4,z,2.1)}
for(const z of[-70,-30,30,65]){box(.8,.1,2.2,0x8b5a2b,s*22,.6,z);box(.15,.7,2.2,0x6b4a2a,s*22+s*.4,1,z);box(.1,.5,.1,0x333333,s*22,.3,z-.9);box(.1,.5,.1,0x333333,s*22,.3,z+.9);cyl(.35,.9,0x2f5f4f,s*22,.6,z+2)}
for(const z of[-95,-88,-55,-48,-22,22,48,55,88,95]){box(.4,3,2.2,0x553322,s*44.6,1.6,z);box(1,.25,5,s>0?0xaa3333:0x3366aa,s*44.3,3.7,z)}}
box(4,.15,2,0x2255aa,20,3.2,-30);for(const x of[18.2,21.8])for(const z of[-30.9,-29.1])cyl(.08,3,0x888888,x,1.6,z);box(4,2,.05,0x99ccdd,20,1.8,-30.95);box(3,.1,.6,0x8b5a2b,20,.6,-30.5);cyl(.06,3,0x666666,22.6,1.6,-28);box(.8,.8,.1,0x2255aa,22.6,3.1,-28);
car(-7.5,-38,0xcc2222,1);car(7.5,-12,0x2255cc,1);car(-7.5,18,0x228844,1);car(7.5,40,0xddcc22,1);car(-7.5,-88,0x884488,1);car(7.5,-74,0x22aacc,1);car(-7.5,70,0xcc6622,1);car(7.5,92,0x555555,1);streetExtra()}
function mkPolice(){const g=new THREE.Group(),B=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g);B(4.4,.65,2,0xeeeeee,0,.78,0);B(2.4,.7,1.84,0xeeeeee,-.3,1.48,0);B(2.44,.46,1.86,0x2a3f7a,-.3,1.52,0);B(4.42,.22,2.02,0x1d3a9a,0,.8,0);
for(const sx of[-1.4,1.4])for(const sz of[-.92,.92]){const w=cyl(.42,.3,0x111111,sx,.42,sz,g);w.rotation.x=Math.PI/2}
B(.5,.12,1.7,0x222222,-.3,1.9,0);g.l1=B(.4,.2,.7,0xff0000,-.3,2.02,-.45);g.l2=B(.4,.2,.7,0x0000ff,-.3,2.02,.45);B(.08,.24,.42,0xfff2b0,2.21,.85,.65);B(.08,.24,.42,0xfff2b0,2.21,.85,-.65);g.rotation.y=Math.PI/2;return g}
// ---- coop grab ----
function cancelWait(p){if(!p.wait)return;p.wait=null;ev('aut',p.id,-1,0);for(const q of Object.values(H.players)){if(q.inv&&q.inv.f===p.id){q.inv=null;ev('invx',q.id)}if(q.go&&q.go.f===p.id){q.go=null;ev('aut',q.id,-1,0)}}}
function coop(p,a){if(a==='cancel')cancelWait(p);else if(a==='no'&&p.inv){const f=H.players[p.inv.f];p.inv=null;ev('invx',p.id);if(f){ev('m',f.id,'Напарник отказал');cancelWait(f)}}else if(a==='help'&&p.inv){p.go={n:p.inv.n,f:p.inv.f,t:12};p.inv=null;ev('invx',p.id);ev('aut',p.id,p.go.n,2);ev('m',p.id,'Летим на помощь!')}}
function coopTick(dt){const h=H;for(const p of Object.values(h.players)){if(p.wait){const n=h.npcs[p.wait.n];p.wait.t-=dt;if(!n||n.e||n.st>=2||p.wait.t<=0||p.dead>0)cancelWait(p)}
if(p.go){const w=h.players[p.go.f],n=h.npcs[p.go.n];p.go.t-=dt;if(!w||!w.wait||!n||p.dead>0||p.go.t<=0){p.go=null;ev('aut',p.id,-1,0);if(w&&w.wait)cancelWait(w)}else if(Math.hypot(p.x-n.x,p.z-n.z)<3.5&&Math.abs(p.y-n.y-3.2)<3){const i=p.go.n;w.wait=null;p.go=null;n.h=[w.id,p.id];n.lh=n.h.slice();w.grab=p.grab=i;w.gT=p.gT=h.t;n.st=2;n.peak=0;n.an=10;ev('aut',w.id,-1,0);ev('aut',p.id,-1,0);ev('m','*','ЗАХВАТ! ПОЛЕТЕЛИ!');sayN(i,n,0)}}}}
function autoStep(dt){const n=S&&S.n[auto.i];if(!n)return;const o=auto.m===1,tx_=n[0]+(o?Math.sin(tm*3)*1.3:0),tz=n[2]+(o?Math.cos(tm*3)*1.3:0),ty=n[1]+(o?3.6:3.2),dx=tx_-me.x,dy=ty-me.y,dz=tz-me.z,d=Math.hypot(dx,dy,dz)||1,k=Math.min(d,(o?18:30)*dt)/d;me.x+=dx*k;me.y+=dy*k;me.z+=dz*k;if(d>1.5)me.yaw=Math.atan2(dx,dz);else me.yaw+=dt*3;me.sp=10;me.vy=0;me.roll=o?Math.sin(tm*3)*.3:0}
$('bHelp').onclick=()=>{send('help');$('inv').style.display='none'};$('bNo').onclick=()=>{send('no');$('inv').style.display='none'};$('cb').onclick=()=>{send('cancel');$('cb').style.display='none'};
// ---- bus on the road ----
let bc=null,roadT=0,busM=null;
function busWatch(dt){if(bc||cr||auto||role||!me.land||!ST(mode)||Math.abs(me.x)>9.5||Math.abs(me.z)>62){roadT=0;return}roadT+=dt;if(roadT>1&&roadT-dt<=1)msg('На дороге!',1500);if(roadT>3){roadT=0;startBus()}}
function startBus(){const g=busM=new THREE.Group(),d=me.z>0?-1:1;box(2.6,2.6,10,0xe8b020,0,1.7,0,g);box(2.65,.9,8.4,0x99ccdd,0,2.3,0,g);box(2.7,.35,10,0xcc2222,0,1.1,0,g);box(2.4,.8,.1,0x222222,0,2.4,5.02,g);box(.5,.4,.1,0xffffcc,-.8,.8,5.02,g);box(.5,.4,.1,0xffffcc,.8,.8,5.02,g);for(const s of[-1,1])for(const z of[-3,3])box(.3,1,1,0x111111,s*1.3,.5,z,g);
g.position.set(me.x,0,me.z-d*60);g.rotation.y=d>0?0:Math.PI;scene.add(g);bc={ph:0,t:0,d,cx:me.x+(me.x>0?-11:11),cz:me.z-d*7,vx:0,vz:0,vy:0};me.sp=0;tone(220,.5,'sawtooth',.18);tone(220,.5,'sawtooth',.18,0,.6);msg('БИП-БИП!',1500)}
function busStep(dt){const b=bc;b.t+=dt;busM.position.z+=b.d*Math.min(34,16+b.t*12)*dt;
if(b.ph===0){busM.position.x=me.x;if((busM.position.z+b.d*5-me.z)*b.d>=0){b.ph=1;b.t=0;b.vx=(R()-.5)*10;b.vz=b.d*22;b.vy=14;SFX.splat();noise(.5,.35);SFX.scream();msg('БАМС!',1500);send('bus')}}
else{me.x+=b.vx*dt;me.z+=b.vz*dt;me.y+=b.vy*dt;b.vy-=25*dt;if(me.y<1.2){me.y=1.2;b.vy=Math.abs(b.vy)*.4}b.vz*=.97;me.roll+=dt*16;me.vy=0;
if(b.t>2.3){const t=b.pend||'МИССИЯ ПРОВАЛЕНА: ВАС СБИЛ АВТОБУС!';scene.remove(busM);bc=null;lose(t)}}}
// ---- wanted: catching + roles ----
function outP(p,t){
 p.out=1;p.dead=1e9;release(p);cancelWait(p);ev('lose',p.id,t);ev('snd','scream');if(!Object.values(H.players).some(q=>!q.bot&&!q.out))H.over=1}
// «тебя достали»: тратится жизнь. Остались жизни — выброс в небо со штрафом, кончились — конец раунда.
function caught(p,t){
 release(p);cancelWait(p);
 p.lives=Math.max(0,(p.lives|0)-1);
 const L=p.lives|0;
 if(L<=0){
  H.over=1;H.win='';
  ev('lose',p.id,t||'ЖИЗНИ КОНЧИЛИСЬ!');ev('snd','scream');
  H.ev.push(['m','*','ЖИЗНИ КОНЧИЛИСЬ']);
  return;
 }
 p.hp=Math.max(45,p.hp);p.stam=100;p.dead=0;p.rs=0;p.cd=0;
 p.x=(R()-.5)*24;p.z=(R()-.5)*24;p.y=34;
 H.score=Math.max(0,H.score-250);p.sc=Math.max(0,p.sc-250);
 ev('m',p.id,'ПОЙМАЛИ! ЖИЗНЕЙ: '+L+' -250');ev('snd','scream');ev('tp',p.id,p.x,p.y,p.z,p.yaw);shakeT=.4;
}
function catchTick(){for(const p of Object.values(H.players)){if(p.bot||p.out||p.dead>0||p.role===1||p.y>=2.2||p.grab!==null||p.wait)continue;for(const n of H.npcs){if((n.e&&!n.cop)||n.st>=2||n.an>0||Math.hypot(n.x-p.x,n.z-p.z)>1.35)continue;caught(p,'ВАС ПОЙМАЛИ!');sayN(H.npcs.indexOf(n),n,0);break}}}
function setRole(){scene.remove(myMesh);myMesh=role===2?mkHunter():role?mkNpc(0,[0,0,0,0,0,0]):makePigeon(lobby[net.id]?lobby[net.id].skin:skin);scene.add(myMesh);me.land=!!role;if(role===2){$('bg').textContent='ОГОНЬ 🔫';if(!isTouch)$('aim').style.display='block'}msg(role===2?'Ты ОХОТНИК! Лови голубя в прицел и стреляй (ЛКМ / E). Shift — бег':role?'Ты ЧЕЛОВЕК: слейся с толпой! Shift — бег':'Найди живого человека и закидай помётом!',4000)}


// ---------- host sim ----------
const NB=()=>ST(mode)?88:mode==='school'?62:22,NBZ=()=>ST(mode)?98:mode==='school'?84:22,NBZL=()=>mode==='school'?26:NBZ();const BONUS=()=>ST(mode)?[0,0,5.5]:[18,10,4.5];
function hostInit(){H={t:0,score:0,wanted:0,players:{},npcs:[],bombs:[],bl:[],items:[],ev:[],ch:null,chT:mode==='hide'?1e9:8,al:0,over:0,cut:mode==='school'?4:0,nh:0,lastW:0,win:'',combo:0,comboT:0,bonuses:[],cg:0,cgWin:0};let i=0;
for(const id in lobby){const p=H.players[id]=newP(id,lobby[id].name,lobby[id].skin);if(mode==='hunt'){p.role=((i===0)===($('hrole').value==='h'))?2:0;p.ammo=cap(p)}spawn(p,i++)}
if(mode==='duel'&&i<2){const b=H.players.bot=newP('bot','Бот-Гопник',1,1);spawn(b,1)}
if(mode==='hunt'&&i<2){const h0=Object.values(H.players)[0],b=H.players.bot=newP('bot',h0.role===2?'Бот-Голубь':'Бот-Охотник',1,1);b.role=h0.role===2?0:2;b.ammo=cap(b);spawn(b,1)}if(mode==='hunt')for(const p of Object.values(H.players))if(!p.bot)ev('tp',p.id,p.x,p.y,p.z,p.yaw);
if(mode!=='duel'&&mode!=='hunt')for(let k=0;k<(mode==='hide'?32:ST(mode)?44:28);k++){const n={x:0,y:0,z:0,st:0,tx:0,tz:0,h:[],fz:0,pt:0,pk:0,vy:0,lh:[],g:mode!=='hide'&&k%3===1,r:mode!=='hide'&&k%4===2&&k%3!==1,boss:mode!=='hide'&&!ST(mode)&&k===5};if(mode==='school'&&k<8){n.x=-14+(k%4)*8*.5*1.5;n.z=-20+(k>>2)*3;n.st=5}else{n.x=(R()-.5)*1.8*NB();n.z=mode==='school'?-26+R()*(NBZ()+26):(R()-.5)*1.8*NBZ()}n.tx=n.x;n.tz=n.z;H.npcs.push(n)}
if(mode==='school')for(const q of[[0,-23,1],[6,-22.5,3],[-6,-22.5,4]])H.npcs.push({x:q[0],y:0,z:q[1],st:5,tx:q[0],tz:q[1],h:[],fz:0,pt:0,pk:0,vy:0,lh:[],g:0,r:0,sp:q[2]});
if(mode==='hide'){const ids=Object.keys(H.players);if(ids.length>1){const hl=$('hcfg').value==='h2'?ids.slice(1):ids.slice(0,1);for(const id of hl){const hp=H.players[id];hp.role=1;hp.x=(R()-.5)*30;hp.z=(R()-.5)*50;hp.y=.65;hp.yaw=R()*6;H.ev.push(['tp',hp.id,hp.x,hp.y,hp.z,hp.yaw])}}else H.npcs[0].hum=1}
// бонусные цели ставятся по карте (улица/линейка), в дуэли и охоте не нужны
if(ST(mode)||mode==='school'){const B=[['feeder',ST(mode)?[76,-14]:[6,-17],3],['wed',ST(mode)?[-76,40]:[-28,52],3.2],
 ['cat',ST(mode)?[0,60]:[26,70],2.2],['puddle',ST(mode)?[-30,-70]:[-14,40],3],['hatch',ST(mode)?[20,20]:[14,22],2]];
 for(const z of B)H.bonuses.push({k:z[0],x:z[1][0],z:z[1][1],r:z[2],cd:0})}
for(let k=0;k<(mode==='hunt'?0:mode==='duel'?3:6);k++)H.items.push(mode==='duel'?{x:0,y:30+k*3,z:(k-1)*10,k:k%2?3:5,cd:0}:{x:0,y:0,z:0,k:0,cd:k});}
const PH={g:['Ах ты чорт окаянный!','Батюшки светы!','Сумку не урони, ирод!','Караул, голубь взбесился!','Креста на тебе нет!','Ой, внучок, спасай!','Пенсию не отдам!','Я вас всех в подъезде запомнила!','Участковый, где ты?!','Ой, давление!','Хулиганьё пернатое!','Помогите, люди добрые!','Тапком тебя, тапком!','Ща сумкой огрею!'],
m:['Ты чё творишь, пернатый?!','Э, поставь на место!','Мама!','Я ж на работу опаздываю!','Это что за дела?!','Отпусти, пернатый!','Да ладно!','Это что, прямая трансляция?!','Я телефон дома забыл!','Птица, ты в своём уме?!','Мне на созвон через пять минут!','Да что за день такой!','Я это в сторис выложу!','Лечу?! Почему я лечу?!','Верните меня на землю!'],
s:['Только не в дневник!','Ура, прогул!','Я всё папе расскажу!'],f:[],
gh:['Тьфу ты, окаянный!','Платок новый был!','Ироды пернатые!','Чистила, чистила — и на тебе!','Прачечная закрыта, ирод!','Чтоб тебя ястреб склевал!','Новая кофта была!','Совести у тебя нет!'],mh:['Фу, да что ж такое!','Рубашка новая!','Я в суд подам!','Опять голуби!','Я только из химчистки!','Это точно не к деньгам!','Вот это попадание!','Мой новый телефон!','Да чтоб тебя!','Где мои салфетки?!'],sh:['Фу-у-у!'],fh:[],
d:['Первое сентября — не шутка!','Кто пустил сюда птицу?!','Охрана, ловите голубя!','Родители, не снимайте!'],
dh:['Мой новый пиджак!','Вызываю родителей голубя!','Объявляю птице выговор!','Увольняю всех!','Моя лысина!'],
c:['Гражданин голубь, вы задержаны!','Предъявите паспорт, птица!','Птица, бросай помёт!','Предъявите лётное удостоверение!','Покажите разрешение на бомбёжку!'],
ch:['Сдавайся, птичка!','Лови сеть, нарушитель!','Работаем по голубю!']};
const PHX={
g:['Ой, мамочки, лечу!','Я на рынок шла, ирод!','Скорую вызывайте!','А ну поставь, бесстыжий!','Я твоей маме позвоню!','Чтоб тебя в суп!','Ой, мои внучата!','Ща полицию вызову!','Отпусти авоську!','Кошелёк мой, не трожь!'],
gh:['Ой, мой платочек!','Только что гладила!','Вот ведь паразит крылатый!','Я тебе семечек не дам!','Все соседи видели!','Позорище на седую голову!','Теперь стирать полдня!','Хоть бы сказал «извините»!'],
m:['Это розыгрыш, да?!','Только не лицо!','Я вообще мимо шёл!'],
mh:[],
s:['Я не готов к уроку!','Училка идёт, прячемся!','Можно в туалет?!','Кто взял мою сменку?!','Я это в чат выложу!','Мы вообще не знакомы!','Мне плохо, отпустите домой!','У меня справка есть!','Ура, линейка срывается!','Голубь, ты наш герой!','Я вообще из параллельного!'],
sh:['Мой белый верх!','Меня заставят стирать!','Это не я, это голубь!','Фу, мне на бант!','Скажу, что собака съела!','Теперь отменят линейку!'],
f:['Пятьдесят приседаний, голубь!','Равняйсь! Смирно!','Свисток — и ты в штрафниках!','Я вас всех на кросс отправлю!','Без разминки не взлетают!','Где мой секундомер?!','Даже голуби сдают нормативы!'],
fh:['Кто разрешил?!','Мой спортивный костюм!','Кросс отменяется, всем мыться!','Это нарушение формы!','Свисток испачкал!','Голубь, на ковёр!'],
d:['Уважаемые родители и учащиеся!','Прошу минуту внимания!','Дисциплина — основа порядка!','Кто опять пропустил звонок?!','Директор всё видит!','Завхоза ко мне!','Не толпимся у входа!','Поздравляю вас с началом года!'],
dh:['Только не на галстук!','Это личное оскорбление!','Срочно педсовет!','Мой лучший костюм!','Голубя — на педсовет!','Это всё сквозняк, не волнуйтесь!','Сегодня без премии всем!'],
c:['Сержант, оцепляй периметр!','Граждане, это не кино!','Птица, у вас есть адвокат?!','Нарушитель воздушного кодекса!','Работаем, не расслабляемся!','Не бойтесь, мы вас защитим!','Вызываю подкрепление!','Просьба не кормить подозреваемого!','Перекройте воздушное пространство!'],
ch:['Огонь... сетью!','Ловите нарушителя!','Брось помёт и выходи!','Бегом за ним!','Последнее предупреждение!','Цель на двенадцать!','Мимо! Перезаряжай!','Теперь точно не уйдёт!']};
for(const k in PHX)PH[k].push(...PHX[k]);
const PHX2={
g:['Отпусти, окаянный, пенсию заберёшь!','Я тебя сейчас авоськой!','Вот в наше время голуби были скромнее!','Куда меня несёшь, ирод?!','Ой, не роняй, у меня спина!','Позову Петровича, он тебе устроит!','Кыш отсюда, пернатый бандит!','Ой, держите меня семеро!','Вот тебе и прогулка за хлебушком!','Не трогай мои кабачки!','Ой, а где мои очки?!','Я сейчас валидол достану!','У меня пирожки в сумке, не тронь!','Ой, батюшки, летаю!','Верни меня на лавочку!','Маша, звони в скорую!','Я в магазин шла, а не в небо!'],
gh:['Ну и кто теперь это стирать будет?!','Да чтоб ты облез!','Ой, новая кофточка!','Прямо на пальто, паразит!','Я это в газету напишу!','Мыло закончилось, а тут ты!','А чище места не нашёл?!','Это ж надо так метко!','Ну спасибо, удружил!','Эх, молодёжь пернатая!'],
m:['Я ж просто за шаурмой вышел!','Не надо, у меня кредит!','А где парашют выдают?!','Я не люблю американские горки!','Алло, это птица звонит?!','Я ж не булка, чтоб меня таскать!','Как я это объясню жене?!','Давай хоть до остановки!','Крылатый, одумайся!'],
mh:['Я теперь с принтом хожу!','Это что за подарок сверху?!','Целился, значит?!','На свидание шёл, блин!','Мою куртку только купил!','Все видели? Все видели!','Ну а что, примета хорошая!','Я теперь стал арт-объектом!','Это что, граффити по мне?!','Пойду переоденусь, вернусь!','Ты же специально, да?!','Ладно, засчитаем как привет!'],
s:['Это не я кидал мел!','Можно я выйду?!','У нас сегодня сокращённый день?!','А контрольной не будет?!','Я забыл дневник дома!','Нас вообще кормить будут?!','Ну вот, опять линейка затянулась!','Хочу домой, играть!','Давайте сбежим, пока не видят!','Голубь, давай вместе в столовую!','Меня Витька толкнул!','Я не виноват, оно само!','Лучше голубь, чем алгебра!','А где мой портфель?!','Давайте скажем, что так и было!','Директор, это не мы!','Я вам всё прощаю, только отпустите!','Ура, сегодня без уроков!','Всем стоять, я снимаю!','Можно мне тоже полетать?!','А когда мороженое?!','Только бы не заставили читать стих!','Передайте записку Ленке!','Вот это начало года!','Жаль, что нельзя так каждый год!'],
sh:['Фу, это на бант попало!','Теперь не отстираю!','Эй, это вообще-то форма!','Меня теперь домой не пустят!','Скажу, что сам упал!','Это новая рубашка была!','Меня все заметили!','Мама точно устроит допрос!','Я пойду умоюсь!','Хорошо хоть не на дневник!','Класс, теперь можно уйти!','Голубь, ты предатель!','Зато запомнится на всю жизнь!','Я теперь самый заметный!','Это что, награда?!','Ну спасибо за внимание!','Моя гордость пострадала!','Пошёл оттираться!','Хоть не на галстук!','Моя школьная форма!','Это знак, пора домой!'],
f:['Кто опоздал — тот отжимается!','Сорок приседаний, а не двадцать!','Дышим носом, выдыхаем ртом!','Свисток — это не игрушка!','Не халтурим, не халтурим!','Пульс считаем, голубь!','Сто раз повторять не буду!','Кроссовки зашнуровали?!'],
fh:['Свисток теперь не свистит!','Секундомер сломался!','Командир, это провокация!','Будем считать это зачётом!','Побегаем, чтобы проветриться!'],
d:['Первоклассники, не плачем!','Я директор этой школы двадцать лет!','Охрана, а где вы были?!','Сегодня праздник, а не цирк!','Кто там смеётся в третьем ряду?!','Голубь, ты исключён!','Порядок в школе — моё второе имя!'],
dh:['Завтра же поставлю сетку!','Чистить костюм — за счёт школы!','Кто кормил этих голубей?!','Поймать и вручить повестку!','Лучше бы дождь пошёл!'],
c:['Всем оставаться на местах!','Проверка документов, граждане!','Поступил сигнал на голубя!','Приступаем к задержанию!','Работает полиция, не мешайте!','Объект замечен, готовимся!','Граждане, отойдите на безопасное расстояние!','Требуем прекратить бомбардировку!','Гражданин голубь, вы нарушаете порядок!','Повторяю: это полиция!','Вызываем кинолога!','Птица в розыске!','Нужно оцепить двор!','У нас приказ задержать голубя!','Спокойно, мы профессионалы!','Не создавайте паники!','Зафиксировать нарушение!','Просим не приближаться к птице!','Ориентировка совпадает, это он!','Ловим по инструкции!','Вызывайте группу захвата!','Командир, объект в небе!','Вижу цель, приступаю!','Опергруппа на месте!','Мы вас предупреждали!','Закон превыше всего!'],
ch:['Огонь по готовности!','Цель в прицеле!','Сеть полетела!','Лови, нарушитель!','Приземляйся, голубь!','Не двигайся, птица!','Бросай все свои бомбы!','Ещё раз, цель уходит!','Держи сетку!','Ложись, голубь!','Работаем по крылатому!','Стой, стрелять буду сеткой!','Ага, промазал!','Не уйдёшь от закона!','Перезарядка, прикрывай!','Берём его в клещи!','Целься выше, он летит!','Лови подарок от полиции!','Ну давай, голубь, сдавайся!','Тебе не скрыться!','Есть касание!']};
for(const k in PHX2)PH[k].push(...PHX2[k].filter(x=>!PH[k].includes(x)));
const PHX3={
z:['Дети, строимся парами!','Не толкаемся, пожалуйста!','Бантик поправь!','Журнал у меня, всё запишу!','Тихо, директор говорит!','Родители, отойдите от линии!','Первоклашки, за мной!','Кто опять без сменки?!','Где мой список классов?!','Это не по расписанию!','Голубь, в журнал тебя!','Не бегаем, не бегаем!','Я завуч, меня слушать надо!','Дети, только без паники!','Опять нарушение дисциплины!'],
zh:['Мой любимый жакет!','Это хулиганство, я запишу!','Хорошо, что не на журнал!','Вызовите уборщицу, срочно!','Директор, вы это видели?!','Придётся вызывать родителей птицы!','Я только из химчистки!','Какой кошмар, прямо на линейке!'],
o:['Граждане, не толпимся!','Проход закрыт, назад!','Территория охраняется!','Я на посту, всё под контролем!','Пропуск покажите!','Никого не пропускать!','Голубь, это школа, не вокзал!','Периметр под контролем!','Стоять, нарушитель!','Кто пустил птицу без пропуска?!'],
oh:['Мой форменный китель!','Это нападение на охрану!','Оставаться на местах, я в порядке!','Вызываю подкрепление из столовой!','Это не по уставу!','Срочно рапорт директору!','Такого в инструкции нет!']};
Object.assign(PH,PHX3);
const PB={};function pickBag(k,a){let b=PB[k];if(!b||!b.length){b=PB[k]=a.map((_,i)=>i).sort(()=>R()-.5);const l=PB['l'+k];if(b.length>1&&b[b.length-1]===l){const t=b[0];b[0]=b[b.length-1];b[b.length-1]=t}}const i=b.pop();PB['l'+k]=i;return a[i]}
const pickP=a=>a[R()*a.length|0],LOSEP={'ПОЙМАЛИ':['Теперь будешь клевать семечки за решёткой','Попался, пернатый хулиган','Бабки ещё долго будут вспоминать тебя','Тебя ждёт строгий выговор и крошки'],'АВТОБУС':['Надо было смотреть по сторонам','Дорога — не место для голубей','Автобус победил, голубь не успел','Маршрутка не уступила дорогу'],'СЕТЬ':['Полиция сегодня на высоте','Взлёт был красивый, посадка — не очень','Копы получили премию','Сеть сработала на отлично'],'НАШЛИ':['Маскировка подвела','Помёт указал на тебя','Слишком подозрительно ходил'],'':['Голубь проиграл, но вернётся','В следующий раз повезёт больше','Перья потеряны, гордость осталась','Даже лучшие голуби падают','Отряхнись и лети снова']},
WINP=['Город запомнит этот день!','Голубь — король неба!','Чистая победа!','Хаос удался на славу!','Бабки будут вспоминать об этом годами','Настоящий мастер бомбардировки','Лавры достаются пернатым!','Асфальт украшен как надо','Вот это налёт!','Этот голубь войдёт в историю!'],
loseLine=t=>{for(const k in LOSEP)if(k&&t.includes(k))return pickP(LOSEP[k]);return pickP(LOSEP[''])},
endLine=s=>s.m==='hide'&&!(s.win&&s.win.includes('ГОЛУБИ'))?pickP(LOSEP['']):pickP(WINP);
function sayN(i,n,hit){const h=H;if(h.t-(n.sT===undefined?-9:n.sT)<4)return;n.sT=h.t;
 const t=n.g?'g':n.cop?'c':mode==='school'?(n.sp===1?'d':n.sp===3?'z':n.sp===4?'o':i===0?'f':'s'):'m',
  // у каждого прохожего свой тембр — толпа звучит по-разному
  voices=t==='m'?Object.keys(VOXP.m||{}):null,vk=voices&&voices.length?voices[((i*7919+1237)>>>0)%voices.length]:null;
 let ids=null;
 const P={g:1.7,f:.7,s:1.4,d:.6,x:1.5,c:.8,z:1.3,o:.75};let vid=null;
 // текст пузыря берём из той же записи, что и голос — иначе на экране одна фраза, а в звуке другая
 if(vk&&VOXP.m[vk]){const g=VOXP.m[vk];ids=(hit&&g.h.length?g.h:g.n)}else{const pp=VOXC[t];ids=pp?(hit&&pp.h.length?pp.h:pp.n):null}
 // ГОВОРИМ ТОЛЬКО ЗАПИСАННЫМИ ГОЛОСАМИ. Если для фразы нет записи — берём другую запись того же персонажа,
 // а не роботский синтез: раньше браузерное TTS читало всё, что не успели озвучить.
 let pool=ids&&ids.length?ids.map(q=>VOXS[q][2]):[],poolIds=ids&&ids.length?ids:null;
 if(!pool.length){const fb=findSayRecord(t,'',hit),pp=PH[t+(hit?'h':'')]||PH[t]||[];
  pool=pp.slice();poolIds=pp.map(q=>findSayRecord(t,q,hit)).filter(Boolean);if(fb&&!poolIds.length)poolIds=[fb]}
 let txt=pool.length?pickBag(t+(hit?'h':'')+i,pool):null;
 if(txt&&poolIds&&poolIds.length){vid=VOXBYTXT[normTxt(txt)];if(!poolIds.includes(vid))vid=poolIds[R()*poolIds.length|0]}
 if(vid&&VOXS[vid])txt=VOXS[vid][2]||txt;   // пузырь всегда совпадает с тем, что сказано вслух
 if(txt&&vid)ev('say',i,txt,P[t]||.9,vid);         // записанный голос + пузырь с той же фразой
 else if(pool.length)ev('say',i,pickBag(k,pool),P[t]||.9,null);  // совпадения нет — только пузырь, без робота
}
function hurt(p,a,t){p.stam-=a;p.hp-=a;if(t)ev('m',p.id,t);ev('snd','splat');if(p.stam<=0)release(p);
 if(p.hp<=0){p.hp=0;p.rs=0;
  if(mode==='yard'||mode==='school'){caught(p,'ВАС СБИЛИ!');return}
  p.dead=2;release(p);H.score=Math.max(0,H.score-200);p.sc=Math.max(0,p.sc-200);ev('m','*',p.name+' сбит! -200')}}
const ev=(...a)=>H.ev.push(a);
function act(p,a){if(!H)return;if(typeof a==='string'&&a.slice(0,4)==='chat'){const q=CHAT[(+a.slice(4))-1];if(q&&H.t-(p.chT===undefined?-9:p.chT)>2){p.chT=H.t;ev('m','*',p.name+': '+q)}return}if(H.cut>0||H.over||p.dead>0)return;if(p.role===1||p.out)return;if(a==='scan')return scan(p);if(a==='bus')return outP(p,'МИССИЯ ПРОВАЛЕНА: ВАС СБИЛ АВТОБУС!');if(a==='help'||a==='no'||a==='cancel')return coop(p,a);if(mode==='hide'&&a==='grab')return;if(mode==='hunt'){if(p.role===2)shoot(p);else if(a==='bomb'||a==='grab')drop(p);return}if(mode==='duel'){if(a==='bomb')drop(p);else fire(p)}else if(a==='grab')grab(p);else if(a==='bomb')drop(p)}
const cap=p=>mode==='duel'?8:mode==='hunt'&&p.role===2?6:3,HUNT_T=150;
function trk(p,t){if(p.lx===undefined){p.lx=p.x;p.ly=p.y;p.lz=p.z;p.lt=t;p.vx=p.vy=p.vz=0;return}if(p.x!==p.lx||p.y!==p.ly||p.z!==p.lz){const d=t-p.lt;if(d>.02){let vx=(p.x-p.lx)/d,vy=(p.y-p.ly)/d,vz=(p.z-p.lz)/d;if(Math.hypot(vx,vy,vz)>40)vx=vy=vz=0;p.vx=vx;p.vy=vy;p.vz=vz}p.lx=p.x;p.ly=p.y;p.lz=p.z;p.lt=t}}
function huntTick(dt){const h=H,ps=Object.values(h.players);for(const p of ps)trk(p,h.t);if(h.t>=HUNT_T&&!h.over){h.over=1;ps.sort((a,b)=>b.sc-a.sc);h.win=ps.length>1&&ps[0].sc===ps[1].sc?'Ничья':ps[0].name}}
function shoot(p){if(p.cd>0||p.ammo<=0||p.dead>0)return;p.cd=.5;p.ammo--;const t=Object.values(H.players).find(q=>q!==p&&q.role!==2&&q.dead<=0);let dx=Math.sin(p.yaw),dz=Math.cos(p.yaw),dy=0;
if(t){const ex=t.x-p.x,ez=t.z-p.z,d=Math.hypot(ex,ez)||1,tt=d/80,lx=t.x+(t.vx||0)*tt,lz=t.z+(t.vz||0)*tt,ly=t.y+(t.vy||0)*tt,ax=lx-p.x,az=lz-p.z;let df=Math.atan2(ax,az)-p.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));if(Math.abs(df)<.35&&d<90){const L=Math.hypot(ax,ly-1.6,az)||1;dx=ax/L;dy=(ly-1.6)/L;dz=az/L}}
if(p.bot){const e=(R()-.5)*.3,c=Math.cos(e),sn=Math.sin(e),nx=dx*c+dz*sn;dz=dz*c-dx*sn;dx=nx}
H.bl.push({x:p.x+dx*1.2,y:1.6+dy*1.2,z:p.z+dz*1.2,vx:dx*80,vy:dy*80,vz:dz*80,k:1,o:p.id,l:1.5});ev('snd','laser')}
function botHunt(p,dt){const t=Object.values(H.players).find(q=>q!==p&&q.dead<=0);if(p.dead>0||!t)return;const dx=t.x-p.x,dz=t.z-p.z,d=Math.hypot(dx,dz);let df=Math.atan2(dx,dz)-p.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));
if(p.role===2){p.yaw+=cl(df,-1.8*dt,1.8*dt);const f=d>35?1:d<14?-.6:0,sd=Math.sin(H.t*.8+1)*.9,sp=f*4.5;p.x+=Math.sin(p.yaw)*sp*dt+Math.cos(p.yaw)*sd*3*dt;p.z+=Math.cos(p.yaw)*sp*dt-Math.sin(p.yaw)*sd*3*dt;collide(p);p.y=.65;if(p.cd<=0&&p.ammo>0&&Math.abs(df)<.3&&d<80&&R()<.05)shoot(p)}
else{const ang=Math.atan2(dx,dz)+Math.sin(H.t*1.1)*.9;let d2=ang-p.yaw;d2=Math.atan2(Math.sin(d2),Math.cos(d2));p.yaw+=cl(d2,-2.2*dt,2.2*dt);const sp=d<10?18:14;p.x+=Math.sin(p.yaw)*sp*dt;p.z+=Math.cos(p.yaw)*sp*dt;const ty=11+Math.sin(H.t*.7)*6;p.y+=cl(ty-p.y,-7*dt,7*dt);collide(p);p.ammo=Math.max(p.ammo,1);if(d>4&&d<10&&Math.abs(df)<.35&&p.cd<=0&&R()<.15)drop(p)}}
function fire(p){if(p.cd>0||(p.ammo<=0&&p.boost<=0))return;p.cd=p.bot?.5:.22;if(p.boost<=0)p.ammo--;const fx=Math.sin(p.yaw),fz=Math.cos(p.yaw);H.bl.push({x:p.x+fx*1.5,y:p.y,z:p.z+fz*1.5,vx:fx*70,vy:0,vz:fz*70,k:1,o:p.id,l:1.6});ev('snd','laser')}
// короткая дуга-трассер от голубя к точке сброса (ощущение «я кинул»)
// всплывающие очки: «+300» поднимается от точки попадания и тает
const PTS=[];
function ptsPop(x,y,z,n,big){
 if(typeof THREE==='undefined'||!scene||!n)return;
 const c=document.createElement('canvas');c.width=256;c.height=96;const g2=c.getContext('2d');
 g2.font='bold 64px Arial';g2.textAlign='center';g2.textBaseline='middle';
 g2.lineWidth=8;g2.strokeStyle='#000';g2.strokeText('+'+n,128,48);
 g2.fillStyle=big?'#7f7':'#ffd23f';g2.fillText('+'+n,128,48);
 const tx=new THREE.CanvasTexture(c),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthTest:false}));
 const s0=big?3.2:2.2;sp.scale.set(s0*1.6,s0*.6,1);sp.position.set(x,y+.6,z);sp.renderOrder=999;
 scene.add(sp);PTS.push({sp,t:0,y0:y+.6});
 if(PTS.length>16){const o=PTS.shift();scene.remove(o.sp);if(o.sp.material.map)o.sp.material.map.dispose()}
}
function ptsTick(dt){for(let i=PTS.length-1;i>=0;i--){const o=PTS[i];o.t+=dt;o.sp.position.y=o.y0+o.t*2.6;o.sp.material.opacity=Math.max(0,1-o.t/.9);if(o.t>.9){scene.remove(o.sp);if(o.sp.material.map)o.sp.material.map.dispose();PTS.splice(i,1)}}}
function tracer(x0,y0,z0,x1,y1,z1){
 if(typeof THREE==='undefined'||!scene)return;
 const L=Math.hypot(x1-x0,y1-y0,z1-z0)||1;
 const g=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,L,5),new THREE.MeshBasicMaterial({color:0xfff3a0,transparent:true,opacity:.75}));
 g.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
 g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),V((x1-x0)/L,(y1-y0)/L,(z1-z0)/L));
 scene.add(g);TRL.push({g,t:0});
 if(TRL.length>14){const o=TRL.shift();scene.remove(o.g)}
}
const TRL=[];
function tracerTick(dt){for(let i=TRL.length-1;i>=0;i--){const o=TRL[i];o.t+=dt;o.g.material.opacity=.75*(1-o.t/.35);o.g.scale.x=o.g.scale.z=Math.max(.2,1-o.t*2);if(o.t>.35){scene.remove(o.g);TRL.splice(i,1)}}}
function drop(p){if(p.cd>0||(p.ammo<=0&&p.boost<=0))return;p.cd=p.boost>0?.1:.35;if(p.boost<=0)p.ammo--;const f=p.fn>0?p.food:0;if(p.fn>0&&--p.fn===0)p.food=0;// мягкий автодовод: если цель в кольце — снаряд летит на 60% точнее
 let bvx=Math.sin(p.yaw)*8,bvz=Math.cos(p.yaw)*8;
 if(p.id===net.id&&aimOn&&tgLock){const fy=p.y-.5,tt=(-2+Math.sqrt(4+2*25*Math.max(.5,fy)))/25;
  const ex=(tgLock.x-p.x)/Math.max(.25,tt),ez=(tgLock.z-p.z)/Math.max(.25,tt);
  bvx=bvx*.4+ex*.6;bvz=bvz*.4+ez*.6}
 H.bombs.push({x:p.x,y:p.y-.5,z:p.z,vx:bvx,vy:-2,vz:bvz,o:p.id,f});if(p.id===net.id)tracer(p.x,p.y-.6,p.z,p.x+Math.sin(p.yaw)*2.2,p.y-1.4,p.z+Math.cos(p.yaw)*2.2);ev('snd','whistle');shakeT=.09}
function grab(p){if(p.wait)return cancelWait(p);if(p.go)return;if(p.grab!==null){if(H.t-(p.gT===undefined?-9:p.gT)<2.5){ev('m',p.id,'Держи!');return}return release(p)}if(p.stam<30){ev('m',p.id,'Устал!');return}
if(p.inv){coop(p,'help');return}
const wt=Object.values(H.players).find(q=>q!==p&&!q.bot&&q.wait&&q.dead<=0);if(wt){const wn=H.npcs[wt.wait.n];if(wn&&!wn.e&&wn.st<2&&Math.hypot(wn.x-p.x,wn.z-p.z)<12){for(const q of Object.values(H.players))if(q.inv&&q.inv.f===wt.id){q.inv=null;ev('invx',q.id)}p.go={n:wt.wait.n,f:wt.id,t:12};ev('aut',p.id,p.go.n,2);ev('m',p.id,'Летим на помощь!');return}}
let best=null,bd=7;H.npcs.forEach((n,i)=>{if(n.e||n.st===3||n.h.length>=2)return;const d=Math.hypot(n.x-p.x,n.z-p.z);if(d<bd&&p.y-n.y<14){bd=d;best=i}});if(best===null){ev('m',p.id,'Подлети к человеку БЛИЗКО (5 м) и жми СХВАТИТЬ');return}
const n=H.npcs[best];if(false){const o=Object.values(H.players).find(q=>!q.bot&&q!==p&&q.dead<=0&&q.role!==1&&q.grab===null&&!q.wait&&!q.inv&&!q.go&&q.stam>=30);if(!o){ev('m',p.id,'Напарник недоступен или устал');return}p.wait={n:best,t:20};o.inv={n:best,f:p.id};ev('aut',p.id,best,1);ev('inv',o.id,best,p.name);ev('m',p.id,'Ждём напарника… (Отмена — отцепиться)');return}const need=1;n.an=10;n.h.push(p.id);n.lh=n.h.slice();p.grab=best;p.gT=H.t;if(n.st!==2){n.st=n.h.length>=need?2:n.st;if(n.h.length<need)n.hold=1}n.st=n.h.length>=need?2:0;ev('m',p.id,'ЗАХВАТ! ПОЛЕТЕЛИ!');if(n.h.length>=need)sayN(best,n,0);if(n.st===2)n.peak=0}
function release(p){if(p.grab===null)return;const n=H.npcs[p.grab];p.grab=null;if(!n)return;n.h=n.h.filter(i=>i!==p.id);if(n.st===2){n.st=3;n.vy=0;n.pk=n.peak||n.y}}
function dmg(p,a,by){if(p.dead>0)return;p.hp-=a;ev('snd','splat');if(p.hp<=0){p.dead=2;p.hp=0;const k=H.players[by];if(k){k.sc++;p.rs=k.x>0?0:1;const ps=Object.values(H.players);ev('m','*',(mode==='hunt'?(k.role===2?'ГОЛУБЬ ПОДСТРЕЛЕН! ':'ОХОТНИК ЗАШКВАРЕН! '):'ЗАШКВАРЕН! ')+'Счёт '+ps[0].sc+':'+ps[1].sc);if(k.sc>=(mode==='hunt'?3:5)){H.over=1;H.win=k.name}}}}
// сказать фразу всем (хост) и себе
function netVox(k){if(!VOXF[k])return;try{tx({t:'vox',k})}catch(e){}vox(k)}
function boom(b){const r=mode==='hide'?1.8:b.f===2?6:2.6,p0=H.players[b.o];splatBurst(b.x,.2,b.z,12);H.bombs.splice(H.bombs.indexOf(b),1);ev('snd','splat');ev('sp',b.x,b.z,r,b.f===2?1:0);if(mode==='hide')for(const q of Object.values(H.players))if(q.role===1&&!q.out&&Math.hypot(q.x-b.x,q.z-b.z)<r){q.out=1;q.dead=1e9;if(Object.values(H.players).some(z=>z.role===1&&!z.out)){ev('lose',q.id,'ВАС НАШЛИ! Помёт попал в цель');ev('m','*',q.name+' найден!')}else{H.over=1;H.win='ГОЛУБИ ПОБЕДИЛИ! Все люди раскрыты'}}
if(mode==='duel'||mode==='hunt'){for(const p of Object.values(H.players))if(p.id!==b.o&&Math.hypot(p.x-b.x,p.y-b.y,p.z-b.z)<2)dmg(p,mode==='hunt'?25:35,b.o);return}
let hit=0;for(const n of H.npcs){if((n.e&&!n.cgTgt&&!n.raider&&!(CAMPAIGN&&n.cop))||n.y>3||Math.hypot(n.x-b.x,n.z-b.z)>r)continue;if(n.hum&&mode==='hide'){H.over=1;H.win='ГОЛУБИ ПОБЕДИЛИ! Человек раскрыт'}hit++;n.an=12;if(CAMPAIGN)cgHitNpc(n);if(n.e&&!n.cop){n.stu=3.5;n.cd=Math.max(n.cd||0,3.5);n.st=1;n.fz=1.2;n.pt=3.5;H.score+=60;if(p0)p0.sc+=60;ev("m","*","ОХОТНИК ОГЛУШЁН! +60")}if(n.st!==2&&n.st!==3)n.st=b.f===4?4:1;n.fz=5;n.pt=5;if(H.ch){const k=H.ch.k;if((k==='gran'&&n.g)||(k==='run'&&n.r)||(k==='dir'&&n.sp===1)||(k==='zav'&&n.sp===3))H.ch.got++}if(n.sp)stageBreak();ev('snd','scream');if(n.sp||R()<.6)sayN(H.npcs.indexOf(n),n,1)}
// специальные цели: кормушка x4, свадьба x3, кот x2, лужа/люк x2
let spotM=1,spotName='';
for(const bz of H.bonuses){if(bz.cd>0)continue;const d=Math.hypot(bz.x-b.x,bz.z-b.z);if(d>bz.r*1.6)continue;
 if(bz.k==='feeder'){spotM=Math.max(spotM,4);spotName='КОРМУШКА x4!';bz.cd=14}
 else if(bz.k==='wed'){spotM=Math.max(spotM,3);spotName='СВАДЬБА x3!';bz.cd=18}
 else if(bz.k==='cat'){spotM=Math.max(spotM,2);spotName='КОТ ОБЛЕЯН x2!';bz.cd=20;ev('snd','meow')}
 else if(bz.k==='puddle'){spotM=Math.max(spotM,2);spotName='ЛУЖА РАЗЛЕТЕЛАСЬ x2!';bz.cd=16}
 else if(bz.k==='hatch'){spotM=Math.max(spotM,2);spotName='В ЛЮК! x2!';bz.cd=16}}
const z=BONUS();let pts=hit*50*(H.t>=150?3:H.fin?2:1);
if(spotM>1){pts=(pts||50)*spotM;ev('m',b.o,spotName);ev('snd','bonus')}if(Math.hypot(b.x-z[0],b.z-z[1])<z[2]){pts*=3;ev('m',b.o,'БОНУС x3!')}
// серия: каждое результативное попадание +1, множитель растёт до x4
const carNear=cars.filter(c=>Math.hypot(c.x-b.x,c.z-b.z)<3.5).length;
const good=hit>0||carNear>0||spotM>1;
if(good){H.combo=(H.combo|0)+1;H.comboT=6}
else{H.combo=0;H.comboT=0}
const cm=H.combo>=10?4:H.combo>=6?3:H.combo>=3?2:1;
if(cm>1&&pts>0){pts*=cm;ev('snd','combo')}
if(p0){p0.sc+=pts;p0.hits+=hit;p0.cmb=Math.max(p0.cmb|0,H.combo);if(hit>0&&p0.ammo<cap(p0)){p0.ammo++;p0.at=0}}if(pts>0&&hit>0&&b.o)ev('pts',b.x,b.y,b.z,Math.round(pts),pts>=300?1:0);if(hit>0)riotAdd(H,hit);H.score+=pts;
if(p0&&PTEST){if(hit)dailyProgress('hits',hit);if(spotM>1)dailyProgress('bonus',1);if(H.combo>=5)dailyProgress('combo',1)}if(H.ch&&H.ch.k==='hit')H.ch.got+=hit;
// КОМБО: попадания подряд множат очки, промах сбрасывает серию
let carHit=0;for(const c of cars){if(Math.hypot(c.x-b.x,c.z-b.z)>=3.5)continue;carHit++;if(c.al<=0){c.al=10;H.al=Math.max(H.al,10);if(c.al>H.al)H.al=c.al;if(p0){p0.sc+=300;p0.al++}H.score+=300;if(PTEST)stInc({cars:1});if(CAMPAIGN)cgHitCar();ev('snd','alarm');ev('m','*','+300')}}
if(H.ch&&H.ch.k==='car'&&carHit)H.ch.got++;
if(carHit&&PTEST)dailyProgress('cars',1)}
function bot(p,dt){if(mode==='hunt')return botHunt(p,dt);const t=Object.values(H.players).find(q=>q!==p&&q.dead<=0);if(p.dead>0||!t)return;const dx=t.x-p.x,dz=t.z-p.z,d=Math.hypot(dx,dz),ang=Math.atan2(dx,dz)+Math.sin(H.t*1.7)*.35;let df=ang-p.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));
if(Math.abs(p.x)>58){df=Math.atan2(-p.x,0)-p.yaw;df=Math.atan2(Math.sin(df),Math.cos(df))}p.yaw+=cl(df,-2.4*dt,2.4*dt);const sp=14;p.x+=Math.sin(p.yaw)*sp*dt;p.z+=Math.cos(p.yaw)*sp*dt;const ty=t.y+Math.sin(H.t*1.3)*4;p.y+=cl(ty-p.y,-8*dt,8*dt);collide(p);
if(Math.abs(df)<.15&&d<60&&Math.abs(t.y-p.y)<5&&R()<.5)fire(p);if(d<3&&p.y>t.y)drop(p);p.ammo=Math.max(p.ammo,2)}
function collide(o){o.y=cl(o.y,1.2,75);const lx=mode==='duel'?72:ST(mode)?118:SM(mode)?62:mode==='school'?75:46,lz=mode==='duel'?44:ST(mode)?114:SM(mode)?68:mode==='school'?100:46;o.x=cl(o.x,-lx,lx);o.z=cl(o.z,-lz,lz);const px=o.px===undefined?o.x:o.px,pz=o.pz===undefined?o.z:o.pz,py=o.py===undefined?o.y:o.py,m=.7;
for(const c of col){const a=c.x0-m,b=c.x1+m,d=c.z0-m,e=c.z1+m;if(o.y>=c.t||o.x<=a||o.x>=b||o.z<=d||o.z>=e)continue;
if(py>=c.t-.1)o.y=c.t+.1;else{if(px<=a)o.x=a-.01;else if(px>=b)o.x=b+.01;else if(pz<=d)o.z=d-.01;else if(pz>=e)o.z=e+.01;else{const q=[o.x-a,b-o.x,o.z-d,e-o.z],mi=Math.min(...q),i=q.indexOf(mi);if(i===0)o.x=a-.01;else if(i===1)o.x=b+.01;else if(i===2)o.z=d-.01;else o.z=e+.01}if(o===me)hitW=1}}
o.px=o.x;o.pz=o.z;o.py=o.y}
function pushOut(o){for(const c of col){if(c.t<1.5)continue;const a=c.x0-.6,b=c.x1+.6,d=c.z0-.6,e=c.z1+.6;if(o.x<=a||o.x>=b||o.z<=d||o.z>=e)continue;const q=[o.x-a,b-o.x,o.z-d,e-o.z],i=q.indexOf(Math.min(...q));if(i===0)o.x=a-.02;else if(i===1)o.x=b+.02;else if(i===2)o.z=d-.02;else o.z=e+.02}}
function sim(dt){const h=H;if(h.over)return;const me0=h.players.h;if(me0){me0.x=me.x;me0.y=me.y;me0.z=me.z;me0.yaw=me.yaw;me0.land=me.land?1:0}if(h.cut>0){h.cut-=dt;return}
h.t+=dt;h.al-=dt;if(h.al<0)h.al=0;for(const c of cars)if(c.al>0)c.al-=dt;
if(h.comboT>0){h.comboT-=dt;if(h.comboT<=0){h.combo=0;h.comboT=0}}
for(const bz of h.bonuses)if(bz.cd>0)bz.cd-=dt;const ps=Object.values(h.players),duel=mode==='duel',hunt=mode==='hunt';
for(const p of ps){if(p.bot)bot(p,dt);p.cd-=dt;p.at+=dt;p.boost=Math.max(0,p.boost-dt);
if(p.dead>0){p.dead-=dt;if(p.dead<=0){p.hp=100;if(!(p.lives>0)&&(mode==='yard'||mode==='school'))p.lives=3;spawn(p,p.rs);p.ammo=cap(p);if(p.bot){}else ev('tp',p.id,p.x,p.y,p.z,p.yaw)}}
if(p.at>(duel?.7:hunt?(p.role===2?.9:1.1):.62)&&p.ammo<cap(p)){p.ammo++;p.at=0}
if(p.grab!==null){const gn=h.npcs[p.grab];p.stam-=12*dt*(gn&&gn.h.length>1?.5:1);if(p.stam<=0)release(p)}else p.stam=Math.min(100,p.stam+(p.land?25:10)*dt);if(!duel&&!hunt&&p.dead<=0&&p.hp<100)p.hp=Math.min(100,p.hp+0.55*dt);
for(const it of h.items)if(it.k&&p.dead<=0&&Math.hypot(it.x-p.x,it.y-p.y,it.z-p.z)<3){if(it.k===5)p.ammo=8;else{p.food=it.k;p.fn=3;if(it.k===3)p.boost=8}ev('m',p.id,['','Семечки','Шаурма: мега-залп!','Энергетик: турбо!','Мороженое: заморозка!','Батон: патроны!'][it.k]);it.k=0;it.cd=duel?10:8;dailyProgress('feed',1);if(p&&p.id===net.id)stInc({feed:1});ev('snd','coo')}}
for(const it of h.items)if(!it.k){it.cd-=dt;if(it.cd<=0){if(duel)it.k=R()<.5?3:5;else{it.k=1+(R()*4|0);it.x=(R()-.5)*NB()*1.9;it.z=mode==='school'?-26+R()*(NBZ()+26):(R()-.5)*NBZ()*1.9;it.y=.8;if(ST(mode)){const ax=Math.abs(it.x);if(ax>44&&ax<60)it.x=it.x>0?38:-38}}}}
coopTick(dt);if(hunt)huntTick(dt);if(duel||hunt){}else{
for(const n of h.npcs){const hs=n.h.map(i=>h.players[i]).filter(Boolean);
if(n.e){if(n.wt>0){n.wt-=dt;if(n.wt<=0){const c=h.pc||{x:n.x,z:n.z};n.y=0;n.x=c.x+n.dx;n.z=c.z+n.dz;ev('snd','door');sayN(h.npcs.indexOf(n),n,0)}continue}
 // оглушённый охотник замирает и не бросает
 if(n.stu>0){n.stu-=dt;n.cd=Math.max(n.cd||0,.9);continue}
 const t=ps.find(p=>p.dead<=0);if(t){const d=Math.hypot(t.x-n.x,t.z-n.z);if(d>6){n.x+=(t.x-n.x)/d*(n.cop?5:n.raider?5.2:2.5)*dt;n.z+=(t.z-n.z)/d*(n.cop?5:n.raider?3.6:2.5)*dt}n.cd-=dt;if(n.cd<=0&&d<60){
  // на опережение: целимся в точку, где голубь окажется через время полёта
  const SP=n.raider?34:28,tt=d/SP,ax2=t.x+(t.vx||0)*tt*.8,az2=t.z+(t.vz||0)*tt*.8,ay2=t.y+(t.vy||0)*tt*.5;
  n.cd=n.raider?1.9:2.5;const dy=ay2-1,L=Math.hypot(ax2-n.x,dy,az2-n.z)||1;h.bl.push({x:n.x,y:1.5,z:n.z,vx:(ax2-n.x)/L*SP,vy:dy/L*SP,vz:(az2-n.z)/L*SP,k:n.cop?5:2,o:'e',l:2});if(n.cop)sayN(h.npcs.indexOf(n),n,1)}}continue}
if(n.an>0){n.an-=dt;n.cd=(n.cd||0)-dt;if(n.cd<=0&&n.st!==2&&n.st!==3&&n.st!==4){let t=null,bd=1e9;for(const p of ps){if(p.dead>0)continue;
 // при 2+ звёздах NPC сами находят голубя (дальше видит — раньше реагирует)
 const d=Math.hypot(p.x-n.x,p.y-1.5,p.z-n.z);if(d<bd){bd=d;t=p}}if(t&&bd<14+h.wanted*5&&t.y<18){n.cd=3.2-h.wanted*.3;h.bl.push({x:n.x,y:1.8,z:n.z,vx:(t.x-n.x)/bd*24,vy:(t.y-1.8)/bd*24,vz:(t.z-n.z)/bd*24,k:3,o:'n',l:1.5});sayN(h.npcs.indexOf(n),n,1)}}}
if(n.st===5){continue}
if(n.st===2){if(!hs.length){n.st=3;n.vy=0;n.pk=n.peak;n.h=[];hs.forEach(p=>p.grab=null)}else{const ax=hs.reduce((a,p)=>a+p.x,0)/hs.length,az=hs.reduce((a,p)=>a+p.z,0)/hs.length,ay=Math.min(...hs.map(p=>p.y));n.x+=(ax-n.x)*Math.min(1,dt*6);n.z+=(az-n.z)*Math.min(1,dt*6);n.y+=(Math.max(0,ay-2.4)-n.y)*Math.min(1,dt*6);if(n.y<0)n.y=0;n.peak=Math.max(n.peak||0,n.y);n.lh=n.h.slice();h.score+=dt*n.y*2;hs.forEach(p=>p.stam-=dt*(n.g?7:4)*(hs.length>1?.5:1));if(n.g&&R()<dt*.25)hs.forEach(p=>ev('m',p.id,'Бабка лупит сумкой!'))}}
else if(n.st===3){n.vy-=25*dt;n.y+=n.vy*dt;if(n.y<=0){n.y=0;const z=BONUS(),m=Math.hypot(n.x-z[0],n.z-z[1])<z[2]?3:1,pts=Math.round(n.pk*10)*m*(n.r?2:1)*(n.sp===1?3:n.sp>1?2:1);n.lh.forEach(i=>{const p=h.players[i];if(p){p.sc+=pts;p.lifts++;if(PTEST)dailyProgress('lift',1);if(p.id===net.id)stInc({lifts:1});stInc({lifts:1})}});h.score+=pts;riotAdd(h,1);ev('m','*','+'+pts+(m>1?' x3':'')+(n.sp===1?' ДИРЕКТОР x3!':n.sp===3?' ЗАВУЧ x2!':n.sp===4?' ОХРАННИК x2!':''));if(n.sp)stageBreak();ev('snd','splat');ev('sp',n.x,n.z,1.6,0);if(h.ch&&h.ch.k==='lift'&&n.pk>=h.ch.need)h.ch.got=h.ch.need;n.st=1;n.pt=4;n.h=[];n.pk=0;n.peak=0}}
else if(n.st===4){n.fz-=dt;if(n.fz<=0)n.st=0}
else{n.pt-=dt;if(n.st===1&&n.pt<=0)n.st=0;if(Math.hypot(n.tx-n.x,n.tz-n.z)<1||R()<.003){n.tx=cl(n.x+(R()-.5)*30,-NB(),NB());n.tz=cl(n.z+(R()-.5)*30,-NBZL(),NBZ()+2)}n.fl=0;if(n.r){let fp=null,fd=16;for(const q of ps){if(q.dead>0||q.role===1||q.y>30)continue;const e2=Math.hypot(q.x-n.x,q.z-n.z);if(e2<fd){fd=e2;fp=q}}if(fp){n.fl=1;n.tx=cl(n.x+(n.x-fp.x)/(fd||1)*20,-NB(),NB());n.tz=cl(n.z+(n.z-fp.z)/(fd||1)*20,-NBZL(),NBZ()+2)}}
const d=Math.hypot(n.tx-n.x,n.tz-n.z)||1,sp=n.st===1?6:(n.fl?5.5:1.6);n.x+=(n.tx-n.x)/d*sp*dt;n.z+=(n.tz-n.z)/d*sp*dt;pushOut(n)}}
h.wanted=mode==='hide'?0:Math.min(5,Math.floor(h.score/2700));if(h.wanted>h.lastW)ev('snd','siren');h.lastW=h.wanted;
if(h.wanted>=3)catchTick();
if(h.wanted>=5&&!h.pc){h.pc={x:3,z:mode==='school'?-66:-105,d:0};ev('m','*','5 ЗВЁЗД! ЕДЕТ ПОЛИЦИЯ!')}
if(CAMPAIGN){cgTick(dt)}
// ---- прогрессия угроз: чтобы после первой минуты не становилось скучно ----
// 1 звезда — «дворники и физруки» уже есть; 2 — сговариваются и бегут к голубю;
// 3 — накидывают авоськи; 4 — вызывают собаку; 5 — полиция (ниже).
if(!h.tier)h.tier=0;
if(h.tier<1&&h.wanted>=1){h.tier=1;ev('m','*','ДВОРНИКИ ВЫШЛИ НА ОХОТУ!')}
if(h.tier<2&&h.wanted>=2){h.tier=2;ev('m','*','МЕСТНЫЕ СГОВОРИЛИСЬ!');ev('snd','siren')}
if(h.tier<3&&h.wanted>=3){h.tier=3;ev('m','*','В ДЕЛО ПОШЛИ АВОСЬКИ И ТАПКИ!')}
if(h.tier<4&&h.wanted>=4){h.tier=4;ev('m','*','ПРИЕХАЛА СОБАКА-КИНОЛОГ, НЕ САДИСЬ!');ev('snd','siren')}
if(h.pc){const c=h.pc;if(c.z<-24)c.z+=20*dt;else if(!c.d){c.d=1;for(let k=0;k<3;k++)h.npcs.push({x:c.x,y:-3.5,z:c.z,st:6,tx:0,tz:0,h:[],fz:0,pt:0,pk:0,vy:0,lh:[],e:1,cop:1,cd:1+k*.7,wt:.9+k*1,dx:k%2?1.6:-1.6,dz:(k-1)*1.1});ev('m','*','КОПЫ СТРЕЛЯЮТ СЕТЯМИ!');ev('snd','siren')}}
if(mode==='school'){const sk=h.t<45?0:h.t<95?1:h.t<140?2:3;if(h.stg!==sk){h.stg=sk;ev('m','*',STG[sk]);ev('snd',sk===0?'march':sk===3?'bell':'fanfare')}h.npcs.forEach((n,i)=>{if(!n.sp)return;if(n.nsp===undefined)n.nsp=h.t+(n.sp===1?1.2:n.sp===3?4:7.5);if(h.t>=n.nsp){n.nsp=h.t+7+R()*5;sayN(i,n,0)}})}
const en=h.npcs.filter(n=>n.e&&!n.cop).length;if(en<Math.max(0,Math.min(3,h.wanted-1))){const n={x:(R()-.5)*40,y:0,z:-22,st:6,tx:0,tz:0,h:[],fz:0,pt:0,pk:0,vy:0,lh:[],e:1,cd:2};h.npcs.push(n);ev('m','*','ДВОРНИК/ФИЗРУК ВЫШЕЛ!')}
// ---- ОБЛАВЫ: на 20/45/70... секундах прибегает группа охотников ----
if(!h.readT){h.readT=0}
if(!h.waveT){h.waveT=22}
if(h.t>=h.waveT&&!h.over){h.waveT+=26;h.wave=(h.wave|0)+1;
 // старые охотники разбегаются, чтобы не копилась толпа
 const old_=h.npcs.filter(n=>n.raider);for(let k=0;k<Math.max(0,old_.length-4);k++){const q=old_[k];q.raider=0;q.st=1;q.pt=2.5}
 const n=Math.min(6,3+Math.floor(h.wave/3)),dd=8+R()*6,an=R()*6.283,bx=cl(me.x+Math.cos(an)*dd,-NB(),NB()),bz=cl(me.z+Math.sin(an)*dd,-NBZ(),NBZ());
 for(let k=0;k<n;k++)h.npcs.push({x:bx+(k-n/2)*2.2,y:0,z:bz-Math.abs(k-n/2)*1.5,st:6,tx:0,tz:0,h:[],fz:0,pt:0,pk:0,vy:0,lh:[],e:1,st:6,cd:1.2+k*.35,wt:0,dx:0,dz:0,raider:1});
 ev('m','*','ОБЛАВА! ОХОТНИКОВ: '+n);ev('snd','siren');shakeT=.35;
}
h.chT-=dt;if(!h.ch&&h.chT<=0){h.chT=22;const CL=[{txt:'ОБЛЕЙ 5 ЧЕЛОВЕК!',k:'hit',need:5,t:25},{txt:'ПОДНИМИ ЧЕЛОВЕКА НА 12 М!',k:'lift',need:12,t:25},{txt:'ОБЛЕЙ 3 БАБОК!',k:'gran',need:3,t:30},{txt:'ОБЛЕЙ 2 БЕГУНОВ!',k:'run',need:2,t:30}];if(ST(mode))CL.push({txt:'ОБЛЕЙ 3 МАШИНЫ!',k:'car',need:3,t:30});if(mode==='school')CL.push({txt:'ОБЛЕЙ ДИРЕКТОРА!',k:'dir',need:1,t:35},{txt:'ОБЛЕЙ ЗАВУЧА!',k:'zav',need:1,t:35});h.ch=Object.assign({got:0},CL[R()*CL.length|0]);if(h.ch.k==='lift')h.ch.got=0;ev('m','*','ЧЕЛЛЕНДЖ: '+h.ch.txt);}
if(h.ch){h.ch.t-=dt;if(h.ch.got>=h.ch.need){h.score+=1000;ps.forEach(p=>p.sc+=1000/ps.length|0);ev('m','*','ЧЕЛЛЕНДЖ ВЫПОЛНЕН! +1000');h.ch=null}else if(h.ch.t<=0){ev('m','*','ЧЕЛЛЕНДЖ ПРОВАЛЕН');h.ch=null}}
// волны подкрепления: после 5 звёзд давление не падает до конца раунда
if(h.pc&&h.pc.d&&h.t>=85&&(h.wv||0)<3&&h.t>=(h.wvT||85)){h.wv=(h.wv||0)+1;h.wvT=h.t+30;const c=h.pc,nc=Math.min(6,h.npcs.filter(n=>n.cop).length+1);for(let k=h.npcs.filter(n=>n.cop).length;k<nc;k++)h.npcs.push({x:c.x+(k%2?3:-3),y:0,z:c.z-4,st:6,tx:0,tz:0,h:[],fz:0,pt:0,pk:0,vy:0,lh:[],e:1,cop:1,cd:1+k*.6,wt:.6+k*.8,dx:k%2?1.6:-1.6,dz:(k-1)*1.1});ev('m','*','ПОДКРЕПЛЕНИЕ КОПОВ! ВОЛНА '+h.wv+'/3');ev('snd','siren')}
if(!h.fin&&h.t>=120){h.fin=1;ev('m','*','ФИНАЛ! ОЧКИ x2');ev('snd','fanfare')}
if(!h.last30&&h.t>=150){h.last30=1;ev('m','*','30 СЕКУНД! ВСЁ x3')}
if(h.t>=180&&!CAMPAIGN){h.over=1;if(mode==='hide'&&!h.win)h.win='ЛЮДИ ПОБЕДИЛИ! Их не нашли'}
if(CAMPAIGN&&h.t>=240&&!h.over){h.over=1;h.win=''}}
for(const b of h.bombs.slice()){b.vy-=25*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;let hit=b.y<=.3;if(duel||hunt)for(const p of ps)if(p.id!==b.o&&p.dead<=0&&Math.hypot(p.x-b.x,p.y-b.y,p.z-b.z)<1.4)hit=true;if(!hit&&(duel||hunt))for(const c of col)if(b.x>c.x0&&b.x<c.x1&&b.z>c.z0&&b.z<c.z1&&b.y<c.t)hit=true;if(hit)boom(b)}
for(const b of h.bl.slice()){b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.l-=dt;let gone=b.l<=0||b.y<0;for(const p of ps){if(p.id===b.o||p.dead>0)continue;if(Math.hypot(p.x-b.x,p.y-b.y,p.z-b.z)<1.95){if(b.k===1)dmg(p,mode==='hunt'?34:35,b.o);else if(b.k===5){if(mode==='yard'||mode==='school')caught(p,'ТЕБЯ НАКРЫЛИ СЕТЬЮ!');else outP(p,'МИССИЯ ПРОВАЛЕНА: СЕТЬ! ГОЛУБЬ УПАЛ')}else hurt(p,b.k===3?17:26,'');gone=true}}if(!gone)for(const c of col)if(b.x>c.x0&&b.x<c.x1&&b.z>c.z0&&b.z<c.z1&&b.y<c.t)gone=true;if(gone)h.bl.splice(h.bl.indexOf(b),1)}}
function snap(){const h=H,r=v=>Math.round(v*10)/10,s={m:mode,tm:r(h.t),cut:r(h.cut),sc:Math.round(h.score),wl:h.wanted,cg:h.cg|0,rg:h.riot|0,cgm:CAMPAIGN?1:0,al:h.al>0?1:0,ca:cars.map(c=>c.al>0?1:0),over:h.over,win:h.win,ch:h.ch?[h.ch.txt,h.ch.got,h.ch.need,Math.ceil(h.ch.t)]:0,
p:Object.values(h.players).map(p=>[p.id,r(p.x),r(p.y),r(p.z),Math.round(p.yaw*100)/100,Math.round(p.hp),p.sc,Math.round(p.stam),p.ammo,p.food,p.name,p.skin,p.dead>0?1:0,r(p.boost),p.hits,p.lifts,p.al,p.land?1:0,p.role|0,p.lives|0]),
n:h.npcs.map(n=>[r(n.x),r(n.y),r(n.z),n.st,n.e?1:0,n.g?1:0,n.cop?1:0,n.r?1:0,n.sp|0,n.cgTgt?1:0]),pc:h.pc?[h.pc.x,h.pc.z,h.pc.d]:0,b:h.bombs.map(b=>[r(b.x),r(b.y),r(b.z),b.f]).concat(h.bl.map(b=>[r(b.x),r(b.y),r(b.z),10+b.k])),i:h.items.map(i=>[i.x,i.y,i.z,i.k]),bz:h.bonuses.map(b=>[r(b.x),r(b.z),b.cd>0?1:0,b.k]),cb:h.combo|0,ev:h.ev};h.ev=[];return s}
// ---------- client render ----------
const pm={},nm=[],bm=[],im=[],decals=[];let msgT=0,aim,reticle;
// HUD: пишем в DOM только когда значение реально изменилось (было 6 записей каждый кадр)
const _hud={};
function hudSet(id,v){if(_hud[id]===v)return;_hud[id]=v;$(id).textContent=v}
const _hudS={};
function hudShow(id,v){if(_hudS[id]===v)return;_hudS[id]=v;$(id).style.display=v}
function msg(t,ms=1800){$('msg').textContent=t;clearTimeout(msgT);msgT=setTimeout(()=>$('msg').textContent='',ms)}
// брызги: горсть мелких капель, летящих в стороны (только на попадании, дёшево)
const DROPS=[];
function splatBurst(x,y,z,n){
 if(typeof THREE==='undefined'||!scene)return;n=n||10;
 for(let i=0;i<n;i++){
  const m=new THREE.Mesh(DROP_GEO,DROP_MAT);
  m.position.set(x,y+.1,z);
  scene.add(m);DROPS.push({m,vx:(R()-.5)*7,vy:2.5+R()*4,vz:(R()-.5)*7,t:0,sc:.7+R()*.9});
 }
 if(DROPS.length>90){for(let k=0;k<DROPS.length-90;k++){const o=DROPS.shift();scene.remove(o.m)}}
}
let DROP_GEO=null,DROP_MAT=null;
function dropsTick(dt){
 if(typeof THREE==='undefined')return;
 if(!DROP_GEO){DROP_GEO=new THREE.SphereGeometry(.1,4,3);DROP_MAT=new THREE.MeshBasicMaterial({color:0xf2f2e6})}
 for(let i=DROPS.length-1;i>=0;i--){const o=DROPS[i];o.t+=dt;o.vy-=16*dt;o.m.position.x+=o.vx*dt;o.m.position.y+=o.vy*dt;o.m.position.z+=o.vz*dt;
  o.m.scale.setScalar(o.sc*Math.max(.05,1-o.t*1.6));
  if(o.m.position.y<=.06||o.t>.9){scene.remove(o.m);DROPS.splice(i,1)}}
}
function splat(x,z,r,g){const m=new THREE.Mesh(new THREE.CircleGeometry(r*.6,12),new THREE.MeshBasicMaterial({color:g?0x66cc33:0xeeeeee,transparent:true,opacity:.85}));m.rotation.x=-Math.PI/2;m.position.set(x,.06,z);scene.add(m);decals.push({m,t:6});if(!g){const q=new THREE.Mesh(new THREE.CircleGeometry(r*.22,10),new THREE.MeshBasicMaterial({color:0x4a3a2a,transparent:true,opacity:.85}));q.rotation.x=-Math.PI/2;q.position.set(x+r*.08,.07,z-r*.05);scene.add(q);decals.push({m:q,t:6})}if(decals.length>80){scene.remove(decals.shift().m)}}
let hmT=0;
function handleEv(e){const t=e[0];if(t==='snd'){SFX[e[1]]&&SFX[e[1]]();
 if(e[1]==='splat'){hmT=.16;const hm=$('hm');if(hm){hm.classList.add('on');clearTimeout(hm._t);hm._t=setTimeout(()=>hm.classList.remove('on'),170)}}if(e[1]==='splat')vib(25);else if(e[1]==='scream')vib([60,40,60])}else if(t==='m'&&(e[1]==='*'||e[1]===net.id)){msg(e[2]);if(/ЗАХВАТ/.test(e[2]))vib(70)}else if(t==='tp'&&e[1]===net.id)Object.assign(me,{x:e[2],y:e[3],z:e[4],yaw:e[5],vy:0,px:undefined,py:undefined,pz:undefined});else if(t==='sp')splat(e[1],e[2],e[3],e[4]);else if(t==='pts')ptsPop(e[1],e[2],e[3],e[4],e[5]);else if(t==='say')say(e[1],e[2],e[3],e[4]||null);else if(t==='vox')vox(e[1]);else if(t==='aut'&&e[1]===net.id){auto=e[2]>=0?{i:e[2],m:e[3]}:null;$('cb').style.display=auto&&auto.m===1?'block':'none'}else if(t==='inv'&&e[1]===net.id)$('inv').style.display='flex';else if(t==='invx'&&e[1]===net.id)$('inv').style.display='none';else if(t==='lose'&&e[1]===net.id)lose(e[2])}
let hitW=0,cr=null,plane,speechT=0,stT=0,cutT=0,shakeT=0;
function toggleLand(){if(!playing||cr||bc||role||mode==='duel'||mode==='hunt'||(mode==='school'&&cutT<4))return;if(me.land){me.land=false;me.vy=7;me.sp=13;me.y=1.8;SFX.flap();msg('Взлёт!',900)}else if(me.y<=1.7){me.land=true;me.sp=0;me.vy=0;me.roll=0;me.y=.65;SFX.coo();msg('Приземлился! Клюй еду, G — взлёт',2200)}}
function walkStep(dt){const turn=(K.a?1:0)-(K.d?1:0)-joy.x,th=(K.w?1:0)-(K.s?.5:0)+(joy.y<0?-joy.y:-joy.y*.5);me.yaw+=turn*2.6*dt;const sp=th*(role===2?((K.shift||K[' '])?9:6):role?((K.shift||K[' '])?6.5:1.7):5.5);me.x+=Math.sin(me.yaw)*sp*dt;me.z+=Math.cos(me.yaw)*sp*dt;me.sp=Math.abs(sp);collide(me);hitW=0;me.vy=0;me.roll=0;me.y=.65+(role?0:Math.abs(Math.sin(tm*12))*.12)*Math.min(1,Math.abs(th))}
$('land').addEventListener('pointerdown',e=>{e.preventDefault();toggleLand()});
function startCrash(){SFX.splat();noise(.4,.3);msg('БУМ!',1200);if(!plane){plane=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(.45,2.2,3),new THREE.MeshBasicMaterial({color:0xffffff}));c.rotation.x=Math.PI/2;c.scale.set(1.8,1,.2);plane.add(c);const k=new THREE.Mesh(new THREE.ConeGeometry(.2,1.6,3),new THREE.MeshBasicMaterial({color:0xcfd8ff}));k.rotation.x=Math.PI/2;k.scale.set(.3,1,1.4);k.position.y=.12;plane.add(k);plane.visible=false;scene.add(plane)}
cr={ph:0,t:0,vy:0,bx:-Math.sin(me.yaw)*5,bz:-Math.cos(me.yaw)*5,g:null};me.sp=0;me.vy=0}
function crashStep(dt){const c=cr;c.t+=dt;
if(c.ph===0){c.vy-=25*dt;me.y+=c.vy*dt;me.x+=c.bx*dt;me.z+=c.bz*dt;c.bx*=.97;c.bz*=.97;me.roll+=dt*9;collide(me);hitW=0;
if(me.y<=1.3){me.y=1.3;c.ph=1;c.t=0;const L=Math.hypot(me.x,me.z)||1,ux=-me.x/L,uz=-me.z/L,g=c.g=mkNpc(1,[0,0,0,0,0,1]);g.userData.t=V();scene.add(g);g.position.set(cl(me.x+ux*18-uz*5,-100,100),0,cl(me.z+uz*18+ux*5,-100,100));SFX.coo();msg('Бабка на помощь!',1600)}}
else if(c.ph===1){const g=c.g,dx=me.x-g.position.x,dz=me.z-g.position.z,d=Math.hypot(dx,dz);g.rotation.y=Math.atan2(dx,dz);if(d>1.8){g.position.x+=dx/d*9*dt;g.position.z+=dz/d*9*dt;g.position.y=Math.abs(Math.sin(c.t*14))*.4;g.rotation.z=Math.sin(c.t*14)*.15}else{c.ph=2;c.t=0;g.position.y=0;g.rotation.z=0;(function(){var r=findSayRecord('g','Ой, бедненький! Лети, родимый!',0);say(g,'Ой, бедненький! Лети, родимый!',1.7,r||null)})()}}
else if(c.ph===2){const g=c.g;let d=Math.atan2(-g.position.x,-g.position.z)-g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));g.rotation.y+=d*Math.min(1,dt*6);g.rotation.x=-.5*Math.min(1,c.t/.8);me.x=g.position.x+Math.sin(g.rotation.y)*.7;me.z=g.position.z+Math.cos(g.rotation.y)*.7;me.y=2.3;me.roll+=dt*12;
if(c.t>1){c.ph=3;c.t=0;me.yaw=g.rotation.y;me.sp=22;me.vy=mode==='duel'?16:7;me.roll=0;g.rotation.x=.4;SFX.whistle();msg('САМОЛЁТИК!',1200)}}
else{const g=c.g;g.rotation.x+=(0-g.rotation.x)*dt*6;me.x+=Math.sin(me.yaw)*me.sp*dt;me.z+=Math.cos(me.yaw)*me.sp*dt;me.y+=me.vy*dt;me.vy-=4*dt;collide(me);hitW=0;plane.visible=true;plane.position.set(me.x,me.y,me.z);plane.rotation.set(-me.vy*.04,me.yaw,c.t*10,'YXZ');
if(c.t>1.5){plane.visible=false;me.sp=14;me.vy=1;me.roll=0;cr=null;(function(){var r=findSayRecord('g','Ах ты чорт окаянный!',0);say(g,'Ах ты чорт окаянный!',1.7,r||null)})();setTimeout(()=>scene.remove(g),2800)}}}
let sayCur=null,sayT=0;
// Голос бабок: чуть выше и быстрее + лёгкий разброс — чтобы звучало по-старушечьи смешно.
const isBab=id=>/^(?:PHX?\d?|VOX)\.(g|gh)\./.test(id),isFiz=id=>/^(?:PHX?\d?|VOX)\.(f|fh)\./.test(id),isLow=id=>/^VOX\.m2\./.test(id),isHigh=id=>/^VOX\.m3\./.test(id),isKid=id=>/^PHX?\d?\.(s|sh)\./.test(id),isCop=id=>/^PHX?\d?\.(c|ch)\./.test(id);
// Если для фразы нет записи, берём уже записанную фразу того же персонажа,
// но произносим ИМЕННО свой текст нельзя (модификацию не меняем) — поэтому в пузыре
// показываем ту фразу, которая реально звучит: роботского голоса в игре не остаётся.
const normTxt=t=>String(t||'').toLowerCase().replace(/[^а-яё0-9 ]/g,'').replace(/\s+/g,' ').trim();
const VOXBYTXT={};
function voxByText(){for(const id in VOXS){const n=normTxt(VOXS[id][2]);if(!VOXBYTXT[n])VOXBYTXT[n]=id}return VOXBYTXT}
function findSayRecord(ch,txt,hit){
 const pp=VOXP[ch]||null;if(!pp)return null;
 const keys=Object.keys(pp),g=pp[keys.length>1?keys[1]:keys[0]]||pp[keys[0]],list=(hit&&g.h.length?g.h:g.n);
 if(!list||!list.length)return null;
 if(!VOXBYTXT.__init){voxByText();VOXBYTXT.__init=1}
 const id=VOXBYTXT[normTxt(txt)];
 if(id&&list.indexOf(id)>=0)return id;
 return list[R()*list.length|0];
}
function sayAudio(id,pt){
 try{
  if(muted||!voxOn)return 0;
  const now=(typeof performance!=='undefined'?performance.now():Date.now());
  if(now<sayT)return 0;
  const e=VOXS[id];if(!e)return 0;
  if(sayCur){try{sayCur.pause();sayCur.currentTime=0}catch(_){}}
  const a=new Audio(e[0]);a.volume=.8;
  let rate=1;
  if(isCop(id))rate=.93+R()*.03;         // полиция — ровный служебный тон
  else if(isKid(id))rate=1.18+R()*.08;          // школьники — звонкие детские голоса
  else if(isLow(id))rate=.92+R()*.04;        // второй прохожий — пониже и солиднее
  else if(isHigh(id))rate=1.12+R()*.05;  // третий — звонкий, почти визгливый
  else if(isFiz(id)){rate=.96+R()*.03;try{a.preservesPitch=false;a.mozPreservesPitch=false;a.webkitPreservesPitch=false}catch(_){}}
  else if(isBab(id)){rate=1.04+R()*.13;try{a.preservesPitch=false;a.mozPreservesPitch=false;a.webkitPreservesPitch=false}catch(_){}
   if(pt&&pt!==1)rate+=.06}
  else if(pt&&pt!==1)rate=cl(1+(1-pt)*.22,.85,1.25);
  a.playbackRate=rate;
  sayCur=a;a.onended=()=>{if(sayCur===a)sayCur=null};
  const d=Math.min(e[1]/rate,4200);
  sayT=now+d;
  const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{});
  return d;
 }catch(_){return 0}}
function say(i,txt,pt=1,voxId=null){
 const dm=voxId?sayAudio(voxId,pt):0;const m=i&&i.isObject3D?i:nm[i];if(!m)return;const k=document.createElement('canvas');k.width=512;k.height=96;const c=k.getContext('2d');c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=5;c.beginPath();if(c.roundRect)c.roundRect(4,4,504,88,24);else c.rect(4,4,504,88);c.fill();c.stroke();c.fillStyle='#111';let fs=40;c.font='bold '+fs+'px Arial';while(c.measureText(txt).width>470&&fs>18){fs-=2;c.font='bold '+fs+'px Arial'}c.textAlign='center';c.fillText(txt,256,62);
const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(k),depthTest:false}));s.scale.set(7,1.3,1);s.position.y=4;m.add(s);setTimeout(()=>{m.remove(s);s.material.map.dispose();s.material.dispose()},3200);
try{if(typeof sayForce!=='undefined')sayForce=null}catch(_){}
if(!dm&&VOX_TTS)try{if(!muted&&window.speechSynthesis&&performance.now()>speechT){speechT=performance.now()+600;const ss=speechSynthesis,u=new SpeechSynthesisUtterance(txt);u.lang='ru-RU';const v=(ss.getVoices()||[]).find(v=>/^ru/i.test(v.lang));if(v)u.voice=v;u.pitch=pt;u.rate=.95;ss.resume();if(ss.pending){ss.cancel();setTimeout(()=>ss.speak(u),80)}else ss.speak(u)}}catch(_){}}
function npcExtra(g,d,i){box(.2,.9,.2,0xf0c8a0,-.48,1.2,0,g);box(.2,.9,.2,0xf0c8a0,.48,1.2,0,g);if(d[5]){box(.56,.18,.56,[0xcc3366,0x3366cc,0x9933aa][i%3],0,2.3,0,g);box(.8,.6,.55,0x6a4a7a,0,.5,0,g);box(.3,.35,.15,0x8b5a2b,.65,.7,.2,g);box(.08,1.2,.08,0x553311,-.7,.6,.3,g);g.scale.setScalar(.92)}else box(.52,.15,.52,[0x222222,0x6b3a1a,0xd8b04a][i%3],0,2.3,0,g)}
function deco(m){const W=world,S1=SM(m)?1.8:1;{const cg=new THREE.SphereGeometry(1,8,6),cm=new THREE.MeshBasicMaterial({color:0xffffff});for(let i=0;i<7;i++){const x=(R()-.5)*300,y=70+R()*25,z=(R()-.5)*300;for(let j=0;j<4;j++){const r=5+R()*3,s=new THREE.Mesh(cg,cm);s.scale.set(r,r*.5,r);s.position.set(x+j*6-9,y+R()*2,z+R()*4);W.add(s)}}}
if(m==='duel'){for(const s of[-1,1])for(let j=0;j<4;j++)box(1.2,.8,.6,0x889,s*32+(j-1.5)*4,40.4,-11.6);return}
const tree=(x,z)=>{cyl(.35,3.4,0x6b4a2a,x,1.7,z);for(const q of[[0,4.2,0,2.2,0x2e8b3a],[.9,5.1,.4,1.6,0x3aa046],[-.8,5,-.5,1.5,0x2a7a32],[0,6.2,0,1.3,0x44b050]]){const k=q[3]+'|'+LM(q[4]).id;(TREE_CR[k]||(TREE_CR[k]={g:GEO('t',()=>new THREE.IcosahedronGeometry(1,1)),m:LM(q[4]),s:q[3],l:[]})).l.push([x+q[0],q[1],z+q[2],1])}};[[-22,-22],[22,-22],[-22,22],[22,22],[-24,-16],[24,16],[-8,-24],[9,25]].forEach(a=>tree(a[0]*S1,a[1]*S1));
[[-12,-12],[12,-12],[-12,14],[14,14]].forEach(a=>{cyl(.12,5,0x333333,a[0]*S1,2.5,a[1]*S1);const l=new THREE.Mesh(GEO('lamp',()=>new THREE.SphereGeometry(.38,6,6)),LM(0xffee99));l.position.set(a[0]*S1,5.2,a[1]*S1);W.add(l)});
box(3,.03,56*S1,0x9a9a9a,0,.02,0);box(56*S1,.03,3,0x9a9a9a,0,.02,0);box(2.4,1.4,1.2,0x2a7a3a,-22*S1,.7,-14*S1);box(2.4,1.4,1.2,0x2a7a3a,22*S1,.7,14*S1);box(4,.3,4,0xd8c27a,-18,.15,-16);for(const x of[-19.8,-16.2])cyl(.08,2.6,0xcc3333,x,1.3,-16);box(3.8,.1,.1,0xcc3333,-18,2.6,-6);
const bx=30.4;if(!SM(m))for(const s of[-1,1])for(let y=4;y<20;y+=4)for(let z=-20*S1;z<=20*S1;z+=10){box(1.4,.15,2.6,0x777777,s*bx,y,z);box(.05,.9,2.6,0x444444,s*(bx-.6),y+.5,z)}}
function sync(pool,data,make,set){while(pool.length<data.length){const m=make(pool.length,data[pool.length]);m.userData.t=V();m.userData.i=0;scene.add(m);pool.push(m)}pool.forEach((m,i)=>{const d=data[i];m.visible=!!d;if(d){set(m,d);if(!m.userData.i){m.position.copy(m.userData.t);m.userData.i=1}}})}
function mkNpc(i,d){if(mode==='hide'){i=1;d=[0,0,0,0,0,0,0,0,0]}
const g=new THREE.Group(),en=d[4]&&!d[6],gr=d[5],cop=d[6],run=d[7],sp=d[8]|0,sc=mode==='school',phy=sc&&i===0&&!sp,kid=sc&&!gr&&!en&&!cop&&!run&&!sp&&i>0,
fem=!!(gr||sp===2||sp===3||(kid&&i%2)||(!sc&&i%3===0&&!en&&!cop&&!run)),sk=[0xf0c8a0,0xe8b88e,0xd9a574,0xf5d5b5][i%4],hr=[0x2a1a0e,0x6b3a1a,0xd8b04a,0x111111,0x8a8a8a][i%5];
let c=cop?0x2233aa:run?0x00c8a0:en?0xff7a00:[0xdd3333,0x3399dd,0x33aa55,0xdddd33,0x9933dd,0xeeeeee][(i*7+3)%6],pc=[0x223344,0x33383f,0x4a3b2a,0x2a2f55][i%4];
if(gr)c=[0xcc3366,0x3366cc,0x9933aa][i%3];if(kid){c=0xf4f4f4;pc=i%2?0x7a2a3a:0x1d2540}if(phy){c=0xcc0000;pc=0x992222}if(sp===1)c=pc=0x2b2b33;if(sp===2){c=0xffd23a;pc=0x7a3b6a}if(sp===3){c=0x7a4a8a;pc=0x4a2a5a}if(sp===4)c=pc=0x1a1f2a;if(cop)pc=0x1a237a;
g.userData.c=c;g.userData.sp=sp;
const BODY_MERGE=typeof bakeNode==='function';
if(BODY_MERGE){g.__vn={list:[],bx:0,by:0,bz:0};const T={geo:CYL,c,x:0,y:1.2,z:0,sx:.37,sy:.95,sz:.24};g.__vn.list.push(T);T.stub=null}
else{const T=new THREE.Mesh(CYL,new THREE.MeshLambertMaterial({color:c}));T.scale.set(.37,.95,.24);T.position.y=1.2;T.castShadow=true;g.add(T)}
CY(g,pc,0,.74,0,.34,.24,.23);
const fo=(sp===1||cop||en||gr||phy||run)?c:sk,ar=armG(g,1,c,fo,sk),al=armG(g,-1,c,fo,sk),lr=legG(g,1,pc,0x1a1a1a),ll=legG(g,-1,pc,0x1a1a1a);
if(fem&&!gr)CO(g,pc,0,.7,0,.46,.7);if(gr)CO(g,0x5a3a6a,0,.5,0,.54,1);
// БАБКА: цветастый платок, тёмная юбка до пола и сумка в руке — от дворника отличается сразу
if(gr){SP(g,[0xcc3366,0x3366cc,0x9933aa][i%3],0,2.16,-.22,.22,.1,.22);CO(g,0x3a2a4a,0,.4,0,.6,1.0);CY(g,0x6b4a2a,0,.95,.34,.16,.22,.1)}
// ДВОРНИК: метла в руке и оранжевая жилетка — узнаётся без кольца
if(en&&!cop&&!gr){BX(g,0x8b5a2b,.52,1.1,.18,.05,1.9,.05);BX(g,0xb5852b,.52,.2,.18,.34,.06,.5);BX(g,0xffd000,.18,1.5,0,.05,.5,.05)}
CY(g,sk,0,1.72,0,.09,.14);SP(g,sk,0,1.98,0,.26,.29,.26);
for(const s of[-1,1]){SP(g,0x1a1a1a,s*.095,2.02,.235,.03);if(!isTouch){SP(g,0xffffff,s*.095,2.02,.215,.05,.055,.03);SP(g,sk,s*.26,1.98,0,.045,.075,.04)}}
SP(g,sk,0,1.95,.25,.04,.05,.04);BX(g,sp===2?0xc03030:0xb04a4a,0,1.87,.245,sp===2?.14:.1,.02,.02);
if(cop){CY(g,0x14185a,0,2.2,0,.3,.14);BX(g,0x111111,0,2.15,.3,.38,.03,.22);SP(g,0xffd700,0,2.22,.3,.04)}
else if(sp===4){CY(g,0x111111,0,2.2,0,.3,.14);BX(g,0x111111,0,2.15,.3,.38,.03,.22);SP(g,0xc0c0c0,0,2.22,.3,.04)}else if(en){SP(g,0xdd5500,0,2.17,0,.29,.14,.29);BX(g,0xdd5500,0,2.12,.3,.4,.03,.22)}
else if(phy){SP(g,0xcc0000,0,2.17,0,.29,.14,.29);BX(g,0xcc0000,0,2.12,.3,.4,.03,.22)}
else if(gr){SP(g,[0xcc3366,0x3366cc,0x9933aa][i%3],0,2.08,-.02,.3,.22,.31);SP(g,0xdddddd,0,2.2,-.12,.1)}
else{SP(g,sp===1?0x8a8a8a:(sp===2||sp===3)?0x7a3b1a:hr,0,2.07,-.04,.28,.25,.29);if(fem)SP(g,(sp===2||sp===3)?0x7a3b1a:hr,0,1.85,-.14,.25,.4,.18)}
if(kid&&fem)for(const s of[-1,1]){SP(g,hr,s*.3,1.86,-.05,.09);SP(g,0xee3355,s*.26,2,-.05,.05)}
if(run)CY(g,0xffffff,0,2.13,0,.275,.07,.275);
if(kid)BX(g,[0xcc3333,0x2266cc,0x22aa55,0xff8800][i%4],0,1.32,-.32,.5,.62,.22);
if(gr){BX(ar,0x8b5a2b,0,-.98,.05,.3,.24,.12);CY(al,0x553311,0,-1.3,.05,.03,.9)}
if(en){for(const y of[1.05,1.4])BX(g,0xeeee66,0,y,0,.78,.06,.5);CY(ar,0x664422,0,-.66,0,.035,1.5);CO(ar,0xc8a24a,0,-1.5,0,.2,.45)}
if(cop){CY(g,0x111111,0,.85,0,.375,.07,.25);BX(g,0x111111,.38,.8,0,.05,.5,.05);SP(g,0xffd700,.15,1.5,.24,.04)}
if(phy){BX(g,0xffd23f,0,1.5,.25,.08,.05,.05);BX(lr,0xffffff,.14,-.4,0,.02,.8,.12);BX(ll,0xffffff,-.14,-.4,0,.02,.8,.12)}
if(sp)for(const s of[-1,1])TR(g,0x111111,s*.095,2.02,.255,.075);
if(sp===1){BX(g,0xffffff,0,1.4,.235,.16,.55,.02);BX(g,0xcc2222,0,1.35,.25,.06,.5,.02);SP(g,0xffd700,.2,1.5,.245,.035);SP(g,c,0,1,.05,.4,.32,.3);BX(g,0x555555,0,1.915,.255,.14,.03,.03);BX(al,0x884422,0,-.9,.12,.3,.04,.4)}
if(sp===2){SP(g,0x7a3b1a,0,2.32,-.1,.13);SP(g,0xff8800,.2,1.5,.25,.09,.09,.03);const pt=CY(ar,0x8b5a2b,0,-.86,.4,.02,.9);pt.rotation.x=Math.PI/2;BX(al,0x2255aa,0,-.9,.12,.24,.04,.32)}
if(sp===3){BX(al,0x884422,0,-.9,.12,.3,.04,.4);SP(g,0xffd700,.2,1.5,.245,.035);SP(g,0x4a2a1a,0,2.3,-.1,.13)}if(sp===4){CY(g,0x111111,0,.85,0,.375,.07,.25);BX(g,0x111111,.38,.8,0,.05,.5,.05);BX(g,0xffd700,.15,1.5,.24,.08,.05,.02)}g.scale.setScalar(phy?1.25:gr?.92:sp===1?1.08:sp===4?1.12:1);
if(BODY_MERGE){bakeNode(g,g.__vn.list,false);delete g.__vn;}
if(sp){const k=document.createElement('canvas');k.width=320;k.height=64;const x=k.getContext('2d');x.font='bold 34px Arial';x.textAlign='center';x.lineWidth=7;x.strokeStyle='#000';const t=sp===1?'ДИРЕКТОР':sp===3?'ЗАВУЧ':sp===4?'ОХРАННИК':'☀ СОЛНЦЕ';x.strokeText(t,160,46);x.fillStyle=sp===1?'#ffd23f':'#ffe85a';x.fillText(t,160,46);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(k),depthTest:false}));s.scale.set(3.4,.68,1);s.position.y=2.7;g.add(s)}
g.lm=[ar,al,lr,ll];
for(const a of g.lm)if(a.__vn){bakeNode(a,a.__vn.list,false);delete a.__vn}
return g}
function applySnap(s){

if(!net.host&&!playing&&hostConn&&hostConn.open&&['yard','school','duel','hide','hunt','cg'].includes(s.m)){mode=s.m;lobby={};lobby[net.id]={name:nick(),skin};startGame();refreshMP()}if(!playing&&!net.host)return;S=s;s.ev.forEach(handleEv);const seen={};s.p.forEach(a=>{const id=a[0];seen[id]=1;if(id===net.id)return;let m=pm[id];if(!m){m=pm[id]=a[18]===2?mkHunter():a[18]?mkNpc(0,[0,0,0,0,0,0]):makePigeon(a[11]);if(a[18])m.userData.t=V();scene.add(m);m.userData.t.set(a[1],a[2]-(a[18]?.65:0),a[3]);m.position.copy(m.userData.t)}m.userData.t.set(a[1],a[2]-(a[18]?.65:0),a[3]);m.userData.yaw=a[4];m.userData.land=a[17];m.visible=!a[12]});for(const id in pm)if(!seen[id]){scene.remove(pm[id]);delete pm[id]}
sync(nm,s.n,mkNpc,(m,d)=>{
 // метка «цель уровня»: золотое кольцо + ромб над головой
 if(CAMPAIGN&&!m.userData.mk){const g=new THREE.Group();
 // кольцо на земле под целью + подпись, кого именно бить: «ДВОРНИК», «БАБКА», «БЕГУН»…
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.95,.11,6,20),new THREE.MeshBasicMaterial({color:0xffb000}));ring.rotation.x=Math.PI/2;ring.position.y=.06;g.add(ring);
 const kk=cgCur().bossKey,lbl=document.createElement('canvas');lbl.width=384;lbl.height=96;const lx=lbl.getContext('2d');
 const nm=kk==='g'?'БАБКА':kk==='r'?'БЕГУН':kk==='staff'?(d[8]===1?'ФИЗРУК':d[8]===3?'ЗАВУЧ':d[8]===4?'ОХРАННИК':'ДИРЕКТОР'):kk==='car'?'МАШИНА':kk==='cop'?'КОП':'ДВОРНИК';
 lx.fillStyle='#ffb000';lx.beginPath();if(lx.roundRect)lx.roundRect(6,10,372,76,18);else lx.rect(6,10,372,76);lx.fill();
 lx.fillStyle='#241a00';lx.font='bold 54px Arial';lx.textAlign='center';lx.fillText(nm,192,64);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(lbl),depthTest:false}));sp.scale.set(3.6,.9,1);sp.position.y=3.6;g.add(sp);
 m.add(g);m.userData.mk=g}
 if(m.userData.mk)m.userData.mk.visible=!!d[9];
 if(d[3]===5&&m.userData.yaw===undefined)m.userData.yaw=m.rotation.y=m.userData.sp?0:Math.PI;const t=m.userData.t,dx=d[0]-t.x,dz=d[2]-t.z;if(Math.abs(dx)+Math.abs(dz)>.05)m.userData.yaw=Math.atan2(dx,dz);t.set(d[0],d[1],d[2]);if(m.userData.st!==undefined&&m.userData.st!==d[3]){m.userData.stE=d[3]===4?0x99eeff:m.userData.c;m.userData.tint=d[3]}m.userData.st=d[3]});
sync(bm,s.b,()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.3,6,6),new THREE.MeshBasicMaterial({color:0xf4f4ee})),c=new THREE.Mesh(new THREE.SphereGeometry(.16,6,6),new THREE.MeshBasicMaterial({color:0x3a2a1e}));c.position.set(0,-.1,0);m.add(c);m.userData.core=c;return m},(m,d)=>{m.userData.t.set(d[0],d[1],d[2]);m.material.color.setHex(d[3]===2?0x66cc33:d[3]===11?0xffee00:d[3]===12?0xff7733:d[3]===13?0xcc3311:d[3]===4?0xaaeeff:0xf4f4ee);m.userData.core.visible=!(d[3]===2||d[3]>=10);m.scale.setScalar(d[3]>=10?1.4:1)});
sync(im,s.i,(i)=>new THREE.Mesh(new THREE.BoxGeometry(.9,.9,.9),new THREE.MeshBasicMaterial({color:0xffffff})),(m,d)=>{m.userData.t.set(d[0],d[1],d[2]);m.visible=d[3]>0;m.material.color.setHex([0,0xffdd44,0xd8b070,0x00e5ff,0xff88cc,0xf5deb3][d[3]]||0xffffff)});
if(s.pc){if(!pcar){pcar=mkPolice();scene.add(pcar)}pcar.position.set(s.pc[0],0,s.pc[1])}
if(CAMPAIGN&&cgCur().bossKey==='car'){const i=(s.ca||[]).findIndex((a,k)=>!a&&cars[k]&&cars[k].al<=0);if(!cgCarMk){const rg=new THREE.Mesh(new THREE.TorusGeometry(2.6,.16,6,18),new THREE.MeshBasicMaterial({color:0xffd23f}));rg.rotation.x=Math.PI/2;cgCarMk=rg;scene.add(rg)}const c=cars[i];if(c){cgCarMk.visible=true;cgCarMk.position.set(c.x,.4,c.z);cgCarMk.rotation.z+=.02}else cgCarMk.visible=false}
if(s.over&&!$('end').dataset.d){$('end').dataset.d=1;showEnd(s)}}
function showEnd(s){const ps=s.p;{const mm=ps.find(p=>p[0]===net.id);mm&&s.m!=='hunt'&&saveRec(mm[6])}const best=i=>ps.slice().sort((a,b)=>b[i]-a[i])[0];let h='<h1>Итоги раунда</h1>';
if(s.m==='hide')h+='<h2>'+esc(s.win)+'</h2>';else if(s.m==='duel')h+='<h2>Победитель: '+esc(s.win)+'</h2>'+ps.map(p=>'<div>'+esc(p[10])+': '+p[6]+' фрагов</div>').join('');
else if(s.m==='hunt')h+='<h2>'+(s.win==='Ничья'?'Ничья!':'Победитель: '+esc(s.win))+'</h2>'+ps.map(p=>'<div>'+(p[18]===2?'🔫 Охотник ':'🕊 Голубь ')+esc(p[10])+': '+p[6]+' побед</div>').join('');
else if(!CAMPAIGN&&(s.m==='yard'||s.m==='school')){h+=endHtmlCommon(s,s.win||'РАУНД ОКОНЧЕН')}else if(CAMPAIGN&&!s.win){h+=cgEndHtml(s)}else if(CAMPAIGN&&s.win){h+='<h2>✅ '+esc(s.win)+'</h2><div>Уровень '+(LV+1)+': '+esc(cgCur().name)+'</div><div>Награда: <b>⭐ '+(200+LV*150)+'</b></div><div>Очки раунда: <b>'+s.sc+'</b></div><div style="font-size:13px;color:#9ff">Открыт уровень '+(LV+2)+'</div>'}else h+='<h2>Хаос: '+s.sc+'</h2>'+ps.map(p=>'<div>'+esc(p[10])+': '+p[6]+' очков</div>').join('')+'<h3>Номинации</h3><div>🏆 Главный бомбардир: '+esc(best(14)[10])+'</div><div>🦅 Король подъёма: '+esc(best(15)[10])+'</div><div>🚗 Гроза иномарок: '+esc(best(16)[10])+'</div>';
$('end').innerHTML=h+'<h3 style="color:#ffd23f">'+esc((CAMPAIGN&&!s.win)?'':endLine(s))+'</h3>'+(CAMPAIGN?cgEndBtns(!!s.win):'<div class="row" style="justify-content:center"><button onclick="restartGame()">ЕЩЁ РАЗ</button><button onclick="cgToMenu()">Меню</button></div>');$('end').style.display='flex'}
// ---------- input ----------
const K={},B={up:0,down:0,fire:0,bomb:0},joy={x:0,y:0};function send(a){if(!playing)return;if(a==='grab'&&me.land&&mode!=='duel'&&mode!=='hunt'){msg('Сначала взлети!',900);return}if(net.host){H&&H.players.h&&act(H.players.h,a)}else net.conn&&net.conn.open&&net.conn.send({t:'a',a})}
const KM={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',KeyE:'e',KeyF:'f',KeyG:'g',Space:' ',ShiftLeft:'shift',ShiftRight:'shift',ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d',KeyM:'m',KeyQ:'q',Digit1:'1',Digit2:'2',Digit3:'3',Digit4:'4'};
addEventListener('keydown',e=>{const k=KM[e.code];if(!k)return;if(e.target&&e.target.tagName==='INPUT')return;if(playing)e.preventDefault();if(K[k]&&e.repeat)return;if(!K[k]){K[k]=1;if(k==='e')send('grab');if(k==='f')send('bomb');if(k==='g')toggleLand();if(k==='m')mmOn=!mmOn;if(k==='q')send('scan');if(k.length===1&&'1234'.includes(k))send('chat'+k)}});addEventListener('keyup',e=>{const k=KM[e.code];if(k)K[k]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0});
renderer.domElement.addEventListener('mousedown',e=>{if(!playing)return;if(e.button===2){send('bomb');B.bomb=1}else{send('grab');B.fire=1}});addEventListener('mouseup',()=>{B.fire=B.bomb=0});addEventListener('contextmenu',e=>e.preventDefault());
document.querySelectorAll('#btns button').forEach(b=>{const a=b.dataset.a;b.addEventListener('pointerdown',e=>{e.preventDefault();if(a==='up')B.up=1;else if(a==='down')B.down=1;else if(a==='grab'){send('grab');B.fire=1}else{send('bomb');B.bomb=1}});const u=()=>{B.up=B.down=B.fire=B.bomb=0};b.addEventListener('pointerup',u);b.addEventListener('pointerleave',u);b.addEventListener('pointercancel',u)});
const jz=$('joy'),jk=$('knob');let jid=null,jc=null;jz.addEventListener('pointerdown',e=>{jid=e.pointerId;jz.setPointerCapture(jid);jc={x:e.clientX,y:e.clientY};e.preventDefault()});
jz.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;let dx=e.clientX-jc.x,dy=e.clientY-jc.y;const l=Math.hypot(dx,dy),m=45;if(l>m){dx*=m/l;dy*=m/l}joy.x=dx/m;joy.y=dy/m;jk.style.transform='translate('+dx+'px,'+dy+'px)'});
const jend=e=>{if(e.pointerId===jid){jid=null;joy.x=joy.y=0;jk.style.transform=''}};jz.addEventListener('pointerup',jend);jz.addEventListener('pointercancel',jend);
// ---------- loop ----------
let last=performance.now(),rsT=0,snapT=0,sendT=0,holdT=0,tm=0,_lastQ=null,aimOn=false,aimT=0,tgLock=null;const camT=V(),lk=V();reticle=new THREE.Mesh(new THREE.RingGeometry(.8,1.1,16),new THREE.MeshBasicMaterial({color:0xff3333,side:2}));reticle.rotation.x=-Math.PI/2;scene.add(reticle);reticle.visible=false;
function ease(t){return t*t*(3-2*t)}
// ---- адаптивное разрешение: если телефон не тянет — рендерим чуть мельче и обратно ----
let aAcc=0,aN=0,aCD=0;
function adaptRes(dt){if(!playing)return;aAcc+=dt;aN++;aCD-=dt;
 if(aN<40||aCD>0)return;const avg=aAcc/aN;const maxPR=Math.min(devicePixelRatio||1,PRmax);
 if(avg>.027&&PRcur>.72){PRcur=Math.max(.72,PRcur*.85);fit(true)}else if(avg<.0145&&PRcur<maxPR-.01){PRcur=Math.min(maxPR,PRcur*1.08);fit(true)}
 aAcc=0;aN=0;aCD=1.5}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;tm+=dt;if(playing)cutT+=dt;adaptRes(dt);if(playing){busWatch(dt);trafficTick(dt);ambTick(dt);dayTick(dt)}
if(!playing){cam.position.set(Math.sin(tm*.2)*60,30,Math.cos(tm*.2)*60);cam.lookAt(0,5,0);renderer.render(scene,cam);return}
if(net.host&&H){sim(dt);rsT+=dt;if(rsT>=1){rsT=0;for(const id in net.conns){const q=H.players[id],c=net.conns[id];if(q&&!q.ack&&c&&c.open)try{c.send({t:'start',m:mode})}catch(e){}}}snapT+=dt;if(snapT>=.05){snapT=0;const s=snap();for(const id in net.conns){const c=net.conns[id];if(c.open&&!(c.dataChannel&&c.dataChannel.bufferedAmount>262144))try{c.send({t:'w',s})}catch(e){}}applySnap(s)}}
else if(!net.host){sendT+=dt;if(sendT>=.05){sendT=0;if(net.conn&&net.conn.open){const q=[me.x,me.y,me.z,me.yaw,me.land?1:0];if(!_lastQ||q[0]!==_lastQ[0]||q[1]!==_lastQ[1]||q[2]!==_lastQ[2]||q[3]!==_lastQ[3]||q[4]!==_lastQ[4]){_lastQ=q;net.conn.send({t:'s',x:me.x,y:me.y,z:me.z,yaw:me.yaw,l:me.land?1:0})}}}}
const mp=S&&S.p.find(a=>a[0]===net.id);if(mp&&(mp[18]|0)!==role){role=mp[18]|0;setRole()}const cut=mode==='school'?Math.max(0,4-cutT):0,duel=mode==='duel',hunt=mode==='hunt',vs=duel||hunt,boost=mp&&mp[13]>0;
if(cr)crashStep(dt);else if(bc)busStep(dt);else if(auto)autoStep(dt);else if(me.land&&!(cut>0))walkStep(dt);else if(!(cut>0)){const turn=(K.a?1:0)-(K.d?1:0)-joy.x,th=(K.w?1:0)-(K.s?1:0)-joy.y;me.yaw+=turn*2*dt;me.roll+=(turn*.6-me.roll)*dt*6;const tgt=Math.max(3,(14+th*(th>0?8:10))*(boost?1.5:1));me.sp+=(tgt-me.sp)*dt*2;
const up=K[' ']||B.up?1:0,dn=K.shift||B.down?1:0;const sk=cl((8-me.sp)/4,0,1);me.sk=sk;me.vy+=(((up*(1-sk)-dn)*11-sk*(up?18:5))-me.vy)*dt*4;me.sp+=(dn?4:0)*dt-(up?3*(1-sk):0)*dt+Math.max(0,-me.vy-3)*.5*dt;if(sk>.5&&up&&tm-stT>1.2){stT=tm;msg('СВАЛИВАНИЕ! Дай скорость!',900);SFX.whistle()}me.x+=Math.sin(me.yaw)*me.sp*dt;me.z+=Math.cos(me.yaw)*me.sp*dt;me.y+=me.vy*dt;collide(me);if(hitW){hitW=0;if(me.sp>6)startCrash()}
holdT-=dt;if(holdT<=0){if(duel&&B.fire){send('fire');holdT=.22}else if(!duel&&B.bomb&&boost){send('bomb');holdT=.12}}}
if(net.host&&H&&H.players.h){}
const f=V(Math.sin(me.yaw),0,Math.cos(me.yaw)),dead=mp&&mp[12];myMesh.visible=(!dead||!!bc)&&!(cr&&cr.ph===3);myMesh.position.set(me.x,me.y-(role?.65:0),me.z);myMesh.rotation.set(-me.vy*.03,me.yaw,me.roll,'YXZ');if(myMesh.lm)humAnim(myMesh,dt);const fl=Math.sin(tm*(me.sk>.5?30:14))*.7;if(myMesh.wl){myMesh.wl.rotation.z=-fl;myMesh.wr.rotation.z=fl;if(me.land){myMesh.wl.rotation.z=1.1;myMesh.wr.rotation.z=-1.1}}
// лапы поджимаются в полёте и выставляются при посадке
if(myMesh.legs&&myMesh.legs.length){const tgt=me.land?0:1;myMesh.legs.forEach((lg,i)=>{
 lg.rotation.x+=((tgt?1.15:0)-lg.rotation.x)*Math.min(1,dt*8);
 lg.rotation.z=Math.sin(tm*3+i)*0.04})}
// remote
const k=Math.min(1,dt*12);for(const id in pm){const m=pm[id],u=m.userData;m.position.lerp(u.t,k);if(m.lm)humAnim(m,dt);let d=u.yaw-m.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));m.rotation.y+=d*k;const w=Math.sin(tm*14+u.ph)*.7;if(!m.wl){}else if(u.land){m.wl.rotation.z=1.1;m.wr.rotation.z=-1.1}else{m.wl.rotation.z=-w;m.wr.rotation.z=w}}
nm.forEach(m=>{m.position.lerp(m.userData.t,k);humAnim(m,dt);
if(m.userData.tint!==undefined&&m.userData.tint!==m.userData.tintCur){m.userData.tintCur=m.userData.tint;const mt=tintNpc(m.userData.tint);
 m.traverse(o=>{if(o.isMesh&&o.material===VC_MAT)o.material=mt})}if(Math.hypot(m.position.x-me.x,m.position.z-me.z)>130)m.visible=false;let d=m.userData.yaw-m.rotation.y||0;d=Math.atan2(Math.sin(d),Math.cos(d));m.rotation.y+=d*k;const st=m.userData.st;m.rotation.z=st===1?Math.sin(tm*20)*.2:st===2||st===3?Math.sin(tm*9)*.3:0});
bm.concat(im).forEach(m=>m.position.lerp(m.userData.t,k));im.forEach(m=>m.rotation.y+=dt*2);
for(let i=decals.length-1;i>=0;i--){const d=decals[i];d.t-=dt;if(d.t<2)d.m.material.opacity=d.t/2*.85;if(d.t<=0){scene.remove(d.m);decals.splice(i,1)}}
if(pcar){const f=Math.floor(tm*8)%2;pcar.l1.material.color.setHex(f?0xff2020:0x330000);pcar.l2.material.color.setHex(f?0x000033:0x2060ff)}
{const bl=Math.floor(tm*6)%2;
cars.forEach((c,i)=>{
 // сигнализация: у хоста своё состояние (c.al), у клиента — из снапшота (S.ca[i])
 const on=c.al>0||(S&&S.ca&&S.ca[i]);
 // лёгкое «подпрыгивание» и качание кузова на сигнализации
 if(c.g){const k=on?1:0;c.k=(c.k||0)+(k-(c.k||0))*0.15;
  c.g.position.y=Math.abs(Math.sin(tm*22))*0.05*c.k;c.g.rotation.z=Math.sin(tm*18)*0.02*c.k}
 if(!c.bm)return;
 const m=on&&bl?mat(0xff2222):mat(c.c);if(c.bm.material!==m)c.bm.material=m;
 // фары мигают вместе с сигнализацией
 if(c.rm){const lm=on&&bl?mat(0xffdd44):null;if(lm){if(c.rm.material!==lm)c.rm.material=lm}}
})}
// reticle: точка падения + кольцо на земле + «прилипание» к цели под прицелом
if(!duel&&!role&&!(cut>0)){
 const t=(-2+Math.sqrt(4+50*Math.max(0,me.y-.3)))/25,tx=me.x+f.x*8*t,tz=me.z+f.z*8*t;
 // ищем ближайшую к точке падения живую цель в радиусе 2.6 м
 let tg=null,td=1e9;
 const nlist=(net.host&&H)?H.npcs:(S?S.n:null);
 if(nlist)for(const n of nlist){const nx=n.x!==undefined?n.x:n[0],nz=n.z!==undefined?n.z:n[2],st=n.st!==undefined?n.st:n[3],en=n.e!==undefined?n.e:n[4];
  if(en||st>=2||st===5)continue;const d=Math.hypot(nx-tx,nz-tz);if(d<td){td=d;tg={x:nx,z:nz}}}
 aimOn=!!(tg&&td<2.6);
 if(aimOn){tgLock=tg;aimT=Math.min(1,aimT+dt*10)}else aimT=Math.max(0,aimT-dt*6);
 const px=aimOn?tg.x:tx,pz=aimOn?tg.z:tz;
 reticle.position.set(px,.1,pz);
 reticle.material.color.setHex(aimOn?0x66ff66:0xffffff);
 reticle.scale.setScalar(1+(aimOn?aimT*.55:0)+(aimOn?Math.sin(tm*10)*.06:0));
 if(!reticle.visible)reticle.visible=true;
 // подсказка: «ЖМИ СБРОС» когда цель в кольце
 hudSet('aimh',aimOn?(isTouch?'ЦЕЛЬ В КОЛЬЦЕ — СБРОС!':'ЦЕЛЬ В КОЛЬЦЕ — ЖМИ СБРОС (F)'):'');
}else if(reticle.visible){reticle.visible=false;hudSet('aimh','')}
// camera
if(cut>0){const u=Math.min(1,(4-cut)/4),e=ease(u);camT.set(0,40-28*e,-72+66*e);lk.set(0,2,-14);const bl=u>.8?(u-.8)/.2:0;flock.forEach((p,i)=>{p.visible=true;const r=i-3;p.position.set(r*2.2+Math.sin(tm*3+i)*.4,24-18*e-Math.abs(r)*.9,-56+36*e-Math.abs(r)*3);p.rotation.set(.5,0,0);p.wl.rotation.z=-fl;p.wr.rotation.z=fl});
const fc=V(me.x-f.x*9.5,me.y+8,me.z-f.z*9.5);cam.position.copy(camT).lerp(fc,bl);cam.lookAt(lk.clone().lerp(V(me.x+f.x*6,me.y-3,me.z+f.z*6),bl))}
else if(bc){flock.forEach(p=>p.visible=false);cam.position.lerp(V(bc.cx,3.2,bc.cz),Math.min(1,dt*6));cam.lookAt(me.x,me.y+1,me.z)}
else{flock.forEach(p=>p.visible=false);const hh=duel?4.5:role?3.5:(CAMPAIGN?6.2:7),ld=duel?0:role?1.5:-3,want=V(me.x-f.x*(CAMPAIGN?7.2:8.6),me.y+hh,me.z-f.z*(CAMPAIGN?7.2:8.6));cam.position.lerp(want,Math.min(1,dt*8));if(cam.position.y<2)cam.position.y=2;tracerTick(dt);ptsTick(dt);dropsTick(dt);if(shakeT>0){shakeT-=dt;const sh=Math.max(0,shakeT);cam.position.x+=(R()-.5)*sh*3.2;cam.position.y+=(R()-.5)*sh*2.4}cam.lookAt(me.x+f.x*6,me.y+ld,me.z+f.z*6)}
// hud
hudShow('ov',cut>0?'block':'none');{const ng=!cr&&!duel&&!role&&!auto&&!bc&&!(cut>0)&&(me.land||me.y<=1.7);hudShow('land',ng?'block':'none');hudSet('land',me.land?'Взлёт [G]':'Посадка [G]')}
if(S){hudSet('sc',vs?'Счёт: '+S.p.slice().sort((a,b)=>b[6]-a[6]).map(p=>(p[0]===net.id?'★ ':'')+(p[10]||'?')+' '+p[6]).join(' : ')+(hunt?' (до 3)':' (до 5)'):'Хаос: '+S.sc);
hudSet('tm',duel?'':CAMPAIGN?(S.cg>=cgCur().goal?'✔':Math.max(0,Math.ceil(180-S.tm))+' c'):Math.max(0,Math.ceil((hunt?150:180)-S.tm))+' c');
hudSet('st',vs||mode==='hide'?'':'★'.repeat(S.wl)+'☆'.repeat(5-S.wl));
{const cb=H&&!net.host?S.cb:H?H.combo:0,cm=cb>=10?4:cb>=6?3:cb>=3?2:1,e=$('cmb');
 if(e){const ct=H&&H.comboT>0?Math.ceil(H.comboT):0;const t=cb>1?(cm>1?'КОМБО x'+cm+'  ('+cb+' подряд)':'серия '+cb)+(ct?'  '+ct+'с':''):'';
  if(e.textContent!==t)e.textContent=t;e.classList.toggle('on',!!t)}}
if(CAMPAIGN&&!hunt){const c=cgCur(),g=S?S.cg:0;
 let hint='';
 if(c.bossKey==='riot')hint='закидай людей';
 else if(c.bossKey==='e')hint='кидай по дворникам с оранжевым';
 else if(c.bossKey==='g')hint='кидай по бабкам с оранжевым';
 else if(c.bossKey==='r')hint='догони бегунов (бирюзовые)';
 else if(c.bossKey==='staff')hint='кидай по сотрудникам школы';
 else if(c.bossKey==='car')hint='попади по машинам';
 else if(c.bossKey==='cop')hint='сбей копов';
 else hint='кидай по особым людям';
 hudSet('cgl','🎯 '+hint+': '+(g|0)+' / '+c.goal+(H&&H.cgWin?' ✔':''))}
else if(!hunt&&!duel&&mode!=='hide'){const rg=S?S.rg:0;hudSet('cgl','🔥 ПОГРОМ (закидай людей): '+(rg|0)+' / '+riotGoal()+(rg>=riotGoal()?' ✔ ГОТОВО':''))}
hudSet('ch',hunt?(role===2?'ТЫ — ОХОТНИК: подстрели голубя!':'ТЫ — ГОЛУБЬ: закидай охотника помётом!'):mode==='hide'?(role?'ТЫ — ЧЕЛОВЕК: веди себя как NPC (Shift — бег)':'НАЙДИ ИГРОКОВ-ЛЮДЕЙ СРЕДИ NPC И ЗАКИДАЙ ПОМЁТОМ!'):S.ch?S.ch[0]+' '+S.ch[1]+'/'+S.ch[2]+' ('+S.ch[3]+'с)':'');
if(mp){const v=vs?mp[5]:mp[7];{const b1=$('bar').firstChild;if(_hud.bw!==v){_hud.bw=v;b1.style.width=v+'%';b1.style.background=v<35?'#f44':'#4f4'}}hudSet('am',(vs?'HP '+mp[5]+(role===2||duel?' | 🔫 ':' | 💩 '):'❤ '+mp[5]+'  '+(mp[19]!==undefined?'💚'.repeat(Math.max(0,mp[19]|0)):'')+' | 💩 ')+(mp[13]>0?'∞':mp[8])+(vs||mode==='hide'?'':'/'+3)+(mp[9]&&!vs?' | ЕДА: '+['','Семечки','Шаурма','Энергетик','Мороженое'][mp[9]]:''))}}
{const o=S&&S.p.length>1&&!duel&&!hunt&&mode!=='hide'?S.p.find(a=>a[0]!==net.id):null;hudSet('pt',o?'🐦 '+o[10]+': сила '+o[7]+'%':'')}
{let ar=0;if(hunt&&S&&S.p.length>1){const o=S.p.find(a=>a[0]!==net.id);if(o&&!o[12]){const d=Math.hypot(o[1]-me.x,o[3]-me.z),rel=Math.atan2(o[1]-me.x,o[3]-me.z)-me.yaw;$('arr').innerHTML='<span style="display:inline-block;transform:rotate('+(-rel)+'rad)">⬆</span> '+(role===2?'🕊 ':'🔫 ')+Math.round(d)+' м'+(role===2?' | высота '+Math.round(o[2]):'');ar=1}}else if(S&&!duel&&!role&&mode!=='hide'&&!(cut>0)&&!auto){let bd=1e9,bn=null;for(const n of S.n){if(n[4]||n[3]>=2||n[3]===5)continue;const d=Math.hypot(n[0]-me.x,n[2]-me.z);if(d<bd){bd=d;bn=n}}if(bn&&bd>14){const rel=Math.atan2(bn[0]-me.x,bn[2]-me.z)-me.yaw;$('arr').innerHTML='<span style="display:inline-block;transform:rotate('+(-rel)+'rad)">⬆</span> '+Math.round(bd)+' м';ar=1}}$('arr').style.display=ar?'block':'none'}
if(!net.host&&S&&S.bz)syncBonusArt(S.bz.map(b=>({x:b[0],z:b[1],cd:b[2]?1:0,k:b[3]})));
if(net.host&&H&&H.bonuses.length&&S)syncBonusArt(S.bz?S.bz.map(b=>({x:b[0],z:b[1],cd:b[2]?1:0,k:b[3]})):H.bonuses);
mmT+=dt;if(mmT>.12){mmT=0;drawMM()}
renderer.render(scene,cam)}
requestAnimationFrame(loop);
$('mode').onchange=()=>{$('hcfg').style.display=$('mode').value==='hide'?'':'none';$('hrole').style.display=$('mode').value==='hunt'?'':'none'};
setTimeout(()=>{try{manWire()}catch(e){}},0);