/* Caso A&D: pestañas de animaciones. Solo reproduce el clip visible y en pantalla; respeta reducir movimiento. */
(function () {
  var root = document.getElementById("caso-ad"); if (!root) return;
  var vids = [].slice.call(root.querySelectorAll(".adc-v"));
  var tabs = [].slice.call(root.querySelectorAll(".adc-tabs button"));
  var cap = document.getElementById("adcCap");
  var caps = [
    "La portada entra con movimiento y cada página se voltea en 3D, como un catálogo impreso, pero en el celular.",
    "Un corte animado de la tubería muestra, capa por capa, cómo se compone el aislamiento: chaqueta metálica, barrera de vapor, aislante y tubería.",
    "Un deslizador interactivo compara el aislamiento deteriorado con el trabajo terminado, sin necesidad de explicar nada.",
    "Cada etapa del trabajo se cuenta con imagen y movimiento, para que el cliente entienda el proceso en segundos."
  ];
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cur = 0, visible = false;
  function play() {
    vids.forEach(function (v, i) {
      if (i === cur && visible && !reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }
  function show(k) {
    cur = k;
    vids.forEach(function (v, i) { v.hidden = i !== k; if (i === k) v.currentTime = 0; });
    tabs.forEach(function (t, i) { t.setAttribute("aria-selected", i === k ? "true" : "false"); });
    cap.textContent = caps[k]; play();
  }
  tabs.forEach(function (t, i) { t.addEventListener("click", function () { show(i); }); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) vids[cur].preload = "auto"; play(); }, { threshold: .35 }).observe(root.querySelector(".adc-phone"));
  } else { visible = true; play(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) vids.forEach(function (v) { v.pause(); }); else play(); });
})();
