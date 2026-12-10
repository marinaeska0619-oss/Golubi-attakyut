// Проверка логики второго способа связи (прямой P2P по коду) без браузера:
// подменяем RTCPeerConnection «синхронными» thenable-объектами и проверяем,
// что код-приглашение/ответ корректно пакуются и применяются.
process.env.REAL_TIMERS='1'; // нужны настоящие таймеры: алгоритм сбора ICE
const _st=global.setTimeout;
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};
const fake=`(function(){
 const mkCh=()=>({readyState:'connecting',send(){},close(){},onopen:null,onmessage:null,onclose:null,onerror:null});
 window.__calls=[];
 class PC{
  constructor(){this.iceGatheringState='complete';this.channels=[];this.localDescription=null;this.remoteDescription=null;window.__pcs.push(this)}
  addEventListener(){}removeEventListener(){}
  createDataChannel(){const c=mkCh();this.channels.push(c);return c}
  async createOffer(){return {type:'offer',sdp:'SDP-OFFER'}}
  async createAnswer(){return {type:'answer',sdp:'SDP-ANSWER'}}
  async setLocalDescription(d){this.localDescription=d;window.__calls.push(['setLocal',d.type])}
  async setRemoteDescription(d){this.remoteDescription=d;window.__calls.push(['setRemote',d&&d.type])}
  close(){}}
 window.__pcs=[];globalThis.RTCPeerConnection=PC;})()`;
api.run(fake);
api.run(`$('nmethod').value='manual'`);
(async()=>{
const wait=ms=>new Promise(r=>_st(r,ms));
api.run(`manMakeOffer()`);
await wait(20);
const offer=api.run(`$('offer').value`);
ok(!!offer,'хост сгенерировал код-приглашение');
ok(api.run(`(manUnpack($('offer').value)||{}).t==='offer'`),'код-приглашение читается как offer');
ok(api.run(`MANCUR.pc.iceGatheringState==='complete'`),'ICE дождались до полного сбора');
// друг принимает
api.run(`$('code').value=${JSON.stringify(offer)}`);
api.run(`MANCUR=null;manAcceptOffer()`);
await wait(20);
const answer=api.run(`$('answerOut').value`);
ok(!!answer,'друг сгенерировал код-ответ');
ok(api.run(`(manUnpack($('answerOut').value)||{}).t==='answer'`),'код-ответ читается как answer');
// хост применяет ответ
api.run(`window.__hostPc=MANL.filter(s=>s.isHost)[0].pc;$('answerIn').value=${JSON.stringify(answer)};manApplyAnswer()`);
await wait(20);
ok(api.run(`(window.__hostPc.remoteDescription||{}).sdp==='SDP-ANSWER'`),'хост применил SDP-ответ');
ok(api.run(`window.__calls.some(c=>c[0]==='setRemote'&&c[1]==='answer')`),'setRemoteDescription вызван с answer');
// интерфейс совместим с PeerJS-соединением
ok(api.run(`MANL.every(s=>'open' in s&&typeof s.send==='function'&&typeof s.close==='function')`),'слоты совместимы по интерфейсу с PeerJS');
api.run(`manMakeOffer()`);await wait(20);
api.run(`manMakeOffer()`);await wait(20);
ok(api.run(`MANL.filter(s=>s.isHost).length`)===3,'хост выдаёт до 3 приглашений (4 игрока всего)');
api.run(`manMakeOffer()`);await wait(20);
ok(api.run(`MANL.filter(s=>s.isHost).length`)===3,'четвёртое приглашение блокируется лимитом');
// «Присоединиться» в ручном режиме принимает приглашение
api.run(`manWire()`);
ok(api.run(`$('code').placeholder.indexOf('приглашение')>=0`),'поле кода переключилось в режим приглашения');
console.log(fails?('FAILURES '+fails):'РУЧНОЙ (БЕЗ СЕРВЕРА) СПОСОБ СВЯЗИ: ЛОГИКА ОК');
_st(()=>process.exit(fails?1:0),120);

})();
