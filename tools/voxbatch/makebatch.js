// Быстрая пачка новых фраз: node tools/voxbatch/makebatch.js x00 kid "фраза1" "фраза2" ...
// id строится как PHX2.<пул>.ex<N>, чтобы нарезка и таблицы подхватили его автоматически.
const fs=require("fs"),path=require("path");
const [dir,pool0,...txts]=process.argv.slice(2);
const pool=pool0;
if(!dir||!pool||!txts.length){console.log('usage: node makebatch.js tmpvox/x00 s "фраза" ...');process.exit(1)}
const POOL2KEY={s:"s",sh:"sh",f:"f",fh:"fh",m:"m",mh:"mh",g:"g",gh:"gh",c:"c",ch:"ch",d:"d",dh:"dh",z:"z",zh:"zh",o:"o",oh:"oh"};
const file=path.join(__dirname,"vox_batches_extra.json");
const all=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,"utf8")):[];
// по одной фразе на пачку — так нарезка не путает границы
const out=[];
txts.forEach((t,i)=>{
  const {execSync}=require("child_process");
  all.push({i:all.length,dir:dir+"_"+(i+1),v:POOL2KEY[pool]||pool,pool,items:[{id:"PHX2."+pool+".ex"+i,txt:t,v:POOL2KEY[pool]||pool}]});
  out.push(dir+"_"+(i+1)+" → "+t);
});
fs.writeFileSync(file,JSON.stringify(all,null,1));
console.log("пачки:",out.join(" | "));
