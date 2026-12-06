/* Edición Navidad (Cartagena de Indias).
   Temporada: 1 de diciembre al 6 de enero. ?navidad=1 la fuerza, ?navidad=0 la apaga.
   El visitante la puede quitar o activar con el botón de la bola (se recuerda en localStorage).
   Escena de referencia: Puerta del Reloj y Plaza de los Coches decoradas de noche.
   Toda la decoración es aria-hidden y no recibe clics. */
(function () {
  var root = document.documentElement;
  var INK = "#1c0d0a", R = "#d4202c", DR = "#8f0f1a", GO = "#f6c445", GL = "#ffe08a", G = "#1d8a46", DG = "#0e5a2c", CR = "#fff6e6", W = "#ffffff";
  var LITE = window.matchMedia && matchMedia("(max-width:820px)").matches;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var q = null; try { q = new URLSearchParams(location.search).get("navidad"); } catch (e) {}
  var d = new Date(), season = d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6) || q === "1";
  if (q === "0") season = false;
  if (!season) return;
  var off = false; try { off = localStorage.getItem("ecodesa-nv") === "off"; } catch (e) {}
  if (q === "1" || !off) root.classList.add("nv");

  function st(w, c) { return ' stroke="' + (c || INK) + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function f1(n) { return (+n).toFixed(1); }

  /* ---------- piezas pequeñas ---------- */
  function bauble(cx, cy, r, col, dl) {
    return '<g class="nv-orn" style="animation-delay:' + (dl || 0) + 's;transform-origin:' + f1(cx) + "px " + f1(cy - r - 6) + 'px">' +
      '<path d="M' + f1(cx) + " " + f1(cy - r - 10) + " V" + f1(cy - r) + '" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<rect x="' + f1(cx - r * 0.35) + '" y="' + f1(cy - r - 3) + '" width="' + f1(r * 0.7) + '" height="4" rx="1" fill="' + GO + '"' + st(1.2) + "/>" +
      '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + r + '" fill="' + col + '"' + st(1.6) + "/>" +
      '<ellipse cx="' + f1(cx - r * 0.35) + '" cy="' + f1(cy - r * 0.35) + '" rx="' + f1(r * 0.28) + '" ry="' + f1(r * 0.18) + '" fill="#fff" opacity=".7" transform="rotate(-35 ' + f1(cx - r * 0.35) + " " + f1(cy - r * 0.35) + ')"/></g>';
  }
  function star5(cx, cy, r1, r2) {
    var p = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1; p.push(f1(cx + r * Math.cos(a)) + "," + f1(cy + r * Math.sin(a))); }
    return p.join(" ");
  }
  function flake(r) {
    var s = "";
    for (var i = 0; i < 6; i++) {
      var a = i * 60;
      s += '<g transform="rotate(' + a + ')"><path d="M0 0 V-' + r + " M0 -" + f1(r * 0.55) + " l-" + f1(r * 0.22) + " -" + f1(r * 0.2) + " M0 -" + f1(r * 0.55) + " l" + f1(r * 0.22) + " -" + f1(r * 0.2) + '"/></g>';
    }
    return s;
  }
  /* guirnalda de pino con luces y bolas entre dos puntos, con caída natural */
  function garland(x0, y0, x1, y1, sag, opt) {
    opt = opt || {};
    var cx = (x0 + x1) / 2, cy = Math.max(y0, y1) + sag, s = "", n = Math.max(6, Math.round(Math.abs(x1 - x0) / (opt.step || 16)));
    var P = function (t) { var m = 1 - t; return [m * m * x0 + 2 * m * t * cx + t * t * x1, m * m * y0 + 2 * m * t * cy + t * t * y1]; };
    var th = opt.th || 9;
    s += '<path d="M' + f1(x0) + " " + f1(y0) + " Q" + f1(cx) + " " + f1(cy) + " " + f1(x1) + " " + f1(y1) + '" fill="none" stroke="' + DG + '" stroke-width="' + (th + 4) + '" stroke-linecap="round"/>' +
      '<path d="M' + f1(x0) + " " + f1(y0) + " Q" + f1(cx) + " " + f1(cy) + " " + f1(x1) + " " + f1(y1) + '" fill="none" stroke="' + G + '" stroke-width="' + th + '" stroke-linecap="round" stroke-dasharray="3 5"/>';
    for (var i = 0; i <= n; i++) {
      var p = P(i / n), a = (i * 47) % 360;
      s += '<path d="M' + f1(p[0]) + " " + f1(p[1]) + " l" + f1(Math.cos(a) * th * 0.9) + " " + f1(Math.sin(a) * th * 0.6) + '" stroke="' + (i % 2 ? G : DG) + '" stroke-width="2.4" stroke-linecap="round"/>';
    }
    var cols = opt.bulbs || [GL, R, "#5fd3ff", GO, "#7dff9a"];
    for (var j = 1; j < n; j++) {
      var b = P(j / n);
      if (j % 2) s += '<circle class="nv-bulb" style="animation-delay:' + (-((j * 0.37) % 2)).toFixed(2) + "s;--bc:" + cols[j % cols.length] + '" cx="' + f1(b[0]) + '" cy="' + f1(b[1] + 2) + '" r="' + (opt.br || 3.2) + '"/>';
    }
    if (opt.orn !== false) {
      var k = 0;
      for (var m = 2; m < n - 1; m += opt.ornEvery || 4) { var o = P(m / n); s += bauble(o[0], o[1] + (opt.ornDrop || 14), opt.ornR || 6, [R, GO, "#2f6bd8", R, "#c0c6d4"][k++ % 5], -(m * 0.3)); }
    }
    return s;
  }
  /* luces de contorno (puntos que titilan) a lo largo de una polilínea */
  function lightLine(pts, gap, r) {
    var s = "", k = 0;
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / gap));
      for (var j = 0; j < n; j++) {
        var t = j / n;
        s += '<circle class="nv-tw2" style="animation-delay:' + (-((k++ * 0.29) % 2.2)).toFixed(2) + 's" cx="' + f1(a[0] + (b[0] - a[0]) * t) + '" cy="' + f1(a[1] + (b[1] - a[1]) * t) + '" r="' + (r || 2.2) + '"/>';
      }
    }
    return '<g class="nv-lights">' + s + "</g>";
  }

  /* ---------- personas ---------- */
  var SK = ["#7b4a2b", "#9a6038", "#5e3a22", "#c08a5e", "#a8714a"];
  function face(sk, cy, o) {
    o = o || {};
    var s = '<rect x="-4" y="' + (cy + 9) + '" width="8" height="8" fill="' + sk + '"' + st(2) + "/>" +
      '<circle cx="-12.5" cy="' + (cy + 1) + '" r="3.3" fill="' + sk + '"' + st(1.8) + '/><circle cx="12.5" cy="' + (cy + 1) + '" r="3.3" fill="' + sk + '"' + st(1.8) + "/>" +
      '<circle cx="0" cy="' + cy + '" r="13" fill="' + sk + '"' + st(2.4) + "/>";
    if (o.hair === "long") s += '<path d="M-13 ' + (cy - 1) + " Q-15 " + (cy - 15) + " 0 " + (cy - 15) + " Q15 " + (cy - 15) + " 13 " + (cy - 1) + " L15 " + (cy + 18) + " Q10 " + (cy + 8) + " 11 " + (cy - 4) + " Q0 " + (cy - 9) + " -11 " + (cy - 4) + " Q-10 " + (cy + 8) + " -15 " + (cy + 18) + 'Z" fill="' + (o.hc || INK) + '"/>';
    else if (o.hair === "bun") s += '<circle cx="0" cy="' + (cy - 16) + '" r="6" fill="' + (o.hc || INK) + '"/><path d="M-13 ' + (cy - 1) + " Q-14 " + (cy - 14) + " 0 " + (cy - 14) + " Q14 " + (cy - 14) + " 13 " + (cy - 1) + " Q7 " + (cy - 8) + " 0 " + (cy - 8) + " Q-7 " + (cy - 8) + " -13 " + (cy - 1) + 'Z" fill="' + (o.hc || INK) + '"/>';
    else if (o.hair === "curly") { for (var c = -2; c <= 2; c++) s += '<circle cx="' + c * 5.5 + '" cy="' + (cy - 11 + Math.abs(c)) + '" r="5" fill="' + (o.hc || INK) + '"/>'; }
    else s += '<path d="M-12.5 ' + (cy - 3) + " Q-11 " + (cy - 15) + " 0 " + (cy - 14) + " Q11 " + (cy - 15) + " 12.5 " + (cy - 3) + " Q8 " + (cy - 9) + " 0 " + (cy - 9) + " Q-8 " + (cy - 9) + " -12.5 " + (cy - 3) + 'Z" fill="' + (o.hc || INK) + '"/>';
    [-4.8, 4.8].forEach(function (ex) {
      s += '<ellipse cx="' + ex + '" cy="' + cy + '" rx="2.5" ry="3" fill="#fff"/><circle cx="' + (ex + 0.4) + '" cy="' + (cy + 0.5) + '" r="1.6" fill="' + INK + '"/><circle cx="' + (ex + 0.9) + '" cy="' + (cy - 0.3) + '" r=".6" fill="#fff"/>';
    });
    s += '<path d="M-4.2 ' + (cy + 6) + " Q0 " + (cy + 10.6) + " 4.2 " + (cy + 6) + ' Z" fill="#7a1b14"' + st(1.1) + "/>" +
      '<ellipse cx="-7.8" cy="' + (cy + 4.6) + '" rx="2.6" ry="1.6" fill="#ff6b6b" opacity=".5"/><ellipse cx="7.8" cy="' + (cy + 4.6) + '" rx="2.6" ry="1.6" fill="#ff6b6b" opacity=".5"/>';
    if (o.hat === "vueltiao") s += '<g transform="translate(0 ' + (cy - 4) + ')"><path d="M-11 -6 Q-10 -24 0 -24 Q10 -24 11 -6Z" fill="#f6e7c8"' + st(2.2) + '/><path d="M-10 -12 H10 M-9 -17 H9" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="0" cy="-6" rx="26" ry="6" fill="#f6e7c8"' + st(2.2) + '/><ellipse cx="0" cy="-6" rx="17" ry="3.4" fill="none" stroke="' + INK + '" stroke-width="1.8"/></g>';
    if (o.hat === "santa") s += '<g transform="translate(0 ' + (cy - 9) + ')"><path class="nv-santa" d="M-13 0 Q-6 -24 14 -20 Q22 -14 20 -4 Q12 -14 6 -12 L13 0Z" fill="' + R + '"' + st(2) + '/><rect x="-15" y="-3" width="30" height="7" rx="3.5" fill="#fff"' + st(1.8) + '/><circle cx="20" cy="-3" r="4.2" fill="#fff"' + st(1.6) + "/></g>";
    return s;
  }
  function arm(d, sk, cls, dl, sleeve) {
    var n = d.match(/-?\d+(\.\d+)?/g), hx = n[n.length - 2], hy = n[n.length - 1];
    return '<g class="' + (cls || "") + '" style="animation-delay:' + (dl || 0) + 's"><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + (sleeve || sk) + '" stroke-width="5.6" stroke-linecap="round"/><circle cx="' + hx + '" cy="' + hy + '" r="4.2" fill="' + sk + '"' + st(1.8) + "/></g>";
  }
  function legs(pants, shoe) {
    return '<g class="nv-leg"><path d="M-10 -42 L-11 -2 L-3 -2 L-1 -42Z" fill="' + pants + '"' + st(2.4) + '/><ellipse cx="-7" cy="0" rx="6.5" ry="3.2" fill="' + (shoe || INK) + '"/></g>' +
      '<g class="nv-leg nv-leg2"><path d="M1 -42 L3 -2 L11 -2 L10 -42Z" fill="' + pants + '"' + st(2.4) + '/><ellipse cx="7" cy="0" rx="6.5" ry="3.2" fill="' + (shoe || INK) + '"/></g>';
  }
  /* o: {sk, shirt, pants, dress, hair, hc, hat, armL, armR, bag} — pies en y=0 */
  function person(o) {
    var s = "";
    if (o.dress) {
      s += '<g class="nv-leg"><path d="M-8 -24 L-9 -2 L-3 -2 L-2 -24Z" fill="' + o.sk + '"' + st(2) + '/><ellipse cx="-6" cy="0" rx="5.6" ry="3" fill="' + INK + '"/></g>' +
        '<g class="nv-leg nv-leg2"><path d="M2 -24 L3 -2 L9 -2 L8 -24Z" fill="' + o.sk + '"' + st(2) + '/><ellipse cx="6" cy="0" rx="5.6" ry="3" fill="' + INK + '"/></g>' +
        '<g class="nv-skirt"><path d="M-12 -82 L12 -82 L14 -60 L24 -20 Q0 -12 -24 -20 L-14 -60Z" fill="' + o.dress + '"' + st(2.4) + "/>" +
        (o.dot ? '<g fill="' + o.dot + '"><circle cx="-10" cy="-34" r="2"/><circle cx="4" cy="-44" r="2"/><circle cx="12" cy="-28" r="2"/><circle cx="-2" cy="-26" r="2"/><circle cx="-6" cy="-52" r="2"/><circle cx="6" cy="-66" r="2"/></g>' : "") +
        '<path d="M-14 -60 Q0 -56 14 -60" fill="none" stroke="' + INK + '" stroke-width="1.6" opacity=".4"/></g>';
    } else {
      s += legs(o.pants || "#e8dcc6") + '<path d="M-14 -42 L14 -42 L13 -80 Q0 -86 -13 -80Z" fill="' + o.shirt + '"' + st(2.4) + "/>" +
        '<path d="M0 -80 V-46" stroke="' + INK + '" stroke-width="1.4" opacity=".35"/><circle cx="0" cy="-72" r="1.3" fill="' + INK + '" opacity=".5"/><circle cx="0" cy="-62" r="1.3" fill="' + INK + '" opacity=".5"/>';
    }
    s += (o.armL || arm("M-12 -78 Q-21 -60 -18 -46", o.sk, "nv-swing", o.dl, o.dress || o.shirt)) +
      (o.armR || arm("M12 -78 Q21 -60 18 -46", o.sk, "nv-swing nv-swing2", o.dl, o.dress || o.shirt)) +
      (o.extra || "") + face(o.sk, -93, o);
    return s;
  }
  function walker(x, dl, inner, k) {
    k = k || 1;
    return '<g transform="translate(' + x + " 0) scale(" + k + ')"><ellipse class="nv-shd" style="animation-delay:' + dl + 's" cx="0" cy="1" rx="22" ry="4" fill="' + INK + '" opacity=".28"/>' +
      '<g class="nv-walk" style="animation-delay:' + dl + 's">' + inner + "</g></g>";
  }
  /* familia: papá y mamá llevan de la mano a su hijo con gorro navideño */
  function family(x, a, b, c, dl) {
    var dad = person({ sk: SK[a], shirt: "#ffffff", pants: "#d9c8a6", hair: "short", dl: dl, armR: arm("M12 -78 Q22 -62 30 -50", SK[a], "", 0, "#ffffff") });
    var kid = person({ sk: SK[b], shirt: R, pants: "#ffffff", hair: "curly", hat: "santa", dl: dl,
      armL: arm("M-12 -78 Q-24 -66 -30 -56", SK[b], "", 0, R), armR: arm("M12 -78 Q24 -66 30 -56", SK[b], "", 0, R) });
    var mom = person({ sk: SK[c], dress: "#f2ece0", hair: "long", hc: "#2a140a", dl: dl, armL: arm("M-12 -78 Q-22 -62 -30 -50", SK[c], "", 0, "#f2ece0") });
    return walker(x - 52, dl, dad) + walker(x, dl + 0.2, kid, 0.62) + walker(x + 52, dl + 0.1, mom);
  }
  function couple(x, dl) {
    return walker(x - 22, dl, person({ sk: SK[0], shirt: "#1f3f7a", pants: "#e9dfc9", hair: "short", dl: dl, armR: arm("M12 -78 Q18 -64 22 -54", SK[0], "", 0, "#1f3f7a") })) +
      walker(x + 22, dl + 0.15, person({ sk: SK[3], dress: "#f6efe4", dot: R, hair: "long", hc: "#3a1d0d", dl: dl, armL: arm("M-12 -78 Q-18 -64 -22 -54", SK[3], "", 0, "#f6efe4") }));
  }
  /* coche de caballos de Cartagena, adornado para la Navidad */
  function carriage(x) {
    /* caballo al trote: patas en pares diagonales, rodilla y casco, cabeza que cabecea y cola que se mece */
    var leg = function (x, cls, dl, back) {
      var kx = back ? -5 : 4, c = "#efe8dc";
      var up = "M" + x + " -50 L" + (x + kx) + " -24", lo = "M" + (x + kx) + " -24 L" + (x + kx * 0.4) + " -9 L" + (x + 2) + " -5";
      return '<g class="nv-hl ' + cls + '" style="animation-delay:' + dl + 's">' +
        '<path d="' + up + '" stroke="' + INK + '" stroke-width="14" stroke-linecap="round"/><path d="' + up + '" stroke="' + c + '" stroke-width="10.5" stroke-linecap="round"/>' +
        '<path d="' + lo + '" fill="none" stroke="' + INK + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="' + lo + '" fill="none" stroke="' + c + '" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M' + (x - 4) + " -6 h11 l1.5 6 h-14Z" + '" fill="#3a2a1c"' + st(1.4) + "/></g>";
    };
    var horse = '<g transform="translate(-118 0)"><g class="nv-trot">' +
      leg(-26, "nv-hlb", -0.3, false) + leg(30, "nv-hlb", -0.3, true) +
      '<path class="nv-tail" d="M44 -70 Q64 -66 62 -40 Q58 -26 52 -20 Q54 -40 44 -56Z" fill="#8a6a4a"' + st(2) + "/>" +
      '<path d="M-46 -50 Q-50 -80 -12 -80 L26 -80 Q48 -80 46 -54 Q44 -38 26 -40 Q0 -36 -22 -40 Q-44 -38 -46 -50Z" fill="#f2ede4"' + st(2.4) + '/><path d="M-40 -50 Q-38 -42 -26 -42" fill="none" stroke="#d8cfc0" stroke-width="3" stroke-linecap="round"/><path d="M30 -76 Q42 -70 42 -56" fill="none" stroke="#d8cfc0" stroke-width="3" stroke-linecap="round"/><path d="M-20 -46 Q0 -42 20 -46" fill="none" stroke="#d8cfc0" stroke-width="3" stroke-linecap="round"/>' +
      '<g class="nv-nod"><path d="M-44 -62 Q-58 -86 -58 -108 L-44 -116 Q-30 -110 -26 -94 Q-20 -80 -14 -76Z" fill="#f2ede4"' + st(2.4) + "/>" +
      '<path d="M-46 -116 Q-32 -116 -28 -100 Q-24 -88 -14 -80 Q-22 -86 -30 -94 Q-34 -104 -42 -108" fill="#8a6a4a"' + st(1.6) + "/>" +
      '<path d="M-56 -106 Q-70 -100 -76 -90 Q-78 -84 -70 -83 Q-62 -84 -52 -92" fill="#f2ede4"' + st(2.2) + '/><circle cx="-73" cy="-87" r="1.3" fill="' + INK + '"/><circle cx="-54" cy="-103" r="2" fill="' + INK + '"/><circle cx="-53.4" cy="-103.6" r=".6" fill="#fff"/>' +
      '<path d="M-48 -114 l-1 -10 l7 7Z" fill="#f2ede4"' + st(1.8) + '/><path d="M-46 -112 Q-34 -106 -30 -92 Q-26 -80 -22 -72" fill="none" stroke="#8a6a4a" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M-58 -98 Q-50 -94 -46 -100 M-66 -90 L-48 -96" fill="none" stroke="' + R + '" stroke-width="2.4" stroke-linecap="round"/><circle cx="-48" cy="-97" r="3" fill="' + GO + '"' + st(1) + '/>' +
      '<path d="M-60 -94 Q-40 -86 -24 -80" fill="none" stroke="' + R + '" stroke-width="3"/></g>' +
      '<path d="M-30 -64 Q0 -54 30 -64" fill="none" stroke="' + R + '" stroke-width="4"/><circle class="nv-bulb" style="--bc:' + GL + '" cx="-14" cy="-60" r="2.4"/><circle class="nv-bulb" style="--bc:' + R + ';animation-delay:-.6s" cx="0" cy="-58" r="2.4"/><circle class="nv-bulb" style="--bc:' + GL + ';animation-delay:-1.1s" cx="14" cy="-60" r="2.4"/>' +
      '<path d="M36 -56 Q56 -54 66 -52" fill="none" stroke="#6b4a2a" stroke-width="3"/>' +
      leg(-36, "nv-hla", 0, false) + leg(20, "nv-hla", 0, true) +
      '<path d="M-40 -78 Q-30 -60 -38 -46" fill="none" stroke="#5a3a1c" stroke-width="7" stroke-linecap="round"/><path d="M-40 -78 Q-30 -60 -38 -46" fill="none" stroke="' + GO + '" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 4"/>' +
      '<path d="M-36 -58 L60 -54 L120 -52" fill="none" stroke="#5a3a1c" stroke-width="4" stroke-linecap="round"/>' +
      "</g></g>";
    var wheel = function (cx, r) { return '<g transform="translate(' + cx + " -" + r + ')"><g class="nv-wheel"><circle r="' + r + '" fill="none"' + st(4) + '/><circle r="' + (r - 1) + '" fill="none" stroke="' + GO + '" stroke-width="2"/>' +
      [0, 30, 60, 90, 120, 150].map(function (a) { return '<path d="M0 0 L' + f1(r * Math.cos(a * Math.PI / 180)) + " " + f1(r * Math.sin(a * Math.PI / 180)) + " M0 0 L" + f1(-r * Math.cos(a * Math.PI / 180)) + " " + f1(-r * Math.sin(a * Math.PI / 180)) + '" stroke="' + INK + '" stroke-width="1.8"/>'; }).join("") +
      '<circle r="3.4" fill="' + GO + '"' + st(1.4) + "/></g></g>"; };
    var sit = function (html) { return html.replace(/class="nv-leg[^"]*"/g, 'class="nv-sit"'); };
    var body = '<g class="nv-bump">' +
      /* respaldo y techo */
      '<path d="M-40 -40 L64 -40 L66 -96 L-34 -96Z" fill="' + DR + '"' + st(2.4) + '/><path d="M-30 -88 H60" stroke="' + GO + '" stroke-width="2"/>' +
      '<path d="M-30 -96 V-138 M62 -96 V-138" stroke="' + INK + '" stroke-width="3"/><path d="M-40 -138 Q16 -154 72 -138 L70 -131 Q16 -145 -38 -131Z" fill="' + INK + '"/>' +
      garland(-38, -134, 70, -134, 9, { th: 5, step: 9, br: 2.2, ornEvery: 3, ornR: 3.4, ornDrop: 7 }) +
      /* pasajera saludando, sentada bajo el techo */
      '<g transform="translate(30 -44) scale(.74)">' + sit(person({ sk: SK[3], dress: "#ffd34d", hair: "bun", hc: "#2a140a", armR: arm("M12 -78 Q26 -92 30 -108", SK[3], "nv-wave", 0, "#ffd34d") })) + "</g>" +
      '<g transform="translate(2 -44) scale(.62)">' + sit(person({ sk: SK[1], shirt: R, pants: "#fff", hair: "curly", hat: "santa" })) + "</g>" +
      /* caja inferior del coche (tapa las piernas) */
      '<path d="M-52 -40 L66 -40 L68 -70 L-44 -70 Q-52 -58 -52 -40Z" fill="' + R + '"' + st(2.6) + '/><path d="M-46 -62 H64 M-50 -48 H66" stroke="' + GO + '" stroke-width="2.2"/>' +
      '<path d="M-30 -55 q8 -8 16 0 q8 8 16 0 q8 -8 16 0 q8 8 16 0 q8 -8 16 0" fill="none" stroke="' + GO + '" stroke-width="1.6" opacity=".8"/>' +
      /* pescante con el cochero de sombrero vueltiao */
      '<path d="M-66 -62 H-40 V-40 H-60Z" fill="' + DR + '"' + st(2.2) + "/>" +
      '<g transform="translate(-52 -50) scale(.78)">' + sit(person({ sk: SK[2], shirt: "#ffffff", pants: "#2b2f3a", hair: "short", hat: "vueltiao", armL: arm("M-12 -78 Q-28 -66 -40 -62", SK[2], "", 0, "#ffffff"), armR: arm("M12 -78 Q-6 -66 -30 -64", SK[2], "", 0, "#ffffff") })) + "</g>" +
      '<path d="M-74 -74 H-42 V-40 H-68Z" fill="' + DR + '"' + st(2.2) + '/><path d="M-72 -62 H-44 M-71 -50 H-44" stroke="' + GO + '" stroke-width="2"/>' +
      '<path d="M-82 -114 Q-110 -104 -160 -100" fill="none" stroke="#6b4a2a" stroke-width="2"/>' +
      '<g transform="translate(70 -98)"><path d="M0 0 V14" stroke="' + INK + '" stroke-width="2.4"/><rect x="-5" y="-12" width="10" height="13" rx="2" fill="' + GL + '"' + st(1.8) + '/><circle class="nv-glowc" r="12" cy="-5" fill="rgba(255,214,120,.45)"/></g>' +
      "</g>";
    return '<g transform="translate(' + x + ' 0)"><g class="nv-coach" transform="scale(-1 1)"><ellipse cx="-30" cy="2" rx="120" ry="6" fill="' + INK + '" opacity=".25"/>' + horse + body + wheel(-30, 18) + wheel(44, 26) + "</g></g>";
  }

  /* ---------- escena: Puerta del Reloj y Plaza de los Coches en Navidad ---------- */
  function scene() {
    var s = '<defs>' +
      '<linearGradient id="nvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--nv-sky0);stop-opacity:0"/><stop offset=".16" style="stop-color:var(--nv-sky1)"/><stop offset=".62" style="stop-color:var(--nv-sky2)"/><stop offset="1" style="stop-color:var(--nv-sky3)"/></linearGradient>' +
      '<radialGradient id="nvArch" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#ffe7a8"/><stop offset=".55" stop-color="#f0a948"/><stop offset="1" stop-color="#7a3a12"/></radialGradient>' +
      '<radialGradient id="nvHalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".85"/><stop offset="1" stop-color="#ffd36a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="nvFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--nv-floor1)"/><stop offset="1" style="stop-color:var(--nv-floor2)"/></linearGradient>' +
      '<linearGradient id="nvTower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7b733"/><stop offset=".55" stop-color="#ffcd4a"/><stop offset="1" stop-color="#e09a1e"/></linearGradient>' +
      '<linearGradient id="nvStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2c9a0"/><stop offset="1" stop-color="#b8976a"/></linearGradient>' +
      "</defs>";
    s += '<rect x="0" y="0" width="1600" height="470" fill="url(#nvSky)"/>';
    /* estrellas, luna y estrella fugaz */
    var stars = [[60, 70], [170, 40], [290, 96], [380, 30], [610, 60], [700, 22], [790, 88], [880, 40], [960, 70], [1080, 28], [1170, 84], [1250, 46], [1340, 20], [1420, 74], [1520, 38], [1570, 98], [230, 140], [740, 140], [1480, 150]];
    s += '<g class="nv-stars">' + stars.map(function (p, k) {
      return '<g transform="translate(' + p[0] + " " + p[1] + ')"><path class="nv-tw" style="animation-delay:' + (-k * 0.41).toFixed(2) + 's" d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5Z" fill="#fff6d8"/></g>';
    }).join("") + "</g>";
    s += '<g transform="translate(1290 92)"><circle r="70" fill="url(#nvHalo)" opacity=".55"/><circle r="30" fill="#fff4cf"/><circle cx="12" cy="-8" r="27" style="fill:var(--nv-sky1)"/></g>';
    s += '<g class="nv-shoot"><path d="M0 0 L-90 34" stroke="url(#nvHalo)" stroke-width="3" stroke-linecap="round"/><path d="M0 0 L-90 34" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/><circle r="2.6" fill="#fff"/></g>';
    /* fuegos artificiales dorados, rojos y verdes */
    var fw = function (x, y, col, dl, sz) {
      var l = ""; for (var j = 0; j < 14; j++) { var an = j * Math.PI / 7, cx = Math.cos(an), sy = Math.sin(an);
        l += '<path d="M' + f1(cx * 8) + " " + f1(sy * 8) + " L" + f1(cx * 26) + " " + f1(sy * 26) + '"/><circle cx="' + f1(cx * 32) + '" cy="' + f1(sy * 32) + '" r="2.2"/>'; }
      return '<g transform="translate(' + x + " " + y + ") scale(" + (sz || 1) + ')"><path class="nv-fwt" style="animation-delay:' + dl + 's" d="M0 8 V36" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<g class="nv-fwb" style="animation-delay:' + dl + 's" stroke="' + col + '" fill="' + col + '" stroke-width="2.6" stroke-linecap="round">' + l + "</g></g>";
    };
    s += fw(150, 80, GO, -0.6, 1) + fw(860, 66, R, -2.4, 0.9) + fw(1460, 120, "#7dff9a", -3.6, 0.8) + fw(640, 120, GL, -1.5, 0.7);
    /* ciudad amurallada lejana: cúpula de la catedral y torres */
    s += '<g style="fill:var(--nv-far)">' +
      '<rect x="560" y="226" width="120" height="70"/><path d="M590 226 Q620 170 650 226Z"/><rect x="616" y="160" width="8" height="16"/>' +
      '<rect x="700" y="210" width="34" height="86"/><path d="M700 210 L717 176 L734 210Z"/><rect x="742" y="236" width="90" height="60"/>' +
      '<rect x="860" y="224" width="26" height="72"/><path d="M860 224 Q873 196 886 224Z"/><rect x="890" y="240" width="110" height="56"/>' +
      '<rect x="1010" y="230" width="60" height="66"/><rect x="120" y="236" width="140" height="60"/><rect x="270" y="222" width="40" height="74"/><path d="M270 222 L290 190 L310 222Z"/></g>' +
      '<g class="nv-farwin" style="fill:var(--nv-farwin)"><rect x="578" y="244" width="6" height="9" rx="2"/><rect x="600" y="244" width="6" height="9" rx="2"/><rect x="756" y="250" width="6" height="9" rx="2"/><rect x="780" y="250" width="6" height="9" rx="2"/><rect x="904" y="254" width="6" height="9" rx="2"/><rect x="930" y="254" width="6" height="9" rx="2"/><rect x="140" y="250" width="6" height="9" rx="2"/><rect x="166" y="250" width="6" height="9" rx="2"/><rect x="1024" y="246" width="6" height="9" rx="2"/></g>';
    /* casa colonial amarilla a la izquierda con balcón de madera */
    s += '<g><rect x="-10" y="150" width="150" height="230" fill="#f4b73c"' + st(3) + '/><rect x="-14" y="140" width="158" height="14" fill="#fff1d6"' + st(2.6) + "/>" +
      '<rect class="nv-win" x="18" y="172" width="30" height="42" rx="3"' + st(2.2) + '/><rect class="nv-win" x="80" y="172" width="30" height="42" rx="3"' + st(2.2) + "/>" +
      '<rect x="4" y="226" width="124" height="10" fill="#7a4a22"' + st(2.2) + '/><path d="M10 236 V258 M28 236 V258 M46 236 V258 M64 236 V258 M82 236 V258 M100 236 V258 M118 236 V258 M6 258 H126" stroke="#7a4a22" stroke-width="4"/>' +
      '<rect class="nv-win" x="22" y="280" width="34" height="56" rx="16"' + st(2.2) + '/><rect class="nv-win" x="80" y="280" width="34" height="56" rx="16"' + st(2.2) + "/>" +
      garland(-6, 238, 130, 238, 14, { th: 6, step: 12, ornEvery: 3, ornR: 4.6, ornDrop: 10 }) + "</g>";
    /* edificio colonial blanco a la derecha con balcones */
    s += '<g><rect x="1180" y="186" width="430" height="194" fill="#f3efe6"' + st(3) + '/><rect x="1176" y="176" width="438" height="14" fill="#e8dfcf"' + st(2.6) + '/>' +
      '<path d="M1180 176 L1180 158 H1614 V176" fill="#f3efe6"' + st(2.6) + '/><path d="M1200 158 V176 M1240 158 V176 M1280 158 V176 M1320 158 V176 M1360 158 V176 M1400 158 V176 M1440 158 V176 M1480 158 V176 M1520 158 V176 M1560 158 V176" stroke="' + INK + '" stroke-width="1.6" opacity=".4"/>';
    for (var bx = 1200; bx < 1600; bx += 80) {
      s += '<rect class="nv-win" x="' + (bx + 12) + '" y="204" width="34" height="48" rx="3"' + st(2) + '/><rect x="' + (bx + 4) + '" y="252" width="50" height="7" fill="#1d6b48"' + st(1.8) + '/><path d="M' + (bx + 8) + " 259 V276 M" + (bx + 18) + " 259 V276 M" + (bx + 28) + " 259 V276 M" + (bx + 38) + " 259 V276 M" + (bx + 48) + " 259 V276 M" + (bx + 4) + " 276 H" + (bx + 54) + '" stroke="#1d6b48" stroke-width="3"/>' +
        '<rect class="nv-win" x="' + (bx + 14) + '" y="296" width="30" height="62" rx="14"' + st(2) + "/>" +
        '<circle cx="' + (bx + 12) + '" cy="250" r="5" fill="' + R + '"' + st(1.2) + '/><circle cx="' + (bx + 20) + '" cy="248" r="4" fill="' + R + '"' + st(1.2) + '/><path d="M' + (bx + 8) + " 254 q4 -4 8 0" + '" stroke="' + G + '" stroke-width="2" fill="none"/>';
    }
    s += garland(1180, 186, 1395, 186, 18, { th: 6, step: 12, ornEvery: 3, ornR: 4.6, ornDrop: 10 }) + garland(1395, 186, 1610, 186, 18, { th: 6, step: 12, ornEvery: 3, ornR: 4.6, ornDrop: 10 }) + "</g>";
    /* palmeras */
    var palm = function (x, y, k) { return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')"><path d="M0 0 Q-6 -70 6 -140" fill="none" stroke="#6b4a24" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M-3 -24 h8 M-4 -52 h8 M-2 -80 h8 M2 -108 h7" stroke="#3e2a12" stroke-width="2"/>' +
      '<g class="nv-palm" style="fill:var(--nv-palm)"' + st(2.4) + '><path d="M6 -140 Q-32 -154 -62 -124 Q-28 -140 6 -134Z"/><path d="M6 -140 Q44 -158 70 -126 Q38 -140 6 -134Z"/><path d="M6 -140 Q-10 -174 -42 -176 Q-12 -162 4 -136Z"/><path d="M6 -140 Q24 -176 58 -172 Q26 -160 8 -136Z"/></g>' +
      lightLine([[0, -10], [3, -60], [6, -130]], 10, 2) + "</g>"; };
    s += palm(1150, 380, 1) + palm(1580, 380, 0.85) + palm(168, 380, 0.8);
    /* muralla con la Puerta del Reloj: arco central y arcos laterales */
    var WX0 = 190, WX1 = 1120, WY = 250, FY = 380;
    s += '<rect x="' + WX0 + '" y="' + WY + '" width="' + (WX1 - WX0) + '" height="' + (FY - WY) + '" fill="url(#nvStone)"' + st(3) + "/>";
    for (var by = WY + 18; by < FY; by += 18) s += '<path d="M' + WX0 + " " + by + " H" + WX1 + '" stroke="#9c7b52" stroke-width="1.3" opacity=".55"/>';
    for (var r = 0, yy = WY; yy < FY; yy += 18, r++) for (var xx = WX0 + (r % 2 ? 0 : 22); xx < WX1; xx += 44) s += '<path d="M' + xx + " " + yy + " V" + Math.min(FY, yy + 18) + '" stroke="#9c7b52" stroke-width="1.2" opacity=".5"/>';
    s += '<rect x="' + (WX0 - 6) + '" y="' + (WY - 12) + '" width="' + (WX1 - WX0 + 12) + '" height="14" fill="#ead6b0"' + st(2.6) + "/>";
    for (var px = WX0 + 4; px < WX1; px += 22) s += '<rect x="' + px + '" y="' + (WY - 24) + '" width="8" height="12" fill="#ead6b0"' + st(1.6) + "/>";
    s += '<rect x="' + (WX0 - 6) + '" y="' + (WY - 30) + '" width="' + (WX1 - WX0 + 12) + '" height="7" fill="#ead6b0"' + st(2.2) + "/>";
    var archs = [[300, 64, 92], [470, 88, 108], [640, 64, 92], [860, 66, 96], [1010, 66, 96]];
    archs.forEach(function (a, i) {
      var cx = a[0], w = a[1], h = a[2], x0 = cx - w / 2, top = FY - h, r2 = w / 2;
      var d = "M" + x0 + " " + FY + " V" + (top + r2) + " A" + r2 + " " + r2 + " 0 0 1 " + (x0 + w) + " " + (top + r2) + " V" + FY + "Z";
      s += '<path d="M' + (x0 - 9) + " " + FY + " V" + (top + r2) + " A" + (r2 + 9) + " " + (r2 + 9) + " 0 0 1 " + (x0 + w + 9) + " " + (top + r2) + " V" + FY + 'Z" fill="#d7bb8c"' + st(2.4) + "/>";
      s += '<path class="nv-archg" d="' + d + '" fill="url(#nvArch)"' + st(2.6) + "/>";
      s += '<path d="M' + (x0 + 6) + " " + (FY - 30) + " h" + (w - 12) + '" stroke="#7a3a12" stroke-width="2" opacity=".35"/>';
      /* gente al fondo del arco */
      s += '<g fill="#5b2a0e" opacity=".55"><circle cx="' + (cx - 12) + '" cy="' + (FY - 40) + '" r="5"/><rect x="' + (cx - 17) + '" y="' + (FY - 35) + '" width="10" height="30" rx="4"/><circle cx="' + (cx + 14) + '" cy="' + (FY - 36) + '" r="4.4"/><rect x="' + (cx + 10) + '" y="' + (FY - 32) + '" width="9" height="27" rx="4"/></g>';
      /* guirnalda de pino alrededor del arco */
      var pts = []; for (var k = 0; k <= 16; k++) { var an = Math.PI + k * Math.PI / 16; pts.push([cx + (r2 + 4) * Math.cos(an), top + r2 + (r2 + 4) * Math.sin(an)]); }
      var gp = "M" + f1(x0 - 4) + " " + FY + " V" + f1(top + r2) + " A" + (r2 + 4) + " " + (r2 + 4) + " 0 0 1 " + f1(x0 + w + 4) + " " + f1(top + r2) + " V" + FY;
      s += '<path d="' + gp + '" fill="none" stroke="' + DG + '" stroke-width="11" stroke-linecap="round"/><path d="' + gp + '" fill="none" stroke="' + G + '" stroke-width="7" stroke-dasharray="3 4" stroke-linecap="round"/>';
      s += lightLine([[x0 - 4, FY - 4], [x0 - 4, top + r2]].concat(pts).concat([[x0 + w + 4, top + r2], [x0 + w + 4, FY - 4]]), 11, 2.4);
      for (var b = 2; b < 16; b += 4) s += bauble(pts[b][0], pts[b][1] + 9, 4.6, [R, GO, "#2f6bd8", R][(b / 4 | 0) % 4], -b * 0.2);
      if (i === 1) {
        /* moño rojo sobre el arco central */
        s += '<g transform="translate(' + cx + " " + (top - 6) + ')"><g class="nv-bow"><path d="M0 0 Q-30 -26 -38 -4 Q-30 16 0 0Z M0 0 Q30 -26 38 -4 Q30 16 0 0Z" fill="' + R + '"' + st(2.4) + '/><path d="M-2 2 L-16 34 L-8 30 L-4 38 Z M2 2 L16 34 L8 30 L4 38Z" fill="' + DR + '"' + st(2) + '/><circle r="7" fill="' + DR + '"' + st(2.2) + '/><path d="M-26 -8 Q-16 -10 -8 -2 M26 -8 Q16 -10 8 -2" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/></g></g>';
      }
    });
    /* guirnaldas sobre el muro entre los arcos */
    s += garland(WX0, WY - 4, 385, WY - 4, 26, { ornEvery: 3, ornR: 6 }) + garland(555, WY - 4, 760, WY - 4, 26, { ornEvery: 3, ornR: 6 }) + garland(760, WY - 4, 940, WY - 4, 24, { ornEvery: 3, ornR: 6 }) + garland(940, WY - 4, WX1, WY - 4, 24, { ornEvery: 3, ornR: 6 });
    /* Torre del Reloj */
    var TX = 470;
    s += '<g transform="translate(' + TX + ' 92) scale(.635)">' +
      '<rect x="-74" y="160" width="148" height="92" fill="url(#nvStone)"' + st(3) + "/>" +
      '<path d="M-74 178 H74 M-74 196 H74 M-74 214 H74 M-74 232 H74" stroke="#9c7b52" stroke-width="1.2" opacity=".5"/>' +
      '<rect x="-18" y="182" width="36" height="46" fill="#fff4dc"' + st(2.2) + '/><path d="M0 182 V228 M-18 205 H18" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<rect x="-82" y="150" width="164" height="14" fill="#fff1d6"' + st(2.6) + "/>" +
      '<path d="M-82 150 L-82 140 H82 V150" fill="#fff1d6"' + st(2.2) + '/><path d="M-70 140 V150 M-50 140 V150 M-30 140 V150 M-10 140 V150 M10 140 V150 M30 140 V150 M50 140 V150 M70 140 V150" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<rect x="-52" y="64" width="104" height="78" fill="url(#nvTower)"' + st(3) + "/>" +
      '<path d="M-52 64 V142 M52 64 V142" stroke="#fff1d6" stroke-width="5"/><path d="M-52 64 V142 M52 64 V142" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<rect x="-40" y="112" width="12" height="24" rx="6" fill="#fff4dc"' + st(1.8) + '/><rect x="28" y="112" width="12" height="24" rx="6" fill="#fff4dc"' + st(1.8) + "/>" +
      '<circle cx="0" cy="98" r="27" fill="#fff1d6"' + st(2.6) + '/><circle cx="0" cy="98" r="21" fill="#fffaf0"' + st(2) + "/>";
    for (var h = 0; h < 12; h++) { var ha = h * Math.PI / 6; s += '<path d="M' + f1(17 * Math.cos(ha)) + " " + f1(98 + 17 * Math.sin(ha)) + " L" + f1(20 * Math.cos(ha)) + " " + f1(98 + 20 * Math.sin(ha)) + '" stroke="' + INK + '" stroke-width="' + (h % 3 ? 1.2 : 2.4) + '"/>'; }
    s += '<g transform="translate(0 98)"><path class="nv-hand" d="M0 0 V-15" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path class="nv-hand2" d="M0 0 V-10" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/><circle r="2.4" fill="' + INK + '"/></g>' +
      '<rect x="-60" y="56" width="120" height="10" fill="#fff1d6"' + st(2.4) + "/>" +
      '<rect x="-38" y="6" width="76" height="52" fill="url(#nvTower)"' + st(2.8) + "/>" +
      '<path d="M-26 56 V30 A9 9 0 0 1 -8 30 V56Z M8 56 V30 A9 9 0 0 1 26 30 V56Z" fill="#4a2a10"' + st(1.8) + '/><circle class="nv-bell" cx="-17" cy="40" r="5" fill="' + GO + '"' + st(1.4) + '/><circle class="nv-bell" cx="17" cy="40" r="5" fill="' + GO + '"' + st(1.4) + ' style="animation-delay:-.5s"/>' +
      '<rect x="-46" y="-2" width="92" height="9" fill="#fff1d6"' + st(2.2) + '/><path d="M-46 -2 l-6 -8 M46 -2 l6 -8" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M-36 -2 L0 -78 L36 -2Z" fill="url(#nvTower)"' + st(2.8) + '/><path d="M-22 -2 L0 -50 L22 -2" fill="none" stroke="#fff1d6" stroke-width="3"/>' +
      '<path d="M0 -78 V-106 M-8 -98 H8" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-80" r="4" fill="' + GO + '"' + st(1.4) + "/>" +
      lightLine([[-74, 252], [-74, 160], [74, 160], [74, 252]], 12, 2.3) + lightLine([[-52, 142], [-52, 64], [52, 64], [52, 142]], 11, 2.3) + lightLine([[-38, 58], [-38, 6], [38, 6], [38, 58]], 10, 2.1) + lightLine([[-36, -2], [0, -78], [36, -2]], 9, 2.1) +
      '<g class="nv-topstar" transform="translate(0 -116)"><circle r="16" fill="url(#nvHalo)"/><polygon points="' + star5(0, 0, 11, 4.6) + '" fill="' + GL + '"' + st(1.6) + "/></g>" +
      garland(-82, 150, 0, 150, 16, { th: 6, step: 11, ornEvery: 3, ornR: 4.4, ornDrop: 9 }) + garland(0, 150, 82, 150, 16, { th: 6, step: 11, ornEvery: 3, ornR: 4.4, ornDrop: 9 }) +
      '<g transform="translate(0 66)"><circle r="11" fill="' + DG + '"' + st(1.8) + '/><circle r="6" style="fill:var(--nv-tower-hole)"/><circle cx="-8" cy="-4" r="2.4" fill="' + R + '"/><circle cx="7" cy="5" r="2.4" fill="' + R + '"/><circle cx="4" cy="-8" r="2.4" fill="' + R + '"/></g>' +
      "</g>";
    /* almendros de la plaza con bolas colgando */
    var tree = function (x, k) {
      var t = '<g transform="translate(' + x + " 380) scale(" + k + ')"><path d="M0 0 Q-4 -60 2 -110 M0 -70 Q-30 -96 -60 -112 M2 -90 Q30 -112 62 -122" fill="none" stroke="#5a3a1c" stroke-width="7" stroke-linecap="round"/>' +
        '<g class="nv-crown" style="fill:var(--nv-leaf)"' + st(2.2) + '><ellipse cx="-56" cy="-124" rx="44" ry="20"/><ellipse cx="0" cy="-138" rx="52" ry="24"/><ellipse cx="58" cy="-132" rx="46" ry="20"/><ellipse cx="-20" cy="-112" rx="40" ry="16"/><ellipse cx="30" cy="-114" rx="40" ry="16"/></g>';
      [[-70, -100], [-40, -94], [-8, -98], [24, -96], [56, -104], [80, -112], [-90, -110]].forEach(function (p, i) { t += bauble(p[0], p[1] + 16, 6, [R, GO, R, "#c0c6d4", GO, R, GO][i], -i * 0.4); });
      return t + lightLine([[-96, -120], [-50, -146], [0, -160], [50, -152], [100, -130]], 12, 2.2) + "</g>";
    };
    s += tree(232, 0.95) + tree(760, 1);
    /* piso de la plaza con reflejos */
    s += '<rect x="0" y="378" width="1600" height="100" fill="url(#nvFloor)"/><path d="M0 380 H1600" stroke="' + INK + '" stroke-width="3"/>';
    for (var fx = -400; fx < 2000; fx += 90) s += '<path d="M' + (800 + (fx - 800) * 0.55) + " 380 L" + fx + ' 470" stroke="' + INK + '" stroke-width="1.2" opacity=".14"/>';
    s += '<path d="M0 404 H1600 M0 434 H1600" stroke="' + INK + '" stroke-width="1.2" opacity=".12"/>';
    s += '<g class="nv-refl"><ellipse cx="470" cy="400" rx="140" ry="12" fill="#ffd36a" opacity=".22"/><ellipse cx="1000" cy="402" rx="120" ry="10" fill="#ffd36a" opacity=".2"/><ellipse cx="300" cy="396" rx="60" ry="7" fill="#ffd36a" opacity=".16"/><ellipse cx="640" cy="396" rx="60" ry="7" fill="#ffd36a" opacity=".16"/></g>';
    /* faroles coloniales */
    [120, 600, 1110, 1450].forEach(function (x, i) {
      s += '<g transform="translate(' + x + ' 384)"><path d="M0 0 V-92" stroke="#1e2433" stroke-width="5"/><path d="M-10 0 h20 l-3 -10 h-14Z" fill="#1e2433"/><circle r="26" cy="-104" fill="url(#nvHalo)" class="nv-lampg"/>' +
        '<path d="M-10 -94 h20 l-4 -22 h-12Z" fill="#ffe7a8"' + st(2) + '/><path d="M-12 -116 h24 l-12 -10Z" fill="#1e2433"/><path d="M-8 -94 v6 M8 -94 v6" stroke="#1e2433" stroke-width="2"/>' +
        '<path d="M-14 -70 q14 10 28 0" fill="none" stroke="' + DG + '" stroke-width="6" stroke-linecap="round"/>' + bauble(0, -58, 4, i % 2 ? R : GO, -i) + "</g>";
    });
    /* árbol de Navidad de la plaza */
    var TRX = 1000, TRY = 384;
    s += '<g transform="translate(' + TRX + " " + TRY + ')">' +
      '<rect x="-10" y="-26" width="20" height="26" fill="#6b4a24"' + st(2.2) + '/><rect x="-42" y="-20" width="84" height="22" rx="3" fill="' + R + '"' + st(2.4) + '/><path d="M-42 -12 H42" stroke="' + GO + '" stroke-width="3"/>';
    var tiers = [[0, -24, 96], [0, -70, 80], [0, -112, 62], [0, -150, 44]];
    tiers.forEach(function (t, i) {
      var y = t[1], w = t[2];
      s += '<path d="M' + -w + " " + y + " Q0 " + (y + 14) + " " + w + " " + y + " L" + (w * 0.34) + " " + (y - 64) + " L" + (-w * 0.34) + " " + (y - 64) + 'Z" fill="' + (i % 2 ? G : DG) + '"' + st(2.6) + "/>" +
        '<path d="M' + (-w * 0.7) + " " + (y - 2) + " q" + (w * 0.35) + " 10 " + (w * 0.7) + " 0 q" + (w * 0.35) + " 10 " + (w * 0.7) + ' 0" fill="none" stroke="' + DG + '" stroke-width="2" opacity=".55"/>';
    });
    s += '<path d="M-15 -214 L0 -232 L15 -214Z" fill="' + G + '"' + st(2.4) + "/>";
    /* guirnalda en espiral con luces de colores */
    var spiral = [];
    for (var k2 = 0; k2 <= 60; k2++) { var tt = k2 / 60, yy2 = -30 - tt * 186, ww = 92 * (1 - tt) + 8, ph = tt * Math.PI * 7; spiral.push([ww * Math.sin(ph), yy2 + 6 * Math.cos(ph)]); }
    s += '<path d="M' + spiral.map(function (p) { return f1(p[0]) + " " + f1(p[1]); }).join(" L") + '" fill="none" stroke="' + GO + '" stroke-width="2" opacity=".85"/>';
    var tc = [GL, R, "#5fd3ff", GO, "#7dff9a", "#ff7ad9"];
    spiral.forEach(function (p, k3) { if (k3 % 2 === 0 && Math.cos((k3 / 60) * Math.PI * 7) > -0.2) s += '<circle class="nv-bulb" style="animation-delay:' + (-((k3 * 0.23) % 1.4)).toFixed(2) + "s;--bc:" + tc[k3 % tc.length] + '" cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="3.4"/>'; });
    [[-60, -40], [44, -52], [-30, -92], [36, -98], [-14, -136], [22, -150], [-50, -70], [64, -36], [0, -60], [-8, -178], [20, -116]].forEach(function (p, k4) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (k4 % 3 ? 6 : 7.5) + '" fill="' + [R, GO, "#2f6bd8", "#c0c6d4"][k4 % 4] + '"' + st(1.6) + '/><circle cx="' + (p[0] - 2) + '" cy="' + (p[1] - 2) + '" r="1.8" fill="#fff" opacity=".7"/>';
    });
    s += '<g class="nv-topstar" transform="translate(0 -244)"><circle r="30" fill="url(#nvHalo)"/><g class="nv-rays">' +
      [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M0 0 L' + f1(34 * Math.cos(i * Math.PI / 4)) + " " + f1(34 * Math.sin(i * Math.PI / 4)) + '" stroke="' + GL + '" stroke-width="2" opacity=".7"/>'; }).join("") +
      '</g><polygon points="' + star5(0, 0, 20, 8.4) + '" fill="' + GO + '"' + st(2.2) + '/><polygon points="' + star5(0, -1, 10, 4.2) + '" fill="#fff6c8"/></g>';
    /* regalos y flores de pascua */
    var gift = function (x, w, h, c1, c2) { return '<g transform="translate(' + x + ' 0)"><rect x="' + (-w / 2) + '" y="' + (-h) + '" width="' + w + '" height="' + h + '" fill="' + c1 + '"' + st(2.2) + '/><rect x="-3" y="' + (-h) + '" width="6" height="' + h + '" fill="' + c2 + '"/><rect x="' + (-w / 2 - 3) + '" y="' + (-h - 6) + '" width="' + (w + 6) + '" height="8" fill="' + c1 + '"' + st(2) + '/><path d="M0 ' + (-h - 6) + " q-12 -14 -16 -2 q4 6 16 2 q12 -14 16 -2 q-4 6 -16 2" + '" fill="' + c2 + '"' + st(1.6) + "/></g>"; };
    s += gift(-74, 34, 28, "#2f6bd8", GO) + gift(-38, 26, 20, R, "#fff") + gift(62, 30, 24, GO, R) + gift(92, 22, 16, G, "#fff") +
      '<g transform="translate(-112 0)">' + poinsettia(0.75) + '</g><g transform="translate(124 0)">' + poinsettia(0.7) + "</g>";
    s += "</g>";
    /* paseo: familias, parejas, coche de caballos (dos copias para el bucle) */
    function promenade() {
      return '<g transform="translate(0 452)">' +
        family(120, 0, 3, 1, 0) + couple(420, -0.3) +
        walker(620, -0.2, person({ sk: SK[2], dress: "#ffd34d", hair: "bun", hc: "#2a140a", dl: -0.2, armR: arm("M12 -78 Q22 -92 20 -110", SK[2], "", 0, "#ffd34d"),
          extra: '<g transform="translate(20 -118)"><path d="M0 0 V-40" stroke="' + INK + '" stroke-width="1.4"/><circle cx="0" cy="-52" r="12" fill="' + R + '"' + st(1.8) + '/><path d="M-4 -60 q3 -3 7 -1" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></g>' })) +
        walker(720, -0.45, person({ sk: SK[4], shirt: "#ffffff", pants: "#2b2f3a", hair: "short", hat: "vueltiao", dl: -0.45 })) +
        carriage(1000) +
        family(1310, 2, 4, 3, -0.15) +
        walker(1500, -0.35, person({ sk: SK[1], shirt: G, pants: "#e8dcc6", hair: "curly", hc: "#1a0d06", hat: "santa", dl: -0.35 }), 0.68) +
        "</g>";
    }
    s += '<g class="nv-parade"><g transform="translate(-1600 0)">' + promenade() + "</g>" + promenade() + "</g>";
    return '<svg viewBox="0 0 1600 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + s + "</svg>";
  }
  function poinsettia(k) {
    var p = "";
    for (var i = 0; i < 6; i++) p += '<path d="M0 -40 Q-7 -58 0 -72 Q7 -58 0 -40Z" fill="' + R + '"' + st(1.6) + ' transform="rotate(' + (i * 60) + ' 0 -40)"/>';
    return '<g transform="scale(' + k + ')"><path d="M-18 0 L-14 -26 H14 L18 0Z" fill="#b5652c"' + st(2) + '/><rect x="-18" y="-30" width="36" height="7" rx="2" fill="#c8793a"' + st(1.8) + "/>" +
      '<path d="M-20 -36 Q-34 -46 -30 -30Z M20 -36 Q34 -46 30 -30Z" fill="' + G + '"' + st(1.6) + "/>" + p + '<circle cy="-40" r="4" fill="' + GO + '"' + st(1.2) + "/></g>";
  }

  /* ---------- iconos de las tarjetas ---------- */
  var ICONS = [
    /* cocina en temporada alta: olla con gorro navideño */
    '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 16 q-4 -5 0 -10 M42 16 q-4 -5 0 -10" fill="none" stroke="' + GO + '" stroke-width="3" stroke-linecap="round"/><path d="M8 26 H56 L52 56 Q32 63 12 56Z" fill="' + R + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><rect x="5" y="21" width="54" height="8" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M14 40 h36" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/><path d="M24 21 Q28 2 46 6 Q52 10 50 18 Q44 10 38 12 L40 21Z" fill="' + R + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><circle cx="50" cy="19" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/></svg>',
    /* residuos de fin de año: caneca con moño */
    '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="14" y="22" width="36" height="37" rx="5" fill="' + G + '" stroke="' + INK + '" stroke-width="3"/><rect x="10" y="14" width="44" height="9" rx="4" fill="' + GO + '" stroke="' + INK + '" stroke-width="3"/><path d="M24 32 V51 M32 32 V51 M40 32 V51" stroke="#fff6e6" stroke-width="3.5" stroke-linecap="round"/><path d="M32 14 Q18 2 16 12 Q22 18 32 14 Q46 2 48 12 Q42 18 32 14Z" fill="' + R + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><circle cx="32" cy="14" r="3.6" fill="' + DR + '" stroke="' + INK + '" stroke-width="2"/></svg>',
    /* luces y afluencia seguras: bombillo navideño con escudo */
    '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 10 Q32 26 58 10" fill="none" stroke="' + DG + '" stroke-width="4" stroke-linecap="round"/><rect x="22" y="16" width="12" height="9" rx="2" fill="#c0c6d4" stroke="' + INK + '" stroke-width="2.6"/><path d="M28 25 Q14 36 18 48 Q22 58 28 58 Q34 58 38 48 Q42 36 28 25Z" fill="' + GO + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M22 40 q2 -6 6 -8" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M44 30 L58 34 V44 Q58 54 44 60 Q30 54 30 44 V34Z" fill="' + G + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M38 44 l5 5 l9 -10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    /* cierre de año: calendario 31 */
    '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="12" width="48" height="46" rx="7" fill="#fff6e6" stroke="' + INK + '" stroke-width="3"/><path d="M8 19 Q8 12 15 12 H49 Q56 12 56 19 V26 H8Z" fill="' + R + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M20 6 V17 M44 6 V17" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/><text x="32" y="51" text-anchor="middle" font-family="Lilita One,Archivo,sans-serif" font-size="22" fill="' + INK + '">31</text><circle cx="50" cy="50" r="10" fill="' + G + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M45 50 l4 4 l6 -7" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ];

  /* ---------- botón (bola de Navidad) ---------- */
  function badge() {
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 V9" stroke="' + INK + '" stroke-width="2.4"/><rect x="18" y="8" width="12" height="7" rx="2" fill="' + GO + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<circle cx="24" cy="29" r="16" fill="' + R + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M9 27 Q24 33 39 27" fill="none" stroke="' + GO + '" stroke-width="3"/><path d="M11 34 Q24 40 37 34" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 3"/>' +
      '<ellipse cx="18" cy="22" rx="4" ry="2.6" fill="#fff" opacity=".75" transform="rotate(-35 18 22)"/></svg>';
  }

  /* ---------- decoración en toda la página ---------- */
  function swagSVG(w, opt) {
    opt = opt || {};
    var sw = opt.swags || 2, sag = opt.sag || 22, h = sag * 2 + 44, s = "";
    for (var j = 0; j < sw; j++) {
      var x0 = (w / sw) * j, x1 = (w / sw) * (j + 1);
      s += garland(x0, 6, x1, 6, sag, { th: opt.th || 8, step: opt.step || 15, ornEvery: opt.ornEvery || 4, ornR: opt.ornR || 6, ornDrop: opt.ornDrop || 13, br: opt.br || 3.2 });
      s += '<g transform="translate(' + f1(x1) + ' 6)"><path d="M0 0 Q-14 -12 -18 -2 Q-14 8 0 0Z M0 0 Q14 -12 18 -2 Q14 8 0 0Z" fill="' + R + '"' + st(2) + '/><path d="M-1 1 L-8 18 M1 1 L8 18" stroke="' + DR + '" stroke-width="4" stroke-linecap="round"/><circle r="4.5" fill="' + DR + '"' + st(1.8) + "/></g>";
    }
    s = '<g transform="translate(0 6)">' + s + "</g>";
    return '<svg viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" aria-hidden="true">' + s + "</svg>";
  }
  function placeSwag(host, opt) {
    var el = host.querySelector(":scope > .nv-swag");
    if (!el) { el = document.createElement("div"); el.className = "nv-swag"; el.setAttribute("aria-hidden", "true"); host.appendChild(el); }
    var w = Math.max(240, Math.round(opt.width || host.offsetWidth || window.innerWidth)), mobile = w < 640;
    el.style.left = opt.left ? opt.left + "px" : ""; el.style.right = opt.left ? "auto" : ""; el.style.width = opt.width ? w + "px" : "";
    el.innerHTML = swagSVG(w, { swags: opt.swags || (mobile ? 1 : 3), sag: mobile ? (opt.sagm || 14) : (opt.sag || 22), th: mobile ? 6 : (opt.th || 8), ornR: mobile ? 4.6 : (opt.ornR || 6), ornDrop: mobile ? 10 : 13, step: mobile ? 12 : 15 });
  }
  /* nieve dorada y blanca que cae (como el fondo rojo de copos de referencia) */
  function snow(box, n) {
    if (reduce) return;
    var c = document.createElement("div"); c.className = "nv-snow"; c.setAttribute("aria-hidden", "true");
    var s = "";
    for (var i = 0; i < n; i++) {
      var sz = 8 + (i % 5) * 4, gold = i % 3 === 0;
      s += '<i class="nv-sf' + (gold ? " g" : "") + '" style="--x:' + ((i * 37 + 11) % 100) + "%;--s:" + sz + "px;--t:" + (12 + (i % 6) * 2.2).toFixed(1) + "s;--dl:" + (-(i * 1.9) % 16).toFixed(2) + "s;--sx:" + (16 + (i % 4) * 10) + 'px">' +
        (i % 4 === 1 ? '<svg viewBox="-10 -10 20 20"><path d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2Z"/></svg>' : '<svg viewBox="-12 -12 24 24"><g fill="none" stroke-width="2" stroke-linecap="round">' + flake(10) + "</g></svg>") + "</i>";
    }
    c.innerHTML = s; box.appendChild(c);
    var set = function () { c.style.setProperty("--fall", (box.offsetHeight + 40) + "px"); };
    set(); window.addEventListener("resize", set, { passive: true });
  }
  function hanger(kind, c1) {
    if (kind === "star") return '<svg viewBox="0 0 60 130" aria-hidden="true"><path d="M30 0 V62" stroke="' + GO + '" stroke-width="1.8"/><circle cx="30" cy="90" r="30" fill="rgba(255,214,110,.28)"/><polygon points="' + star5(30, 90, 24, 10) + '" fill="' + GO + '"' + st(2.4) + '/><polygon points="' + star5(30, 89, 11, 4.6) + '" fill="#fff6c8"/></svg>';
    return '<svg viewBox="0 0 60 130" aria-hidden="true"><path d="M30 0 V66" stroke="' + INK + '" stroke-width="1.6"/><rect x="22" y="64" width="16" height="9" rx="2" fill="' + GO + '"' + st(2) + '/><circle cx="30" cy="98" r="26" fill="' + c1 + '"' + st(2.6) + "/>" +
      '<path d="M5 92 Q30 102 55 92" fill="none" stroke="' + GO + '" stroke-width="3.4"/><path d="M6 104 Q30 114 54 104" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="2 4"/><ellipse cx="20" cy="86" rx="6" ry="3.6" fill="#fff" opacity=".7" transform="rotate(-35 20 86)"/></svg>';
  }
  function gift() {
    return '<svg viewBox="0 0 110 110" aria-hidden="true"><rect x="12" y="44" width="86" height="62" rx="4" fill="' + R + '"' + st(3) + '/><rect x="48" y="44" width="14" height="62" fill="' + GO + '"' + st(2) + '/><rect x="6" y="32" width="98" height="16" rx="3" fill="' + R + '"' + st(3) + '/><rect x="48" y="32" width="14" height="16" fill="' + GO + '"' + st(2) + '/>' +
      '<path d="M55 32 Q30 2 24 20 Q28 32 55 32 Q80 2 86 20 Q82 32 55 32Z" fill="' + GO + '"' + st(2.6) + "/></svg>";
  }
  function bells() {
    function bell(cx, rot, c) { return '<g transform="rotate(' + rot + " " + cx + ' 20)"><path d="M' + (cx - 20) + " 78 Q" + (cx - 20) + " 30 " + cx + " 28 Q" + (cx + 20) + " 30 " + (cx + 20) + " 78 L" + (cx + 26) + " 86 H" + (cx - 26) + 'Z" fill="' + c + '"' + st(3) + '/><circle cx="' + cx + '" cy="92" r="7" fill="' + GO + '"' + st(2.2) + '/><path d="M' + (cx - 12) + " 50 q4 -10 10 -12" + '" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/></g>'; }
    return '<svg viewBox="0 0 120 110" aria-hidden="true">' + bell(40, -14, GO) + bell(80, 14, GO) + '<path d="M60 16 Q30 -4 26 12 Q36 22 60 16 Q84 -4 94 12 Q84 22 60 16Z" fill="' + R + '"' + st(2.6) + '/><circle cx="60" cy="16" r="6" fill="' + DR + '"' + st(2) + "/></svg>";
  }
  function velitas() {
    var s = "";
    [[26, 60, R], [55, 50, "#fff6e6"], [84, 60, G]].forEach(function (v, i) {
      s += '<rect x="' + (v[0] - 9) + '" y="' + v[1] + '" width="18" height="' + (100 - v[1]) + '" rx="3" fill="' + v[2] + '"' + st(2.6) + '/><path d="M' + v[0] + " " + v[1] + " V" + (v[1] - 6) + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<g class="nv-flame" style="animation-delay:' + (-i * 0.13) + 's"><circle cx="' + v[0] + '" cy="' + (v[1] - 14) + '" r="13" fill="rgba(255,200,80,.35)"/><path d="M' + v[0] + " " + (v[1] - 4) + " q-8 -10 0 -22 q8 12 0 22Z" + '" fill="#ffb000" stroke="#ff7a1a" stroke-width="1.6"/></g>';
    });
    return '<svg viewBox="0 0 110 110" aria-hidden="true"><ellipse cx="55" cy="102" rx="50" ry="6" fill="' + INK + '" opacity=".18"/>' + s + "</svg>";
  }
  function bunuelos() {
    return '<svg viewBox="0 0 120 100" aria-hidden="true"><ellipse cx="60" cy="78" rx="56" ry="16" fill="#fff6e6"' + st(3) + '/><ellipse cx="60" cy="74" rx="40" ry="9" fill="none" stroke="' + R + '" stroke-width="2.4" stroke-dasharray="4 4"/>' +
      '<circle cx="40" cy="60" r="17" fill="#d99236"' + st(2.6) + '/><circle cx="74" cy="60" r="17" fill="#e3a245"' + st(2.6) + '/><circle cx="57" cy="40" r="17" fill="#cf8a2e"' + st(2.6) + "/>" +
      '<path d="M34 54 q4 -4 8 -2 M68 54 q4 -4 8 -2 M51 34 q4 -4 8 -2" stroke="#fff3cf" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M60 14 q-4 -6 0 -12 M70 18 q-4 -6 0 -12" stroke="' + GO + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/></svg>';
  }
  function candy() {
    return '<svg viewBox="0 0 70 120" aria-hidden="true"><path d="M48 114 V40 Q48 14 30 14 Q14 14 14 32" fill="none" stroke="' + INK + '" stroke-width="16" stroke-linecap="round"/><path d="M48 114 V40 Q48 14 30 14 Q14 14 14 32" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M48 114 V40 Q48 14 30 14 Q14 14 14 32" fill="none" stroke="' + R + '" stroke-width="11" stroke-dasharray="7 7"/></svg>';
  }
  var DECO = [["nv-o-bob", gift], ["nv-o-ring", bells], ["nv-o-glow", velitas], ["nv-o-bob", bunuelos], ["nv-o-sway", function () { return '<svg viewBox="0 0 110 110" aria-hidden="true"><g transform="translate(55 104)">' + poinsettia(1.2) + "</g></svg>"; }], ["nv-o-sway", candy]];
  var HANG = [["ball", R], ["star"], ["ball", GO], ["ball", "#2f6bd8"], ["star"], ["ball", G]];
  function buildWide() {
    var secs = document.querySelectorAll("main .sec:not(.nv-sec):not(.fi-sec), .foot");
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("nv-run", e.isIntersecting); });
    }, { rootMargin: "120px 0px" }) : null;
    Array.prototype.forEach.call(secs, function (s, i) {
      if (s.querySelector(":scope > .nv-wide")) return;
      var L = document.createElement("div"); L.className = "nv-wide nv-only"; L.setAttribute("aria-hidden", "true");
      var isFoot = s.classList.contains("foot"), d = DECO[i % DECO.length], hg = HANG[i % HANG.length];
      var html = '<i class="nv-tex"></i><i class="nv-glow nv-glow-w"></i>';
      if (!isFoot) html += '<span class="nv-hang ' + (i % 2 ? "hl" : "hr") + '" style="animation-delay:' + (-i * 0.7) + 's">' + hanger(hg[0], hg[1]) + "</span>";
      html += '<span class="nv-obj ' + d[0] + " " + (i % 2 ? "or" : "ol") + '" style="animation-delay:' + (-i * 0.5) + 's">' + d[1]() + "</span>";
      L.innerHTML = html;
      s.classList.add("nv-host");
      s.insertBefore(L, s.firstChild);
      if (!isFoot) placeSwag(L, { swags: 3, sag: 14, th: 7, ornR: 5, sagm: 8 });
      snow(L, isFoot ? (LITE ? 8 : 24) : (LITE ? 10 : 46));
      if (io) io.observe(L); else L.classList.add("nv-run");
    });
  }
  /* ---------- personajes de Navidad: uno por sección, junto al título ---------- */
  /* ---------- personajes animados: uno por sección, junto al título ---------- */
  var PALS = [
    ["#sectores", "duende", "r"], ["#servicios", "reno", "r"], ["#campo", "muneco", "r"], [".sec.video", "papa-noel", "l"],
    ["#contacto", "campanas", "r"], ["#proceso", "velitas", "r"], ["#digital", "enano", "r"]
  ];
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Respaldo sin <video>: si el navegador (p. ej. iPhone en ahorro de energía) bloquea el autoplay, se anima la hoja de cuadros en un <canvas>
     (sin ningún botón nativo). Si luego el video logra reproducirse (primer toque), se vuelve al video. */
  var FBS = { chars: { n: 63, fps: 10, w: 216, h: 384 }, reels: { n: 38, fps: 8, w: 288, h: 360 } };
  var fbList = [], fbRaf = 0;
  function fbDraw(now) {
    fbRaf = 0; var any = false;
    fbList.forEach(function (v) {
      var c = v._fb; if (!c || !c.ok || !v._on) return; any = true;
      var k = c.cfg, t = ((now - c.t0) / 1000 * k.fps) % k.n, i = Math.floor(t), f = t - i, j = (i + 1) % k.n, x = c.ctx;
      x.globalAlpha = 1; x.drawImage(c.img, (i % 8) * k.w, Math.floor(i / 8) * k.h, k.w, k.h, 0, 0, k.w, k.h);
      if (f > .04) { x.globalAlpha = f; x.drawImage(c.img, (j % 8) * k.w, Math.floor(j / 8) * k.h, k.w, k.h, 0, 0, k.w, k.h); }
    });
    if (any) fbRaf = requestAnimationFrame(fbDraw);
  }
  function fbKick() { if (!fbRaf && fbList.length) fbRaf = requestAnimationFrame(fbDraw); }
  function startFb(v) {
    if (v._fb || !v._sheet) return;
    var cfg = v._sheet.reel ? FBS.reels : FBS.chars, cv = document.createElement("canvas");
    cv.className = "nv-fb"; cv.width = cfg.w; cv.height = cfg.h; cv.setAttribute("aria-hidden", "true");
    var c = v._fb = { cv: cv, ctx: cv.getContext("2d"), cfg: cfg, ok: false, t0: performance.now(), img: new Image() };
    c.img.onload = function () { c.ok = true; c.t0 = performance.now(); fbKick(); };
    c.img.src = "/assets/img/navidad/f/" + v._sheet.name + ".webp?v=3";
    v.parentNode.insertBefore(cv, v.nextSibling); v.style.display = "none"; fbList.push(v);
  }
  function stopFb(v) {
    var c = v._fb; if (!c) return; v._fb = null; v.style.display = "";
    if (c.cv.parentNode) c.cv.parentNode.removeChild(c.cv);
    fbList = fbList.filter(function (x) { return x !== v; });
  }
  function play(v) {
    v.muted = true; var p;
    try { p = v.play(); } catch (e) { if (v._on !== false) startFb(v); return; }
    if (p && p.catch) p.catch(function () { if (v._on !== false) startFb(v); });
    clearTimeout(v._wd);
    v._wd = setTimeout(function () {
      if (v._on === false || v._fb) return;
      if (v.paused || v.currentTime < .05) { if (v.readyState >= 2) startFb(v); else play(v); }
    }, 2200);
  }
  /* carga de videos: se precargan en segundo plano (cola de 2) apenas termina la página, los más cercanos primero; el que está a la vista salta la cola */
  var CONN = navigator.connection || {}, SAVE = !!CONN.saveData || /(^|-)2g$|3g/.test(CONN.effectiveType || "");
  var SMALL = window.matchMedia && matchMedia("(max-width:820px)").matches;
  function vsrc(base) { return base + (SMALL ? "-m" : "") + ".mp4?v=7"; }
  var Q = [], act = 0;
  function loaded(v) { return v._ld; }
  function startLoad(v) {
    if (v._ld) return; pst(v); v._ld = 1; act++; var done = false;
    var so = v.querySelector("source"); if (so && v._src && !so.getAttribute("src")) so.setAttribute("src", v._src);
    function fin() { if (done) return; done = true; act--; pump(); }
    v.preload = "auto"; v.load();
    v.addEventListener("canplaythrough", fin, { once: true }); v.addEventListener("error", fin, { once: true });
    setTimeout(fin, 9000);
  }
  /* móvil: el video que queda lejos se descarga por completo para liberar memoria (iPhone recarga la pestaña si se llena) */
  function unload(v) {
    if (!v._ld) return; v.pause(); clearTimeout(v._wd);
    var c = v._fb; stopFb(v); if (c) { c.img.onload = null; c.img.src = ""; c.cv.width = 0; }
    var so = v.querySelector("source"); if (so && so.getAttribute("src")) { v._src = so.getAttribute("src"); so.removeAttribute("src"); }
    v.removeAttribute("src"); try { v.load(); } catch (e) {} v._ld = 0;
  }
  function pump() { while (act < 2 && Q.length) { var v = Q.shift(); if (!v._ld) startLoad(v); } }
  function prefetchAll() {
    if (SAVE || SMALL) return;
    var y = window.scrollY || 0;
    Q = vis.filter(function (v) { return !v._ld; }).sort(function (a, b) {
      return Math.abs(a.getBoundingClientRect().top + y - y) - Math.abs(b.getBoundingClientRect().top + y - y);
    });
    pump();
  }
  /* las imágenes perezosas también se bajan en segundo plano, para que al hacer scroll ya estén listas */
  function warmImages() {
    if (SAVE || SMALL) return;
    var imgs = Array.prototype.slice.call(document.querySelectorAll('img[loading="lazy"]')), i = 0;
    (function step() {
      for (var n = 0; n < 3 && i < imgs.length; n++, i++) imgs[i].loading = "eager";
      if (i < imgs.length) setTimeout(step, 350);
    })();
  }
  function afterLoad(fn, delay) { var go = function () { setTimeout(fn, delay); }; if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true }); }
  var vis = [];
  var vio = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var v = e.target._v; if (!v) return; v._on = e.isIntersecting; if (e.isIntersecting) { startLoad(v); play(v); fbKick(); } else v.pause(); });
  }, { rootMargin: "200px 0px", threshold: [0, .3] }) : null;
  /* la imagen de portada del video se pide solo cuando el video se acerca (la página abre más rápido) */
  function pst(v) { var d = v && v.getAttribute("data-poster"); if (d && !v.getAttribute("poster")) v.setAttribute("poster", d); }
  var near = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var v = e.target._v; if (v && e.isIntersecting) { pst(v); startLoad(v); near.unobserve(e.target); } });
  }, { rootMargin: SMALL ? "600px 0px" : "1600px 0px" }) : null;
  var far = SMALL && "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var v = e.target._v; if (!v) return; if (e.isIntersecting) { pst(v); if (near) near.observe(e.target); } else unload(v); });
  }, { rootMargin: "1400px 0px" }) : null;
  function watch(v) {
    if (REDUCE) return; vis.push(v);
    ["loadeddata", "canplay", "stalled", "suspend"].forEach(function (t) { v.addEventListener(t, function () { if (v._on !== false) play(v); }); });
    v.addEventListener("playing", function () { clearTimeout(v._wd); stopFb(v); });
    if (vio) { v.parentNode._v = v; vio.observe(v.parentNode); if (near) near.observe(v.parentNode); if (far) far.observe(v.parentNode); } else { v._on = true; pst(v); startLoad(v); play(v); }
  }
  afterLoad(function () { prefetchAll(); warmImages(); }, 700);
  /* solo se animan las zonas que se ven: lo demás queda en pausa (menos trabajo al hacer scroll rápido) */
  var nvScan = function () {};
  (function () {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("nv-vis", e.isIntersecting); }); }, { rootMargin: "160px 0px" });
    function scan() { Array.prototype.forEach.call(document.querySelectorAll(".nv-reel,.nv-pal,.nv-host,.nv-art,.foot,#nvHero"), function (el) { if (!el._vio) { el._vio = 1; io.observe(el); } }); }
    nvScan = scan; document.documentElement.classList.add("nv-ioon");
    afterLoad(scan, 0); setTimeout(scan, 1200); setTimeout(scan, 3500);
  })();
  /* iPhone (ahorro de energía / primer toque): reintenta reproducir los videos visibles; touchend/click cuentan como gesto del usuario */
  function kick() { vis.forEach(function (v) { if ((v.paused || v._fb) && v._on) { var p; try { p = v.play(); } catch (e) { return; } if (p && p.catch) p.catch(function () {}); } }); }
  ["touchstart", "touchend", "pointerdown", "pointerup", "click", "scroll", "visibilitychange", "orientationchange"].forEach(function (t) { window.addEventListener(t, kick, { passive: true }); });
  setInterval(kick, 2500);
  /* personajes en video dentro de una ventana en arco (como las de la Puerta del Reloj); MP4 funciona en iPhone y Android */
  function buildPals() {
    PALS.forEach(function (b) {
      var s = document.querySelector(b[0]); if (!s || s.querySelector(".nv-pal.p-" + b[1])) return;
      var f = document.createElement("figure"); f.className = "nv-pal nv-only p-" + b[1] + " " + (b[2] === "l" ? "pl" : "pr");
      f.setAttribute("aria-hidden", "true");
      var src = "assets/img/navidad/" + b[1] + "-v";
      f.innerHTML = '<span class="nv-pal-win"><video muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback width="540" height="960" data-poster="' + src + '.webp?v=6"><source src="' + vsrc(src) + '" type="video/mp4"></video></span><span class="nv-pal-sill"></span>';
      var v = f.querySelector("video"); v.muted = true; v.defaultMuted = true; v._sheet = { name: b[1] + "-v", reel: false };
      s.appendChild(f); watch(v);
    });
  }
  /* ---------- postales en video: una por sección, con inclinación 3D, pausa y progreso ---------- */
  var WA = "https://wa.me/573246886824?text=";
  var REELS = [
    { sec: "#servicios", at: ".areas", v: "plaza", side: "l", k: "Canasta navideña ECODESA", h: "Todo lo que tu negocio necesita, <em>en una sola canasta.</em>",
      p: "Ambiental, SG-SST, saneamiento y gestión del riesgo con un solo equipo. Arma tu paquete de fin de año y cierra diciembre sin pendientes.",
      cta: "Arma tu canasta", msg: "Hola ECODESA, quiero armar mi paquete de servicios de fin de año.", alt: "Papá Noel con una canasta de regalos junto a su reno" },
    { sec: "#proceso", at: ".route-track", v: "camino", side: "r", k: "Vamos hasta tu negocio", h: "Llegamos a tu sede, <em>como en Navidad.</em>",
      p: "Visitamos, medimos y documentamos en tu operación. Tú sigues atendiendo la temporada alta; nosotros dejamos todo listo.",
      cta: "Agenda la visita", msg: "Hola ECODESA, quiero agendar una visita de diagnóstico en mi negocio.", alt: "Papá Noel camina por la nieve con su saco y un farol" },
    { sec: "#contacto", at: null, v: "regalo", side: "l", k: "Regalo de fin de año", h: "El mejor regalo: <em>empezar enero en regla.</em>",
      p: "Escríbenos hoy y te decimos qué le falta a tu negocio antes de la próxima visita de inspección.",
      cta: "Escríbenos por WhatsApp", msg: "Hola ECODESA, quiero cerrar el año en regla. ¿Me ayudan con un diagnóstico?", alt: "Papá Noel entrega un regalo a una niña frente a su casa" }
  ];
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  function buildReels() {
    var fine = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
    REELS.forEach(function (r) {
      var s = document.querySelector(r.sec); if (!s || s.querySelector(".nv-reel")) return;
      var src = "/assets/img/navidad/" + r.v;
      var el = document.createElement("article"); el.className = "nv-reel " + (r.side === "r" ? "rv-r" : "rv-l");
      el.innerHTML =
        '<div class="nv-reel-media"><div class="nv-reel-frame">' +
          '<video muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback width="540" height="676" data-poster="' + src + '.webp?v=6" aria-label="' + r.alt + '"><source src="' + vsrc(src) + '" type="video/mp4"></video>' +
          '<i class="nv-reel-glare" aria-hidden="true"></i><span class="nv-reel-tag" aria-hidden="true">Edición Navidad</span>' +
        '</div></div>' +
        '<div class="nv-reel-copy"><p class="nv-reel-k">' + r.k + '</p><h3 class="nv-reel-h">' + r.h + '</h3><p class="nv-reel-p">' + r.p + '</p>' +
        '<a class="btn btn-green nv-reel-cta" target="_blank" rel="noopener" href="' + WA + encodeURIComponent(r.msg) + '">' + r.cta + '</a></div>';
      var at = r.at && s.querySelector(r.at), wrap = s.querySelector(":scope > .wrap");
      if (at) at.parentNode.insertBefore(el, at); else if (wrap) wrap.insertBefore(el, wrap.firstChild); else return;
      snow(el, LITE ? 6 : 10);
      var v = el.querySelector("video"), fr = el.querySelector(".nv-reel-frame"); v.muted = true; v.defaultMuted = true; v._sheet = { name: r.v, reel: true }; watch(v);
      if (fine && !REDUCE) {
        fr.addEventListener("pointermove", function (e) {
          var b = fr.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
          fr.style.setProperty("--ry", (x * 14).toFixed(2) + "deg"); fr.style.setProperty("--rx", (-y * 12).toFixed(2) + "deg");
          fr.style.setProperty("--gx", ((x + .5) * 100).toFixed(1) + "%"); fr.style.setProperty("--gy", ((y + .5) * 100).toFixed(1) + "%");
          fr.classList.add("is-tilt");
        });
        fr.addEventListener("pointerleave", function () { fr.classList.remove("is-tilt"); fr.style.setProperty("--rx", "0deg"); fr.style.setProperty("--ry", "0deg"); });
      }
    });
  }
  function heroSwag(heroL) {
    var brand = document.querySelector(".nav-brand"), btn = document.getElementById("nvBtn") || document.getElementById("themeBtn");
    var old = heroL.querySelector(":scope > .nv-swag");
    if (!brand || !btn) return;
    var a = brand.getBoundingClientRect().right + 18, b = btn.getBoundingClientRect().left - 18, w = Math.round(b - a);
    if (w < 300) { if (old) old.remove(); return; }
    placeSwag(heroL, { left: Math.round(a), width: w, swags: w > 900 ? 2 : 1, sag: 18, th: 8 });
  }
  var built = false;
  function build() {
    if (built) return; built = true;
    var heroL = document.getElementById("nvHero");
    if (heroL) { heroSwag(heroL); snow(heroL, LITE ? 12 : 22); }
    Array.prototype.forEach.call(document.querySelectorAll(".nv-star[data-nv]"), function (p) { p.innerHTML = badge(); });
    var art = document.getElementById("nvArt");
    if (art) {
      art.insertAdjacentHTML("beforeend", '<i class="nv-glow"></i><div class="nv-scene">' + scene() + "</div>");
      if ("IntersectionObserver" in window) {
        art.classList.add("nv-io");
        new IntersectionObserver(function (es) { es.forEach(function (e) { art.classList.toggle("nv-run", e.isIntersecting); }); }, { rootMargin: "120px 0px" }).observe(art);
      }
      placeSwag(art, { swags: 3, sag: 26, th: 9, ornR: 7 });
      snow(art, LITE ? 12 : 26);
    }
    Array.prototype.forEach.call(document.querySelectorAll(".nv-card .nv-ic[data-i]"), function (el) { el.innerHTML = ICONS[+el.getAttribute("data-i")] || ""; });
    var foot = document.querySelector(".foot");
    if (foot && !foot.querySelector(".nv-foot")) { var f = document.createElement("div"); f.className = "nv-foot nv-only"; f.setAttribute("aria-hidden", "true"); foot.insertBefore(f, foot.firstChild); placeSwag(f, { swags: 3, sag: 16 }); }
    buildWide(); buildPals(); buildReels();
    var t; window.addEventListener("resize", function () {
      clearTimeout(t); t = setTimeout(function () {
        if (heroL) heroSwag(heroL);
        if (art) placeSwag(art, { swags: 3, sag: 26, th: 9, ornR: 7 });
        var ff = document.querySelector(".nv-foot"); if (ff) placeSwag(ff, { swags: 3, sag: 16 });
        Array.prototype.forEach.call(document.querySelectorAll("main .nv-wide"), function (w) { placeSwag(w, { swags: 3, sag: 14, th: 7, ornR: 5, sagm: 8 }); });
      }, 200);
    }, { passive: true });
  }
  function mountBtn() {
    var themeBtn = document.getElementById("themeBtn");
    if (!themeBtn || document.getElementById("nvBtn")) return;
    var b = document.createElement("button");
    b.type = "button"; b.id = "nvBtn"; b.className = "nv-btn"; b.title = "Edición Navidad";
    function sync() { var a = root.classList.contains("nv"); b.setAttribute("aria-pressed", a ? "true" : "false"); b.setAttribute("aria-label", a ? "Quitar edición Navidad" : "Activar edición Navidad"); }
    b.innerHTML = badge() + '<span class="nv-btn-t">Edición Navidad</span>';
    b.addEventListener("click", function () {
      var next = !root.classList.contains("nv");
      root.classList.toggle("nv", next);
      try { localStorage.setItem("ecodesa-nv", next ? "on" : "off"); } catch (e) {}
      if (next) { build(); setTimeout(nvScan, 400); }
      sync();
    });
    sync();
    themeBtn.parentNode.insertBefore(b, themeBtn);
  }
  function start() { mountBtn(); if (root.classList.contains("nv")) { build(); setTimeout(nvScan, 400); } }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
