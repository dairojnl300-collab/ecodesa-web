/* Portafolio interactivo 3D: pestañas. Reproduce solo el clip visible y en pantalla y, al terminar, pasa a la siguiente; el comparador antes/después se mueve solo y se puede arrastrar. Respeta reducir movimiento. */
(function () {
  var root = document.getElementById("caso-ad"); if (!root) return;
  var panels = [].slice.call(root.querySelectorAll(".adc-v"));
  var tabs = [].slice.call(root.querySelectorAll(".adc-tabs button"));
  var cap = document.getElementById("adcCap");
  var caps = [
    "La portada entra con movimiento y cada página se voltea en 3D, como un catálogo impreso, pero en el celular.",
    "Un corte animado de la tubería muestra, capa por capa, cómo se compone el aislamiento: chaqueta metálica, barrera de vapor, aislante y tubería.",
    "El comparador se mueve solo y además el cliente puede arrastrarlo para ver el aislamiento deteriorado frente al trabajo terminado.",
    "Cada etapa del trabajo se cuenta con imagen y movimiento, para que el cliente entienda el proceso en segundos."
  ];
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cur = 0, visible = false;

  /* Comparador antes/después */
  var ba = root.querySelector(".adc-ba-box"), range = ba && ba.querySelector("input");
  var userUntil = 0, raf = 0, t0 = 0, shown = 0, last = 0;
  function setP(v) { ba.style.setProperty("--p", v + "%"); range.value = v; }
  function tick(now) {
    raf = 0;
    if (!(visible && !document.hidden && panels[cur] && panels[cur].classList.contains("adc-ba") && !reduce)) return;
    /* tras 9 s a la vista, y sin que el usuario lo esté tocando, pasa a la siguiente pestaña */
    shown += last ? Math.min(now - last, 100) : 0; last = now;
    if (shown > 9000 && now > userUntil) { show((cur + 1) % panels.length); return; }
    if (now > userUntil) { if (!t0) t0 = now; setP((50 + 42 * Math.sin((now - t0) / 1000 * 1.25)).toFixed(1)); } else t0 = 0;
    raf = requestAnimationFrame(tick);
  }
  function autoplay() { last = 0; if (ba && !raf) raf = requestAnimationFrame(tick); }
  if (ba) {
    var hold = function () { userUntil = performance.now() + 3500; t0 = 0; };
    range.addEventListener("input", function () { ba.style.setProperty("--p", range.value + "%"); hold(); });
    ["pointerdown", "pointermove", "keydown", "touchstart"].forEach(function (e) { ba.addEventListener(e, function () { if (e !== "pointermove" || (arguments[0].buttons)) hold(); }, { passive: true }); });
  }

  function play() {
    panels.forEach(function (v, i) {
      if (v.tagName !== "VIDEO") return;
      if (i === cur && visible && !reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
    autoplay();
  }
  function show(k) {
    cur = k;
    panels.forEach(function (v, i) { v.hidden = i !== k; if (i === k && v.tagName === "VIDEO") v.currentTime = 0; });
    tabs.forEach(function (t, i) { t.setAttribute("aria-selected", i === k ? "true" : "false"); });
    cap.textContent = caps[k]; t0 = 0; shown = 0; play();
  }
  panels.forEach(function (v, i) { if (v.tagName === "VIDEO") v.addEventListener("ended", function () { if (i === cur) show((cur + 1) % panels.length); }); });
  tabs.forEach(function (t, i) { t.addEventListener("click", function () { show(i); }); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && panels[cur].tagName === "VIDEO") panels[cur].preload = "auto"; play(); }, { threshold: .35 }).observe(root.querySelector(".adc-phone"));
  } else { visible = true; play(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) panels.forEach(function (v) { if (v.tagName === "VIDEO") v.pause(); }); else play(); });
})();
