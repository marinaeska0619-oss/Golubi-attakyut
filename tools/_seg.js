const fs=require("fs");
async function decode(file){
  const {MPEGDecoder}=await import("mpg123-decoder");
  const d=new MPEGDecoder(); await d.ready;
  const r=d.decode(new Uint8Array(fs.readFileSync(file)));
  d.free();
  return {data:r.channelData[0],sr:r.sampleRate};
}
function analyze(ch,sr){
  const w=Math.max(1,Math.floor(sr*0.01)),rms=[];
  for(let i=0;i+w<=ch.length;i+=w){let s=0;for(let k=0;k<w;k++)s+=ch[i+k]*ch[i+k];rms.push(Math.sqrt(s/w));}
  const max=Math.max(...rms)||1, th=max*0.04;
  const v=rms.map(x=>x>th);
  const runs=[];let i=0;
  while(i<v.length){
    while(i<v.length&&!v[i])i++;
    if(i>=v.length)break;
    let j=i,last=i;
    while(j<v.length){
      if(v[j]){last=j;j++;}
      else{let k=j;while(k<v.length&&!v[k])k++;if(k-last-1<8&&k<v.length)j=k;else break;}
    }
    runs.push([i,last+1]);i=j;
  }
  return {runs,w,th,max};
}
// choose n-1 cut gaps out of gaps between runs, maximizing total silence, penalizing short phrases
function plan(runs,w,n){
  const G=Math.max(0,runs.length-1);
  const gapMs=i=>(runs[i+1][0]-runs[i][1])*10;
  const K=n-1;
  const segMs=(i,j)=> (runs[j][1]-runs[i][0])*10; // phrase from run i..j
  const pen=dur=>dur<450?-(450-dur)*15:(dur>9000?-(dur-9000)*0.5:0);
  const NEG=-1e15;
  // f[i][c] : last cut after gap i (i=-1 means start)
  const f=[],par=[];
  for(let c=0;c<=K;c++){f.push(new Array(G).fill(NEG));par.push(new Array(G).fill(null));}
  // c=0 handled separately: no cuts, one phrase of everything
  for(let i=0;i<G;i++){
    // first cut at i: phrase runs 0..i
    const score=Math.min(gapMs(i),800)+pen(segMs(0,i));
    f[0][i]=score;par[0][i]=-1;
  }
  for(let c=1;c<K;c++)for(let j=0;j<G;j++){
    for(let i=0;i<j;i++){
      if(f[c-1][i]===NEG)continue;
      if(gapMs(j)<70)continue;
      const sc=f[c-1][i]+Math.min(gapMs(j),800)+pen(segMs(i+1,j));
      if(sc>f[c][j]){f[c][j]=sc;par[c][j]=i;}
    }
  }
  let best=NEG,bj=-1,bc=K-1;
  if(K===0){return {bounds:[[runs[0][0],runs[runs.length-1][1]]],pts:[]};}
  for(let j=0;j<G;j++){
    if(f[K-1][j]===NEG)continue;
    const sc=f[K-1][j]+pen(segMs(j+1,runs.length-1));
    if(sc>best){best=sc;bj=j;}
  }
  if(bj<0)return null;
  const cuts=[];let c=K-1,i=bj;
  while(i>=0&&c>=0){cuts.push(i);i=par[c][i];c--;}
  cuts.reverse();
  const bounds=[];let st=0;
  for(const g of cuts){bounds.push([runs[st][0],runs[g][1]]);st=g+1;}
  bounds.push([runs[st][0],runs[runs.length-1][1]]);
  return {bounds,pts:cuts.map(g=>({gap:g,ms:gapMs(g)})),score:best};
}
module.exports={decode,analyze,plan};
