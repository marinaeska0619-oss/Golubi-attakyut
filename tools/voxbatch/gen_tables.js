// Собирает таблицы для game.js из нарезанных клипов:
//   VOXS  — id реплики -> [файл, длительность мс, текст]
//   VOXC  — персонаж -> {n:[обычные],h:[попал помётом]}
// Текст в пузыре берётся из той же реплики, что и звук, чтобы они всегда совпадали.
const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"../..");
const files=new Set(fs.readdirSync(path.join(ROOT,"snd/say")));
const text={};
for(const f of ["vox_map_extra.json","vox_map_missing.json","vox_map_people.json","vox_map_staff.json","vox_map.json"]){
  const p=path.join(__dirname,f); if(!fs.existsSync(p))continue;
  const m=JSON.parse(fs.readFileSync(p,"utf8"));
  for(const id in m) if(files.has(path.basename(m[id].file))) text[id]=m[id];
}
const CHAR={g:"g",gh:"g",m:"m",mh:"m",s:"s",sh:"s",f:"f",fh:"f",d:"d",dh:"d",z:"z",zh:"z",o:"o",oh:"o",c:"c",ch:"c"};
// «попал помётом» — те же фразы, что в списках mh/sh/gh: ищем по совпадению с базовыми пулами
const SPLAT=new Set();
for(const id in text){const m=id.match(/^PHX?\.([a-z]+)\./);if(m&&m[1].endsWith('h'))SPLAT.add(text[id].txt)}
function isSplatText(t){return SPLAT.has(t)}

const SLOT={m2:"m",m3:"m"}; // дополнительные тембры прохожих — тот же персонаж «прохожий»
const SLOT2={kid2:"s",cop2:"c"}; // отдельные голоса школьников и полиции
const PANIC_IDS=["PANIC.oi","PANIC.ah"];
const pool={};
for(const id of Object.keys(text)){
  const m=id.match(/^(?:PHX?\d?|VOX)\.([a-z0-9]+)\./); if(!m)continue;
  const key=m[1], ch=CHAR[key]||SLOT[key]||SLOT2[key]; if(!ch)continue;
  const hit=key.endsWith("h")||isSplatText(text[id].txt);
  const p=pool[ch]=pool[ch]||{n:[],h:[]};
  (hit?p.h:p.n).push(id);
}
const VOXS=[];
for(const id of Object.keys(text).sort()){
  const e=text[id];
  VOXS.push("'"+id+"':['"+e.file+"',"+e.ms+",'"+e.txt.replace(/'/g,"\\'")+"']");
}
// VOXC: персонаж -> {n,h} (реплики базового голоса), VOXP: персонаж -> {n,h} по голосам (m, m2, m3)
const pools={};
for(const id in text){
  const m=id.match(/^(?:PHX?\d?|VOX)\.([a-z0-9]+)\./); if(!m)continue;
  const key=m[1], ch=CHAR[key]||SLOT[key]||SLOT2[key]; if(!ch)continue;
  const hit=key.endsWith("h")||isSplatText(text[id].txt);
  const vk=ch==="m"?((SLOT[key]||SLOT2[key])?key:"m"):("s"+key.replace("h","")); // m2/m3 — тембры прохожих, kid2/cop2 — школьники и полиция
  const pp=pools[ch]=pools[ch]||{};
  const g=pp[vk]=pp[vk]||{n:[],h:[]};
  (hit?g.h:g.n).push(id);
}
const VOXC=[],VOXP=[];
for(const ch of Object.keys(pool).sort()){
  const p=pool[ch];
  VOXC.push("'"+ch+"':{n:["+p.n.map(i=>"'"+i+"'").join(",")+"],h:["+p.h.map(i=>"'"+i+"'").join(",")+"]}");
}
for(const ch of Object.keys(pools).sort()){
  const pp=pools[ch],parts=[];
  for(const vk of Object.keys(pp).sort())parts.push("'"+vk+"':{n:["+pp[vk].n.map(i=>"'"+i+"'").join(",")+"],h:["+pp[vk].h.map(i=>"'"+i+"'").join(",")+"]}");
  VOXP.push("'"+ch+"':{"+parts.join(",")+"}");
}
const js="// записи реплик NPC: id -> [файл, мс, текст] (пузырь и голос берутся из одной реплики)\n"+
 "const VOXS={\n"+VOXS.join(",\n")+"};\n"+
 "// кто что говорит: персонаж -> обычные и «попал помётом» реплики\n"+
 "const VOXC={\n"+VOXC.join(",\n")+"};\n"+
 "// голоса персонажей по тембрам (у прохожих их несколько, чтобы толпа звучала по-разному)\n"+
 "const VOXP={\n"+VOXP.join(",\n")+"};\n";
fs.writeFileSync(path.join(__dirname,"tables.js.txt"),js);
console.log("реплик",VOXS.length,"персонажей",Object.keys(pool).map(k=>k+":"+pool[k].n.length+"/"+pool[k].h.length).join(" "));
