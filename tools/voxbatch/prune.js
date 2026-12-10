// Убирает из пулов (PH/PHX/PHX2/PHX3) фразы, у которых нет записи и которые не в списке смешных.
// Смешные остаются — их по-прежнему читает браузерный синтез, но их можно перечислить.
const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"../..");
const KEEP=require("./keep.js");
const gamePath=path.join(ROOT,"game.js");
const src=fs.readFileSync(gamePath,"utf8");

// 1) какие фразы уже записаны
const files=new Set(fs.readdirSync(path.join(ROOT,"snd/say")));
const maps=["vox_map_missing.json","vox_map_people.json","vox_map_staff.json","vox_map.json"]
  .map(f=>path.join(__dirname,f)).filter(fs.existsSync);
const recorded=new Set();
for(const f of maps){const m=JSON.parse(fs.readFileSync(f,"utf8"));
  for(const id in m) if(files.has(path.basename(m[id].file))) recorded.add(m[id].txt);}

const keepSet=new Set();
for(const c in KEEP)for(const t of KEEP[c])keepSet.add(t);

// 2) правим объекты-пулы прямо в тексте game.js
function editPools(text,startPat,endPat){
  const a=text.indexOf(startPat);
  const b=text.indexOf(endPat,a);
  if(a<0||b<0)return {text,removed:0,kept:0};
  let seg=text.slice(a,b),removed=0,kept=0;
  seg=seg.replace(/\[\s*'((?:[^'\\]|\\.)*)'(?:\s*,\s*'((?:[^'\\]|\\.)*)')*\s*\]/g,(m)=>{
    try{
      const arr=eval(m);
      const out=arr.filter(t=>recorded.has(t)||keepSet.has(t));
      for(const t of arr)if(!out.includes(t))removed++;
      kept+=out.length;
      return '['+out.map(t=>"'"+t.replace(/'/g,"\\'")+"'").join(',')+']';
    }catch(e){return m}
  });
  return {text:text.slice(0,a)+seg+text.slice(b),removed,kept};
}
let text=src,totalRemoved=0;
// PH (внутри PHX2/PHX3 тоже живут такие же записи) — режем все объекты с фразами
const blocks=[["const PH={","const PHX="],["const PHX={","const PHX2="],["const PHX2={","const PHX3="],["const PHX3={","Object.assign(PH,PHX3)"]];
for(const [s,e] of blocks){
  const r=editPools(text,s,e);
  text=r.text;totalRemoved+=r.removed;
}
fs.writeFileSync(gamePath,text);
console.log("убрано фраз без записи:",totalRemoved,"| оставлено смешных:",keepSet.size);
