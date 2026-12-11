// Проверка темпа: бот сбрасывает бомбу раз в 1.2 c по ближайшему NPC и печатает,
// когда появляется каждый новый «бит» раунда (звёзды, челленджи, волны копов, финал).
// Запуск: node tools/pacing_test.js
const h=require("/home/user/Golubi-attakyut/tools/harness.js");const api=h.load();
api.run(`lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='yard';startGame();`);
let T=Date.now(),lastBomb=0,prev={};
const beats=[];
function beat(t,k,v){if(prev[k]!==v){prev[k]=v;beats.push(t.toFixed(1)+'s  '+k+' = '+v);}}
for(let i=0;i<60*180;i++){T+=16.7;const t=i*16.7/1000;
 if(t-lastBomb>1.2&&t<175){lastBomb=t;api.run(`(function(){var best=null,bd=1e9;for(var k=0;k<H.npcs.length;k++){var n=H.npcs[k];if(n.e||n.st>=2)continue;var d=Math.hypot(n.x-me.x,n.z-me.z);if(d<bd){bd=d;best=n}}if(best)H.bombs.push({x:best.x,y:.2,z:best.z,vx:0,vy:-1,vz:0,o:'h',f:0})})()`);}
 if(i%3===0){const s=JSON.parse(api.run(`JSON.stringify([H.wanted,H.tier,H.cops?H.cops.length:0,H.ch&&H.ch.txt,H.ch&&H.ch.got,H.score,Math.floor(H.combo/10),H.wv||0,H.fin||0,H.last30||0])`));
  beat(t,'wanted',s[0]);beat(t,'tier',s[1]);beat(t,'cops',s[2]);beat(t,'challenge',s[3]);beat(t,'combo x10',s[5]?s[6]:0);beat(t,'score/5k',Math.floor(s[5]/5000));beat(t,'wave',s[7]);beat(t,'final x2',s[8]);beat(t,'last30 x3',s[9]);}
 api.run('loop('+T+')');
 if(JSON.parse(api.run('JSON.stringify(!!(H&&H.over))'))){console.log('ROUND OVER at '+t.toFixed(0)+'s');break}}
console.log(beats.join('\n'));
if(process.env.PACE_ALL)console.log(beats.length+' events');
