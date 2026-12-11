// Проверка моделей: руки/ноги людей на своих местах, детали машин не теряют поворот,
// у голубя реально машут крылья и поджимаются лапы.
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};
api.run(`lobby={h:{name:"T",skin:0}};net.id="h";net.host=true;mode='yard';startGame();`);

// ---- люди ----
const info=JSON.parse(api.run(`(()=>{window.__H=mkNpc(0,[0,0,0,0,0,0,0,0,0]);window.__H.updateMatrixWorld(true);
 const arms=window.__H.lm.map(a=>{const v=new THREE.Vector3();a.getWorldPosition(v);return [a.position.x,a.position.y]});
 const part=window.__H.lm.map(a=>{let mn=1e9,mx=-1e9;const p=new THREE.Vector3();
  a.traverse(o=>{if(!o.isMesh)return;const P=o.geometry.attributes.position;for(let i=0;i<P.count;i++){p.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);mn=Math.min(mn,p.y);mx=Math.max(mx,p.y)}});
  return [+mn.toFixed(2),+mx.toFixed(2)]});
 const bodyY=(()=>{const b=new THREE.Box3();window.__H.traverse(o=>{if(o.isMesh)b.expandByObject(o)});return [+b.min.y.toFixed(2),+b.max.y.toFixed(2)]})();
 return JSON.stringify({joints:arms.map(a=>a.map(v=>+v.toFixed(2))),parts:part,body:bodyY})})()`));
ok(info.joints[0][1]===1.62&&info.joints[1][1]===1.62,'плечи на высоте 1.62');
ok(info.parts[0][1]<=1.63&&info.parts[1][1]<=1.63,'кисти/предплечья не выше плеч (был баг: руки висели над головой)');
ok(info.parts[0][0]>0.6,'рука заканчивается у бедра, а не в воздухе');
ok(info.parts[2][0]<0.85&&info.parts[3][0]<0.85,'ноги стоят на земле (были невидимы из-за двойного смещения)');
ok(info.body[0]>-0.1,'ни одна часть тела не уходит под землю');

// ---- машины ----
const carInfo=JSON.parse(api.run(`(()=>{const c=cars[0];const g=c.g;
 let verts=0,wheelY=null;g.traverse(o=>{if(!o.isMesh)return;verts+=o.geometry.attributes.position.count;
  const P=o.geometry.attributes.position;const v=new THREE.Vector3();
  let cnt=0;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);if(Math.abs(v.y-0.42)<0.06)cnt++}
  if(cnt>50)wheelY=cnt});
 return JSON.stringify({verts,wheel:c.bm?1:0,hasWheels:wheelY})})()`));
ok(carInfo.wheel===1,'у припаркованной машины есть свой меш тела (иначе не подсветить сигнализацию)');
ok(carInfo.hasWheels>50,'колёса круглые и на высоте 0.42 (был баг: поворот колёс терялся при слиянии)');

// сигнализация только у одной машины
// снять «заставку» (в школе взлёт заблокирован счётчиком cutT) и только потом бомбить
let T=Date.now();for(let i=0;i<80;i++){T+=16.7;api.run('loop('+T+')')}
api.run(`var c=cars[0];H.bombs.push({x:c.x,y:.3,z:c.z,vx:0,vy:-1,vz:0,o:'h',f:0});`);
for(let i=0;i<6;i++){T+=16.7;api.run('loop('+T+')')}
let red=0,other=0;
for(let i=0;i<30;i++){T+=16.7;api.run('loop('+T+')');
 if(api.run('cars[0].bm.material.color.getHex()===0xff2222'))red++;
 if(api.run('cars.slice(1).some(c=>c.bm.material.color.getHex()===0xff2222)'))other++}
ok(red>5,'машина мигает красным при сигнализации ('+red+' кадров)');
ok(other===0,'соседние машины не краснеют');

// ---- голубь: крылья и лапы ----
api.run(`mode='yard';startGame();`);
for(let i=0;i<6;i++){T+=16.7;api.run('loop('+T+')')}
const w1=api.run('myMesh.wl.rotation.z'),w2=api.run('myMesh.wr.rotation.z');
for(let i=0;i<6;i++){T+=16.7;api.run('loop('+T+')')}
const w3=api.run('myMesh.wl.rotation.z');
ok(api.run('myMesh.wl.children.length>0'),'у крыла есть геометрия (раньше крыло было пустым и не махало)');
ok(Math.abs(w1-w3)>0.05,'крылья машут (угол меняется)');
ok(Math.abs(w1+w2)<1e-6,'крылья машут симметрично');
ok(api.run('myMesh.legs && myMesh.legs.length===2'),'обе лапы — отдельные узлы');
ok(api.run('myMesh.legs.every(l=>l.rotation.x>0.5)'),'в полёте лапы поджаты');
console.log(fails?('FAILURES '+fails):'МОДЕЛИ (ЛЮДИ/МАШИНЫ/ГОЛУБЬ): ОК');
process.exit(fails?1:0);
