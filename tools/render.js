// Tiny software rasterizer (z-buffer + vertex colours + simple lambert) to eyeball the scene
// without a GPU. usage: node tools/render.js out.png [mode] [frames]
const fs=require('fs'),zlib=require('zlib'),path=require('path');
const h=require('./harness.js');const api=h.load();
const out=process.argv[2]||'shot.png',mode=process.argv[3]||'yard',frames=+(process.argv[4]||5);
api.run(`lobby={h:{name:"Test",skin:0}};net.id="h";mode='${mode}';startGame();`);
let T=Date.now();for(let i=0;i<frames;i++){T+=16.7;api.run('loop('+T+')')}
if(process.env.CAM){api.run('cam.position.set('+process.env.CAM+');cam.lookAt('+(process.env.LOOK||'0,2,0')+');cam.updateMatrixWorld(true)')}
const W=+process.env.W||640,H=+process.env.H||400;
const buf=api.run(`(()=>{
 const cam2=cam;cam2.updateMatrixWorld(true);cam2.updateProjectionMatrix();
 const VP=new THREE.Matrix4().multiplyMatrices(cam2.projectionMatrix,cam2.matrixWorldInverse);
 const tri=[];
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!(o.isMesh||o.isSprite))return;let p=o,v=1;while(p){if(!p.visible){v=0;break}p=p.parent}if(!v)return;
  const g=o.geometry;if(!g||!g.attributes||!g.attributes.position)return;
  const P=g.attributes.position,C=g.attributes.color,N=g.attributes.normal,I=g.index;
  const mc=o.material&&o.material.color?o.material.color.getHex():0xffffff;
  const vc=(o.material&&o.material.vertexColors)&&C;
  const n=I?I.count:P.count;
  for(let i=0;i<n;i+=3){
   const pts=[],cols=[],nrm=[];
   for(let k=0;k<3;k++){
    const vi=I?I.getX(i+k):i+k;
    const V=new THREE.Vector3(P.getX(vi),P.getY(vi),P.getZ(vi)).applyMatrix4(o.matrixWorld);
    pts.push(V);
    const w=new THREE.Vector4(V.x,V.y,V.z,1).applyMatrix4(VP);
    pts[pts.length-1].w=w;
    if(vc)cols.push([C.getX(vi),C.getY(vi),C.getZ(vi)]);else cols.push([((mc>>16)&255)/255,((mc>>8)&255)/255,(mc&255)/255]);
    nrm.push(N?new THREE.Vector3(N.getX(vi),N.getY(vi),N.getZ(vi)).transformDirection(o.matrixWorld):new THREE.Vector3(0,1,0));
   }
   tri.push({p:pts.map(V=>{const w=V.w;return[(w.x/w.w*0.5+0.5)*${W},(0.5-w.y/w.w*0.5)*${H},w.w]}),c:cols,n:nrm});
  }
 });
 return tri})()`);
const Wd=W,Hd=H;
const px=new Uint8Array(Wd*Hd*3),zb=new Float32Array(Wd*Hd).fill(1e9);
// sky gradient
for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){const i=(y*Wd+x)*3;const t=y/Hd;px[i]=150+40*t;px[i+1]=190+30*t;px[i+2]=225;}
const L=new THREE0();function THREE0(){return null}
const Lx=0.4,Ly=0.8,Lz=0.4;
for(const t of buf){
  const a=t.p[0],b=t.p[1],c=t.p[2];
  if(!(a[0]>-1e4&&b[0]>-1e4&&c[0]>-1e4))continue;
  if(a[2]<=0.1||b[2]<=0.1||c[2]<=0.1)continue;
  let nx=t.n[0].x+t.n[1].x+t.n[2].x,ny=t.n[0].y+t.n[1].y+t.n[2].y,nz=t.n[0].z+t.n[1].z+t.n[2].z;
  const nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
  let sh=Math.abs(nx*Lx+ny*Ly+nz*Lz)*0.7+0.45;
  const minx=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),maxx=Math.min(Wd-1,Math.ceil(Math.max(a[0],b[0],c[0])));
  const miny=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),maxy=Math.min(Hd-1,Math.ceil(Math.max(a[1],b[1],c[1])));
  if(maxx<minx||maxy<miny)continue;
  const d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(d)<1e-9)continue;
  const rr=(t.c[0][0]+t.c[1][0]+t.c[2][0])/3,gg=(t.c[0][1]+t.c[1][1]+t.c[2][1])/3,bb=(t.c[0][2]+t.c[1][2]+t.c[2][2])/3;
  const zavg=(a[2]+b[2]+c[2])/3;
  for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){
    const l1=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/d;
    const l2=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/d;
    const l3=1-l1-l2;
    if(l1<-0.001||l2<-0.001||l3<-0.001)continue;
    const z=l1*a[2]+l2*b[2]+l3*c[2];
    const idx=y*Wd+x;if(z>=zb[idx])continue;zb[idx]=z;
    const o=idx*3;
    px[o]=Math.min(255,rr*255*sh*1.15);px[o+1]=Math.min(255,gg*255*sh*1.15);px[o+2]=Math.min(255,bb*255*sh*1.15);
  }
}
// PNG encode
function crc32(b){let c,t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}
 let x=0xffffffff;for(let i=0;i<b.length;i++)x=t[(x^b[i])&255]^(x>>>8);return (x^0xffffffff)>>>0}
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length);const td=Buffer.concat([Buffer.from(type),data]);const c=Buffer.alloc(4);c.writeUInt32BE(crc32(td));return Buffer.concat([len,td,c])}
const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(Wd,0);ihdr.writeUInt32BE(Hd,4);ihdr[8]=8;ihdr[9]=2;
const raw=Buffer.alloc((Wd*3+1)*Hd);
for(let y=0;y<Hd;y++){raw[y*(Wd*3+1)]=0;px.subarray(y*Wd*3,(y+1)*Wd*3).forEach((v,i)=>raw[y*(Wd*3+1)+1+i]=v)}
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
fs.writeFileSync(out,png);console.log('wrote',out,'tris',buf.length);
