/* filtax.ru — барьеры от копирования демо-макетов.
   ВНИМАНИЕ: это деттерент, а не настоящая защита. Клиентский HTML всегда доступен
   тому, кто знает про view-source, отключение JS, кэш браузера и т.п. */
(function () {
  "use strict";

  // 1) Запрет контекстного меню (правый клик)
  document.addEventListener("contextmenu", function (e) { e.preventDefault(); }, { capture: true });

  // 2) Запрет выделения и копирования текста
  document.addEventListener("selectstart", function (e) { e.preventDefault(); }, { capture: true });
  document.addEventListener("copy", function (e) { e.preventDefault(); }, { capture: true });
  document.addEventListener("cut", function (e) { e.preventDefault(); }, { capture: true });

  // 3) Запрет перетаскивания / сохранения картинок
  document.addEventListener("dragstart", function (e) {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  }, { capture: true });

  // 4) Блок горячих клавиш: F12, Ctrl+U, Ctrl+S, Ctrl+Shift+I/J/C, Ctrl+C
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var block =
      e.key === "F12" ||
      ((e.ctrlKey || e.metaKey) && ["u", "s", "c", "p"].indexOf(k) !== -1) ||
      ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c"].indexOf(k) !== -1);
    if (block) { e.preventDefault(); e.stopPropagation(); return false; }
  }, { capture: true });

  // 5) CSS: снять выделение и подсветку картинок
  var css = document.createElement("style");
  css.textContent =
    "*{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;" +
    "-webkit-touch-callout:none}" +
    "img{-webkit-user-drag:none;user-drag:none;pointer-events:none}" +
    "input,textarea{-webkit-user-select:text;user-select:text}" +
    ".fx-wm{position:fixed;inset:0;z-index:2147483000;pointer-events:none;opacity:.05;" +
    "background-repeat:repeat;background-position:center;" +
    "background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='340' height='180'%3E%3Ctext x='0' y='100' transform='rotate(-24 0 100)' font-family='Arial' font-size='26' font-weight='700' fill='%23000'%3E© filtax.ru%3C/text%3E%3C/svg%3E\")}";
  document.head.appendChild(css);

  // 6) Водяной знак поверх страницы
  window.addEventListener("DOMContentLoaded", function () {
    var wm = document.createElement("div");
    wm.className = "fx-wm";
    wm.setAttribute("aria-hidden", "true");
    document.body.appendChild(wm);
  });
})();
