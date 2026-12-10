// Рендер всех скинов голубя в одну картинку (софтверно, без GPU):
// node tools/skinshot.js out.png
const fs=require('fs'),zlib=require('zlib');
const h=require('./harness.js');const api=h.load();
const out=process.argv[2]||'skins.png';
api.run(`lobby={h:{name:"T",skin:0}};net.id="h";mode='yard';startGame();`);
const N=api.run('SKINS.length');
const cols=4,cell=260,rows=Math.ceil(N/cols);
const W=cols*cell,H=rows*cell;
// раскладываем модели в ряд перед камерой
api.run(`(()=>{window.__SG=new THREE.Group();scene.add(window.__SG);
 for(let i=0;i<${N};i++){const g=makePigeon(i);g.position.set((i%${cols})*5-(${cols}-1)*2.5,0,-Math.floor(i/${cols})*4);g.scale.set(1,1,1);g.rotation.y=0.5;window.__SG.add(g)}
 cam.position.set(0,${(rows-1)*2+1.2},${7.2});cam.lookAt(0,${(rows-1)*2},0);cam.updateMatrixWorld(true)})()`);
const tri=api.run(`(()=>{
 const cam2=cam;cam2.updateMatrixWorld(true);cam2.updateProjectionMatrix();
 const VP=new THREE.Matrix4().multiplyMatrices(cam2.projectionMatrix,cam2.matrixWorldInverse);
 const out=[];scene.updateMatrixWorld(true);
 window.__SG.traverse(o=>{if(!(o.isMesh||o.isSprite))return;
  const g=o.geometry;if(!g||!g.attributes||!g.attributes.position)return;
  const P=g.attributes.position,C=g.attributes.color,Nn=g.attributes.normal,I=g.index;
  const mc=o.material&&o.material.color?o.material.color.getHex():0xffffff;
  const vc=(o.material&&o.material.vertexColors)&&C;const n=I?I.count:P.count;
  for(let i=0;i<n;i+=3){const pts=[],cols=[],nrm=[];
   for(let k=0;k<3;k++){const vi=I?I.getX(i+k):i+k;
    const V=new THREE.Vector3(P.getX(vi),P.getY(vi),P.getZ(vi)).applyMatrix4(o.matrixWorld);
    const w=new THREE.Vector4(V.x,V.y,V.z,1).applyMatrix4(VP);pts.push([(w.x/w.w*.5+.5)*${W},(.5-w.y/w.w*.5)*${H},w.w]);
    if(vc)cols.push([C.getX(vi),C.getY(vi),C.getZ(vi)]);else cols.push([((mc>>16)&255)/255,((mc>>8)&255)/255,(mc&255)/255]);
    nrm.push(Nn?new THREE.Vector3(Nn.getX(vi),Nn.getY(vi),Nn.getZ(vi)).transformDirection(o.matrixWorld):new THREE.Vector3(0,1,0));}
   out.push({p:pts,c:cols,n:nrm})}});
 return out})()`);
global.window=global;const px=new Uint8Array(W*H*3),zb=new Float32Array(W*H).fill(1e9);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*3,t=y/H;px[i]=150+40*t;px[i+1]=190+30*t;px[i+2]=225}
const L=[.45,.8,.35];const ll=Math.hypot(...L);
for(const t of tri){
 const [a,b,c]=t.p;const minx=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),maxx=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],c[0])));
 const miny=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),maxy=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],c[1])));
 const d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(d)<1e-9)continue;
 for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){
  const w0=((b[0]-x)*(c[1]-y)-(b[1]-y)*(c[0]-x))/d;const w1=((c[0]-x)*(a[1]-y)-(c[1]-y)*(a[0]-x))/d;const w2=1-w0-w1;
  if(w0<-.001||w1<-.001||w2<-.001)continue;
  const z=w0*a[2]+w1*b[2]+w2*c[2];const k=y*W+x;if(z>=zb[k])continue;zb[k]=z;
  const col=[0,1,2].map(j=>w0*t.c[0][j]+w1*t.c[1][j]+w2*t.c[2][j]);
  const n=[0,1,2].map(j=>w0*t.n[0][j]+w1*t.n[1][j]+w2*t.n[2][j]);const nl=Math.hypot(...n)||1;
  let sh=Math.max(.25,(n[0]*L[0]+n[1]*L[1]+n[2]*L[2])/nl/ll*.7+.55);if(!isFinite(sh))sh=.8;
  px[k*3]=Math.min(255,col[0]*255*sh);px[k*3+1]=Math.min(255,col[1]*255*sh);px[k*3+2]=Math.min(255,col[2]*255*sh)}}
const raw=Buffer.alloc((W*3+1)*H);for(let y=0;y<H;y++){raw[y*(W*3+1)]=0;Buffer.from(px.buffer,y*W*3,W*3).copy(raw,y*(W*3+1)+1)}
const crc=(b)=>{let c,crc=0xffffffff;for(let n=0;n<b.length;n++){c=(crc^b[n])&0xff;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crc=(crc>>>8)^c}return (crc^0xffffffff)>>>0};
const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(W,0);ihdr.writeUInt32BE(H,4);ihdr[8]=8;ihdr[9]=2;
fs.writeFileSync(out,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
console.log('wrote',out,W+'x'+H);
