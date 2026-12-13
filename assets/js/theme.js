/* Modo claro / oscuro. Se carga en <head> (sin "defer") para aplicar el tema antes de pintar:
   así no hay destello blanco al entrar en modo oscuro. Claro por defecto; se recuerda la elección. */
(function () {
  var KEY = "ivanz-theme", root = document.documentElement, t = null;
  try { t = localStorage.getItem(KEY); } catch (e) {}
  if (t !== "dark" && t !== "light") t = "light";
  root.setAttribute("data-theme", t);

  function paint(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#071e20" : "#f3f6f5");
    var b = document.getElementById("theme-toggle");
    if (b) {
      b.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      b.setAttribute("aria-label", theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      b.title = theme === "dark" ? "Modo claro" : "Modo oscuro";
    }
  }
  /* Red de seguridad: si a los 3 s el contenido sigue oculto (el script de animaciones
     no llegó a ejecutarse), se muestra todo sin animación. */
  setTimeout(function () {
    var els = document.querySelectorAll(".fade-up:not(.in)"), vh = innerHeight, stuck = false;
    for (var i = 0; i < els.length; i++) { var r = els[i].getBoundingClientRect(); if (r.top < vh * .8 && r.bottom > 0) { stuck = true; break; } }
    if (stuck) root.classList.add("sin-animar");
  }, 3000);

  document.addEventListener("DOMContentLoaded", function () {
    paint(root.getAttribute("data-theme"));
    var b = document.getElementById("theme-toggle");
    if (!b) return;
    b.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.classList.add("theme-switching");
      paint(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      setTimeout(function () { root.classList.remove("theme-switching"); }, 350);
    });
  });
})();
