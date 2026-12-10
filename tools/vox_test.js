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

// комбо -> фраза комбо
api.run(`voxUntil=0;H.combo=1;H.comboT=6;window.__played.length=0;`);
for(let k=0;k<2;k++){
 api.run(`var n=H.npcs.filter(n=>!n.e&&n.y<1&&!n.hitTest)[0];n.hitTest=1;H.bombs.push({x:n.x,y:.2,z:n.z,vx:0,vy:-1,vz:0,o:'h',f:0});`);
 for(let i=0;i<4;i++){T+=16.7;api.run('loop('+T+')')}
}
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/combo/.test(s)),'на комбо звучит голос');

// сигнализация -> фраза
api.run(`voxUntil=0;window.__played.length=0;var c=cars[0];H.bombs.push({x:c.x,y:.3,z:c.z,vx:0,vy:-1,vz:0,o:'h',f:0});`);
for(let i=0;i<4;i++){T+=16.7;api.run('loop('+T+')')}
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/alarm/.test(s)),'на сигнализации звучит голос');

// проигрыш -> фраза
api.run(`voxUntil=0;$('end').dataset.d=0;window.__played.length=0;lose('ТЕСТ')`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/lose/.test(s)),'при проигрыше звучит голос');

// онлайн: клиент слышит фразы хоста
api.run(`voxUntil=0;window.__got=[];window.__played.length=0;onMsg({t:'vox',k:'police'},'g1',null)`);
ok(JSON.parse(api.run(`JSON.stringify(window.__played)`)).some(s=>/police/.test(s)),'клиент получает озвучку по сети');
console.log(fails?('FAILURES '+fails):'ОЗВУЧКА: ОК');
process.exit(fails?1:0);
