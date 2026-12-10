const fs=require("fs");const S=require("./_seg.js");
(async()=>{
 const batches=JSON.parse(fs.readFileSync("/tmp/vox_batches.json","utf8"));
 for(const b of batches.slice(0,6)){
  const {data,sr}=await S.decode(b.dir+".mp3");
  const a=S.analyze(data,sr);
  const r=S.plan(a.runs,a.w,b.items.length);
  console.log(b.dir,"runs",a.runs.length,"n",b.items.length,"->",r?r.bounds.map(x=>((x[1]-x[0])*10/1000).toFixed(2)).join(" "):"FAIL");
 }
})();
