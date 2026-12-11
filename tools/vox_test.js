// Озвучка: клипы существуют, играют по событиям, уважают выключение и не наезжают друг на друга
const fs=require('fs'),path=require('path');
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};

// подменяем Audio: записываем, что просили играть
api.run(`window.__played=[];globalThis.Audio=class{constructor(src){this.src=src;this.currentTime=0;this.volume=1;this.preload=''}play(){window.__played.push(this.src);return Promise.resolve()}pause(){}};`);

const files=api.run(`JSON.stringify(VOXF)`);
const map=JSON.parse(files);
const missing=Object.values(map).filter(f=>!fs.existsSync(path.join(__dirname,'..',f)));
ok(missing.length===0,'все клипы озвучки на месте ('+Object.keys(map).length+' шт.)');
ok(Object.values(map).every(f=>/\.mp3$/.test(f)),'клипы в формате mp3');

api.run(`window.__played.length=0;voxInit();vox('start',true)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/start\.mp3/.test(s)),'фраза «старт» играет');

api.run(`voxUntil=0;window.__played.length=0;vox('combo2',true)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/combo2/.test(s)),'фраза комбо играет');
// без force подряд идущая фраза не наезжает
api.run(`voxUntil=0;window.__played.length=0;vox('bonus');vox('alarm')`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).length===1,'фразы не накладываются друг на друга');

// выключение голоса
api.run(`voxUntil=0;voxOn=false;window.__played.length=0;vox('alarm',true)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).length===0,'при выключенном голосе ничего не играет');
api.run(`voxOn=true`);
// общий мьют
api.run(`voxUntil=0;muted=true;window.__played.length=0;vox('lose',true)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).length===0,'общая кнопка 🔇 глушит и озвучку');
api.run(`muted=false`);

// события игры вызывают фразы
api.run(`lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='yard';voxUntil=0;window.__played.length=0;startGame();`);
let T=Date.now();
for(let i=0;i<4;i++){T+=16.7;api.run('loop('+T+')')}
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/start/.test(s)),'в начале раунда звучит фраза «Погнали!»');

// комбо: речевой ролик убран по просьбе игрока — звучит только эффект, речи нет
api.run(`voxUntil=0;sayT=0;H.combo=5;H.comboT=99;window.__played.length=0;`);
for(let k=0;k<2;k++){
 api.run(`var n=H.npcs.filter(n=>!n.e&&n.y<1&&!n.hitTest)[0];n.hitTest=1;H.bombs.push({x:n.x,y:.2,z:n.z,vx:0,vy:-1,vz:0,o:'h',f:0});`);
 for(let i=0;i<4;i++){T+=16.7;api.run('loop('+T+')')}
}
ok(!JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/combo/.test(s)),'на комбо речь не включается');

// сигнализация: речевой ролик убран — только звук сирены, речи нет
let alarmVoice=false;
for(let trial=0;trial<3&&!alarmVoice;trial++){
 for(let i=0;i<40;i++){T+=16.7;api.run('loop('+T+')')}
 api.run(`voxUntil=0;sayT=0;window.__played.length=0;
  (function(){for(var k=0;k<cars.length;k++){var c=cars[k];if(c.al>0)c.al=0}
   var c=cars[0];H.bombs.push({x:c.x,y:.3,z:c.z,vx:0,vy:-1,vz:0,o:'h',f:0});})()`);
 for(let i=0;i<20;i++){T+=16.7;api.run('loop('+T+')')}
 if(api.run(`cars[0].al>0`))alarmVoice=JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/alarm/.test(s));
}
ok(!alarmVoice,'на сигнализации речь не включается');

// проигрыш -> фраза
api.run(`voxUntil=0;$('end').dataset.d=0;window.__played.length=0;lose('ТЕСТ')`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/lose/.test(s)),'при проигрыше звучит голос');

