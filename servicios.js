/* Páginas por servicio.
   1) Si la visita llega de un anuncio, el mensaje de WhatsApp lo indica (no usa cookies ni guarda datos).
   2) Cuenta el clic a WhatsApp solo si se aceptaron las cookies (mismo evento que la portada). */
(function () {
  var q = new URLSearchParams(location.search);
  var ad = q.has("gclid") || q.has("gbraid") || q.has("wbraid") || q.get("utm_medium") === "cpc";
  if (ad) document.querySelectorAll("a[data-svc]").forEach(function (a) { a.href = a.href.replace("Ref%3A%20web-", "Ref%3A%20anuncio-"); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-svc]");
    if (a && window.ecodesaGoogleLoaded && typeof window.gtag === "function") window.gtag("event", "contacto_whatsapp", { event_label: a.getAttribute("data-svc") });
  });
})();
