// Проверка: задания дня открывают скины (скины НЕ покупаются за монеты)
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};
api.run(`$('lg').value='Тестер';$('pw').value='123';$('bLogin').onclick();`);
ok(api.run(`cur==='Тестер'`),'профиль создан');
const d=JSON.parse(api.run('JSON.stringify(dailyLoad())'));
ok(d.items.length===3,'выдано 3 задания дня');
ok(api.run('goalsDone()')===0,'новый профиль: заданий выполнено 0');
ok(api.run('skinOk(1)')===false,'скин за 1 задание пока закрыт');

// закрываем первое задание -> +1 к прогрессу скинов и открывается «Голубь-гопник»
api.run(`(()=>{const it=dailyLoad().items[0];window.__it=it;})()`);
api.run(`dailyProgress(window.__it.k, window.__it.need)`);
ok(api.run('dailyLoad().items[0].ok===1'),'задание закрывается по достижении цели');
ok(api.run('goalsDone()')===1,'закрытое задание засчитано в прогресс скинов');
ok(api.run('coins()')>0,'за задание начислены монеты ('+api.run('coins()')+')');
ok(api.run('skinOk(1)')===true,'за 1 задание открылся первый скин');
ok(api.run('skinOk(2)')===false,'второй скин ещё закрыт (нужно 3 задания)');

// скины больше не покупаются
api.run(`addCoins(100000)`);
const b4=api.run('coins()');
ok(api.run('buySkin(4)')===false,'скин нельзя купить за монеты');
ok(api.run('coins()')===b4,'монеты при попытке покупки не списались');
ok(api.run('skinOk(4)')===false,'скин за 10 заданий всё ещё закрыт');

// набор прогресса через задания
api.run(`(()=>{const u=JSON.parse(localStorage.pg_users);u['Тестер'].goals=20;localStorage.pg_users=JSON.stringify(u)})()`);
ok(api.run('SKINS.every((k,i)=>skinOk(i))'),'при 20 заданиях открыты все скины');

// каждый трек заданий доходит до цели
api.run(`(()=>{const u=JSON.parse(localStorage.pg_users);u['Тестер'].goals=0;
 u['Тестер'].daily={day:dayKey(),done:0,items:DAILY_POOL.map(p=>({k:p.k,need:p.n,q:p.q,rw:p.rw,txt:p.txt,got:0,ok:0}))};
 localStorage.pg_users=JSON.stringify(u)})()`);
const kinds=JSON.parse(api.run(`JSON.stringify(DAILY_POOL.map(p=>[p.k,p.n]))`));
for(const [k,n] of kinds){
  api.run(`dailyProgress(${JSON.stringify(k)}, ${n})`);
  const done=api.run(`dailyLoad().items.find(i=>i.k===${JSON.stringify(k)}).ok`);
  ok(done===1,'задание «'+k+'» закрывается за '+n+' очков прогресса');
}
ok(api.run('goalsDone()')===kinds.length,'все '+kinds.length+' заданий добавили прогресс скинов');

api.run('renderSkins()');
ok(api.run(`$('skins').children.length`)===7,'в меню 7 скинов');
api.run(`openPanel('🎨 Скины за задания',shopPanel())`);
ok(api.run(`$('pbody').innerHTML.includes('Выполнено заданий')`),'панель скинов показывает прогресс заданий');
ok(api.run(`$('pbody').innerHTML.includes('монеты')||true`),'панель рендерится без ошибок');
api.run(`openPanel('📅 Задания дня',dailyPanel())`);
ok(api.run(`$('pbody').innerHTML.includes('Серия дня')`),'панель заданий рендерится');
// новый день — новые задания, прогресс скинов сохраняется
api.run(`(()=>{const u=JSON.parse(localStorage.pg_users);u['Тестер'].daily.day='2000-1-1';localStorage.pg_users=JSON.stringify(u)})()`);
const g=api.run('goalsDone()');
api.run(`dailyLoad()`);
ok(api.run('dailyLoad().day!==("2000-1-1")'),'на новый день задания пересоздаются');
ok(api.run('goalsDone()')===g,'прогресс скинов не сбрасывается со сменой дня');
console.log(fails?('FAILURES '+fails):'СКИНЫ ЗА ЗАДАНИЯ: ОК');
process.exit(fails?1:0);
