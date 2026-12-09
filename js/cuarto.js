/* Portafolio v2 · «El cuarto»
   Cada objeto del cuarto es una sección. Al tocarlo:
   cuarto → ida (video de cámara) → pant (se enciende su pantalla)
   → grande (la pantalla crece hasta su forma: monitor, navegador, cuaderno…) → pagina.
   «Volver al cuarto» hace el camino al revés con el video al revés.

   Cada objeto tiene en assets/cuarto/: <ida>-ida.mp4, <ida>-vuelta.mp4 y <fin>.jpg (su último fotograma).
   Si un video falla, se usa un acercamiento hecho en código. */
(function () {
  var D = "assets/cuarto/";
  var MV = "?v=20261215"; // súbelo cuando cambie un video o una toma final del cuarto
  var OBJ = [
    { id: "edicion", sec: "audiovisual", nombre: "Audiovisual", sub: "la pantalla de edición", izq: true,
      hot: [56.4, 29, 9.9, 17.5], p: [50, 58], zs: 3, ida: "edicion", fin: "edicion-fin",
      // quad: las cuatro esquinas de la pantalla en la toma final (px de 1920×1072: arriba-izq, arriba-der, abajo-der, abajo-izq)
      quad: [566, 132, 1535, 85, 1523, 745, 565, 715], tipo: "pantalla", vista: null, intro: "editor" },
    { id: "web", sec: "web", nombre: "Web", sub: "la otra pantalla",
      hot: [66.4, 29, 9.2, 16.5], p: [50, 6], zs: 3, ida: "web", fin: "web-fin",
      quad: [566, 165, 1379, 192, 1379, 749, 566, 771], tipo: "pantalla", vista: null, intro: "web" },
    { id: "camara", sec: "fotografia", nombre: "Fotografía", sub: "la cámara",
      hot: [25.2, 35, 9.6, 58], p: [52, 9], zs: 2.2, ida: "camara", fin: "camara-fin",
      pant: [28.9, 25.7, 38.3, 51.8], tipo: "pantalla", vista: null, intro: "camara" },
    { id: "cuaderno", sec: "diseno", nombre: "Diseño", sub: "el cuaderno",
      hot: [60.3, 43.6, 6.8, 5], p: [50, 55], zs: 4, ida: "cuaderno", fin: "cuaderno-fin",
      pant: [18.6, 10, 61.4, 74.5], tipo: "papel", vista: null, intro: "cuaderno" },
    { id: "retrato", sec: "sobre-mi", nombre: "Sobre mí", sub: "mi retrato", izq: true,
      hot: [35.4, 9.4, 7, 21.8], p: [50, 45], zs: 3, ida: "retrato", fin: "retrato-fin",
      pant: [35.25, 10.6, 29.95, 77.8], tipo: "foto", vista: "assets/img/retrato-cuadro.webp" },
    { id: "celular", sec: "contacto", nombre: "Contacto", sub: "el celular",
      hot: [72, 50.6, 4.8, 4], p: [50, 50], zs: 5, ida: "celular", fin: "celular-fin",
      pant: [40.89, 13.62, 18.33, 73.13], tipo: "cel", vista: null },
    // tocarlo a él también lleva a «Sobre mí», con la misma toma del retrato
    { id: "alex", como: "retrato", sec: "sobre-mi", nombre: "Sobre mí", sub: "ese soy yo", sinPunto: true,
      hot: [44, 27.5, 12, 50], p: [62, 18] }
  ];
  var POR_ID = {}, POR_SEC = {};
  OBJ.forEach(function (o) {
    POR_ID[o.id] = o; if (!o.como) POR_SEC[o.sec] = o;
    // con esquinas medidas, el rectángulo de la pantalla es el que las encierra
    if (o.quad) {
      var q = o.quad, x0 = Math.min(q[0], q[6]), x1 = Math.max(q[2], q[4]), y0 = Math.min(q[1], q[3]), y1 = Math.max(q[5], q[7]);
      o.pant = [x0 / 19.2, y0 / 10.72, (x1 - x0) / 19.2, (y1 - y0) / 10.72];
    }
  });

  var cuarto = document.getElementById("cuarto");
  var toma = document.getElementById("toma");
  var escena = document.getElementById("escena");
  var loop = document.getElementById("loop");
  var fin = document.getElementById("fin");
  var ida = document.getElementById("ida");
  var vuelta = document.getElementById("vuelta");
  var pantalla = document.getElementById("pantalla");
  var ptImg = pantalla.querySelector(".pt-img");
  var pagina = document.getElementById("pagina");
  var pgFondo = document.getElementById("pgFondo");
  var disp = document.getElementById("disp");
  var dispScroll = document.getElementById("dispScroll");
  var cuerpo = document.getElementById("cuerpo");
  var capaObj = document.getElementById("objetos");
  var indice = document.getElementById("indice");
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var RATE = 1.2;
  var actual = null, timers = [];

  function fase(f) { cuarto.setAttribute("data-fase", f); }
  function es(f) { return cuarto.getAttribute("data-fase") === f; }
  function luego(ms, fn) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function limpiar() { timers.forEach(clearTimeout); timers = []; }
  function base(o) { return o.como ? POR_ID[o.como] : o; }
  function pct(v) { return v + "%"; }

  /* el contorno de cada objeto, calcado sobre la toma (en % de 1920×1072): se ilumina al pasar por encima.
     Varias piezas por objeto (la cámara: cuerpo, cabeza y tres patas); el filtro dibuja solo el borde de su unión */
  var FORMAS = {
    edicion: [[56.5, 28.9, 66.4, 29.3, 66.2, 43.4, 56.5, 42.3]],
    web: [[66.3, 29.3, 75.6, 29.6, 75.4, 45.6, 66.2, 43.8]],
    retrato: [[35.4, 9.1, 42.3, 10.4, 42.5, 31.6, 35.8, 32.4]],
    cuaderno: [[61.4, 43.7, 66.6, 45.0, 67.0, 45.6, 64.8, 49.6, 60.6, 48.6, 59.1, 47.5]],
    celular: [[71.5, 53.0, 72.0, 52.75, 74.6, 52.45, 75.85, 53.05, 75.8, 53.5, 73.0, 54.2, 71.6, 53.75]],
    camara: [
      [25.8, 37.0, 26.2, 36.4, 27.4, 36.2, 27.7, 35.8, 28.5, 35.8, 28.8, 36.4, 30.0, 36.6, 33.6, 36.2, 34.2, 36.8, 34.2, 41.6, 33.6, 42.2, 30.2, 42.2, 29.6, 43.4, 25.8, 43.4, 25.6, 40],
      [26.2, 43.4, 29.6, 43.4, 29.6, 44.8, 29.4, 45.2, 29.5, 50.1, 29.7, 52, 30.4, 52.2, 30.5, 54.2, 26.6, 54.2, 26.8, 52.2, 27.4, 52, 27.4, 49.0, 26.5, 48.8, 26.5, 47.4, 27.4, 47.3, 27.4, 45.2, 26.2, 44.8],
      [26.5, 53.5, 27.7, 53.5, 24.2, 76, 20.3, 100, 18.9, 100, 22.5, 76],
      [28.0, 53, 29.2, 53, 29.6, 92.5, 29.3, 93.4, 28.9, 93.4, 28.8, 85, 28.2, 70.5],
      [29.4, 53.2, 30.5, 53.2, 35.3, 74.4, 40.0, 99, 39.6, 100, 39.1, 100, 33.8, 74.6]
    ]
  };
  var NS = "http://www.w3.org/2000/svg";
  var siluetas = document.createElementNS(NS, "svg");
  siluetas.setAttribute("class", "siluetas"); siluetas.setAttribute("viewBox", "0 0 1920 1072");
  siluetas.setAttribute("preserveAspectRatio", "none"); siluetas.setAttribute("aria-hidden", "true");
  siluetas.innerHTML = '<defs><filter id="borde" x="-5%" y="-5%" width="110%" height="110%">' +
    '<feMorphology in="SourceAlpha" operator="dilate" radius="3" result="gordo"/>' +
    '<feComposite in="gordo" in2="SourceAlpha" operator="out" result="aro"/>' +
    '<feFlood flood-color="#F2C572"/><feComposite in2="aro" operator="in" result="linea"/>' +
    '<feGaussianBlur in="linea" stdDeviation="7" result="brillo"/>' +
    '<feMerge><feMergeNode in="brillo"/><feMergeNode in="linea"/></feMerge></filter></defs>' +
    Object.keys(FORMAS).map(function (id) {
      return '<g class="sil" id="sil-' + id + '" filter="url(#borde)">' + FORMAS[id].map(function (p) {
        var pts = []; for (var i = 0; i < p.length; i += 2) pts.push((p[i] * 19.2).toFixed(1) + "," + (p[i + 1] * 10.72).toFixed(1));
        return '<polygon points="' + pts.join(" ") + '"/>';
      }).join("") + "</g>";
    }).join("");
  capaObj.appendChild(siluetas);
  function silueta(o, si) { if (o.sinPunto) return; var g = document.getElementById("sil-" + (o.como || o.id)); if (g) g.classList.toggle("on", si); }

  /* ---------- objetos e índice ---------- */
  OBJ.forEach(function (o) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "obj" + (o.izq ? " izq" : "") + (o.sinPunto ? " sin-punto" : "");
    b.id = "obj-" + o.id;
    b.dataset.obj = o.id;
    b.style.cssText = "--x:" + pct(o.hot[0]) + ";--y:" + pct(o.hot[1]) + ";--w:" + pct(o.hot[2]) + ";--h:" + pct(o.hot[3]) + ";--px:" + pct(o.p[0]) + ";--py:" + pct(o.p[1]);
    b.setAttribute("aria-label", o.nombre + ": " + o.sub);
    if (o.sinPunto) b.tabIndex = -1; // por teclado se llega con el retrato
    b.innerHTML = (o.sinPunto ? "" : '<span class="punto" aria-hidden="true"></span>') +
      '<span class="rotulo" aria-hidden="true"><i></i><b>' + o.nombre + "<small>" + o.sub + "</small></b></span>";
    b.addEventListener("click", function () { ir(o.sec); });
    b.addEventListener("mouseenter", function () { foco(o); rozar(o); });
    b.addEventListener("focus", function () { foco(o); });
    b.addEventListener("mouseleave", function () { sinFoco(o); });
    b.addEventListener("blur", function () { sinFoco(o); });
    capaObj.appendChild(b);
  });
  window.Paginas.secciones.forEach(function (s) {
    var o = POR_SEC[s.id];
    var b = document.createElement("button");
    b.type = "button"; b.textContent = s.nombre; b.dataset.sec = s.id;
    b.addEventListener("click", function () { ir(s.id); });
    b.addEventListener("mouseenter", function () { if (o) { foco(o); par(o, true); rozar(o); } });
    b.addEventListener("mouseleave", function () { sinFoco(); if (o) par(o, false); });
    indice.appendChild(b);
  });
  // en el menú se marca la sección donde estás
  function marcar(sec) {
    [].forEach.call(indice.children, function (b) {
      if (b.dataset.sec === sec) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
  }
  function par(o, si) { var el = document.getElementById("obj-" + o.id); if (el) el.classList.toggle("par", si); silueta(o, si); }

  /* el sonido: un roce al pasar por un objeto (una vez por objeto, no en cada pixel) */
  var S = window.Sonido || { tocar: function () {}, abrir: function () {} };
  var rozado = null, rozadoT = 0;
  function rozar(o) {
    if (!es("cuarto")) return;
    var id = o.sinPunto ? o.como : o.id, ahora = Date.now();
    if (id === rozado && ahora - rozadoT < 1200) return;
    rozado = id; rozadoT = ahora;
    S.tocar("roce");
  }

  /* la luz sigue al objeto que tocas */
  function foco(o) {
    toma.style.setProperty("--lx", pct(o.hot[0] + o.hot[2] * o.p[0] / 100));
    toma.style.setProperty("--ly", pct(o.hot[1] + o.hot[3] * o.p[1] / 100));
    cuarto.classList.add("hay-foco");
    silueta(o, true);
  }
  function sinFoco(o) {
    cuarto.classList.remove("hay-foco");
    if (o && o.id) silueta(o, false);
    else [].forEach.call(siluetas.querySelectorAll(".sil.on"), function (g) { g.classList.remove("on"); });
  }

  /* al entrar: un foco presenta cada objeto, uno por uno */
  function presentar() {
    if (quieto) return;
    [].slice.call(capaObj.querySelectorAll(".obj:not(.sin-punto)")).forEach(function (b, i) {
      var o = POR_ID[b.dataset.obj];
      setTimeout(function () {
        b.classList.add("presenta");
        silueta(o, true);
        setTimeout(function () { if (!b.matches(":hover,:focus-visible")) silueta(o, false); }, 1000);
      }, 900 + i * 650);
    });
  }

  /* el loop de Alex editando */
  function arrancarLoop() {
    if (quieto) return;
    var p = loop.play();
    if (p && p.catch) p.catch(function () {});
  }
  loop.addEventListener("playing", function () { loop.classList.add("on"); });

  /* en el celular el cuarto se desliza: arranca centrado en el escritorio */
  function vertical() { return window.matchMedia("(max-aspect-ratio: 1/1)").matches; }
  function centrar(enObj, suave) {
    if (!vertical()) return;
    var w = toma.offsetWidth, v = cuarto.clientWidth;
    var x = enObj ? (enObj.hot[0] + enObj.hot[2] / 2) / 100 * w - v / 2 : (w - v) / 2;
    cuarto.scrollTo({ left: Math.max(0, Math.min(w - v, x)), behavior: suave ? "smooth" : "auto" });
  }

  /* ---------- la forma final de cada página ----------
     Casi pantalla completa; alrededor se ve el cuarto desenfocado.
     El celular es un teléfono angosto en el centro. */
  function destino(o) {
    var W = window.innerWidth, H = window.innerHeight;
    var m = W < 640 ? 6 : Math.round(Math.max(14, Math.min(W, H) * 0.035));
    // el chat se monta sobre la pantalla del celular que está en la foto
    if (o.tipo === "cel") return medirPantalla(o);
    // arriba queda una franja para «Volver al cuarto» y el menú (en el celular el menú va abajo y deja la suya)
    var arriba, abajo = m, ri = indice.getBoundingClientRect();
    if (vertical()) { arriba = 58; abajo = Math.max(m, H - ri.top + 8); }
    else arriba = Math.max(m, Math.round(Math.max(ri.bottom, 54) + 12));
    return { left: m, top: arriba, width: W - 2 * m, height: H - arriba - abajo };
  }
  // el fondo de la página es la misma toma desenfocada, en el mismo sitio y escala: al aparecer la página no se mueve
  function ponFondo() {
    var t = toma.getBoundingClientRect();
    pgFondo.style.inset = "auto";
    ["left", "top", "width", "height"].forEach(function (k) { pgFondo.style[k] = t[k] + "px"; });
    pgFondo.style.backgroundSize = "100% 100%";
  }
  function ponDisp(o) {
    var r = destino(o);
    ["left", "top", "width", "height"].forEach(function (k) { disp.style[k] = r[k] + "px"; });
    disp.style.setProperty("--dw", r.width + "px");
  }
  // si la página marca dónde debe caer la pantalla (la foto del cuadro), crece hasta ahí
  function llegada(o) {
    var el = pagina.querySelector("[data-llegada]");
    if (el) {
      var r = el.getBoundingClientRect(), v = dispScroll.getBoundingClientRect();
      // si lo marcado es más alto que lo que se ve (el cuaderno), se llega solo a la parte visible
      var abajo = Math.min(r.bottom, v.bottom, window.innerHeight);
      if (r.width > 0 && abajo - r.top > 0) return { left: r.left, top: r.top, width: r.width, height: abajo - r.top };
    }
    return destino(o);
  }

  /* ---------- la pantalla del objeto ---------- */
  function prepararPantalla(o) {
    pantalla.classList.toggle("papel", o.tipo === "papel");
    pantalla.classList.toggle("foto", o.tipo === "foto");
    pantalla.classList.toggle("cel", o.tipo === "cel");
    ["x", "y", "w", "h"].forEach(function (k, i) { pantalla.style.setProperty("--" + k, pct(o.pant[i])); });
    ptImg.style.backgroundImage = o.vista ? "url(" + o.vista + ")" : "none";
    pantalla.classList.remove("enciende");
    pantalla.setAttribute("data-intro", o.intro || "");
    medidas(o);
    ptImg.innerHTML = o.tipo === "cel" ? '<p class="pt-cel">Hablemos<small>+57 304 296 9936</small></p>' : intro(o.intro, o);
    // la sala se desenfoca mientras la pantalla crece, igual que el fondo de la página
    cuarto.classList.toggle("desenfoca", o.tipo !== "cel");
    torcer(o);
  }
  // la pantalla dibuja la app a la medida final: 1 unidad = 1 px cuando ya creció
  function medidas(o) {
    var W = window.innerWidth;
    pantalla.style.setProperty("--fw", Math.round(destino(o).width));
    pantalla.style.setProperty("--pl", Math.round(Math.max(16, Math.min(64, W * 0.05))));
    pantalla.style.setProperty("--fs", Math.round(Math.max(38.4, Math.min(80, W * 0.06))));
    // las medidas de la ventana, para que la vista previa de la cámara calce con la página de Fotografía
    pantalla.style.setProperty("--vw", W); pantalla.style.setProperty("--vh", window.innerHeight);
  }
  /* lo que se ve en la pantalla del objeto antes de crecer: la app que se abre, la cámara que se enciende */
  function intro(tipo, o) {
    var P = window.PORTFOLIO;
    var secs = window.Paginas.secciones;
    function menu(actual) { return secs.map(function (s) { return "<span" + (s.id === actual ? ' class="on"' : "") + ">" + s.nombre + "</span>"; }).join(""); }
    // el navegador: las mismas barras que la página, y el contenido cargando
    if (tipo === "web") return '<div class="it-web"><div class="it-ventana">' +
      '<div class="it-tabs"><span class="it-luces"><i></i><i></i><i></i></span><span class="it-pest">' + P.web[0].titulo + '</span></div>' +
      '<div class="it-barra"><span class="it-url">' + P.web[0].url.replace(/^https?:\/\//, "").replace(/\/$/, "") + '</span></div>' +
      '<div class="it-pag"><span class="it-carga"></span><div class="it-col"><b class="it-k"></b><b class="it-h"></b><b class="it-h dos"></b><b class="it-l"></b><b class="it-l dos"></b></div></div></div></div>';
    // el programa de edición abre con su pantalla de carga
    if (tipo === "editor") return '<div class="it-ed">' + window.Paginas.tarjetaSplash() + "</div>";
    // la cámara se enciende en reproducción, con la primera foto a pantalla completa (como la página)
    if (tipo === "camara") {
      var f = P.fotografia, a0 = f.artistica[0];
      return '<div class="it-cam"><div class="it-osd"><span class="it-modo">▶ Reproducción</span><span class="it-chips"><span class="on">Artística <small>' + f.artistica.length + "</small></span><span>Institucional <small>" + f.institucional.length + "</small></span></span>" +
        '</div><div class="it-heroe"><i class="it-foto" style="background-image:url(' + a0.src + ')"></i><div class="it-cap"><span class="it-k2">Fotografía · Artística</span><span class="it-tt">Calle, música, oficios y plazas de mercado.</span><span class="it-tira">' +
        f.artistica.map(function (x, i) { return '<i' + (i ? "" : ' class="on"') + ' style="background-image:url(' + x.m + ");transition-delay:" + (200 + i * 30) + 'ms"></i>'; }).join("") + "</span></div></div>" +
        '<div class="it-pie"><span>01 / ' + f.artistica.length + "</span></div></div>";
    }
    // el retrato: arranca siendo la foto del cuadro tal cual (recorte de la toma final) y se funde con la de la página al salir
    if (o && o.tipo === "foto") {
      var pf = o.pant;
      return '<i class="pt-marco" style="background-image:url(' + D + o.fin + ".jpg" + MV + ");background-size:" +
        (10000 / pf[2]) + "% " + (10000 / pf[3]) + "%;background-position:" + (pf[0] / (100 - pf[2]) * 100) + "% " + (pf[1] / (100 - pf[3]) * 100) + '%"></i>';
    }
    // el cuaderno: sus hojas de la foto se vuelven las dos páginas
    if (tipo === "cuaderno") {
      var px = o.pant;
      return '<div class="it-cu"><i class="it-cu-hojas"><b></b><b></b></i><i class="it-cu-foto" style="background-image:url(' + D + o.fin + ".jpg" + MV + ");background-size:" +
        (10000 / px[2]) + "% " + (10000 / px[3]) + "%;background-position:" + (px[0] / (100 - px[2]) * 100) + "% " + (px[1] / (100 - px[3]) * 100) + '%"></i></div>';
    }
    return "";
  }
  var ESPERA = { web: 950, editor: 950, camara: 950 };
  function encender() { pantalla.getBoundingClientRect(); pantalla.classList.add("enciende"); }
  function pon(r) { ["left", "top", "width", "height"].forEach(function (k) { pantalla.style[k] = r[k] + "px"; }); pantalla.style.transform = ""; }

  /* ---------- la pantalla calza con la de la foto ----------
     Los monitores se ven de lado: su pantalla es un trapecio. La pantalla del objeto se tuerce
     (matrix3d) para caer justo en sus cuatro esquinas, y se va enderezando mientras crece. */
  // homografía que lleva el rectángulo 0,0–W,H a los puntos p (arriba-izq, arriba-der, abajo-der, abajo-izq)
  function homografia(W, H, p) {
    var x0 = p[0], y0 = p[1], x1 = p[2], y1 = p[3], x2 = p[4], y2 = p[5], x3 = p[6], y3 = p[7];
    var dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    var den = dx1 * dy2 - dx2 * dy1, g = 0, h = 0;
    if (Math.abs(den) > 1e-9) { g = (dx3 * dy2 - dx2 * dy3) / den; h = (dx1 * dy3 - dx3 * dy1) / den; }
    var a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
    var m = [a / W, d / W, 0, g / W, b / H, e / H, 0, h / H, 0, 0, 1, 0, x0, y0, 0, 1];
    return "matrix3d(" + m.map(function (v) { return +v.toFixed(8); }).join(",") + ")";
  }
  // las cuatro esquinas de la pantalla del objeto, en px de la ventana
  function esquinas(o) {
    var t = toma.getBoundingClientRect(), sx = t.width / 1920, sy = t.height / 1072;
    var q = o.quad || (function (p) {
      var x = p[0] * 19.2, y = p[1] * 10.72, w = p[2] * 19.2, h = p[3] * 10.72;
      return [x, y, x + w, y, x + w, y + h, x, y + h];
    })(o.pant);
    return q.map(function (v, i) { return i % 2 ? t.top + v * sy : t.left + v * sx; });
  }
  function rectQuad(r) { return [r.left, r.top, r.left + r.width, r.top, r.left + r.width, r.top + r.height, r.left, r.top + r.height]; }
  // sobre el cuarto (antes de crecer): la pantalla ocupa el rectángulo que encierra las esquinas y se tuerce hasta ellas
  function torcer(o) {
    if (!o.quad) { pantalla.style.transform = ""; return; }
    var W = toma.offsetWidth * o.pant[2] / 100, H = toma.offsetHeight * o.pant[3] / 100;
    var bx = o.pant[0] * 19.2, by = o.pant[1] * 10.72, bw = o.pant[2] * 19.2, bh = o.pant[3] * 10.72;
    pantalla.style.transformOrigin = "0 0";
    pantalla.style.transform = homografia(W, H, o.quad.map(function (v, i) { return i % 2 ? (v - by) / bh * H : (v - bx) / bw * W; }));
  }
  // un cuadro de la animación: la caja es la que encierra las esquinas y se tuerce hasta ellas
  function ponQuad(q) {
    var xs = [q[0], q[2], q[4], q[6]], ys = [q[1], q[3], q[5], q[7]];
    var l = Math.min.apply(0, xs), t = Math.min.apply(0, ys), W = Math.max.apply(0, xs) - l, H = Math.max.apply(0, ys) - t;
    ["left", "top", "width", "height"].forEach(function (k, i) { pantalla.style[k] = [l, t, W, H][i] + "px"; });
    pantalla.style.transformOrigin = "0 0";
    pantalla.style.transform = homografia(W, H, q.map(function (v, i) { return i % 2 ? v - t : v - l; }));
  }
  // la misma curva que el resto del cuarto (--ease: cubic-bezier(.7,0,.2,1))
  function curva(x) {
    var lo = 0, hi = 1, t = x;
    for (var i = 0; i < 18; i++) {
      t = (lo + hi) / 2;
      var bx = 3 * (1 - t) * (1 - t) * t * .7 + 3 * (1 - t) * t * t * .2 + t * t * t;
      if (bx < x) lo = t; else hi = t;
    }
    return 3 * (1 - t) * t * t + t * t * t;
  }
  var anim = 0;
  function animarQuad(de, a, ms, listo) {
    var id = ++anim, t0 = performance.now(), hecho = false;
    function paso(ahora) {
      if (id !== anim || hecho) return;
      var k = ms ? Math.min(1, ((ahora || performance.now()) - t0) / ms) : 1, e = curva(k);
      ponQuad(de.map(function (v, i) { return v + (a[i] - v) * e; }));
      if (k < 1) requestAnimationFrame(paso); else { hecho = true; listo(); }
    }
    requestAnimationFrame(paso);
    // si la pestaña está oculta no hay cuadros: se termina igual
    setTimeout(function () { if (id === anim && !hecho) { t0 = -1e9; paso(performance.now()); } }, ms + 250);
  }
  // la foto del cuadro primero se queda en su sitio un momento y luego sale hacia la página
  var QUIETA = { foto: 380 };
  function crecer(o, listo) {
    ponDisp(o); // el cuarto pudo moverse (celular) desde que se abrió
    ponFondo();
    var de = esquinas(o);
    document.body.appendChild(pantalla); // fuera de .toma: su transform rompe el position:fixed
    pantalla.classList.add("crece");
    cuarto.classList.add("borroso");
    ponQuad(de);
    var pausa = quieto ? 0 : (QUIETA[o.tipo] || 0);
    luego(pausa, function () {
      pantalla.classList.add("lleno");
      animarQuad(de, rectQuad(llegada(o)), quieto ? 0 : 1000, function () {
        pon(llegada(o));
        listo();
      });
    });
  }
  function encoger(o, listo) {
    pantalla.classList.remove("lleno");
    cuarto.classList.remove("borroso");
    var r = pantalla.getBoundingClientRect();
    animarQuad(rectQuad(r), esquinas(o), quieto ? 0 : 1000, function () {
      pantalla.classList.remove("crece");
      ["left", "top", "width", "height"].forEach(function (k) { pantalla.style[k] = ""; });
      toma.appendChild(pantalla);
      torcer(o);
      listo();
    });
  }

  /* ---------- entrar a un objeto ---------- */
  function abrir(o, sub, directo) {
    var b = base(o);
    actual = { o: o, b: b, sec: o.sec };
    marcar(o.sec);
    limpiar(); sinFoco();
    window.Paginas.render(o.sec, sub, cuerpo);
    pgFondo.style.backgroundImage = "url(" + D + b.fin + ".jpg" + MV + ")";
    ponDisp(b);
    fin.src = D + b.fin + ".jpg" + MV;
    prepararPantalla(b);
    if (b.ida) { vuelta.src = D + b.ida + "-vuelta.mp4" + MV; vuelta.preload = "auto"; }

    if (directo || quieto) {
      fin.classList.add("ya");
      fase("pant");
      encender();
      luego(quieto ? 200 : 50, function () { fase("grande"); crecer(b, mostrar); });
      return;
    }
    centrar(null, true);
    fase("ida");
    S.tocar("aire");
    if (b.ida) {
      ida.src = D + b.ida + "-ida.mp4" + MV;
      ida.playbackRate = RATE;
      ida.onplaying = function () { ida.classList.add("on"); };
      ida.onended = llegar;
      ida.onerror = function () { vuelo(b); };
      var p = ida.play();
      if (p && p.catch) p.catch(function () { vuelo(b); });
    } else {
      vuelo(b);
    }
  }
  // respaldo si un video no carga: un acercamiento hacia el objeto que se funde con su toma final
  function vuelo(b) {
    escena.style.setProperty("--ox", pct(b.hot[0] + b.hot[2] / 2));
    escena.style.setProperty("--oy", pct(b.hot[1] + b.hot[3] / 2));
    toma.style.setProperty("--zs", b.zs || 3);
    toma.classList.add("vuela");
    luego(2000, llegar);
  }
  function llegar() {
    if (!es("ida")) return;
    limpiar();
    fin.classList.add("ya");
    toma.classList.remove("vuela");
    ida.classList.remove("on");
    loop.pause();
    fase("pant");
    encender();
    // con app que se abre, se le da un momento antes de crecer
    luego(ESPERA[actual.b.intro] || 650, function () { fase("grande"); crecer(actual.b, mostrar); });
  }
  function saltar() {
    if (!es("ida")) return;
    ida.pause();
    llegar();
  }
  function enfocarVolver() {
    var v = pagina.querySelector("[data-volver]");
    if (v) v.focus({ preventScroll: true });
  }
  function mostrar() {
    S.abrir(pagina.getAttribute("data-skin"));
    pagina.classList.add("on");
    if (window.Paginas.alMostrar) window.Paginas.alMostrar();
    pagina.setAttribute("aria-hidden", "false");
    fase("pagina");
    dispScroll.scrollTop = 0;
    enfocarVolver();
    luego(quieto ? 0 : 650, function () { pantalla.style.opacity = "0"; });
    alDia();
  }

  /* ---------- volver al cuarto ---------- */
  // si la interna está deslizada hacia abajo, primero sube a su inicio y desde ahí se va
  var subiendo = false;
  function subirYCerrar() {
    if (subiendo) return;
    var y = dispScroll.scrollTop;
    if (quieto || y < 4) { cerrar(true); return; }
    subiendo = true;
    dispScroll.style.scrollBehavior = "auto"; // el scroll suave del CSS retrasaría cada paso
    var t0 = performance.now(), dur = Math.min(700, 260 + y * 0.12);
    (function paso() {
      var k = Math.min(1, Math.max(0, (performance.now() - t0) / dur)), e = 1 - Math.pow(1 - k, 3);
      dispScroll.scrollTop = y * (1 - e);
      if (k < 1) setTimeout(paso, 16); // con setTimeout sigue aunque la pestaña no pinte
      else { dispScroll.scrollTop = 0; dispScroll.style.scrollBehavior = ""; subiendo = false; luego(120, function () { cerrar(true); }); }
    })();
  }
  function cerrar(arriba) {
    if (!es("pagina") || !actual) return;
    if (!arriba) { subirYCerrar(); return; }
    window.Paginas.salir(true);
    var b = actual.b, o = actual.o;
    var r = llegada(b);
    // la pantalla vuelve entera y sin fundido debajo de la página: al irse la página no se ve el fondo a través
    pantalla.style.transition = "none"; pon(r); pantalla.style.opacity = ""; pantalla.getBoundingClientRect(); pantalla.style.transition = "";
    pagina.classList.remove("on");
    pagina.setAttribute("aria-hidden", "true");
    fase("grande");
    luego(quieto ? 0 : 450, function () { encoger(b, function () {
      fase("pant");
      pantalla.classList.remove("enciende"); // la app se cierra, la cámara se apaga
      luego(quieto ? 0 : (ESPERA[b.intro] ? 550 : 300), function () {
        fase("vuelta"); // la pantalla se apaga (se funde) antes de que la cámara se mueva
        S.tocar("aire", true);
        if (quieto) { terminar(o); return; }
        luego(420, function () {
          if (b.ida) {
            vuelta.currentTime = 0; vuelta.playbackRate = RATE;
            vuelta.onplaying = function () { vuelta.classList.add("on"); }; // la foto final queda debajo hasta terminar: así no se cuela el plano general
            vuelta.onended = function () { terminar(o); };
            vuelta.onerror = function () { regreso(b, o); };
            var p = vuelta.play();
            if (p && p.catch) p.catch(function () { regreso(b, o); });
          } else regreso(b, o);
        });
      });
    }); });
  }
  function regreso(b, o) {
    escena.style.setProperty("--ox", pct(b.hot[0] + b.hot[2] / 2));
    escena.style.setProperty("--oy", pct(b.hot[1] + b.hot[3] / 2));
    toma.style.setProperty("--zs", b.zs || 3);
    // se arranca desde el acercamiento, sin animar, y se suelta hacia el cuarto
    toma.classList.add("vuela");
    escena.style.transition = "none"; fin.style.transition = "none";
    fin.classList.remove("ya");
    toma.getBoundingClientRect();
    escena.style.transition = ""; fin.style.transition = "";
    toma.classList.add("regresa");
    toma.classList.remove("vuela");
    luego(1750, function () { terminar(o); });
  }
  function terminar(o) {
    toma.classList.remove("regresa", "vuela");
    // el loop arranca desde su primer fotograma, que es el último de la vuelta
    // y la vuelta no se suelta hasta que el loop ya está en ese fotograma
    var suelto = false;
    function soltar() { if (suelto) return; suelto = true; vuelta.classList.remove("on"); }
    loop.addEventListener("seeked", soltar, { once: true });
    setTimeout(soltar, 400);
    try { loop.currentTime = 0; } catch (e) { soltar(); }
    fin.classList.remove("ya");
    fase("cuarto");
    arrancarLoop();
    if (vertical()) centrar(base(o), false);
    var el = document.getElementById("obj-" + (o.sinPunto ? o.como : o.id));
    if (el) el.focus({ preventScroll: true });
    actual = null;
    marcar(null);
    alDia();
  }
  // si la dirección cambió mientras corría una transición, se sigue hasta ella
  function alDia() {
    setTimeout(function () {
      var r = leer();
      if (es("cuarto") && POR_SEC[r.sec]) rutear(false);
      else if (es("pagina") && actual && !POR_SEC[r.sec]) cerrar();
      else if (es("pagina") && actual && r.sec !== actual.sec) cambiar(r.sec, r.sub);
    }, 0);
  }

  /* ---------- cambiar de sección estando en una página ---------- */
  // de una interna a otra sin pasar por el cuarto: la interna se desvanece, la nueva se arma ya con su forma
  // (sin estirar el aparato viejo) y aparece, mientras el fondo se funde de una toma a la otra
  var cambioT = null;
  function cambiar(sec, sub) {
    var o = POR_SEC[sec];
    if (!o) return;
    if (actual && actual.sec === sec) { window.Paginas.render(sec, sub, cuerpo); dispScroll.scrollTop = 0; S.dentro && S.dentro(pagina.getAttribute("data-skin")); return; }
    clearTimeout(cambioT);
    S.tocar("barrido");
    window.Paginas.salir();
    pagina.classList.add("cambia");
    actual = { o: o, b: o, sec: sec };
    marcar(sec);
    cambioT = setTimeout(function () {
      if (o.tipo === "cel") centrar(null, false);
      // el fondo de antes se queda encima un momento y se desvanece sobre el nuevo
      [].forEach.call(pagina.querySelectorAll(".pg-fondo-viejo"), function (v) { v.parentNode.removeChild(v); });
      // desde el celular lo que se ve es la foto nítida del cuarto: esa es la que se queda encima y se desvanece
      var deCel = pagina.getAttribute("data-skin") === "celular";
      var viejo = pgFondo.cloneNode(false);
      viejo.removeAttribute("id"); viejo.classList.add("pg-fondo-viejo");
      if (deCel) {
        var tr = toma.getBoundingClientRect();
        viejo.classList.add("nitido"); viejo.style.inset = "auto";
        ["left", "top", "width", "height"].forEach(function (k) { viejo.style[k] = tr[k] + "px"; });
        viejo.style.backgroundImage = "url(" + fin.src + ")";
      }
      pgFondo.parentNode.insertBefore(viejo, pgFondo.nextSibling);
      fin.src = D + o.fin + ".jpg" + MV;
      prepararPantalla(o);
      pantalla.classList.add("enciende");
      window.Paginas.render(sec, sub, cuerpo);
      disp.style.transition = "none"; ponDisp(o); disp.getBoundingClientRect(); disp.style.transition = "";
      if (o.ida) { vuelta.src = D + o.ida + "-vuelta.mp4" + MV; }
      pgFondo.style.backgroundImage = "url(" + D + o.fin + ".jpg" + MV + ")";
      ponFondo();
      // el fondo nuevo ya está puesto debajo del viejo: no se funde por su cuenta (eso dejaba ver la foto nítida)
      pgFondo.style.transition = "none"; pgFondo.getBoundingClientRect(); pgFondo.style.transition = "";
      dispScroll.scrollTop = 0;
      pon(llegada(o));
      if (viejo) {
        viejo.getBoundingClientRect();
        viejo.style.opacity = "0";
        setTimeout(function () { if (viejo.parentNode) viejo.parentNode.removeChild(viejo); }, quieto ? 0 : 900);
      }
      pagina.classList.remove("cambia");
      S.abrir(pagina.getAttribute("data-skin"));
      if (window.Paginas.alMostrar) window.Paginas.alMostrar();
      enfocarVolver();
    }, quieto ? 0 : 340);
  }
  function medirPantalla(o) {
    var t = toma.getBoundingClientRect();
    return { left: t.left + t.width * o.pant[0] / 100, top: t.top + t.height * o.pant[1] / 100, width: t.width * o.pant[2] / 100, height: t.height * o.pant[3] / 100 };
  }

  /* ---------- rutas: #/seccion  y  #/seccion/algo ---------- */
  function leer() {
    var h = location.hash.replace(/^#\/?/, "").split("/");
    return { sec: h[0] || "", sub: h.slice(1).join("/") || "" };
  }
  function ir(sec) { location.hash = "#/" + sec; }
  window.addEventListener("hashchange", function () { rutear(false); });
  function rutear(primera) {
    var r = leer();
    var o = POR_SEC[r.sec];
    if (!o) {
      if (es("pagina")) cerrar();
      return;
    }
    if (es("cuarto")) abrir(o, r.sub, primera);
    else if (es("pagina")) cambiar(r.sec, r.sub);
  }

  pagina.addEventListener("click", function (e) { if (e.target.closest("[data-volver]")) location.hash = "#/"; });
  cuarto.addEventListener("click", function (e) { if (es("ida") && !e.target.closest(".obj")) saltar(); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (window.Paginas.visorAbierto()) return;
    if (es("ida")) saltar();
    else if (es("pagina")) location.hash = "#/";
  });

  /* ---------- arranque ---------- */
  // la música y los efectos: dos botones, arriba a la izquierda del menú
  var botonSonido = document.getElementById("sonidos");
  if (botonSonido && window.Sonido) {
    window.Sonido.boton(document.getElementById("snMusica"), "musica");
    window.Sonido.boton(document.getElementById("snSfx"), "sfx");
  }
  // en pantallas anchas va arriba, a la izquierda del menú (abajo estorbaría las barras de los aparatos)
  function ubicarSonido() {
    if (!botonSonido) return;
    if (vertical()) { botonSonido.style.right = ""; botonSonido.style.top = ""; return; }
    var r = indice.getBoundingClientRect();
    botonSonido.style.right = Math.round(innerWidth - r.left + 16) + "px";
    botonSonido.style.top = Math.round(r.top + r.height / 2 - 18) + "px";
  }
  ubicarSonido();
  window.addEventListener("resize", ubicarSonido);
  window.addEventListener("load", ubicarSonido);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ubicarSonido);
  centrar(null, false);
  window.addEventListener("load", function () { if (es("cuarto")) centrar(null, false); });
  if (leer().sec && POR_SEC[leer().sec]) { arrancarLoop(); rutear(true); }
  // la primera vez corre la entrada «¿Quién soy?» (entrada.js): el loop arranca cuando aparece el cuarto
  // y la pasada por los objetos, cuando la entrada termina
  else if (window.Entrada) window.Entrada.conectar(arrancarLoop, presentar);
  else { arrancarLoop(); presentar(); }
  window.addEventListener("resize", function () {
    if (es("cuarto")) centrar(null, false);
    if (actual && es("pant")) torcer(actual.b);
    if (actual && (es("pagina") || es("grande"))) {
      ponDisp(actual.b);
      ponFondo();
      medidas(actual.b);
      if (pantalla.classList.contains("lleno")) pon(llegada(actual.b));
    }
  });
})();
