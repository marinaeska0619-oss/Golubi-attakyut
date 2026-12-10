// Онлайн на 4 игроков: 3 гостя подключаются, старт, все получают снапшоты
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};
api.run(`net.host=true;net.id='h';`);
const mkConn=id=>`(function(){const sent=[];const c={sent,open:true,send(d){sent.push(d)}};window.__c${id}=c;return c})()`;
let T=Date.now();const step=n=>{for(let i=0;i<n;i++){T+=16.7;api.run('loop('+T+')')}};
api.run(`mode='yard'`);
for(let i=1;i<=3;i++){
  api.run(`window.conn${i}=${mkConn(i)}`);
  api.run(`onMsg({t:'hello',name:'Гость${i}',skin:${i}},'g${i}',window.conn${i})`);
}
ok(api.run(`Object.keys(net.conns).length`)===3,'3 гостя приняты (лимит 4)');

// пятый должен получить "full"
api.run(`window.conn5=${mkConn(5)};onMsg({t:'hello',name:'Лишний',skin:0},'g5',window.conn5)`);
ok(api.run(`window.conn5.sent.some(d=>d.t==='full')`),'пятый отклонён сообщением «комната полна»');
ok(api.run(`Object.keys(net.conns).length`)===3,'пятый не добавлен в комнату');
// старт
api.run(`startHost()`);
ok(api.run(`Object.keys(lobby).length`)===4,'в лобби на старте 4 игрока');
step(4);
ok(api.run(`H&&Object.keys(H.players).length`)===4,'в игре 4 игрока: '+api.run('H&&Object.keys(H.players).length'));
const pos=JSON.parse(api.run(`JSON.stringify(Object.values(H.players).map(p=>[Math.round(p.x),Math.round(p.z)]))`));
ok(new Set(pos.map(p=>p.join(','))).size===pos.length,'все 4 стартуют в разных точках: '+JSON.stringify(pos));
step(5);
ok(api.run(`window.conn1.sent.some(d=>d.t==='w')`),'гость 1 получает снапшоты');
ok(api.run(`window.conn3.sent.some(d=>d.t==='w')`),'гость 3 получает снапшоты');
const s1=api.run(`JSON.stringify(window.conn3.sent.filter(d=>d.t==='w').pop())`);
ok(s1.includes('"ca"'),'в снапшоте есть состояние сигнализаций');
ok(s1.includes('"bz"'),'в снапшоте есть бонусные цели');
// выход игрока
api.run(`onLeave('g2',window.conn2)`);
step(3);
ok(api.run(`Object.keys(H.players).length`)===3,'после выхода игрока остаётся 3');
console.log(fails?('FAILURES '+fails):'ОНЛАЙН НА 4: ОК');
process.exit(fails?1:0);
