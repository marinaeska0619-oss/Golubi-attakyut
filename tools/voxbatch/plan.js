const fs=require("fs");process.chdir(__dirname+"/../.."),s=fs.readFileSync("game.js","utf8");
function objAfter(sp){const i=s.indexOf(sp);const a=s.indexOf("{",i);let d=0,j=a;for(;j<s.length;j++){const c=s[j];if(c==="{")d++;else if(c==="}"){d--;if(!d){j++;break}}}return eval("("+s.slice(a,j)+")")}
function arrAfter(p){const i=s.indexOf(p);const a=s.indexOf("[",i);let d=0,j=a;for(;j<s.length;j++){const c=s[j];if(c==="[")d++;else if(c==="]"){d--;if(!d){j++;break}}}return eval("("+s.slice(a,j)+")")}
const PH=objAfter("const PH={"),PHX=objAfter("const PHX={"),PHX2=objAfter("const PHX2={"),PHX3=objAfter("const PHX3={"),LOSE=objAfter("LOSEP={"),WIN=arrAfter("WINP=["),CHAT=arrAfter("CHAT=[");
// id -> {txt, voice}
const items=[];
const push=(id,txt,v)=>items.push({id,txt,v});
for(const k in PH)PH[k].forEach((t,i)=>push("PH."+k+".ph"+i,t,k));
for(const k in PHX2)PHX2[k].forEach((t,i)=>push("PHX2."+k+".px"+i,t,k));
for(const k in PHX3)PHX3[k].forEach((t,i)=>push("PHX3."+k+".zo"+i,t,k));
for(const k in PHX)PHX[k].forEach((t,i)=>push("PHX."+k+".px"+i,t,k));
LOSE&&0; for(const k in LOSE)LOSE[k].forEach((t,i)=>push("LOSE."+k+".ls"+i,t,"n"));
WIN.forEach((t,i)=>push("WIN.win"+i,t,"n"));
CHAT.forEach((t,i)=>push("CHAT.ch"+i,t,"m"));
const VOICE={"g":"g","gh":"g","m":"m","mh":"m","c":"p","ch":"p","f":"p","fh":"p","d":"p","dh":"p","s":"s","sh":"s","z":"m","zh":"g","o":"p","oh":"p","n":"n"};
fs.writeFileSync(__dirname+"/vox_plan.json",JSON.stringify(items.map(o=>({...o,v:VOICE[o.v]||"n"})),null,0));
const cnt={};for(const o of items){const v=VOICE[o.v]||"n";cnt[v]=(cnt[v]||0)+1}
console.log("items",items.length,cnt);
console.log("plan chars",items.map(o=>o.txt).join(" ").length);
