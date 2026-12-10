// Какие реплики ещё не записаны (озвучиваются браузерным синтезом — «робот»):
// полиция (c/ch), школьники (s/sh) и две бабкины фразы при аварии.
const fs=require("fs"),path=require("path");process.chdir(__dirname+"/../..");
const plan=JSON.parse(fs.readFileSync(path.join(__dirname,"vox_plan.json"),"utf8"));
const files=new Set(fs.readdirSync("snd/say"));
const maps=["vox_map_missing.json","vox_map_people.json","vox_map_staff.json","vox_map.json"].map(f=>path.join(__dirname,f)).filter(fs.existsSync);
const done={};
for(const f of maps){const m=JSON.parse(fs.readFileSync(f,"utf8"));for(const id in m)if(files.has(path.basename(m[id].file)))done[id]=m[id].txt}
const POOLS={c:"cop",ch:"cop",s:"kid",sh:"kid"};
const need=plan.filter(it=>/(?:PHX\d?|VOX)\.(c|ch|s|sh)\./.test(it.id)&&!done[it.id]);
// плюс две фразы бабки при аварии (текстом в game.js, без записи)
const extra=[{id:"PANIC.oi",txt:"Ой, бедненький! Лети, родимый!",v:"bab"},{id:"PANIC.ah",txt:"Ах ты чорт окаянный!",v:"bab"}];
const items=[...need.map(it=>({...it,v:POOLS[it.id.match(/\.([a-z]+)\./)[1]]})),...extra];
const batches=[];let n=0;
const groups={};
for(const it of items)(groups[it.v]=groups[it.v]||[]).push(it);
for(const v in groups){
  let cur=[],len=0;
  const flush=()=>{if(cur.length){batches.push({i:n,dir:"tmpvox/m"+String(n).padStart(2,"0"),v,items:cur});n++;cur=[];len=0}};
  for(const it of groups[v]){const add=it.txt.length+6;if(cur.length>=7||(len+add>420&&cur.length))flush();cur.push(it);len+=add}
  flush();
}
fs.writeFileSync(path.join(__dirname,"vox_batches_missing.json"),JSON.stringify(batches,null,1));
console.log("не записано всего:",items.length,"пачек:",batches.length);
for(const b of batches)console.log(b.dir,"["+b.v+"]",b.items.length,"|",b.items.map(o=>o.txt).join(" … "));