// онлайн: клиент слышит фразы хоста
api.run(`voxUntil=0;window.__got=[];window.__played.length=0;onMsg({t:'vox',k:'police'},'g1',null)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/police/.test(s)),'клиент получает озвучку по сети');

// ---------- записанные реплики NPC ----------
const nSay=JSON.parse(api.run(`JSON.stringify(Object.keys(VOXS))`));
api.run(`window.__miss=[];for(const id in VOXS){if(!VOXS[id][0])window.__miss.push(id)}`);
ok(JSON.parse(api.run(`JSON.stringify(window.__miss)`)).length===0,'у каждой реплики NPC есть файл ('+nSay.length+' шт.)');
const pools=JSON.parse(api.run(`JSON.stringify(Object.fromEntries(Object.entries(VOXC).map(([k,v])=>[k,v.n.length+v.h.length])))`));
ok(Object.values(pools).every(n=>n>0),'пулы реплик не пустые ('+Object.keys(pools).length+' персонажей)');
// директор, завуч и охранник озвучены
for(const [ch,label] of [['d','директор'],['z','завуч'],['o','охранник'],['f','физрук'],['g','бабка'],['m','прохожий'],['s','школьник'],['c','полиция']])
 ok(pools[ch]>0,'озвучен '+label+' ('+pools[ch]+' реплик)');
for(const k of ['d','z','o','f'])
 ok(JSON.parse(api.run(`JSON.stringify(VOXC['${k}'].h.length)`))>0,'у «'+k+'» есть озвучка «попал помётом»');

// файлы на диске
const bad=JSON.parse(api.run(`JSON.stringify(Object.entries(VOXS).filter(([k,v])=>!v[0]).map(([k])=>k))`));
ok(bad.length===0,'таблица реплик заполнена');

api.run(`sayT=0;window.__played.length=0;sayAudio('PH.g.ph0',1)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).length===1,'реплика бабки играет записью');

// бабка говорит смешно: скорость не ровно 1
const rates=[];
for(let i=0;i<8;i++){
 api.run(`sayT=0;window.__ab=null;sayAudio('PH.g.ph0',1)`);
 rates.push(JSON.parse(api.run(`JSON.stringify({r:sayCur?sayCur.playbackRate:1})`)).r);
}
ok(rates.every(r=>r>1),'голос бабки всегда ускорен (смешная подача)');
ok(new Set(rates).size>1,'голос бабки звучит по-разному от реплики к реплике');
const fiz=[];
for(let i=0;i<6;i++){api.run(`sayT=0;sayAudio('PHX.f.px0',1)`);fiz.push(JSON.parse(api.run(`JSON.stringify(VOXS['PHX.f.px0']?sayCur.playbackRate:1)`)).r||0)}
const fizRate=JSON.parse(api.run(`sayT=0;sayAudio('PHX.f.px0',1);JSON.stringify({r:sayCur.playbackRate})`)).r;
ok(fizRate>0&&fizRate<1,'голос физрука звучит строже и ниже обычного ('+fizRate.toFixed(2)+'x)');
api.run(`sayT=0;window.__played.length=0;sayAudio('PHX.f.px0',1)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/snd\/say\/PHX_f_/.test(s)),'реплики физрука озвучены');
api.run(`sayT=0;window.__played.length=0;sayAudio('PHX.c.px0',1)`);
const copRate=JSON.parse(api.run(`JSON.stringify({r:sayCur.playbackRate,src:sayCur.src})`));
ok(/PHX_c_px0/.test(copRate.src)&&copRate.r<1,'полиция говорит записью служебным тоном ('+copRate.r.toFixed(2)+'x)');
api.run(`sayT=0;window.__played.length=0;sayAudio('PHX2.s.px0',1)`);
const kidRate=JSON.parse(api.run(`JSON.stringify({r:sayCur.playbackRate,src:sayCur.src})`));
ok(/PHX2_s_px0/.test(kidRate.src)&&kidRate.r>1.1,'школьники говорят записью детским голосом ('+kidRate.r.toFixed(2)+'x)');

api.run(`sayT=0;window.__played.length=0;sayAudio('PH.m.ph0',1)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).length===1,'реплики прохожих тоже озвучены');

