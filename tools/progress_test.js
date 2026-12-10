// Задания дня, очки ⭐ и покупка скинов в магазине
const h=require('./harness.js');const api=h.load();
let fails=0;const ok=(c,m)=>{console.log((c?'  ok   ':'  FAIL '),m);if(!c)fails++};
api.run(`$('lg').value='Тестер';$('pw').value='123';$('bLogin').onclick();`);
ok(api.run(`cur==='Тестер'`),'профиль создан');
const d=JSON.parse(api.run('JSON.stringify(dailyLoad())'));
ok(d.items.length===3,'выдано 3 задания дня');
ok(api.run('coins()')===0,'новый профиль: очков 0');
ok(api.run('skinOk(1)')===false,'платный скин пока закрыт');

// задание -> очки
api.run(`(()=>{const it=dailyLoad().items[0];window.__it=it;})()`);
api.run(`dailyProgress(window.__it.k, window.__it.need)`);
ok(api.run('dailyLoad().items[0].ok===1'),'задание закрывается по достижении цели');
ok(api.run('goalsDone()')===1,'закрытое задание засчитано');
const pts=api.run('coins()');
ok(pts>0,'за задание начислены очки ⭐ ('+pts+')');

// покупка за очки
api.run(`addPts(300)`);
const before=api.run('coins()');
ok(api.run('buySkin(1)')===true,'скин «Голубь-гопник» покупается за очки');
ok(api.run('coins()')===before-300,'списано ровно 300 очков');
ok(api.run('skinOk(1)')===true,'купленный скин доступен');
ok(api.run('buySkin(1)')===false,'повторно тот же скин не покупается');

// дорогой скин: не хватает очков
ok(api.run('buySkin(3)')===false,'не хватает очков — покупка блокируется');
api.run(`addPts(5000)`);
ok(api.run('buySkin(3)')===true,'Кибер-голубь покупается, когда очков хватает');

// скины за задания: нужны и очки, и задания
api.run(`(()=>{const u=JSON.parse(localStorage.pg_users);u['Тестер'].goals=0;localStorage.pg_users=JSON.stringify(u)})()`);
const cash=api.run('coins()');
ok(api.run('buySkin(4)')===false,'Пират не покупается без нужного числа заданий');
ok(api.run('coins()')===cash,'очки при отказе не списались');
api.run(`(()=>{const u=JSON.parse(localStorage.pg_users);u['Тестер'].goals=3;localStorage.pg_users=JSON.stringify(u)})()`);
ok(api.run('buySkin(4)')===true,'Пират покупается при 3 заданиях и достатке очков');

// у каждого скина есть цена и, при необходимости, требование заданий
const tbl=JSON.parse(api.run('JSON.stringify(SKINS)'));
ok(tbl.length===11,'всего 11 скинов');
ok(tbl.every((k,i)=>i===0||k[1]>0),'у всех платных скинов есть цена в очках');
ok(tbl.filter(k=>k[2]>0).length>=3,'минимум 3 скина дополнительно требуют задания');
ok(api.run('SKC.length')===tbl.length,'у каждого скина есть своя модель/цвета');

// отрисовка меню и панелей
api.run('renderSkins()');
ok(api.run(`$('skins').children.length`)===11,'в меню 11 кнопок скинов');
const labels=JSON.parse(api.run(`JSON.stringify(Array.from($('skins').children).map(b=>b.textContent))`));
ok(labels.some(t=>t.includes('4000')),'в кнопках закрытых скинов видна цена в очках: '+labels.filter(t=>t.includes('⭐')).length+' с ценой');
api.run(`openPanel('🛒 Магазин скинов',shopPanel())`);
ok(api.run(`$('pbody').innerHTML.includes('Очки')`),'в магазине виден баланс очков');
ok(api.run(`$('pbody').querySelectorAll('button[data-buy]').length>0`),'в магазине есть кнопки покупки/выбора');
api.run(`openPanel('📅 Задания дня',dailyPanel())`);
ok(api.run(`$('pbody').innerHTML.includes('Серия дня')`),'панель заданий рендерится');

// смена дня не сбрасывает очки и покупки
const keptPts=api.run('coins()'),keptOwn=api.run('owned().length');
api.run(`(()=>{const u=JSON.parse(localStorage.pg_users);u['Тестер'].daily.day='2000-1-1';localStorage.pg_users=JSON.stringify(u)})()`);
api.run('dailyLoad()');
ok(api.run('coins()')===keptPts,'очки не сбрасываются со сменой дня');
ok(api.run('owned().length')===keptOwn,'купленные скины сохраняются');

// очки за раунд
api.run(`lobby={h:{name:'Тестер',skin:0}};net.id='h';net.host=true;mode='yard';startGame();`);
let T=Date.now();for(let i=0;i<3;i++){T+=16.7;api.run('loop('+T+')')}
const p0=api.run('coins()');
api.run('saveRec(1200)');
ok(api.run('coins()')>p0,'за раунд начисляются очки ⭐');
console.log(fails?('FAILURES '+fails):'ОЧКИ + СКИНЫ ЗА ЗАДАНИЯ: ОК');
process.exit(fails?1:0);
