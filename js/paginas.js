/* Portafolio v2 · las páginas internas.
   Se arman solas con js/data.js (el mismo contenido del portafolio original). */
(function () {
  var P = window.PORTFOLIO;
  var visor = document.getElementById("visor");
  var vsMarco = document.getElementById("vsMarco");
  var vsPie = document.getElementById("vsPie");
  var vsItems = [], vsI = 0, vsAntes = null;

  var SECCIONES = [
    { id: "audiovisual", nombre: "Audiovisual" },
    { id: "fotografia", nombre: "Fotografía" },
    { id: "diseno", nombre: "Diseño" },
    { id: "web", nombre: "Web" },
    { id: "sobre-mi", nombre: "Sobre mí" },
    { id: "contacto", nombre: "Contacto" }
  ];

  /* ---------- ayudas ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function slug(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function cab(k, titulo, lead) {
    return '<header class="pg-cab"><p class="pg-k">' + esc(k) + "</p><h1>" + titulo + "</h1>" + (lead ? '<p class="pg-lead">' + lead + "</p>" : "") + "</header>";
  }
  function destacado(id) { for (var i = 0; i < P.destacados.length; i++) if (P.destacados[i].id === id) return P.destacados[i]; return null; }
  // los enlaces del sitio viejo apuntan a páginas sueltas; aquí son rutas
  function ruta(href) {
    if (!href) return "#/";
    if (/^web\.html/.test(href)) return "#/web";
    var m = href.match(/^diseno\.html#?(.*)$/); if (m) return "#/diseno" + (m[1] ? "/" + m[1] : "");
    if (/proyecto-videoclips/.test(href)) return "#/audiovisual/videoclips";
    if (/#reels/.test(href)) return "#/audiovisual/reels";
    if (/#fotografia/.test(href)) return "#/fotografia";
    for (var i = 0; i < P.destacados.length; i++) if (P.destacados[i].pagina === href) return "#/audiovisual/" + P.destacados[i].id;
    if (/^audiovisual\.html/.test(href)) return "#/audiovisual";
    return href;
  }
  function nombreProyecto(id) { var d = destacado(id); return d ? d.titulo : id; }

  /* ================= AUDIOVISUAL ================= */
  function audiovisual(sub, el) {
    if (sub === "reels") return reels(el);
    if (sub === "videoclips") return proyecto(P.videoclips[0], el, true);
    var d = sub && destacado(sub);
    if (d) return proyecto(d, el);

    var bins = [
      { href: "#/audiovisual/videoclips", t: "Videoclips", n: P.videoclips[0].videos.length, m: P.videoclips[0].cliente, txt: P.videoclips[0].descripcion,
        imgs: P.videoclips[0].videos.slice(0, 4).map(function (v) { return v.poster; }) },
      { href: "#/audiovisual/reels", t: "Reels", n: P.reels.length, m: "Contenido vertical para Meta y TikTok", txt: "Cortos pensados para que el primer segundo enganche. En La Cepa, las reservas subieron un 40 %.",
        imgs: P.reels.slice(0, 4).map(function (r) { return r.poster; }) }
    ];
    var items = bins.map(function (b) { return { bin: true, href: b.href, t: b.t, m: b.m, txt: b.txt, img: b.imgs[0], imgs: b.imgs, n: b.n }; })
      .concat(P.destacados.map(function (d) { return { href: "#/audiovisual/" + d.id, t: d.titulo, m: d.cliente + (d.anio ? " · " + d.anio : ""), txt: d.soy ? "Aquí soy " + d.soy + "." : (d.descripcion || ""), cifra: d.cifra ? d.cifra + " " + d.cifraTexto : "", img: d.sala, vid: d.salaVid, d: d }; }));

    el.innerHTML = '<h1 class="vh">Audiovisual</h1><div class="pp-espacio"><div class="pp-proyecto"><div class="pp-rejilla" id="ppRej">' +
      items.map(function (it, k) {
        var thumb = it.bin
          ? '<span class="pp-thumb pp-thumb-bin"><span class="pp-mosaico" aria-hidden="true">' + it.imgs.map(function (src) { return '<img src="' + esc(src) + '" alt="" loading="lazy">'; }).join("") + '</span>' +
            '<svg class="pp-carpeta" viewBox="0 0 48 36" aria-hidden="true"><path d="M2 6a3 3 0 0 1 3-3h12l4 4h22a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z"/></svg></span>'
          : '<span class="pp-thumb"><img src="' + esc(it.img) + '" alt="" loading="lazy"><video muted playsinline preload="metadata" src="' + esc(it.vid) + '"></video><i class="pp-cabeza" aria-hidden="true"></i>' +
            '<span class="pp-badges" aria-hidden="true"><b><svg viewBox="0 0 12 8"><rect x="1" y="1" width="10" height="6" rx="1"/><path d="M3 1v6M6 1v6M9 1v6"/></svg></b><b><svg viewBox="0 0 12 8"><path d="M1 4h1M3 2v4M5 1v6M7 3v2M9 2v4M11 4h0"/></svg></b></span></span>';
        return '<a class="pp-item' + (it.bin ? " pp-bin" : "") + '" href="' + it.href + '" data-k="' + k + '" data-buscar="' + esc((it.t + " " + it.m + " " + it.txt).toLowerCase()) + '">' + thumb +
          '<span class="pp-pie"><span class="pp-nom">' + esc(it.t) + '</span><span class="pp-dur">' + (it.bin ? it.n + " elementos" : "—") + "</span></span>" +
          '<span class="pp-meta">' + esc(it.m) + "</span></a>";
      }).join("") + '</div><p class="pp-vacio" id="ppVacio" hidden>Nada coincide con esa búsqueda.</p></div>' +
      // el monitor de fuente: muestra lo que tocas o señalas
      '<section class="pp-monitor" aria-label="Monitor de fuente"><p class="pp-mon-tab">Fuente: <b id="monNom"></b></p>' +
      '<div class="pp-mon-vid"><img id="monImg" alt=""><video id="monVid" muted loop playsinline></video></div>' +
      '<div class="pp-mon-tc" aria-hidden="true"><span id="monTc">00:00:00:00</span><span class="pp-transporte"><svg viewBox="0 0 16 16"><path d="M4 3v10M13 3 6 8l7 5z"/></svg><svg viewBox="0 0 16 16"><path d="M5 3l8 5-8 5z"/></svg><svg viewBox="0 0 16 16"><path d="M12 3v10M3 3l7 5-7 5z"/></svg></span><span id="monDur"></span></div>' +
      '<div class="pp-mon-info"><h2 id="monT"></h2><p class="pp-mon-m" id="monM"></p><p id="monTxt"></p><p class="pp-mon-c" id="monC"></p><a class="btn" id="monIr" href="#/audiovisual">Abrir →</a></div></section></div>';

    var rej = el.querySelector("#ppRej");
    rej.style.setProperty("--tam", tamMini + "px");
    var conHover = window.matchMedia("(hover: hover)").matches;
    var monVid = el.querySelector("#monVid"), monImg = el.querySelector("#monImg"), monTc = el.querySelector("#monTc");
    var duraciones = {};
    function tcf(t) { var f = Math.floor((t % 1) * 24), x = Math.floor(t); function d2(n) { return (n < 10 ? "0" : "") + n; } return d2(Math.floor(x / 3600)) + ":" + d2(Math.floor(x / 60) % 60) + ":" + d2(x % 60) + ":" + d2(f); }
    monVid.addEventListener("timeupdate", function () { monTc.textContent = tcf(monVid.currentTime); });
    var enMonitor = -1;
    function alMonitor(k) {
      if (k === enMonitor) return; enMonitor = k;
      var it = items[k];
      el.querySelector("#monNom").textContent = it.t;
      el.querySelector("#monT").textContent = it.t;
      el.querySelector("#monM").textContent = it.m;
      el.querySelector("#monTxt").textContent = it.txt;
      var c = el.querySelector("#monC"); c.textContent = it.cifra || ""; c.hidden = !it.cifra;
      var ir = el.querySelector("#monIr"); ir.href = it.href; ir.textContent = it.bin ? "Abrir la carpeta →" : "Abrir el proyecto →";
      el.querySelector("#monDur").textContent = it.bin ? it.n + " elementos" : (duraciones[k] || "");
      monImg.src = it.img;
      if (it.vid && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        monVid.src = it.vid; monVid.hidden = false;
        var p = monVid.play(); if (p && p.catch) p.catch(function () {});
      } else { monVid.pause(); monVid.removeAttribute("src"); monVid.hidden = true; monTc.textContent = "00:00:00:00"; }
      [].forEach.call(rej.querySelectorAll(".pp-item"), function (a) { a.classList.toggle("sel", +a.dataset.k === k); });
    }
    [].forEach.call(rej.querySelectorAll(".pp-item"), function (a) {
      var k = +a.dataset.k;
      a.addEventListener("mouseenter", function () { alMonitor(k); });
      a.addEventListener("focus", function () { alMonitor(k); });
    });
    [].forEach.call(rej.querySelectorAll(".pp-item:not(.pp-bin)"), function (a) {
      var k = +a.dataset.k, v = a.querySelector("video"), cab = a.querySelector(".pp-cabeza"), dur = a.querySelector(".pp-dur");
      // la duración es la del video principal del proyecto, no la del avance liviano
      var d = items[k].d;
      var principal = (d.videos || []).filter(function (x) { return x.tipo === "local"; })[0];
      var m = document.createElement("video"); m.preload = "metadata"; m.muted = true;
      m.addEventListener("loadedmetadata", function () {
        duraciones[k] = tc(m.duration); dur.textContent = duraciones[k];
        if (enMonitor === k) el.querySelector("#monDur").textContent = duraciones[k];
        m.removeAttribute("src"); m.load();
      });
      m.src = principal ? principal.src : d.salaVid;
      if (!conHover) return;
      // como en Premiere: al pasar el mouse por la miniatura se recorre el clip
      a.addEventListener("mouseenter", function () { a.classList.add("barre"); });
      a.addEventListener("mouseleave", function () { a.classList.remove("barre"); });
      a.addEventListener("mousemove", function (e) {
        var r = a.querySelector(".pp-thumb").getBoundingClientRect();
        var f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        cab.style.left = (f * 100) + "%";
        if (v.duration) v.currentTime = f * v.duration;
      });
    });
    alMonitor(2);
    if (entrando) pantallaDeCarga();
  }

  /* la pantalla de carga, como la de Premiere al abrir: arte a la derecha, créditos y lo que va cargando */
  var splash = null;
  // la misma tarjeta se ve en la pantalla del cuarto (cuando el programa abre) y aquí
  function tarjetaSplash() {
    // la portada: un fotograma de «Donde la música muere», luz dura y fondo negro
    var tele = destacado("donde");
    var arte = tele ? "assets/poster/portada-editor.jpg" : P.destacados[0].sala;
    return '<div class="pp-splash-card"><div class="pp-splash-txt"><p class="pp-splash-marca">' + iso("pp-splash-iso") + '<span>Alex Pino</span>Escenas</p>' +
      '<p class="pp-splash-arte">Fotograma de ' + esc(tele ? tele.titulo : P.destacados[0].titulo) + ".</p>" +
      '<p class="pp-splash-legal">© 2026 Alex Pino. Cámara, edición y color.<br>' + P.destacados.length + " proyectos, 2 carpetas.</p>" +
      '<p class="pp-splash-carga">Cargando…</p></div><div class="pp-splash-img" style="background-image:url(' + esc(arte) + ')"></div></div>';
  }
  function pantallaDeCarga() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var disp = document.getElementById("disp");
    var nombres = P.destacados.map(function (d) { return d.titulo; });
    var div = document.createElement("div");
    div.className = "pp-splash";
    div.setAttribute("aria-hidden", "true");
    div.innerHTML = tarjetaSplash();
    disp.appendChild(div);
    splash = { el: div, nombres: nombres, t: [] };
    div.addEventListener("click", quitarSplash);
    if (document.getElementById("pagina").classList.contains("on")) correrSplash();
  }
  function correrSplash() {
    if (!splash || splash.corriendo) return;
    splash.corriendo = true;
    var c = splash.el.querySelector(".pp-splash-carga"), n = splash.nombres;
    n.forEach(function (x, i) { splash.t.push(setTimeout(function () { c.textContent = "Cargando (" + (i + 1) + ") " + x + "…"; }, 120 + i * 260)); });
    splash.t.push(setTimeout(quitarSplash, 260 * n.length + 450));
  }
  function quitarSplash() {
    if (!splash) return;
    var s2 = splash; splash = null;
    s2.t.forEach(clearTimeout);
    s2.el.classList.add("fuera");
    setTimeout(function () { if (s2.el.parentNode) s2.el.parentNode.removeChild(s2.el); }, 450);
  }

  var tamMini = 260, entrando = false, ultimaSec = null;
  function tc(seg) { seg = Math.round(seg || 0); var m = Math.floor(seg / 60), x = seg % 60; return m + ":" + (x < 10 ? "0" : "") + x; }
  function filtrar(q) {
    q = (q || "").trim().toLowerCase();
    var n = 0;
    [].forEach.call(document.querySelectorAll("#ppRej .pp-item"), function (a) { var ok = !q || a.dataset.buscar.indexOf(q) > -1; a.hidden = !ok; if (ok) n++; });
    var v = document.getElementById("ppVacio"); if (v) v.hidden = n > 0;
    var c = document.getElementById("ppCuenta"); if (c) c.textContent = n + " elementos";
  }

  function proyecto(d, el, esClips) {
    var tt = d.tt || [d.titulo, ""];
    var lista = d.videos || [];
    var locales = lista.filter(function (v) { return v.tipo === "local"; });
    var yt = lista.filter(function (v) { return v.tipo === "youtube"; });
    var idx = esClips ? -1 : P.destacados.indexOf(d);
    var sig = esClips ? P.destacados[0] : (idx < P.destacados.length - 1 ? P.destacados[idx + 1] : null);
    var sigHref = sig ? "#/audiovisual/" + sig.id : "#/audiovisual/videoclips";
    var sigNombre = sig ? sig.titulo : "Videoclips";

    // la ficha y el video comparten la primera vista: en pantallas anchas, lado a lado
    var h = '<a class="atras" href="#/audiovisual">← Todas las escenas</a><div class="caso-arriba' + (locales.length ? "" : " solo") + '">' +
      '<header class="caso-cab"><p class="pg-k">' + esc(d.cliente) + (d.anio ? " · " + esc(d.anio) : "") + "</p>" +
      '<h1 class="tt"><span>' + esc(tt[0]) + "</span>" + (tt[1] ? ' <span class="hueco">' + esc(tt[1]) + "</span>" : "") + "</h1>" +
      (d.soy ? '<p class="soy">Aquí soy <b>' + esc(d.soy) + "</b>.</p>" : '<p class="soy">' + esc(d.descripcion) + "</p>") +
      (d.roles ? '<ul class="roles">' + d.roles.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" : "") +
      (d.formato ? '<p class="formato">' + esc(d.formato) + "</p>" : "") + "</header>";

    if (locales.length) {
      var v0 = locales[0];
      h += '<div class="sala' + (v0.vertical ? " es-vertical" : "") + (locales.length > 1 ? " con-tira" : "") + '"><div class="sala-izq"><div class="sala-pantalla"><video id="salaVid" controls playsinline preload="metadata" poster="' + esc(v0.poster) + '" src="' + esc(v0.src) + '"></video></div>' +
        '<p class="sala-tc" id="salaTc" aria-hidden="true">0:00 / —</p><p class="sala-t" id="salaT">' + esc(v0.titulo) + (v0.yt ? ' · <a href="https://www.youtube.com/watch?v=' + esc(v0.yt) + '" target="_blank" rel="noopener">verlo completo en YouTube ↗</a>' : "") + "</p></div>";
      if (locales.length > 1) {
        h += '<div class="tira">' + locales.map(function (v, i) {
          return '<button type="button" class="tira-b' + (i === 0 ? " on" : "") + '" data-i="' + i + '"><img src="' + esc(v.poster) + '" alt="" loading="lazy"><span>' + esc(v.titulo) + "</span></button>";
        }).join("") + "</div>";
      }
      h += "</div>";
    }
    h += "</div>";
    yt.forEach(function (v) {
      h += '<p class="yt"><a class="btn btn-2" href="https://www.youtube.com/watch?v=' + esc(v.id) + (v.inicio ? "&t=" + v.inicio + "s" : "") + '" target="_blank" rel="noopener">Ver «' + esc(v.titulo) + '» en YouTube ↗</a></p>';
    });

    if (d.cifra) h += '<div class="cifra"><b>' + esc(d.cifra) + "</b><span>" + esc(d.cifraTexto) + "</span></div>";

    if (d.caso && d.caso.problema) {
      h += '<section class="caso" aria-label="El caso">' + [["Problema", d.caso.problema], ["Proceso", d.caso.proceso], ["Solución", d.caso.solucion], ["Resultado", d.caso.resultado]].map(function (c) {
        return c[1] ? '<article><h2>' + c[0] + "</h2><p>" + esc(c[1]) + "</p></article>" : "";
      }).join("") + "</section>";
    }
    if (d.hice && d.hice.length) h += '<section class="hice"><h2>Lo que hice</h2><ul>' + d.hice.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>";
    if (d.fotogramas && d.fotogramas.length) {
      h += '<section class="fotogramas"><h2>Fotogramas</h2><div class="rejilla">' + d.fotogramas.map(function (f, i) {
        return '<button type="button" class="ver-foto" data-g="fg" data-i="' + i + '"><img src="' + esc(f) + '" alt="Fotograma de ' + esc(d.titulo) + '" loading="lazy"></button>';
      }).join("") + "</div></section>";
    }
    var pie = [];
    if (d.verTambien && !esClips) pie.push('<a class="btn btn-2" href="' + ruta(d.verTambien.href) + '">' + esc(d.verTambien.texto) + " →</a>");
    pie.push('<a class="btn" href="' + sigHref + '">Siguiente: ' + esc(sigNombre) + " →</a>");
    h += '<footer class="caso-pie">' + pie.join("") + "</footer>";
    el.innerHTML = h;

    var vid = el.querySelector("#salaVid"), salaT = el.querySelector("#salaT"), tcEl = el.querySelector("#salaTc");
    if (vid && tcEl) {
      var pintarTc = function () { tcEl.textContent = tc(vid.currentTime) + " / " + (vid.duration ? tc(vid.duration) : "—"); };
      vid.addEventListener("timeupdate", pintarTc); vid.addEventListener("loadedmetadata", pintarTc); vid.addEventListener("durationchange", pintarTc);
    }
    [].forEach.call(el.querySelectorAll(".tira-b"), function (b) {
      b.addEventListener("click", function () {
        var v = locales[+b.dataset.i];
        vid.poster = v.poster; vid.src = v.src;
        // la sala cambia de forma si el video es vertical u horizontal
        var sala = el.querySelector(".sala"); if (sala) sala.classList.toggle("es-vertical", !!v.vertical);
        salaT.innerHTML = esc(v.titulo) + (v.yt ? ' · <a href="https://www.youtube.com/watch?v=' + esc(v.yt) + '" target="_blank" rel="noopener">verlo completo en YouTube ↗</a>' : "");
        [].forEach.call(el.querySelectorAll(".tira-b"), function (x) { x.classList.toggle("on", x === b); });
        var p = vid.play(); if (p && p.catch) p.catch(function () {});
      });
    });
    if (d.fotogramas) enlazarFotos(el, "fg", d.fotogramas.map(function (f) { return { tipo: "img", src: f, pie: d.titulo + " · fotograma del tráiler" }; }));
  }

  function reels(el) {
    el.innerHTML = '<a class="atras" href="#/audiovisual">← Todas las escenas</a>' +
      cab("Audiovisual", "Reels", "Contenido vertical para Meta y TikTok. En La Cepa, las reservas subieron un 40 %.") +
      '<div class="reels">' + P.reels.map(function (r, i) {
        return '<button type="button" class="reel ver-foto" data-g="re" data-i="' + i + '"><img src="' + esc(r.poster) + '" alt="" loading="lazy"><span class="reel-t">' + esc(r.titulo) + "</span><span class=\"reel-m\">" + esc(r.cliente) + " · " + esc(r.dur) + "</span></button>";
      }).join("") + "</div>";
    enlazarFotos(el, "re", P.reels.map(function (r) { return { tipo: "video", src: r.src, poster: r.poster, pie: r.titulo + " · " + r.cliente, vertical: true }; }));
  }

  /* ================= FOTOGRAFÍA ================= */
  // el monitor de la cámara muestra una foto a pantalla completa; abajo, la tira de miniaturas para cambiarla
  var CARPETAS = [["artistica", "Artística", "Calle, música, oficios y plazas de mercado."], ["institucional", "Institucional", "Eventos de Creative Mornings y de la Areandina."]];
  var cam = null;
  function carpeta(sub) { for (var i = 0; i < CARPETAS.length; i++) if (CARPETAS[i][0] === sub) return CARPETAS[i]; return CARPETAS[0]; }
  function fotografia(sub, el) {
    var g = carpeta(sub), fotos = P.fotografia[g[0]];
    el.innerHTML = '<h1 class="vh">Fotografía · ' + g[1] + "</h1>" +
      '<div class="cm-pantalla"><img class="cm-velo" id="cmVelo" alt="" aria-hidden="true">' +
      '<button type="button" class="cm-foto" id="cmFoto" aria-label="Ver la foto en grande"><img id="cmImg" alt=""></button>' +
      '<div class="cm-sombra" aria-hidden="true"></div>' +
      '<button type="button" class="cm-flecha cm-ant" id="cmAnt" aria-label="Foto anterior">←</button>' +
      '<button type="button" class="cm-flecha cm-sig" id="cmSig" aria-label="Foto siguiente">→</button>' +
      '<div class="cm-abajo"><p class="pg-k">Fotografía · ' + g[1] + '</p><p class="cm-titulo">' + esc(g[2]) + "</p>" +
      '<div class="cm-tira" id="cmTira">' + fotos.map(function (f, i) {
        return '<button type="button" class="cm-mini" data-i="' + i + '" aria-label="Foto ' + (i + 1) + " de " + fotos.length + '"><img src="' + esc(f.m) + '" alt="" loading="lazy"></button>';
      }).join("") + "</div></div></div>";
    cam = { fotos: fotos, g: g, i: -1, el: el };
    [].forEach.call(el.querySelectorAll(".cm-mini"), function (b) { b.addEventListener("click", function () { verFoto(+b.dataset.i); }); });
    el.querySelector("#cmAnt").addEventListener("click", function () { verFoto(cam.i - 1); });
    el.querySelector("#cmSig").addEventListener("click", function () { verFoto(cam.i + 1); });
    el.querySelector("#cmFoto").addEventListener("click", function () {
      abrirVisor(cam.fotos.map(function (f, k) { return { tipo: "img", src: f.src, pie: g[1] + " · " + (k + 1) + " / " + cam.fotos.length }; }), cam.i, this);
    });
    verFoto(0);
  }
  function verFoto(i) {
    var n = cam.fotos.length; i = (i + n) % n;
    // cada foto nueva suena a obturador (la primera, al abrir, no: ya sonó la cámara)
    if (cam.mostrada && i !== cam.i && window.Sonido) window.Sonido.tocar("obturador");
    cam.mostrada = true;
    var f = cam.fotos[i], img = cam.el.querySelector("#cmImg"), velo = cam.el.querySelector("#cmVelo");
    cam.i = i;
    img.classList.remove("ya");
    img.onload = function () { img.classList.add("ya"); };
    img.classList.toggle("vertical", f.h > f.w);
    img.src = f.src; velo.src = f.m;
    img.alt = "Fotografía " + cam.g[1].toLowerCase() + " de Alex Pino, " + (i + 1) + " de " + n;
    [].forEach.call(cam.el.querySelectorAll(".cm-mini"), function (b) {
      var on = +b.dataset.i === i; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
      if (on) { var t = b.parentNode; t.scrollTo({ left: b.offsetLeft - (t.clientWidth - b.offsetWidth) / 2, behavior: "smooth" }); }
    });
    var info = document.getElementById("cmInfo"); if (info) info.textContent = (i + 1 < 10 ? "0" : "") + (i + 1) + " / " + n;
    var pre = new Image(); pre.src = cam.fotos[(i + 1) % n].src;
  }
  document.addEventListener("keydown", function (e) {
    if (!cam || !visor.hidden || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === "ArrowLeft") verFoto(cam.i - 1);
    else if (e.key === "ArrowRight") verFoto(cam.i + 1);
  });

  /* ================= DISEÑO ================= */
  var FUERA = { arborea: 1, "bai-rural": 1 }; // piezas que no van en el cuaderno
  // un marco a lápiz: dos pasadas de un rectángulo con el pulso un poco suelto
  function trazo(semilla) {
    var x = semilla * 9301 + 49297;
    function r(a) { x = (x * 9301 + 49297) % 233280; return (x / 233280 - .5) * a; }
    function pasada() {
      var p = [[3 + r(2), 3 + r(2)], [97 + r(2), 3 + r(2)], [97 + r(2), 97 + r(2)], [3 + r(2), 97 + r(2)]];
      return "M" + p[0] + " Q" + (50 + r(6)) + "," + (2 + r(2)) + " " + p[1] + " Q" + (98 + r(2)) + "," + (50 + r(6)) + " " + p[2] +
        " Q" + (50 + r(6)) + "," + (98 + r(2)) + " " + p[3] + " Q" + (2 + r(2)) + "," + (50 + r(6)) + " " + [p[0][0] + 4 + r(3), p[0][1] + r(2)];
    }
    return '<svg class="cu-trazo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="' + pasada() + '"/><path d="' + pasada() + '"/></svg>';
  }
  // el isotipo de Alex (el mismo de la firma y del favicon)
  var ISO_PATH = '<path d="M117 384 Q106 384 111 374 L246 104 Q262 72 278 104 L331 230 C368 244 389 288 387 322 C385 362 357 389 319 389 C288 389 263 373 257 352 C254 340 262 333 271 341 C283 351 300 355 317 351 C337 345 345 323 341 300 C337 276 323 259 304 259 C279 259 259 285 247 318 C239 340 233 362 227 375 C200 383 150 384 117 384 Z"/>';
  function iso(cls) { return '<svg class="' + cls + '" viewBox="70 50 360 370" aria-hidden="true">' + ISO_PATH + "</svg>"; }

  function diseno(sub, el) {
    var piezas = P.grafico.filter(function (g) { return !FUERA[g.id]; }).map(function (g) {
      return { id: g.id, titulo: g.titulo, tipo: g.tipo, texto: g.texto, portada: g.portada, paginas: g.paginas || g.imagenes || [g.portada], grupo: "g" };
    }).concat(P.editorial.map(function (e) {
      return { id: slug(e.titulo), titulo: e.titulo, tipo: e.tipo, texto: "", portada: e.portada, paginas: e.paginas || [e.portada], grupo: "e" };
    }));
    function bocetos(gr) {
      return '<div class="cu-bocetos">' + piezas.filter(function (p) { return p.grupo === gr; }).map(function (p) {
        var k = piezas.indexOf(p);
        return '<button type="button" class="cu-mini" data-id="' + esc(p.id) + '" style="--giro:' + ((k % 3) - 1) * 1.1 + 'deg">' + trazo(k + 3) +
          '<span class="cu-mini-img"><img src="' + esc(p.portada) + '" alt="" loading="lazy"></span>' +
          '<span class="cu-mini-t">' + esc(p.titulo) + '</span><span class="cu-mini-tipo">' + esc(p.tipo) + "</span></button>";
      }).join("") + "</div>";
    }
    el.innerHTML = '<div class="cu-libro" data-llegada>' +
      '<section class="cu-hoja cu-izq"><span class="cu-sello">' + iso("") + '</span><h1>Diseño</h1><p class="cu-lead">Marca, impresos y editorial con la misma línea que el video. Toca una pieza para verla.</p>' +
      '<h2>Gráfico</h2>' + bocetos("g") + '<h2>Editorial</h2>' + bocetos("e") + "</section>" +
      '<section class="cu-hoja cu-der" id="cuDer" aria-live="polite"></section></div>';
    var der = el.querySelector("#cuDer"), visto = null;

    function elegir(id, desdeClic) {
      var p = piezas.filter(function (x) { return x.id === id; })[0] || piezas[0];
      visto = p;
      [].forEach.call(el.querySelectorAll(".cu-mini"), function (b) { b.setAttribute("aria-pressed", b.dataset.id === p.id ? "true" : "false"); });
      // .cu-der-in acompaña el scroll: al elegir una pieza más abajo, se ve sin tener que subir
      der.innerHTML = '<div class="cu-der-in"><p class="cu-tipo">' + esc(p.tipo) + "</p><h2>" + esc(p.titulo) + "</h2>" +
        '<div class="cu-mesa" id="cuMesa"></div>' + (p.texto ? '<p class="cu-texto">' + esc(p.texto) + "</p>" : "") + "</div>";
      var mesa = der.querySelector("#cuMesa");
      // ¿es un impreso que se hojea (portada vertical) o un juego de láminas?
      var tapa = new Image();
      tapa.onload = function () {
        if (visto !== p) return;
        if (tapa.naturalHeight > tapa.naturalWidth) libro(p, mesa, tapa.naturalWidth / tapa.naturalHeight);
        else laminas(p, mesa);
      };
      tapa.src = p.paginas[0];
      if (desdeClic) {
        history.replaceState(null, "", "#/diseno/" + p.id);
        if (window.matchMedia("(max-width: 760px)").matches) der.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    [].forEach.call(el.querySelectorAll(".cu-mini"), function (b) { b.addEventListener("click", function () { elegir(b.dataset.id, true); }); });
    elegir(sub, false);
  }

  /* un impreso que se hojea de verdad: la hoja gira sobre el lomo */
  function libro(p, mesa, ar) {
    var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // si la segunda imagen es apaisada, cada imagen es un pliego (dos páginas)
    var seg = new Image();
    seg.onload = armar; seg.onerror = armar;
    seg.src = p.paginas[1] || p.paginas[0];
    function armar() {
      var pliegos = p.paginas.length > 1 && seg.naturalWidth > seg.naturalHeight;
      var caras = [{ src: p.paginas[0] }];
      p.paginas.slice(1).forEach(function (src, i) {
        if (pliegos) { caras.push({ src: src, lado: "i", n: i + 1 }); caras.push({ src: src, lado: "d", n: i + 1 }); }
        else caras.push({ src: src, n: i + 1 });
      });
      caras.forEach(function (c, k) { c.ord = pliegos ? (k === 0 ? 0 : c.n) : k; });
      // vistas abiertas: [nada, portada], [1, 2], [3, 4]…
      var vistas = [[null, caras[0]]];
      for (var k = 1; k < caras.length; k += 2) vistas.push([caras[k], caras[k + 1] || null]);
      var v = 0, girando = false;

      mesa.innerHTML = '<div class="rv"><div class="rv-libro" id="rvLibro" style="--ar:' + ar + '"><div class="rv-pag rv-i" id="rvI"></div><div class="rv-pag rv-d" id="rvD"></div><i class="rv-lomo" aria-hidden="true"></i></div></div>' +
        '<div class="cu-pasar"><button type="button" class="cu-b" id="rvAnt">‹ Anterior</button><span id="rvN"></span><button type="button" class="cu-b" id="rvSig">Siguiente ›</button></div>';
      var lib = mesa.querySelector("#rvLibro"), pi = mesa.querySelector("#rvI"), pd = mesa.querySelector("#rvD");
      function fondo(elm, c) {
        if (!c) { elm.style.backgroundImage = "none"; elm.classList.add("vacia"); return; }
        elm.classList.remove("vacia");
        elm.style.backgroundImage = "url(" + c.src + ")";
        elm.style.backgroundSize = c.lado ? "200% 100%" : "cover";
        elm.style.backgroundPosition = c.lado === "d" ? "100% 0" : "0 0";
      }
      function medir() {
        var w = mesa.clientWidth, maxH = Math.min(window.innerHeight * .58, 640);
        var pw = Math.min(w / 2, maxH * ar);
        lib.style.width = (pw * 2) + "px"; lib.style.height = (pw / ar) + "px";
      }
      function pintar() {
        fondo(pi, vistas[v][0]); fondo(pd, vistas[v][1]);
        lib.classList.toggle("cerrado", !vistas[v][0]);
        lib.classList.toggle("final", !vistas[v][1]);
        mesa.querySelector("#rvN").textContent = v === 0 ? "Portada" : (vistas[v][1] ? "Páginas " + (2 * v) + "–" + (2 * v + 1) : "Página " + (2 * v)) + " de " + (caras.length);
        mesa.querySelector("#rvAnt").disabled = v === 0;
        mesa.querySelector("#rvSig").disabled = v === vistas.length - 1;
        var pre = vistas[v + 1]; if (pre) pre.forEach(function (c) { if (c) { var im = new Image(); im.src = c.src; } });
      }
      function pasar(d) {
        var n = v + d;
        if (girando || n < 0 || n >= vistas.length) return;
        if (quieto) { v = n; pintar(); return; }
        girando = true;
        // la hoja que gira: por delante la página que se va, por detrás la que llega
        var hoja = document.createElement("div");
        hoja.className = "rv-hoja " + (d > 0 ? "a-izq" : "a-der");
        hoja.innerHTML = '<div class="rv-cara rv-frente"></div><div class="rv-cara rv-dorso"></div><i class="rv-sombra"></i>';
        fondo(hoja.children[0], d > 0 ? vistas[v][1] : vistas[v][0]);
        fondo(hoja.children[1], d > 0 ? vistas[n][0] : vistas[n][1]);
        // debajo ya está lo que queda al terminar de ese lado
        if (d > 0) fondo(pd, vistas[n][1]); else fondo(pi, vistas[n][0]);
        lib.appendChild(hoja);
        lib.classList.toggle("cerrado", !vistas[n][0]);
        lib.classList.toggle("final", !vistas[n][1]);
        hoja.getBoundingClientRect();
        hoja.classList.add("gira");
        setTimeout(function () { v = n; pintar(); if (hoja.parentNode) lib.removeChild(hoja); girando = false; }, 820);
      }
      mesa.querySelector("#rvAnt").addEventListener("click", function () { pasar(-1); });
      mesa.querySelector("#rvSig").addEventListener("click", function () { pasar(1); });
      // tocar la página derecha avanza; la izquierda, retrocede
      pd.addEventListener("click", function () { pasar(1); });
      pi.addEventListener("click", function () { pasar(-1); });
      // arrastrar con el dedo
      var x0 = null;
      lib.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      lib.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) pasar(dx < 0 ? 1 : -1); x0 = null; });
      mesa.insertAdjacentHTML("beforeend", '<p class="cu-grande"><button type="button" class="btn-txt" id="rvGrande">Ver estas páginas en grande</button></p>');
      mesa.querySelector("#rvGrande").addEventListener("click", function () {
        var k = Math.max(0, p.paginas.indexOf((vistas[v][1] || vistas[v][0]).src));
        abrirVisor(p.paginas.map(function (src, m) { return { tipo: "img", src: src, pie: p.titulo + " · " + (m + 1) + " / " + p.paginas.length }; }), k, this);
      });
      medirLibro = medir;
      medir(); pintar();
    }
  }

  var medirLibro = null;
  window.addEventListener("resize", function () { if (medirLibro && document.getElementById("rvLibro")) medirLibro(); });

  /* láminas sueltas (un manual de logo): una sobre otra, pasan de lado */
  function laminas(p, mesa) {
    var i = 0, n = p.paginas.length;
    mesa.innerHTML = '<div class="lm"><div class="lm-atras" aria-hidden="true"></div><div class="lm-atras dos" aria-hidden="true"></div><button type="button" class="lm-hoja" id="lmHoja"><img id="lmImg" alt=""></button></div>' +
      (n > 1 ? '<div class="cu-pasar"><button type="button" class="cu-b" data-d="-1">‹ Anterior</button><span id="lmN"></span><button type="button" class="cu-b" data-d="1">Siguiente ›</button></div>' : "");
    var img = mesa.querySelector("#lmImg"), hoja = mesa.querySelector("#lmHoja");
    function pintar(anim) {
      img.src = p.paginas[i]; img.alt = p.titulo + ", lámina " + (i + 1) + " de " + n;
      hoja.setAttribute("aria-label", "Ampliar " + p.titulo + ", lámina " + (i + 1));
      var t = mesa.querySelector("#lmN"); if (t) t.textContent = (i + 1) + " / " + n;
      if (anim) { hoja.classList.remove("pasa"); hoja.getBoundingClientRect(); hoja.classList.add("pasa"); }
      if (n > 1) { var pre = new Image(); pre.src = p.paginas[(i + 1) % n]; }
    }
    hoja.addEventListener("click", function () { abrirVisor(p.paginas.map(function (src, k) { return { tipo: "img", src: src, pie: p.titulo + " · " + (k + 1) + " / " + n }; }), i, hoja); });
    [].forEach.call(mesa.querySelectorAll(".cu-b"), function (b) { b.addEventListener("click", function () { i = (i + +b.dataset.d + n) % n; pintar(true); }); });
    pintar(false);
  }

  /* ================= WEB ================= */
  // una pestaña por sitio: el navegador muestra uno a la vez, con su captura completa al lado de la ficha
  function sitioWeb(sub) { for (var i = 0; i < P.web.length; i++) if (P.web[i].id === sub) return P.web[i]; return P.web[0]; }
  function web(sub, el) {
    var s = sitioWeb(sub), i = P.web.indexOf(s), sig = P.web[(i + 1) % P.web.length], cap = s.larga || s.img;
    el.innerHTML = '<div class="nv-sitio">' +
      (cap ? '<div class="nv-captura" tabindex="0" aria-label="Captura completa de ' + esc(s.titulo) + ' (se desplaza)"><img src="' + esc(cap) + '" alt="Página de ' + esc(s.titulo) + ' de arriba abajo"></div>'
        : '<div class="nv-captura nv-sin"><p class="nv-sin-t">' + esc(s.titulo) + "</p><p>Todavía no hay captura: el botón abre el sitio en vivo.</p></div>") +
      '<aside class="nv-ficha"><p class="pg-k">' + esc(s.tipo) + (s.anio ? " · " + esc(s.anio) : "") + "</p><h1>" + esc(s.titulo) + "</h1>" +
      '<p class="nv-funciona">' + esc(s.funciona) + "</p>" +
      '<dl><div><dt>Hice</dt><dd>' + esc(s.hice) + "</dd></div><div><dt>Con</dt><dd>" + esc(s.con) + "</dd></div></dl>" +
      '<p class="nv-acciones"><a class="btn" href="' + esc(s.url) + '" target="_blank" rel="noopener">Abrir el sitio ↗</a>' +
      '<a class="btn btn-2" href="#/web/' + esc(sig.id) + '">Siguiente pestaña: ' + esc(sig.titulo) + " →</a></p></aside></div>";
  }

  /* ================= SOBRE MÍ ================= */
  // como los créditos al final de una película: quién es, el reparto de oficios por proyecto, de dónde sale y la nota final
  var MISMO_ROL = { "Cámara principal": "Cámara", "Foto fija": "Foto fija y making of", "Making of": "Foto fija y making of" };
  var ORDEN_ROL = ["Dirección de fotografía", "Cámara", "Edición", "Motion graphics", "Foto fija y making of", "Producción", "Diseño gráfico"];
  function reparto() {
    var r = {}, orden = ORDEN_ROL.slice();
    function poner(rol, t, href) {
      if (!r[rol]) { r[rol] = []; if (orden.indexOf(rol) < 0) orden.push(rol); }
      if (!r[rol].some(function (x) { return x.t === t; })) r[rol].push({ t: t, href: href });
    }
    P.destacados.forEach(function (d) { (d.roles || []).forEach(function (x) { poner(MISMO_ROL[x] || x, d.titulo, "#/audiovisual/" + d.id); }); });
    P.web.forEach(function (s) { poner("Diseño web", /La Astilla/.test(s.tipo) ? "La Astilla en el Ojo" : s.titulo, "#/web/" + s.id); });
    return orden.filter(function (k) { return r[k]; }).map(function (k) { return [k, r[k]]; });
  }
  /* «De dónde sale esto»: a la izquierda la escena (la pregunta del cliente como cita), a la derecha lo que pasó después;
     la última frase queda destacada */
  function origen(lineas) {
    var l = lineas.filter(function (x) { return x !== "corte"; });
    var esc1 = l[0].split(/:\s*/), contexto = esc1.length > 1 ? esc1[0] + ":" : "", cita = esc1.length > 1 ? esc1.slice(1).join(": ") : l[0];
    var resto = l.slice(1), ult = resto.length ? resto[resto.length - 1] : "", corte = ult.lastIndexOf(". ");
    var fin = corte > 0 ? esc(ult.slice(0, corte + 1)) + ' <strong>' + esc(ult.slice(corte + 2)) + "</strong>" : esc(ult);
    return '<section class="cr-origen"><p class="pg-k">De dónde sale esto</p><div class="cr-escena">' +
      '<figure class="cr-cita">' + (contexto ? "<figcaption>" + esc(contexto) + "</figcaption>" : "") + "<blockquote>" + esc(cita).replace(/«/g, "“").replace(/»/g, "”") + "</blockquote></figure>" +
      '<div class="cr-despues">' + resto.slice(0, -1).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + (ult ? "<p>" + fin + "</p>" : "") + "</div></div></section>";
  }

  function sobre(sub, el) {
    var s = P.sobre, c = P.contacto;
    var mani = s.manifiesto, cierre = mani[mani.length - 1].split(": ");
    // cómo trabajo: los tres verbos, cada uno con los proyectos que lo prueban
    var pasos = s.pasos.map(function (p) {
      return '<article class="cr-paso"><h3>' + esc(p.verbo) + "</h3><p>" + esc(p.texto) + '</p><p class="cr-prueba">Se ve en ' +
        p.pruebas.map(function (id) { return '<a href="#/audiovisual/' + id + '">' + esc(nombreProyecto(id)) + "</a>"; }).join(" y ") + "</p></article>";
    }).join("");
    // mi camino: año, qué, dónde y, si lo hay, el resultado medible
    var camino = P.trayectoria.map(function (t) {
      var link = t.href ? ruta(t.href) : "";
      return '<li><span class="cr-cuando">' + esc(t.cuando) + '</span><span class="cr-que">' + (link ? '<a href="' + link + '">' + esc(t.que) + "</a>" : esc(t.que)) +
        "<small>" + esc(t.donde) + "</small></span>" + (t.resultado ? '<span class="cr-res">' + esc(t.resultado) + "</span>" : "<span></span>") + "</li>";
    }).join("");
    el.innerHTML = '<div class="cr-hero"><figure class="cr-foto" data-llegada><img src="assets/img/retrato-cuadro.webp" alt="Retrato en blanco y negro de Alexander Pino Caro."></figure>' +
      '<div class="cr-quien"><p class="pg-k">Un portafolio de</p><h1>' + esc(c.nombre || "Alexander Pino Caro") + "</h1>" +
      '<p class="cr-oficio">Diseñador Crossmedia · ' + esc(String(c.ciudad).split(",")[0]) + "</p>" +
      '<p class="cr-depende">¿Quién soy? <span>Depende del proyecto.</span></p>' +
      "<p>" + esc(s.intro.replace(/^Soy [^.]+\.\s*/, "")) + "</p>" +
      '<p class="cr-bio">' + esc(s.bio.replace(/^Soy Diseñador Crossmedia\.\s*/, "")) + "</p>" +
      '<p class="cr-baja" aria-hidden="true">Sigue bajando ↓</p></div></div>' +
      origen(s.origen) +
      '<section class="cr-reparto" aria-label="Reparto"><p class="pg-k">Reparto, según el proyecto</p><dl>' + reparto().map(function (x) {
        return '<div class="cr-fila"><dt>' + esc(x[0]) + "</dt><dd>" + x[1].map(function (p) { return '<a href="' + p.href + '">' + esc(p.t) + "</a>"; }).join(", ") + "</dd></div>";
      }).join("") + "</dl></section>" +
      '<section class="cr-como"><p class="pg-k">Cómo trabajo</p><div class="cr-pasos">' + pasos + "</div></section>" +
      '<section class="cr-camino"><p class="pg-k">Mi camino</p><ol>' + camino + "</ol></section>" +
      '<section class="cr-reparto cr-mesa" aria-label="Herramientas"><p class="pg-k">En la mesa de trabajo</p><dl>' + s.uso.map(function (u) {
        return '<div class="cr-fila"><dt>' + esc(u.cuanto) + "</dt><dd>" + u.items.map(esc).join(", ") + "</dd></div>";
      }).join("") + "</dl></section>" +
      '<section class="cr-fin"><p class="pg-k">Nota del director</p><div class="cr-mani">' + mani.slice(0, -1).map(function (m, i) {
        return "<p" + (i === s.negativa ? ' class="cr-neg"' : "") + ">" + esc(m) + "</p>";
      }).join("") + "</div>" +
      '<p class="cr-nota">' + esc(cierre[0]) + (cierre[1] ? ": <span>" + esc(cierre[1]) + "</span>" : "") + "</p>" +
      '<p class="cr-acciones"><a class="btn" href="' + esc(s.cv) + '" download>Descargar mi CV</a><a class="btn btn-2" href="#/contacto">Hablemos →</a></p></section>';
  }

  /* ================= CONTACTO ================= */
  function contacto(sub, el) {
    var c = P.contacto, b = c.brief || {};
    var preguntas = [["que", "¿Qué necesitas?"], ["cuando", "¿Para cuándo?"], ["presupuesto", "¿Con cuánto cuentas?"]].filter(function (q) { return b[q[0]] && b[q[0]].length; });
    el.innerHTML = '<h1 class="vh">Contacto</h1><div class="chat"><p class="burbuja">¡Hola! Soy Alex 👋</p>' +
      '<p class="burbuja">Arma tu pedido con tres toques y me llega por WhatsApp. Te respondo yo.</p>' +
      '<form class="brief" id="brief" onsubmit="return false">' + preguntas.map(function (q) {
        return '<fieldset><legend>' + q[1] + '</legend><div class="chips">' + b[q[0]].map(function (op, i) {
          return '<label><input type="radio" name="' + q[0] + '" value="' + esc(op) + '"><span>' + esc(op) + "</span></label>";
        }).join("") + "</div></fieldset>";
      }).join("") +
      '<p class="acciones"><a class="btn btn-grande" id="wa" target="_blank" rel="noopener">Escribir por WhatsApp</a></p></form>' +
      (c.app ? '<section class="app-cliente"><h2 class="burbuja">¿Ya eres cliente? Descarga la app 📲</h2><div class="app-tarjeta"><p class="app-nombre">' + esc(c.app.nombre) + "</p>" +
        "<p>" + esc(c.app.cliente) + '</p><p class="acciones"><a class="btn" href="' + esc(c.app.url) + '" target="_blank" rel="noopener">Abrir ' + esc(c.app.nombre) + " ↗</a></p>" +
        '<p class="app-nota">Ábrela en tu celular y agrégala a la pantalla de inicio.</p>' + (c.app.freelance ? '<p class="app-free">' + esc(c.app.freelance) + "</p>" : "") + "</div></section>" : "") +
      '<section class="canales"><h2 class="burbuja">O escríbeme por donde prefieras:</h2><ul>' +
      '<li><span>Correo</span><a href="mailto:' + esc(c.correo) + '?subject=' + encodeURIComponent("Proyecto desde tu portafolio") + '">' + esc(c.correo) + "</a></li>" +
      '<li><span>Teléfono</span><a href="tel:' + esc(c.telefono.replace(/\s/g, "")) + '">' + esc(c.telefono) + "</a></li>" +
      '<li><span>Instagram</span><a href="' + esc(c.instagram) + '" target="_blank" rel="noopener">@alexander._715 ↗</a></li>' +
      '<li><span>Behance</span><a href="' + esc(c.behance) + '" target="_blank" rel="noopener">alexandpinoca1 ↗</a></li>' +
      '<li><span>Hoja de vida</span><a href="' + esc(P.sobre.cv) + '" download>Descargar el CV (PDF)</a></li>' +
      '<li><span>Ciudad</span><b>' + esc(c.ciudad) + "</b></li></ul></section></div>";
    var form = el.querySelector("#brief"), wa = el.querySelector("#wa");
    function armar() {
      var sel = {};
      preguntas.forEach(function (q) { var x = form.querySelector('input[name="' + q[0] + '"]:checked'); if (x) sel[q[0]] = x.value; });
      var msg = c.mensajeWhatsapp;
      if (sel.que || sel.cuando || sel.presupuesto) {
        msg = "👋 ¡Hola Alex! Vi tu portafolio y quiero hablar de un proyecto contigo 🎬" +
          (sel.que ? "\n• Necesito: " + sel.que : "") + (sel.cuando ? "\n• Para: " + sel.cuando : "") + (sel.presupuesto ? "\n• Presupuesto: " + sel.presupuesto : "");
      }
      wa.href = "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(msg);
    }
    form.addEventListener("change", armar);
    armar();
  }

  /* ================= VISOR ================= */
  function enlazarFotos(el, grupo, items) {
    [].forEach.call(el.querySelectorAll('.ver-foto[data-g="' + grupo + '"]'), function (b) {
      b.addEventListener("click", function () { abrirVisor(items, +b.dataset.i, b); });
    });
  }
  function abrirVisor(items, i, origen) {
    vsItems = items; vsAntes = origen || document.activeElement;
    visor.hidden = false;
    requestAnimationFrame(function () { visor.classList.add("on"); });
    pintar(i);
    document.getElementById("vsCerrar").focus();
  }
  function pintar(i) {
    vsI = (i + vsItems.length) % vsItems.length;
    var it = vsItems[vsI];
    var v = vsMarco.querySelector("video"); if (v) v.pause();
    vsMarco.className = "vs-marco" + (it.vertical ? " vertical" : "");
    vsMarco.innerHTML = it.tipo === "video"
      ? '<video controls autoplay playsinline poster="' + esc(it.poster || "") + '" src="' + esc(it.src) + '"></video>'
      : '<img src="' + esc(it.src) + '" alt="' + esc(it.pie) + '">';
    vsPie.textContent = it.pie || "";
    var multi = vsItems.length > 1;
    document.getElementById("vsAnt").hidden = !multi;
    document.getElementById("vsSig").hidden = !multi;
    if (multi && it.tipo === "img") { var pre = new Image(); pre.src = vsItems[(vsI + 1) % vsItems.length].src; }
  }
  function cerrarVisor() {
    var v = vsMarco.querySelector("video"); if (v) v.pause();
    visor.classList.remove("on");
    setTimeout(function () { visor.hidden = true; vsMarco.innerHTML = ""; }, 250);
    if (vsAntes && vsAntes.focus) vsAntes.focus({ preventScroll: true });
  }
  document.getElementById("vsCerrar").addEventListener("click", cerrarVisor);
  document.getElementById("vsAnt").addEventListener("click", function () { pintar(vsI - 1); });
  document.getElementById("vsSig").addEventListener("click", function () { pintar(vsI + 1); });
  visor.addEventListener("click", function (e) { if (e.target === visor) cerrarVisor(); });
  document.addEventListener("keydown", function (e) {
    if (visor.hidden) return;
    if (e.key === "Escape") { e.stopPropagation(); cerrarVisor(); }
    else if (e.key === "ArrowLeft") pintar(vsI - 1);
    else if (e.key === "ArrowRight") pintar(vsI + 1);
    else if (e.key === "Tab") { // el foco no se sale del visor
      var f = [].filter.call(visor.querySelectorAll("button,video,a"), function (x) { return !x.hidden; });
      if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  }, true);

  /* ================= EL APARATO DE CADA SECCIÓN =================
     Cada página se ve dentro del objeto que la abrió:
     edición → el programa de edición, web → un navegador, fotografía → el monitor de la cámara,
     diseño → el cuaderno, sobre mí → el cuadro, contacto → el celular. */
  var SKIN = { audiovisual: "editor", web: "navegador", fotografia: "camara", diseno: "cuaderno", "sobre-mi": "cuadro", contacto: "celular" };
  var pagina = document.getElementById("pagina");
  var arriba = document.getElementById("dispArriba");
  var fuera = document.getElementById("pgFuera");
  var abajo = document.getElementById("dispAbajo");
  var reloj = null;

  function navLinks(sec, clase) {
    return '<nav class="' + clase + '" aria-label="Secciones">' + SECCIONES.map(function (s) {
      return '<a href="#/' + s.id + '"' + (s.id === sec ? ' aria-current="page"' : "") + ">" + esc(s.nombre) + "</a>";
    }).join("") + "</nav>";
  }
  function volver(texto) {
    return '<button type="button" class="volver" data-volver>' + (texto || "← Volver al cuarto") + "</button>";
  }
  // si un menú no cabe, se desvanece por el lado donde hay más
  function bordes(nav) {
    var mas = nav.scrollWidth - nav.clientWidth;
    nav.classList.toggle("sigue-d", mas > 2 && nav.scrollLeft < mas - 2);
    nav.classList.toggle("sigue-i", mas > 2 && nav.scrollLeft > 2);
  }
  function hora() { var d = new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }

  function cromo(sec, sub) {
    var skin = SKIN[sec];
    pagina.setAttribute("data-skin", skin);
    clearInterval(reloj);
    var a = "", z = "";

    if (skin === "editor") {
      var enBin = sub === "videoclips" ? "Videoclips" : sub === "reels" ? "Reels" : sub ? nombreProyecto(sub) : "";
      a = '<div class="pp-tabs"><p class="pp-tab">Proyecto: Alex Pino <span aria-hidden="true">≡</span></p></div>' +
        '<div class="pp-ruta"><p>' + (enBin ? '<a href="#/audiovisual">Alex Pino.prproj</a> <span aria-hidden="true">›</span> ' + esc(enBin) : "Alex Pino.prproj") + "</p>" +
        (enBin ? "" : '<label class="pp-buscar"><span class="vh">Buscar en el proyecto</span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg><input type="search" id="ppBuscar" placeholder="Buscar" autocomplete="off"></label>') + "</div>";
      if (!enBin) {
        var n = P.destacados.length + 2;
        z = '<div class="pp-herr"><span class="pp-iconos" aria-hidden="true">' +
          '<svg viewBox="0 0 16 16"><path d="M3 13l1-3 7-7 2 2-7 7z"/></svg>' +
          '<svg viewBox="0 0 16 16"><path d="M2 4h2M6 4h8M2 8h2M6 8h8M2 12h2M6 12h8"/></svg>' +
          '<svg viewBox="0 0 16 16" class="on"><rect x="3" y="3" width="10" height="7" rx="1"/><path d="M3 13h10"/></svg></span>' +
          '<label class="pp-zoom"><span class="vh">Tamaño de las miniaturas</span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3"/></svg><input type="range" id="ppZoom" min="180" max="460" step="10" value="' + tamMini + '"></label>' +
          '<span class="pp-cuenta" id="ppCuenta">' + n + " elementos</span></div>";
      }
    } else if (skin === "navegador") {
      var sw = sitioWeb(sub);
      var pest = function (s) {
        return '<a class="nv-tab" href="#/web/' + esc(s.id) + '"' + (s === sw ? ' aria-current="page"' : "") + '><b aria-hidden="true">' + esc(s.titulo.replace(/^¿/, "").charAt(0)) + "</b><span>" + esc(s.titulo) + "</span></a>";
      };
      a = '<div class="nv-pestanas"><span class="nv-luces" aria-hidden="true"><i></i><i></i><i></i></span><nav class="nv-tabs" aria-label="Sitios">' +
        '<span class="nv-grupo">Desde cero</span>' + P.web.filter(function (s) { return s.grupo === "cero"; }).map(pest).join("") +
        '<span class="nv-grupo nv-wp">WordPress</span>' + P.web.filter(function (s) { return s.grupo !== "cero"; }).map(pest).join("") + '</nav><span class="nv-perfil" title="Alex Pino">' + iso("") + "</span></div>" +
        '<div class="nv-barra"><p class="nv-url"><svg viewBox="0 0 11 12" aria-hidden="true"><rect x="1" y="5" width="9" height="6" rx="1.5"/><path d="M3 5V3.5a2.5 2.5 0 0 1 5 0V5"/></svg>' + esc(sw.url.replace(/^https?:\/\//, "").replace(/\/$/, "")) + "</p>" +
        '<span class="nv-n">Pestaña ' + (P.web.indexOf(sw) + 1) + " de " + P.web.length + "</span></div>";
    } else if (skin === "camara") {
      var g = carpeta(sub);
      a = '<div class="cm-osd"><p class="cm-modo"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z"/></svg> Reproducción</p>' +
        '<nav class="cm-carpetas" aria-label="Carpetas de fotos">' + CARPETAS.map(function (c) {
          return '<a href="#/fotografia/' + c[0] + '"' + (c[0] === g[0] ? ' aria-current="page"' : "") + ">" + c[1] + " <small>" + P.fotografia[c[0]].length + "</small></a>";
        }).join("") + "</nav></div>";
      z = '<div class="cm-pie"><p id="cmInfo" class="cm-info"></p></div>';
    } else if (skin === "cuaderno") {
      a = "";
    } else if (skin === "cuadro") {
      a = "";
      z = '<p class="cd-firma">' + iso("cd-iso") + 'Alexander Pino Caro · ' + esc(P.contacto.ciudad) + "</p>";
    } else if (skin === "celular") {
      a = '<div class="cl-estado"><span class="cl-hora">' + hora() + '</span><span aria-hidden="true">▂▄▆ 5G ▮▮▮</span></div>' +
        '<div class="cl-chat"><img src="assets/img/alex-avatar.jpg" alt="" width="40" height="40"><p><b>Alex Pino</b><span>' + esc(P.contacto.telefono) + '</span></p></div>';
      reloj = setInterval(function () { var h = arriba.querySelector(".cl-hora"); if (h) h.textContent = hora(); }, 20000);
    }
    arriba.innerHTML = a;
    abajo.innerHTML = z;
    // volver al cuarto vive afuera del aparato, arriba a la izquierda, siempre en el mismo sitio
    // (los «volver» de adentro de cada página son solo para moverse dentro de ella)
    if (fuera) fuera.innerHTML = volver();
    // la sección actual siempre a la vista en los menús que se deslizan
    [].forEach.call(document.querySelectorAll('#disp nav[aria-label="Secciones"]'), function (nav) {
      var a = nav.querySelector('[aria-current="page"]');
      if (a && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - nav.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
      bordes(nav);
      nav.addEventListener("scroll", function () { bordes(nav); }, { passive: true });
    });
    var tabs = arriba.querySelector(".nv-tabs"), tab = tabs && tabs.querySelector('[aria-current="page"]');
    if (tab && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = tab.offsetLeft - tabs.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2;
    var zoom = abajo.querySelector("#ppZoom"), buscar = arriba.querySelector("#ppBuscar");
    if (zoom) zoom.addEventListener("input", function () { tamMini = +zoom.value; var r = document.getElementById("ppRej"); if (r) r.style.setProperty("--tam", tamMini + "px"); });
    if (buscar) buscar.addEventListener("input", function () { filtrar(buscar.value); });
  }

  /* ================= API ================= */
  var RENDER = { audiovisual: audiovisual, fotografia: fotografia, diseno: diseno, web: web, "sobre-mi": sobre, contacto: contacto };
  var TITULOS = { audiovisual: "Audiovisual", fotografia: "Fotografía", diseno: "Diseño", web: "Web", "sobre-mi": "Sobre mí", contacto: "Contacto" };
  window.Paginas = {
    secciones: SECCIONES,
    render: function (sec, sub, el) {
      this.salir();
      entrando = ultimaSec !== sec; ultimaSec = sec;
      cromo(sec, sub);
      RENDER[sec](sub, el);
      el.setAttribute("data-sec", sec);
      document.title = TITULOS[sec] + " · Alex Pino";
    },
    // la página ya se ve: arranca lo que debía esperar (la pantalla de carga)
    alMostrar: function () { correrSplash(); },
    tarjetaSplash: tarjetaSplash,
    salir: function (alCuarto) {
      cam = null;
      quitarSplash();
      if (alCuarto) ultimaSec = null;
      [].forEach.call(document.querySelectorAll("#cuerpo video"), function (v) { v.pause(); });
      if (!visor.hidden) cerrarVisor();
      document.title = "Alex Pino · Diseñador Crossmedia";
    },
    visorAbierto: function () { return !visor.hidden; }
  };
})();
