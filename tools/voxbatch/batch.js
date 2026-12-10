const fs=require("fs");process.chdir(__dirname+"/../..");
const items=JSON.parse(fs.readFileSync(__dirname+"/vox_plan.json","utf8"));
const by={};
for(const it of items)(by[it.v]=by[it.v]||[]).push(it);
const batches=[];
for(const v in by){
  let cur=[],len=0;
  const flush=()=>{if(cur.length){batches.push({v,items:cur});cur=[];len=0}};
  for(const it of by[v]){
    const add=it.txt.length+6;
    if(cur.length>=7||(len+add>420&&cur.length))flush();
    cur.push(it);len+=add;
  }
  flush();
}
batches.forEach((b,i)=>{b.i=i;b.dir="tmpvox/b"+String(i).padStart(2,"0")});
fs.writeFileSync(__dirname+"/vox_batches.json",JSON.stringify(batches,null,1));
console.log("batches",batches.length);
for(const b of batches)console.log(b.dir,b.v,b.items.length,b.items.map(o=>o.txt).join(" | ").length+"ch");
