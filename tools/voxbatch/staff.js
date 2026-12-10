// Пачки только для сотрудников школы: директор (d/dh), завуч (z/zh), охранник (o/oh).
// Каждая пачка — один голос, поэтому файлы можно записывать по классу голоса.
const fs=require("fs");process.chdir(__dirname+"/../..");
const plan=JSON.parse(fs.readFileSync(__dirname+"/vox_plan.json","utf8"));
const CLS={d:"dir",dh:"dir",z:"zav",zh:"zav",o:"ohr",oh:"ohr"};
const VOICE={dir:"voice-03",zav:"voice-02",ohr:"voice-04"}; // дир. — низкий мужской, завуч — женский, охранник — мужской
const items=plan.filter(it=>{const m=it.id.match(/^PHX3?\.([a-z]+)\./);return m&&CLS[m[1]]}).map(it=>({...it,c:CLS[it.id.match(/^PHX3?\.([a-z]+)\./)[1]]}));
const by={};for(const it of items)(by[it.c]=by[it.c]||[]).push(it);
const batches=[];let n=0;
for(const c in by){
  const flush=(cur)=>{if(cur.length){batches.push({i:n++,dir:"tmpvox/s"+String(n-1).padStart(2,"0"),v:c,items:cur})}};
  let cur=[],len=0;
  for(const it of by[c]){
    const add=it.txt.length+6;
    if(cur.length>=7||(len+add>420&&cur.length)){flush(cur);cur=[];len=0}
    cur.push(it);len+=add;
  }
  flush(cur);
}
fs.writeFileSync(__dirname+"/vox_batches_staff.json",JSON.stringify(batches,null,1));
console.log("пачек",batches.length,{dir:VOICE.dir,zav:VOICE.zav,ohr:VOICE.ohr});
for(const b of batches)console.log(b.dir,"["+b.v+"]",b.items.length,"|",b.items.map(o=>o.txt).join(" … "));
