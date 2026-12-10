# Инструменты разработки

Не нужны для самой игры — это локальные проверки (без GPU).

- `harness.js` — запускает `game.js` в Node с настоящим three.js r128 и заглушками DOM/WebGL.
- `smoke.js` — прогон всех режимов (улица, линейка, дуэль, прятки, охота) + действия
  (бомба, захват, сеть, авария). Запуск: `node tools/smoke.js`. Должно быть `ALL SMOKE TESTS PASSED`.
- `perf.js` — draw calls / треугольники / стоимость кадра. `node tools/perf.js yard`
- `render.js` — софтверный растеризатор: рисует кадр в PNG без видеокарты.
  `CAM="60,22,40" node tools/render.js shot.png yard`
- `split.js` — (пере)собирает `game.js` из инлайнового `<script>` в `index.html`
  и подключает его внешним файлом (`defer`), чтобы браузер не блокировался.

Для `harness.js` нужны пакеты: `npm i --no-save three@0.128.0`.
