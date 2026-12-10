// per-mode draw/triangle report in a fresh process per mode
const h=require('./harness.js');const api=h.load();
const mode=process.argv[2]||'yard';
api.run(`lobby={h:{name:"Test",skin:0}};net.id="h";mode='${mode}';startGame();`);
let T=Date.now();const step=n=>{for(let i=0;i<n;i++){T+=16.7;api.run('loop('+T+')')}};
step(5);
const R=(tag)=>{const r=api.run(`(()=>{const o={d:0,t:0};scene.updateMatrixWorld(true);scene.traverse(x=>{if(!(x.isMesh||x.isSprite))return;let p=x,v=1;while(p){if(!p.visible){v=0;break}p=p.parent}if(!v)return;o.d++;const g=x.geometry;if(g){const i=g.index,q=g.attributes&&g.attributes.position;o.t+=(i?i.count:(q?q.count:0))/3*(x.isInstancedMesh?x.count:1)}});return o})()`);console.log(mode.padEnd(7),tag.padEnd(10),'draws',String(r.d).padStart(4),'tris',String(Math.round(r.t)).padStart(7))};
R('start');step(400);R('mid-game');api.run('H.score=9000;me.y=45;');step(300);R('5 stars');
const t0=process.hrtime.bigint();step(300);
console.log(mode.padEnd(7),'JS cost'.padEnd(10),(Number(process.hrtime.bigint()-t0)/1e6/300).toFixed(3)+' ms/frame');
