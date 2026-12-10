// Проверка заданий дня, монет и магазина скинов
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};
// залогиниться
api.run(`$('lg').value='Тестер';$('pw').value='123';$('bLogin').onclick();`);
ok(api.run(`cur==='Тестер'`),'профиль создан');
const d=api.run('JSON.stringify(dailyLoad())');
ok(JSON.parse(d).items.length===3,'выдано 3 задания дня');
// выполнить первое задание программно
api.run(`(()=>{const dd=dailyLoad();window.__it=dd.items[0];})()`);
api.run(`dailyProgress(window.__it.k, window.__it.need)`);
ok(api.run(`dailyLoad().items[0].ok===1`),'задание закрывается по достижении цели');
const c1=api.run('coins()');
ok(c1>0,'за выполненные задания начислены монеты ('+c1+')');
// магазин: докупить монет и купить скин
api.run(`addCoins(5000)`);
const before=api.run('coins()');
api.run(`window.__b=buySkin(3)`);
ok(api.run('window.__b')===true,'скин покупается за монеты');
ok(api.run('coins()')<before,'монеты списались');
ok(api.run('skinOk(3)')===true,'купленный скин доступен');
api.run('renderSkins()');
ok(api.run(`$('skins').children.length`)===7,'в меню 7 скинов');
api.run(`openPanel('📅 Задания дня',dailyPanel())`);
ok(api.run(`$('pbody').innerHTML.includes('Серия дня')`),'панель заданий рендерится');
api.run(`openPanel('🛒 Магазин скинов',shopPanel())`);
ok(api.run(`$('pbody').innerHTML.includes('Монеты')`),'панель магазина рендерится');
// сброс задания на «следующий день»
api.run(`(()=>{const u=JSON.parse(localStorage.pg_users);u['Тестер'].daily.day='2000-1-1';localStorage.pg_users=JSON.stringify(u)})()`);
api.run(`dailyLoad()`);
ok(api.run(`dailyLoad().day!==('2000-1-1')`),'на новый день задания пересоздаются');
console.log(fails?('FAILURES '+fails):'ПРОГРЕСС (ЗАДАНИЯ + МАГАЗИН): ОК');
process.exit(fails?1:0);
