// Tema (claro/oscuro) e idioma (es/en): se aplican antes de pintar y se recuerdan.
(function () {
  var root = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var theme = get("theme");
  if (!theme) theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  root.dataset.theme = theme;

  var param = new URLSearchParams(location.search).get("lang");
  var lang = param === "es" || param === "en" ? param : get("lang");
  if (!lang) lang = (navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  root.dataset.lang = lang;
  root.lang = lang;

  function applyLang() {
    var l = root.dataset.lang;
    root.lang = l;
    var t = root.getAttribute("data-title-" + l);
    if (t) document.title = t;
    document.querySelectorAll("[data-aria-es]").forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute("data-aria-" + l));
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang();
    var tb = document.getElementById("theme-btn");
    if (tb) tb.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next; set("theme", next);
    });
    var lb = document.getElementById("lang-btn");
    if (lb) lb.addEventListener("click", function () {
      var next = root.dataset.lang === "es" ? "en" : "es";
      root.dataset.lang = next; set("lang", next); applyLang();
    });

    // Filtros de proyectos
    var buttons = document.querySelectorAll(".filters button");
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var tag = b.dataset.tag;
        document.querySelectorAll(".proj").forEach(function (p) {
          p.hidden = tag !== "all" && p.dataset.tags.split(" ").indexOf(tag) < 0;
        });
      });
    });

    var pb = document.getElementById("print-btn");
    if (pb) pb.addEventListener("click", function () { window.print(); });
  });
})();
