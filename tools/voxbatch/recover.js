// Восстанавливает vox_map.json по уже записанным файлам snd/say/*.mp3:
// id берём из плана, текст — из плана, длительность — из самого файла.
const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"../..");process.chdir(ROOT);
const plan=JSON.parse(fs.readFileSync(path.join(__dirname,"vox_plan.json"),"utf8"));
const byFile={};
for(const it of plan) byFile[it.id.replace(/[.]/g,"_")+".mp3"]=it;
(async()=>{
 const {MPEGDecoder}=await import("mpg123-decoder");
 const map={};
 for(const f of fs.readdirSync("snd/say")){
  const it=byFile[f]; if(!it)continue;
  if(fs.existsSync(path.join(__dirname,"vox_map_staff.json"))){
    const st=JSON.parse(fs.readFileSync(path.join(__dirname,"vox_map_staff.json"),"utf8"));
    if(st[it.id]){map[it.id]=st[it.id];continue}
  }
  const d=new MPEGDecoder(); await d.ready;
  const r=d.decode(new Uint8Array(fs.readFileSync("snd/say/"+f)));
  d.free();
  map[it.id]={file:"snd/say/"+f,txt:it.txt,v:it.v,ms:Math.round(r.channelData[0].length/r.sampleRate*1000)};
 }
 fs.writeFileSync(path.join(__dirname,"vox_map.json"),JSON.stringify(map,null,1));
 console.log("восстановлено",Object.keys(map).length);
})();
