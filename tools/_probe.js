const fs=require("fs");
(async()=>{
 const {MPEGDecoder}=await import("mpg123-decoder");
 for(const f of process.argv.slice(2)){
  const d=new MPEGDecoder(); await d.ready;
  const r=d.decode(new Uint8Array(fs.readFileSync(f)));
  const ch=r.channelData[0]; const sr=r.sampleRate;
  const w=Math.floor(sr*0.01), loud=[];
  for(let i=0;i+w<=ch.length;i+=w){let s=0;for(let k=0;k<w;k++)s+=ch[i+k]*ch[i+k];loud.push(Math.sqrt(s/w));}
  const max=Math.max(...loud), th=max*0.04;
  let out=[],cur=loud[0]>th?'S':'q',n=1;
  for(let i=1;i<loud.length;i++){const st=loud[i]>th?'S':'q';if(st===cur)n++;else{out.push(cur+n);cur=st;n=1}}
  out.push(cur+n);
  console.log(f,"dur",(ch.length/sr).toFixed(2),"sr",sr,"max",max.toFixed(3));
  console.log("  ",out.join(" ").slice(0,500));
  d.free();
 }
})();
