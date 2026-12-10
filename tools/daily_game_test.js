// Проверяем, что игровые события реально двигают ежедневные задания
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};
api.run(`$('lg').value='Игрок';$('pw').value='1234';$('bLogin').onclick();`);
// фиксируем набор заданий: все виды сразу
api.run(`(()=>{const u=JSON.parse(localStorage.pg_users);
 u['Игрок'].daily={day:dayKey(),done:0,items:[
  {k:'hits',need:20,rw:150,txt:'Облить 20 человек',got:0,ok:0},
  {k:'cars',need:3,rw:120,txt:'Машины',got:0,ok:0},
  {k:'lift',need:3,rw:120,txt:'Поднять 3',got:0,ok:0}]};
 localStorage.pg_users=JSON.stringify(u)})()`);
api.run(`lobby={h:{name:'Игрок',skin:0}};net.id='h';net.host=true;mode='yard';startGame();`);
let T=Date.now();const step=n=>{for(let i=0;i<n;i++){T+=16.7;api.run('loop('+T+')')}};
step(3);
const g0=()=>api.run(`JSON.stringify(dailyLoad().items.map(i=>i.got))`);
console.log('  начальные счётчики:',g0());
// обливаем трёх прохожих
for(let k=0;k<3;k++){
 api.run(`var n=H.npcs.filter(n=>!n.e&&n.y<1&&!n.hitTest)[0];n.hitTest=1;H.bombs.push({x:n.x,y:.2,z:n.z,vx:0,vy:-1,vz:0,o:'h',f:0});`);
 step(3);
}
ok(api.run(`dailyLoad().items[0].got`)>0,'попадания по людям идут в задание «облить N человек»');
// машина
api.run(`var c=cars[0];H.bombs.push({x:c.x,y:.2,z:c.z,vx:0,vy:-1,vz:0,o:'h',f:0});`);step(3);
ok(api.run(`dailyLoad().items[1].got`)>0,'подрыв машины идёт в задание про сигнализацию');
console.log('  счётчики после игры:',g0());
console.log(fails?('FAILURES '+fails):'ЗАДАНИЯ ДВИГАЮТСЯ ОТ ГЕЙМПЛЕЯ: ОК');
process.exit(fails?1:0);
