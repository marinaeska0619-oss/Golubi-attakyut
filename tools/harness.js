// Headless harness: runs the game script from index.html with REAL three.js r128 core,
// but a stubbed WebGLRenderer and canvas/DOM. Lets us count draw calls / geometry and
// step the game loop without a GPU.
const fs=require('fs'),vm=require('vm'),path=require('path');
const THREE=require('three');
let meshes=0,geoms=0,mats=0,texs=0,renders=0;
const _M=THREE.Mesh,_S=THREE.Sprite,_G=THREE.BufferGeometry,_Mt=THREE.Material,_T=THREE.Texture;
class Mesh_t extends _M{constructor(g,m){super(g,m);meshes++}}
class Sprite_t extends _S{constructor(m){super(m);meshes++}}
class Geo_t extends _G{constructor(...a){super(...a);geoms++}}
class Mat_t extends _Mt{constructor(...a){super(...a);mats++}}
class Tex_t extends _T{constructor(...a){super(...a);texs++}}
THREE.Mesh=Mesh_t;THREE.Sprite=Sprite_t;THREE.BufferGeometry=Geo_t;THREE.Material=Mat_t;
const repl=(name)=>{const O=THREE[name];const C=class extends O{constructor(...a){super(...a);if(name.endsWith('Geometry'))geoms++;else if(name.endsWith('Material'))mats++;else if(name==='CanvasTexture')texs++}};C.prototype.isBufferGeometry=O.prototype.isBufferGeometry;C.prototype.isMaterial=O.prototype.isMaterial;THREE[name]=C};
['BoxGeometry','SphereGeometry','CylinderGeometry','ConeGeometry','TorusGeometry','IcosahedronGeometry','CircleGeometry','RingGeometry','PlaneGeometry','CanvasTexture',
 'MeshLambertMaterial','MeshBasicMaterial','SpriteMaterial'].forEach(repl);
THREE.WebGLRenderer=class{constructor(){this.domElement=document.createElement('canvas');this.shadowMap={enabled:false};this.info={render:{calls:0,triangles:0}}}setSize(){}setPixelRatio(){}render(){renders++}dispose(){}};
// DOM
function ctxStub(){const c={measureText:()=>({width:10}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),
 globalAlpha:1,textAlign:'',textBaseline:'',letterSpacing:'',filter:''};
 for(const k of ['fillRect','strokeRect','beginPath','arc','fill','stroke','moveTo','lineTo','closePath','save','restore','translate','rotate','fillText','strokeText','clearRect','roundRect','rect','setTransform','scale','drawImage','putImageData','createPattern'])c[k]=()=>{};
 for(const k of ['fillStyle','strokeStyle','font','lineWidth','shadowColor','shadowBlur'])Object.defineProperty(c,k,{set(){},get(){return ''}});
 return c}
function el(id){const e={id,style:{},dataset:{},children:[],textContent:'',value:'',readOnly:false,disabled:false,firstChild:{style:{}},
 classList:{_s:new Set(),add(c){this._s.add(c)},remove(c){this._s.delete(c)},toggle(c,v){v?this._s.add(c):this._s.delete(c)},contains(c){return this._s.has(c)}},
 addEventListener(){},removeEventListener(){},appendChild(c){e.children.push(c);return c},append(){for(const c of arguments)e.children.push(c)},
 prepend(){},setPointerCapture(){},getBoundingClientRect(){return{left:0,top:0,width:100,height:100}},
 getContext(){return ctxStub()},width:0,height:0,clientWidth:100,clientHeight:100,onclick:null,onchange:null,click(){},remove(){}};
 // innerHTML: чистка детей + разбор кнопок с data-атрибутами (для тестов панелей)
 let _html='';
 Object.defineProperty(e,'innerHTML',{get(){return _html},set(v){_html=String(v);e.children.length=0;
   const re=/<button([^>]*)>/g;let m;while((m=re.exec(_html))){const b=el('btn');b.tagName='BUTTON';
    const attrs=m[1];const g=n=>{const r=new RegExp(n+'="([^"]*)"').exec(attrs);return r?r[1]:undefined};
    b.dataset.buy=g('data-buy');b.dataset.mode=g('data-mode');b.textContent=(g('data-label')||'');e.children.push(b)}}});
 e.querySelectorAll=sel=>{const m=/\[data-([a-z]+)\]/.exec(sel||'');if(m)return e.children.filter(c=>c.dataset&&c.dataset[m[1]]!==undefined);
   return e.children.filter(c=>!sel||sel==='button'?c.tagName==='BUTTON'||true:true)};
 e.querySelector=sel=>e.querySelectorAll(sel)[0]||null;
 return e}
const els={};
const BODY=el('body');BODY.prepend=()=>{};
global.document={getElementById:id=>els[id]||(els[id]=el(id)),querySelectorAll:()=>[],createElement:t=>el('new-'+t),
 get body(){return BODY},get documentElement(){return el('html')},addEventListener(){},hidden:false};
