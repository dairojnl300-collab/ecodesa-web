/* Caso A&D: el video se carga y reproduce solo al entrar en pantalla (sin sonido), se detiene al salir y permite pausar o activar el sonido. Respeta reducir movimiento. */
(function () {
  var v = document.getElementById("adcVid"), play = document.getElementById("adcPlay"), snd = document.getElementById("adcSnd");
  if (!v || !play || !snd) return;
  var stopped = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches), visible = false;

  function sync() {
    if (visible && !stopped && !document.hidden) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    else v.pause();
  }
  function ui() {
    play.classList.toggle("on", !v.paused);
    play.setAttribute("aria-label", v.paused ? "Reproducir video" : "Pausar video");
  }
  function sound(on) {
    v.muted = !on; snd.classList.toggle("on", on); snd.setAttribute("aria-pressed", on ? "true" : "false");
    snd.lastElementChild.textContent = on ? "Silenciar" : "Activar sonido";
  }
  v.addEventListener("play", ui); v.addEventListener("pause", ui);
  play.addEventListener("click", function () { stopped = !v.paused; visible = true; sync(); });
  snd.addEventListener("click", function () {
    var on = v.muted; sound(on);
    if (on) { v.currentTime = 0; stopped = false; visible = true; sync(); }
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; sync(); }, { threshold: .35 }).observe(v);
  }
  document.addEventListener("visibilitychange", sync);
})();
