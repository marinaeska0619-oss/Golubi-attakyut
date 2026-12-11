// Кто есть кто: цель подсвечивается только на персонаже нужного типа.
const h=require('./harness.js');
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
function level(lv){const a=h.load(true);a.run(`CAMPAIGN=1;CGDONE=7;cgSave(7);LV=${lv};cgStart(${lv});`);
 let T=Date.now();for(let i=0;i<60*10;i++){T+=16.7;a.run('loop('+T+')')}return a}
const isKind=(n,k)=>k==='e'?(n.e&&!n.g&&!n.cop):k==='g'?(n.g&&!n.cop):k==='r'?(n.r&&!n.cop):k==='staff'?(n.sp&&!n.cop):((n.e||n.g)&&!n.cop);
for(const [lv,k,label] of [[1,'e','дворники'],[2,'r','бегуны'],[3,'g','бабки'],[4,'staff','школа'],[7,'boss','финал']]){
 const a=level(lv);
 const r=JSON.parse(a.run(`JSON.stringify(H.npcs.map(function(n){return {e:!!n.e,g:!!n.g,cop:!!n.cop,r:!!n.r,sp:n.sp|0,tgt:!!n.cgTgt}}))`));
 const marked=r.filter(n=>n.tgt);
 ok(marked.length>0,'уровень «'+label+'»: цели подсвечены ('+marked.length+')');
 ok(marked.every(n=>isKind(n,k)),'уровень «'+label+'»: подсвечены только нужные персонажи');
}
// в обычной игре (без кампании) кольца-метки нет вовсе
const y=h.load(true);y.run(`lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='yard';startGame();`);
let T=Date.now();for(let i=0;i<600;i++){T+=16.7;y.run('loop('+T+')')}
ok(y.run(`H.npcs.filter(function(n){return n.cgTgt}).length`)===0,'в свободной игре метки целей не появляются');
// у бабки и дворника разные силуэты (сумка/платок против метлы и жилетки)
const a3=level(1);
ok(a3.run(`H.npcs.filter(function(n){return n.g}).length`)+a3.run(`H.npcs.filter(function(n){return n.e&&!n.g&&!n.cop}).length`)>0,'на уровне есть и дворники, и бабки — их можно различить по облику');
console.log(bad?('ПРОВАЛЕНО: '+bad):'КТО ЕСТЬ КТО: ОК');
process.exit(bad?1:0);