global.window=global;if(process.env.TOUCH)global.ontouchstart=()=>{};global.innerWidth=1280;global.innerHeight=720;global.devicePixelRatio=1;
global.visualViewport={width:1280,height:720,addEventListener(){}};
global.navigator={maxTouchPoints:process.env.TOUCH?5:0,userAgent:'node',vibrate(){},getVoices(){return[]}};
// localStorage с поддержкой и методов, и прямого доступа к свойствам (как в браузере)
global.localStorage=(()=>{const d={};const api={
 getItem:k=>{const v=d[k];return v===undefined?null:String(v)},
 setItem:(k,v)=>{d[k]=String(v)},removeItem:k=>{delete d[k]},clear:()=>{for(const k in d)delete d[k]}};
 return new Proxy(api,{get(t,k){if(k in t)return t[k];return d[k]},set(t,k,v){d[k]=String(v);return true},
  has(t,k){return k in d||k in t},deleteProperty(t,k){delete d[k];return true},
  ownKeys(){return Object.keys(d)},getOwnPropertyDescriptor(t,k){if(k in d)return{value:d[k],enumerable:true,configurable:true}}})})();
global.requestAnimationFrame=()=>0;global.cancelAnimationFrame=()=>{};
global.performance={now:()=>Date.now()};
global.addEventListener=()=>{};global.removeEventListener=()=>{};
global.AudioContext=class{constructor(){this.currentTime=0;this.sampleRate=44100;this.destination={}}createOscillator(){return{type:'',frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},start(){},stop(){}}}createGain(){return{gain:{setValueAtTime(){},exponentialRampToValueAtTime(){},value:1},connect(){}}}createBuffer(a,n){return{getChannelData:()=>new Float32Array(n)}}createBufferSource(){return{buffer:null,connect(){},start(){}}}};
global.speechSynthesis={getVoices:()=>[],speak(){},cancel(){},resume(){},pending:false};
global.SpeechSynthesisUtterance=class{};global.Peer=class{constructor(){this.destroyed=false}on(){}connect(){return{on(){},open:false}}destroy(){}};
global.screen={orientation:{lock(){return Promise.resolve()}}};
global.location={pathname:'/',href:'/',search:''};
global.btoa=s=>Buffer.from(s,'binary').toString('base64');
global.atob=s=>Buffer.from(s,'base64').toString('binary');
global.unescape=global.unescape||(s=>s);
global.THREE=THREE;
const _st=global.setTimeout;global.setTimeout=(f,ms,...a)=>{if(process.env.REAL_TIMERS)return _st(f,ms,...a);return 0};global.clearTimeout=()=>{};
module.exports={THREE,els,
 stats(){return{meshes,geoms,mats,texs,renders}},
 reset(){meshes=geoms=mats=texs=0},
 load(fresh){if(fresh){ // чистая копия игры в новом контексте (для прогонов нескольких раундов подряд)
   const get=id=>els[id]||(els[id]=el(id));
   const doc={getElementById:get,createElement:t=>el(t),body:BODY,addEventListener(){},removeEventListener(){},documentElement:el('html'),head:el('head'),querySelectorAll:()=>[],querySelector:()=>null};
   const win={document:doc,navigator:global.navigator,localStorage:global.localStorage,location:global.location,screen:global.screen,
    performance:global.performance,requestAnimationFrame:global.requestAnimationFrame,cancelAnimationFrame:global.cancelAnimationFrame,
    setTimeout:global.setTimeout,clearTimeout:global.clearTimeout,setInterval:()=>0,clearInterval:()=>{},
    addEventListener(){},removeEventListener(){},THREE,Peer:global.Peer,AudioContext:global.AudioContext,speechSynthesis:global.speechSynthesis,
    SpeechSynthesisUtterance:global.SpeechSynthesisUtterance,btoa:global.btoa,atob:global.atob,console,Math,JSON,Date,Promise,Object,Array,String,Number,Boolean,Error,RegExp,Set,Map,Uint8Array,Float32Array,parseInt,parseFloat,isNaN,encodeURIComponent,decodeURIComponent,escape:global.escape,unescape:global.unescape,innerWidth:1280,innerHeight:720,devicePixelRatio:1,Audio:class{constructor(){this.volume=1}play(){}pause(){}load(){}},Image:class{},URLSearchParams,TextEncoder,TextDecoder};
   win.window=win;win.self=win;win.globalThis=win;win.top=win;win.parent=win;
   const CX=vm.createContext(win);const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
   vm.runInContext(src,CX,{filename:'game.js'});
   return{run:(code)=>vm.runInContext(code,CX)}}const gf=path.join(__dirname,'..','game.js');
  const src=process.env.GAME_FILE?fs.readFileSync(process.env.GAME_FILE,'utf8'):
    (fs.existsSync(gf)?fs.readFileSync(gf,'utf8'):fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'));
  const m=src.match(/<script>\n([\s\S]*)\n<\/script>/);const js=m?m[1]:src;
  vm.runInThisContext(js,{filename:m?'game.js':'game.js'});
  return{run:(code)=>vm.runInThisContext(code,{filename:'probe.js'})}}};
