// Собирает таблицы для game.js из нарезанных клипов:
//   VOXS  — id реплики -> [файл, длительность мс, текст]
//   VOXC  — персонаж -> {n:[обычные],h:[попал помётом]}
// Текст в пузыре берётся из той же реплики, что и звук, чтобы они всегда совпадали.
const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"../..");
const files=new Set(fs.readdirSync(path.join(ROOT,"snd/say")));
const text={};
for(const f of ["vox_map_staff.json","vox_map.json"]){
  const p=path.join(__dirname,f); if(!fs.existsSync(p))continue;
  const m=JSON.parse(fs.readFileSync(p,"utf8"));
  for(const id in m) if(files.has(path.basename(m[id].file))) text[id]=m[id];
}
const CHAR={g:"g",gh:"g",m:"m",mh:"m",s:"s",sh:"s",f:"f",fh:"f",d:"d",dh:"d",z:"z",zh:"z",o:"o",oh:"o",c:"c",ch:"c"};
const pool={};
for(const id of Object.keys(text)){
  const m=id.match(/^PHX?\d?\.([a-z]+)\./); if(!m)continue;
  const key=m[1], ch=CHAR[key]; if(!ch)continue;
  const hit=key.endsWith("h");
  const p=pool[ch]=pool[ch]||{n:[],h:[]};
  (hit?p.h:p.n).push(id);
}
const VOXS=[];
for(const id of Object.keys(text).sort()){
  const e=text[id];
  VOXS.push("'"+id+"':['"+e.file+"',"+e.ms+",'"+e.txt.replace(/'/g,"\\'")+"']");
}
const VOXC=[];
for(const ch of Object.keys(pool).sort()){
  const p=pool[ch];
  VOXC.push("'"+ch+"':{n:["+p.n.map(i=>"'"+i+"'").join(",")+"],h:["+p.h.map(i=>"'"+i+"'").join(",")+"]}");
}
const js="// записи реплик NPC: id -> [файл, мс, текст] (пузырь и голос берутся из одной реплики)\n"+
 "const VOXS={\n"+VOXS.join(",\n")+"};\n"+
 "// кто что говорит: персонаж -> обычные и «попал помётом» реплики\n"+
 "const VOXC={\n"+VOXC.join(",\n")+"};\n";
fs.writeFileSync(path.join(__dirname,"tables.js.txt"),js);
console.log("реплик",VOXS.length,"персонажей",Object.keys(pool).map(k=>k+":"+pool[k].n.length+"/"+pool[k].h.length).join(" "));
