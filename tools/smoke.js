// Smoke test: every mode, plus the interactive paths (bombs, grabs, crash, end screen).
const h=require('./harness.js');const api=h.load();
const modes=['yard','school','duel','hide','hunt'];
let fails=0;
function step(n,label){let T=Date.now();for(let i=0;i<n;i++){T+=16.7;try{api.run('loop('+T+')')}catch(e){console.log('  FAIL',label||'',e.message);fails++;return}}}
for(const m of modes){
  api.run(`lobby={h:{name:"Test",skin:0}};net.id="h";mode='${m}';startGame();H.score=3000;`);
  step(60,'warmup '+m);
  // actions
  try{api.run('act(H.players.h,"bomb");act(H.players.h,"grab");act(H.players.h,"fire");act(H.players.h,"scan");act(H.players.h,"chat1");')}catch(e){console.log('  FAIL act',m,e.message);fails++}
  step(120,'actions '+m);
  // fly up high to trigger police, and grab an NPC
  try{api.run('me.y=2;me.sp=13;act(H.players.h,"grab");')}catch(e){console.log('  FAIL grab',m,e.message);fails++}
  step(180,'lift '+m);
  try{api.run('H.score=9000;')}catch(e){}
  step(240,'stars '+m);
  // crash path
  try{api.run('me.sp=20;startCrash();')}catch(e){console.log('  FAIL crash',m,e.message);fails++}
  step(240,'crash '+m);
  const s=h.stats();
  console.log(m.padEnd(7),'ok  meshes',s.meshes,'geoms',s.geoms,'mats',s.mats);
}
console.log(fails?('FAILURES: '+fails):'ALL SMOKE TESTS PASSED');
process.exit(fails?1:0);
