// Перекрёсток: машины едут по асфальту, а не по тротуару.
// Тротуары/газоны продольной улицы не должны перекрывать поперечную дорогу (полоса |z| < 9).
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};

api.run(`lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='yard';startGame();`);
let T=Date.now();for(let i=0;i<40;i++){T+=16.7;api.run('loop('+T+')')}

// 1) высота поверхности на поперечной дороге: тротуар выше асфальта (0.14 против 0.07),
//    поэтому «луч сверху» на перекрёстке не должен попадать в тротуар
const heights=JSON.parse(api.run(`
 (()=>{const out=[],rc=new THREE.Raycaster();scene.updateMatrixWorld(true);
  for(const x of [12,14,16,18,20,-12,-14,-16,-18,-20])for(const z of [-6,-3,0,3,6]){
   rc.set(new THREE.Vector3(x,6,z),new THREE.Vector3(0,-1,0));
   const hit=rc.intersectObjects(world.children,true).find(q=>q.point.y<2);
   out.push([x,z,hit?+hit.point.y.toFixed(3):null]);
  }
  return JSON.stringify(out)})()
`));
ok(heights.length>0,'поверхность перекрёстка проверяется лучами');
const bad=heights.filter(q=>q[2]!==null&&q[2]>0.1);
ok(bad.length===0,'на перекрёстке нет тротуара поверх дороги ('+(bad.length?JSON.stringify(bad[0]):'чисто')+')');
const asphalt=heights.filter(q=>q[2]!==null&&q[2]<=0.1);
ok(asphalt.length>=heights.length*0.6,'большая часть перекрёстка — асфальт ('+asphalt.length+'/'+heights.length+')');

// 2) машины на поперечной дороге действительно в её полосе
const lanes=JSON.parse(api.run(`JSON.stringify(traffic.map(t=>({ax:t.ax,lane:t.lane,x:t.g.position.x,z:t.g.position.z})))`));
const cross=lanes.filter(t=>t.ax==='x');
ok(cross.length>0,'по перекрёстку едут машины: '+cross.length);
ok(cross.every(t=>Math.abs(t.lane)<=7),'машины на перекрёстке в пределах дороги (|z| ≤ 7)');
ok(lanes.every(t=>Math.abs(t.lane)<=7),'все полосы движения внутри асфальта');

// 3) столбы и деревья не стоят на проезжей части перекрёстка
const onRoad=JSON.parse(api.run(`
 (()=>{let n=0;world.children.forEach(o=>{const p=new THREE.Vector3();o.getWorldPosition(p);
  if(Math.abs(p.x)>9.4&&Math.abs(p.x)<13&&Math.abs(p.z)<9)n++});return JSON.stringify(n)})()
`));
ok(onRoad===0,'на перекрёстке нет столбов/деревьев на дороге ('+onRoad+')');
console.log(fails?('FAILURES '+fails):'ПЕРЕКРЁСТОК: ОК');
process.exit(fails?1:0);
