// Дополнительные голоса обычных прохожих: те же 28 записанных реплик, но другими тембрами.
// Пулы: m (базовый голос, уже записан), m2 (мужской), m3 (женский).
const fs=require("fs"),path=require("path");process.chdir(__dirname+"/../..");
const map=JSON.parse(fs.readFileSync(path.join(__dirname,"vox_map.json"),"utf8"));
const texts=[];
for(const id in map){if(/^PHX?\.mh?\./.test(id)&&!texts.includes(map[id].txt))texts.push(map[id].txt)}
const VOICES=[{v:"m2",voice:"voice-07",tag:"B"},{v:"m3",voice:"voice-08",tag:"C"}];
const batches=[];
let n=0;
for(const V of VOICES){
  const per=7;                       // 7 фраз на пачку: длинные пачки нарезка путает
  for(let b=0;b<Math.ceil(texts.length/per);b++){
    const items=texts.slice(b*per,(b+1)*per).map((t,i)=>({id:"VOX."+V.v+"."+b+"_"+i,txt:t,v:V.v}));
    if(!items.length)continue;
    batches.push({i:n,dir:"tmpvox/p"+String(n).padStart(2,"0"),v:V.tag,voice:V.voice,pool:V.v,items});
    n++;
  }
}
fs.writeFileSync(path.join(__dirname,"vox_batches_people.json"),JSON.stringify(batches,null,1));
console.log("фраз",texts.length,"пачек",batches.length);
for(const b of batches)console.log(b.dir,b.voice,b.items.length,"|",b.items.map(o=>o.txt).join(" … "));
