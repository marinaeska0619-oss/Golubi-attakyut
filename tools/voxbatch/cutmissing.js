// Нарезка дополнительных голосов прохожих (пулы m2/m3) в snd/say.
const fs=require("fs"),path=require("path");
const S=require("./seg.js");
let Mp3Encoder;
const batches=JSON.parse(fs.readFileSync(path.join(__dirname,"vox_batches_missing.json"),"utf8"));
const OUTP=path.join(__dirname,"vox_map_missing.json");
const map=fs.existsSync(OUTP)?JSON.parse(fs.readFileSync(OUTP,"utf8")):{};
const ROOT=path.join(__dirname,"../..");
const safe=id=>id.replace(/[\\.]/g,"_");
(async()=>{
 Mp3Encoder=(await import("@breezystack/lamejs")).Mp3Encoder;
 let total=0;
 for(const b of batches){
  const file=path.join(ROOT,b.dir+".mp3");
  if(!fs.existsSync(file)){console.log("нет файла",file,"— остальные пачки ещё не записаны, стоп");break}
  const {data,sr}=await S.decode(file);
  const a=S.analyze(data,sr);
  const r=S.plan(a.runs,a.w,b.items.length);
  if(!b.items||!b.items.length)continue;
  if(!r||r.bounds.length!==b.items.length){console.log("ошибка нарезки",file,r&&r.bounds.length,b.items.length);continue}
  console.log("режем",file,"->",b.items.length,"фраз");
  const step=Math.floor(sr*0.01);
  b.items.forEach((it,k)=>{
    const [s,e]=r.bounds[k];
    const ss=Math.max(0,s*step-Math.floor(sr*0.03)), ee=Math.min(data.length,e*step+Math.floor(sr*0.05));
    const clip=data.slice(ss,ee);
    let pk=0;for(let i=0;i<clip.length;i++)pk=Math.max(pk,Math.abs(clip[i]));
    const gain=pk>0.001?Math.min(4,0.9/pk):1;
    const enc=new Mp3Encoder(1,sr,48), pcm=new Int16Array(clip.length);
    const fi=Math.floor(sr*0.005), fo=Math.floor(sr*0.02);
    for(let i=0;i<clip.length;i++){
      let g=gain; if(i<fi)g*=i/fi; if(clip.length-1-i<fo)g*=(clip.length-1-i)/fo;
      pcm[i]=Math.max(-32768,Math.min(32767,Math.round(clip[i]*g*32767)));
    }
    const chunks=[]; for(let i=0;i<pcm.length;i+=1152){const d=enc.encodeBuffer(pcm.subarray(i,Math.min(i+1152,pcm.length)));if(d.length)chunks.push(Buffer.from(d))}
    const fl=enc.flush(); if(fl.length)chunks.push(Buffer.from(fl));
    const name=(it.id==="PANIC.oi"?"panic_oi":it.id==="PANIC.ah"?"panic_ah":safe(it.id))+".mp3";
    fs.writeFileSync(path.join(ROOT,"snd/say",name),Buffer.concat(chunks));
    map[it.id]={file:"snd/say/"+name,txt:it.txt,pool:b.pool||it.v,ms:Math.round(clip.length/sr*1000)};
    total++;
  });
  console.log("нарезано",file,b.items.length);
 }
 fs.writeFileSync(OUTP,JSON.stringify(map,null,1));
 console.log("всего реплик новых прохожих",total);
})();
