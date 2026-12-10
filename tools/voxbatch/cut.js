const fs=require("fs"),path=require("path");
const S=require("./seg.js");
let Mp3Encoder;
const batches=JSON.parse(fs.readFileSync(__dirname+"/vox_batches.json","utf8"));
const map=fs.existsSync(__dirname+"/vox_map.json")?JSON.parse(fs.readFileSync(__dirname+"/vox_map.json","utf8")):{};
const ROOT=__dirname+"/../..";process.chdir(ROOT);
const OUT="snd/say";
fs.mkdirSync(OUT,{recursive:true});
const safe=id=>id.replace(/\./g,"_");
(async()=>{
 Mp3Encoder=(await import("@breezystack/lamejs")).Mp3Encoder;
 let total=0;
 for(const b of batches){
  const file=b.dir+".mp3";
  if(!fs.existsSync(file)){console.log("skip (not generated)",file);continue}
  const {data,sr}=await S.decode(file);
  const a=S.analyze(data,sr);
  const r=S.plan(a.runs,a.w,b.items.length);
  if(!r){console.log("NO PLAN",file);continue}
  if(r.bounds.length!==b.items.length){console.log("COUNT MISMATCH",file,r.bounds.length,b.items.length);continue}
  b.items.forEach((it,k)=>{
    const [s,e]=r.bounds[k];
    const ss=Math.max(0,s*Math.floor(sr*0.01)-Math.floor(sr*0.03));
    const ee=Math.min(data.length,e*Math.floor(sr*0.01)+Math.floor(sr*0.05));
    const clip=data.slice(ss,ee);
    // normalize peak to 0.9
    let pk=0;for(let i=0;i<clip.length;i++)pk=Math.max(pk,Math.abs(clip[i]));
    const gain=pk>0.001?Math.min(4,0.9/pk):1;
    const enc=new Mp3Encoder(1,sr,48);
    const pcm=new Int16Array(clip.length);
    const fadeIn=Math.floor(sr*0.005),fadeOut=Math.floor(sr*0.02);
    for(let i=0;i<clip.length;i++){
      let g=gain;
      if(i<fadeIn)g*=i/fadeIn;
      if(clip.length-1-i<fadeOut)g*=(clip.length-1-i)/fadeOut;
      pcm[i]=Math.max(-32768,Math.min(32767,Math.round(clip[i]*g*32767)));
    }
    const chunks=[];const BS=1152;
    for(let i=0;i<pcm.length;i+=BS){const d=enc.encodeBuffer(pcm.subarray(i,Math.min(i+BS,pcm.length)));if(d.length)chunks.push(Buffer.from(d))}
    const f=enc.flush();if(f.length)chunks.push(Buffer.from(f));
    const out=Buffer.concat(chunks);
    const name=safe(it.id)+".mp3";
    fs.writeFileSync(path.join(OUT,name),out);
    total+=out.length;
    if(map[it.id]&&map[it.id].file!==name)console.log("warn dup",it.id);
    map[it.id]={file:"snd/say/"+name,txt:it.txt,v:it.v,ms:Math.round(clip.length/sr*1000)};
  });
  console.log("done",file,b.items.length,"phrases",(await (async()=>0)()));
 }
 fs.writeFileSync(__dirname+"/vox_map.json",JSON.stringify(map,null,1));
 console.log("total files",Object.keys(map).length,"bytes",total);
})();
