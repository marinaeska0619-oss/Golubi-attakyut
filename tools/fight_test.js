// Бой: жизни, смерти, поражение, контр-игра, облавы.
const h=require('./harness.js');
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const api=h.load(true);
api.run(`localStorage.pg_users=JSON.stringify({T:{h:hs('123'),best:0}});localStorage.pg_cur='T';cur='T';lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='yard';startGame();`);
let T=Date.now();const step=n=>{for(let i=0;i<n;i++){T+=16.7;api.run('loop('+T+')')}};
step(80);
ok(api.run(`Object.values(H.players)[0].lives`)===3,'у игрока 3 жизни');
// облава приходит к игроку — замеряем ровно в момент прихода
let guard=0;while(api.run(`H.wave||0`)<1&&guard++<60*40)step(1);
const raiders=api.run(`H.npcs.filter(function(n){return n.raider}).length`);
ok(raiders>=3,'через ~22 c приходит облава ('+raiders+' охотников)');
const dmin=api.run(`(function(){var r=H.npcs.filter(function(n){return n.raider});if(!r.length)return 999;var mx=0;for(var i=0;i<r.length;i++)mx=Math.max(mx,Math.hypot(r[i].x-me.x,r[i].z-me.z));return Math.round(mx)})()`);
ok(dmin<40,'охотники появляются рядом с игроком ('+dmin+' м до самого дальнего), а не на краю карты');
// попадание в охотника его выключает
api.run(`(function(){var r=H.npcs.filter(function(n){return n.raider})[0];r.cd=0;H.bombs.push({x:r.x,y:.2,z:r.z,vx:0,vy:-1,vz:0,o:'h',f:0})})()`);
step(12);
ok(api.run(`H.npcs.filter(function(n){return n.raider}).some(function(n){return n.stu>2})`),'попадание по охотнику его оглушает');
// смерть тратит жизнь и выбрасывает в небо
api.run(`caught(H.players.h,'ТЕСТ')`);step(4);
ok(api.run(`H.players.h.lives`)===2,'смерть тратит жизнь (осталось 2)');
ok(api.run(`H.players.h.y>25`),'после смерти игрок выбрасывается в небо, а не лежит');
ok(api.run(`H.over`)===0,'пока есть жизни — раунд продолжается');
// последняя жизнь -> поражение
api.run(`caught(H.players.h,'ТЕСТ');caught(H.players.h,'ТЕСТ')`);step(4);
ok(api.run(`H.over`)===1,'на последней жизни раунд заканчивается поражением');
ok(api.run(`$('end').style.display`)==='flex','экран поражения показан');
const html=api.run(`$('end').innerHTML`);
ok(/Счёт:/.test(html),'на экране поражения есть счёт');
ok(/ЕЩЁ РАЗ/.test(html),'есть кнопка «ещё раз»');
// рестарт без перезагрузки
api.run(`restartGame()`);step(30);
ok(api.run(`H.over`)===0&&api.run(`playing`),'рестарт запускает новый раунд');
ok(api.run(`Object.values(H.players)[0].lives`)===3,'в новом раунде снова 3 жизни');
// в дуэли смерти работают по-старому
api.run(`CAMPAIGN=0;mode='duel';startGame();H.score=0`);step(20);
const before=api.run(`H.over`);
ok(before===0,'дуэль стартует');
console.log(bad?('ПРОВАЛЕНО: '+bad):'БОЙ: ОК');
process.exit(bad?1:0);