// реплики не наезжают друг на друга
api.run(`sayT=0;window.__played.length=0;sayAudio('PH.g.ph0',1);sayAudio('PH.g.ph1',1)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).length===1,'реплики NPC не накладываются');

// выключенный голос / мьют
api.run(`sayT=0;voxOn=false;window.__played.length=0;sayAudio('PH.g.ph0',1)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).length===0,'при выключенном голосе реплики молчат');
api.run(`voxOn=true;sayT=0;muted=true;window.__played.length=0;sayAudio('PH.g.ph0',1)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).length===0,'кнопка 🔇 глушит реплики NPC');
api.run(`muted=false`);

// событие say с id реплики доходит до say()
api.run(`sayT=0;window.__played.length=0;handleEv(['say',0,'Ах ты чорт окаянный!',1.7,'PH.g.ph0'])`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/PH_g_ph0/.test(s)),'событие «say» проигрывает запись');

// в живой игре NPC говорят записанным голосом, а не синтезом
api.run(`sayT=0;window.__played.length=0;lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='yard';startGame();`);
for(let i=0;i<6;i++){T+=16.7;api.run('loop('+T+')')}
api.run(`sayT=0;sayCur=null;window.__played.length=0;H.npcs[0].sT=-999;H.t=10;sayN(0,H.npcs[0],0);`);
for(let i=0;i<5;i++){T+=16.7;api.run('loop('+T+')')}
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/snd\/say\//.test(s)),'NPC в игре говорит записанным голосом');

// сотрудники школы: текст в пузыре совпадает с записью
api.run(`lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='school';startGame();`);
for(let i=0;i<4;i++){T+=16.7;api.run('loop('+T+')')}
const staffCheck=JSON.parse(api.run(`
 var checked=0,bad=[];
 for(var k=0;k<400&&checked<6;k++){
  var n=H.npcs[(Math.random()*H.npcs.length)|0];if(!n.sp)continue;
  n.sT=-999;H.t=500+k;H.ev.length=0;sayN(H.npcs.indexOf(n),n,k%2);
  var e=H.ev.find(x=>x[0]==='say');if(!e||!e[4])continue;
  var rec=VOXS[e[4]];checked++;
  if(!rec||rec[2]!==e[2])bad.push([e[4],e[2],rec&&rec[2]]);
 }
 JSON.stringify({checked:checked,bad:bad});
`));
ok(staffCheck.checked>=5,'сотрудники школы и физрук говорят записью ('+staffCheck.checked+' проверок)');
ok(staffCheck.bad.length===0,'текст в пузыре совпадает со звуком');

// у обычных прохожих несколько разных голосов
api.run(`lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='yard';startGame();`);
for(let i=0;i<5;i++){T+=16.7;api.run('loop('+T+')')}
const timbres=JSON.parse(api.run(`JSON.stringify(Object.keys(VOXP.m))`));
ok(timbres.length>=3,'у прохожих '+timbres.length+' разных тембра: '+timbres.join(', '));
const dbg=api.run(`
 (()=>{const seen={},rows=[];for(let i=0;i<H.npcs.length;i++){const n=H.npcs[i];
  if(!n||n.g||n.cop)continue;n.sT=-999;H.t=3000+i;H.ev.length=0;sayN(i,n,i%3===0);
  const e=H.ev.find(x=>x[0]==='say');rows.push([i,e?e[4]:null]);
  if(!e||!e[4])continue;const id=e[4],vs=id.slice(0,5)==='VOX.m'?id.slice(4,6):'base';seen[vs]=1}
  return JSON.stringify({seen:Object.keys(seen),rows:rows.slice(0,5)})})()
`);
const used=JSON.parse(dbg).seen;
ok(used.length>=2,'в игре звучат разные голоса прохожих: '+used.join(', '));
api.run(`sayT=0;window.__played.length=0;sayAudio('VOX.m2.0_0',1)`);
const lowRate=JSON.parse(api.run(`JSON.stringify({r:sayCur.playbackRate})`)).r;
api.run(`sayT=0;window.__played.length=0;sayAudio('VOX.m3.0_0',1)`);
const highRate=JSON.parse(api.run(`JSON.stringify({r:sayCur.playbackRate})`)).r;
ok(lowRate<1&&highRate>1,'тембры отличаются и по тону (низкий '+lowRate.toFixed(2)+'x, высокий '+highRate.toFixed(2)+'x)');

// ни одна реплика в игре не должна звучать браузерным синтезом
const synth=JSON.parse(api.run(`
 (()=>{const out=[];for(const ch in VOXC){if(!VOXC[ch].n.length)out.push(ch)}
  return JSON.stringify(out)})()
`));
ok(synth.length===0,'у каждого персонажа есть записи ('+Object.keys(JSON.parse(api.run(`JSON.stringify(VOXC)`))).length+' персонажей)');
const fallback=api.run(`findSayRecord('s','Класс, я так и хотел!',0)+'|'+findSayRecord('g','Ой, бедненький! Лети, родимый!',0)`);
ok(!/null/.test(fallback),'фразы без точной записи всё равно звучат голосом своего персонажа');
// одноклассники называются по-новому: Осёл, Лейка, Тетерев, Землеройка
const kids=JSON.parse(api.run(`JSON.stringify(Object.entries(VOXS).filter(([k])=>VOXC.s.n.indexOf(k)>=0||VOXC.s.h.indexOf(k)>=0).map(([k,v])=>v[2]))`));
const kidTxt=kids.join(' | ');
ok(/Осёл/.test(kidTxt),'в репликах школьников есть Осёл');
ok(/Лейке/.test(kidTxt),'в репликах школьников есть Лейка');
ok(!/Витька|Ленке/.test(kidTxt),'старых имён одноклассников не осталось');
ok(/Тетерев/.test(kidTxt)&&/Землеройка/.test(kidTxt),'Тетерев и Землеройка тоже есть в репликах');
// «Кто разрешил?!» у физрука
const fizHas=JSON.parse(api.run(`JSON.stringify({n:VOXC.f.n, h:VOXC.f.h})`));
const fizTxt=api.run(`VOXC.f.n.concat(VOXC.f.h).map(function(k){return VOXS[k][2]}).join(' | ')`);
ok(/Кто разрешил/.test(fizTxt),'у физрука есть «Кто разрешил?!»');
api.run(`sayT=0;window.__played.length=0;sayAudio('PHX2.f.ex0',1)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/PHX2_f_ex0/.test(s)),'«Кто разрешил?!» звучит записью физрука');


// все реплики NPC должны звучать записанными голосами: роботского синтеза быть не может
for(const m of ['yard','school','hide']){
 const a2=h.load(true);
 a2.run(`var __s0=say;window.__no=[];say=function(i,txt,pt,v){if(!v)window.__no.push(txt);return __s0.apply(null,arguments)};
  lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='${m}';startGame();H.score=0;`);
 let T2=Date.now();
 for(let i=0;i<60*60;i++){T2+=16.7;a2.run('loop('+T2+')');
  if(i%25===0)a2.run(`(function(){var l=H.npcs.filter(function(n){return !n.e&&n.st<2});if(l.length){var t=l[0];H.bombs.push({x:t.x,y:.2,z:t.z,vx:0,vy:-1,vz:0,o:'h',f:0})}})()`);}
 const no=JSON.parse(a2.run(`JSON.stringify(window.__no)`));
 ok(no.length===0,'в режиме '+m+' ни одна реплика не уходит в синтез'+(no.length?': '+no.slice(0,3):''));
}
console.log(fails?('FAILURES '+fails):'ОЗВУЧКА: ОК');
process.exit(fails?1:0);
