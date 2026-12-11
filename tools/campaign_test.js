// Кампания: уровни, цели, прогресс, разблокировка.
const h=require('./harness.js');const api=h.load();
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const R=s=>api.run(s), J=s=>JSON.parse(api.run('JSON.stringify('+s+')'));
// профиль
R(`localStorage.pg_users=JSON.stringify({T:{h:hs('123'),best:0}});localStorage.pg_cur='T';cur='T';CGDONE=cgLoad()`);
ok(J('CG.length')>=6,'в кампании есть уровни');
ok(J('CG.every(c=>c.boss&&c.mode&&c.goal>0)'),'у каждого уровня есть босс, режим и цель');
// разблокировка по сохранению
R(`cgSave(2);CGDONE=cgLoad()`);
ok(J('cgUnlocked()')===2,'сохранённый прогресс разблокирует уровень 3');
ok(J('cgLoad()')===2,'прогресс читается обратно');
// запуск уровня 0: цель «ПОГРОМ» — просто бомбить людей
R(`CGDONE=0;cgSave(0);cgStart(0);`);
ok(J('CAMPAIGN')===1,'кампания запускается');
ok(J('mode')==='yard','уровень 1 идёт на улице');
ok(J('cgCur().bossKey')==='riot','первый уровень объясним: цель — бомбить людей');
let T=Date.now();
for(let i=0;i<330;i++){T+=16.7;R('loop('+T+')')}
ok(typeof J('H.cg')==='number','уровень считает прогресс цели');
// бомбим людей, пока цель не собрана
for(let guard=0;guard<200&&!J('H.cgWin');guard++){
 R(`(function(){var l=H.npcs.filter(function(n){return !n.e&&n.st<2});if(l.length){var t=l[0];H.bombs.push({x:t.x,y:.2,z:t.z,vx:0,vy:-1,vz:0,o:'h',f:0})}})()`);
 for(let i=0;i<8;i++){T+=16.7;R('loop('+T+')')}
}
ok(J('H.cg')>=J('cgCur().goal'),'цель уровня собирается бомбёжкой ('+J('H.cg')+'/'+J('cgCur().goal')+')');
ok(J('H.cgWin')===1,'при сборе цели уровень считается пройденным');
ok(J('H.over')===1,'после победы раунд завершается');
ok(J('cgLoad()')>=1,'прохождение уровня сохраняется');
// стеклянные цели других типов тоже работают
R(`CAMPAIGN=1;LV=1;mode='yard';startGame();`);
for(let i=0;i<330;i++){T+=16.7;R('loop('+T+')')}
ok(J('H.npcs.filter(n=>n.cgTgt).length')>0,'на уровне с дворниками есть помеченные цели');
// уровень с машинами
R(`CAMPAIGN=1;LV=5;mode='yard';startGame();`);
for(let i=0;i<80;i++){T+=16.7;R('loop('+T+')')}
R(`(function(){for(var k=0;k<cars.length&&k<5;k++){cars[k].al=0;var c=cars[k];H.bombs.push({x:c.x,y:.3,z:c.z,vx:0,vy:-1,vz:0,o:'h',f:0})}})()`);
for(let i=0;i<40;i++){T+=16.7;R('loop('+T+')')}
ok(J('H.cg')>0,'на уровне с машинами сигнализация снимает цель ('+J('H.cg')+')');
// уровень с полицией
R(`CAMPAIGN=1;CGDONE=6;LV=6;mode='yard';startGame();`);
for(let i=0;i<1400;i++){T+=16.7;R('loop('+T+')')}
ok(J('H.pc?1:0')===1||J('H.npcs.filter(n=>n.cop).length')>0,'на уровне с полицией копы приезжают сразу');
for(let g=0;g<20&&J('H.cg')<3;g++){
 R(`(function(){var c=H.npcs.filter(n=>n.cop)[0];if(c)H.bombs.push({x:c.x,y:.2,z:c.z,vx:0,vy:-1,vz:0,o:'h',f:0})})()`);
 for(let i=0;i<12;i++){T+=16.7;R('loop('+T+')')}
}
ok(J('H.cg')>=1,'на уровне с полицией копы считаются снятыми целями ('+J('H.cg')+')');
// меню уровней
const html=R('cgMenuHtml()');
ok(/data-mode="lvl"/.test(html),'в меню кампании есть кнопки уровней');
ok(R('cgEndHtml({sc:1234})').includes('1234'),'экран провала показывает очки');
ok(/cgNext/.test(R('cgEndBtns(1)')),'после победы предлагается следующий уровень');
ok(!/cgNext/.test(R('cgEndBtns(0)')),'после провала следующего уровня нет');
// обычная игра не затронута
R(`CAMPAIGN=0;LV=0;mode='yard';startGame();`);
for(let i=0;i<20;i++){T+=16.7;R('loop('+T+')')}
ok(J('H.cg')===0,'вне кампании цели уровня не активны');
ok(J('H.cgWin')===0,'вне кампании раунд не завершается по целям');
console.log(bad?('ПРОВАЛЕНО: '+bad):'ALL CAMPAIGN TESTS PASSED');
process.exit(bad?1:0);
