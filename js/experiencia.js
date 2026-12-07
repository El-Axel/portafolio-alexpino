/* =============================================================================
   Experiencia de navegación: "una transmisión en vivo"
   (la identidad no cambia: mismos colores, tipos, vidrios e isotipo;
   cambia la forma de recorrer y mostrar las cosas)
   · Barra lateral de transmisión + menú a pantalla completa .... (todas)
   · Corte de edición al cambiar de página ........................ (todas)
   · Videos que se reproducen al pasar el mouse ................... (todas)
   · Presentación: «¿Quién soy?» se arma y se desarma ............ (inicio)
   · El programa: las 5 escenas pasan por un mismo cuadro ......... (inicio)
   · La sala de proyección: las escenas en un arco de pantallas ... (audiovisual)
   · Web: cada sitio en una ventana de navegador, con su ficha ...... (web)
   Todo respeta "reducir movimiento": sin animaciones, todo visible.
   ============================================================================= */
(function () {
  "use strict";
  var D = window.PORTFOLIO || {};
  var html = document.documentElement, body = document.body;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var T = window.T || function (x) { return x; };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // equipo modesto o ahorro de datos: sin videos de adorno y sin vidrio esmerilado (html.lite)
  var NC = navigator.connection || {}, LITE = !!(NC.saveData || /(^|-)2g$/.test(NC.effectiveType || "") || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4));
  if (LITE) document.documentElement.classList.add("lite");
  var esc = function (x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var page = body.dataset.page || "";
  var LIST = D.destacados || [];

  /* ---------- 1 · Escena actual en la barra lateral ---------- */
  var scene = $("#rail-scene");
  if (scene) {
    var names = { "inicio": "Inicio", "sobre-mi": "Sobre mí", "audiovisual": "Audiovisual", "diseno": "Diseño", "web": "Web", "contacto": "Contacto", "404": "Toma perdida" };
    var label = names[page] || "";
    if (page === "proyecto") {
      var id = body.dataset.id, i = LIST.findIndex(function (d) { return d.id === id; });
      if (i >= 0) label = LIST[i].titulo.split(" · ")[0];
    }
    scene.textContent = label;
  }

  /* ---------- 2 · Menú a pantalla completa ---------- */
  var menu = $("#menu"), btn = $("#menu-btn"), closeB = $("#mnu-close");
  var prefs = $(".topbar .prefs"), prefsHome = prefs ? prefs.parentNode : null, prefsSlot = $("#mnu-prefs");
  var mq = window.matchMedia("(max-width: 900px)");
  function placePrefs() { if (!prefs) return; (mq.matches ? prefsSlot : prefsHome).appendChild(prefs); }
  if (prefs && prefsSlot) { placePrefs(); (mq.addEventListener ? mq.addEventListener("change", placePrefs) : mq.addListener(placePrefs)); }

  var lastFocus = null;
  function media(sec) {
    $$(".mnu-media > *", menu).forEach(function (m) { m.classList.toggle("on", m.dataset.for === sec); });
  }
  /* el lente: la lista elige, el diafragma se cierra, cambia la imagen y se abre con un rack focus */
  var links = menu ? $$(".mnu-list a", menu) : [], sel = -1, want = 0, busy = false, lmT = [];
  var lens = $(".lm-body", menu || document), glass = $(".lm-glass .mnu-media", menu || document), lmDesc = $("#lm-desc"), lmF = $("#lm-f");
  // focal y diafragma de cada capítulo: decoración de la interfaz, no datos de Alex
  var LOOK = { "inicio": "T1.5 · 35 MM", "sobre-mi": "T1.5 · 50 MM", "audiovisual": "T2 · 24 MM", "diseno": "T2.8 · 75 MM", "web": "T2 · 35 MM", "contacto": "T1.4 · 85 MM" };
  function txt(a, s) { var x = $(s, a); return x ? x.textContent : ""; }
  function poly(r, off) {
    var p = []; for (var k = 0; k < 7; k++) { var t = off + k * Math.PI * 2 / 7; p.push((50 + r * Math.cos(t)).toFixed(2) + "% " + (50 + r * Math.sin(t)).toFixed(2) + "%"); }
    return "polygon(" + p.join(",") + ")";
  }
  function iris(open) {
    if (!glass) return;
    glass.style.clipPath = glass.style.webkitClipPath = open ? poly(78, sel * .5) : poly(2, sel * .5 + 1.2);
    glass.classList.toggle("shut", !open);
  }
  function lmLater(fn, ms) { lmT.push(setTimeout(fn, ms)); }
  function lmShow(i) {
    sel = i;
    links.forEach(function (a, k) { a.classList.toggle("cam-on", k === sel); });
    var a = links[sel]; media(a.dataset.sec);
    if (lmDesc) lmDesc.textContent = txt(a, "small");
    if (lmF) lmF.textContent = LOOK[a.dataset.sec] || "";
    if (lens) lens.style.transform = "rotate(" + (sel * 28) + "deg)";
  }
  function camSelect(i, focus) {
    if (!links.length) return;
    i = (i + links.length) % links.length; want = i;
    if (focus) links[i].focus({ preventScroll: true });
    if (i === sel || busy) return;
    if (reduce || sel < 0) { lmShow(i); iris(true); return; }
    busy = true; iris(false);
    lmLater(function () {
      lmShow(want); iris(true);
      lmLater(function () { busy = false; if (want !== sel) camSelect(want, false); }, 420);
    }, 360);
  }
  function camStep(d) { camSelect((sel < 0 ? 0 : sel) + d, true); }
  var hideT;
  function openMenu() {
    if (!menu) return;
    clearTimeout(hideT); lmT.forEach(clearTimeout); lmT = []; busy = false;
    lastFocus = document.activeElement;
    // las vistas previas del menú se bajan solo cuando se abre
    $$("[data-src]", menu).forEach(function (m) { m.src = m.dataset.src; m.removeAttribute("data-src"); });
    var cur = links.indexOf($(".mnu-list a.on", menu)); cur = cur < 0 ? 0 : cur;
    sel = -1; lmShow(cur); iris(reduce);
    if (lens && !reduce) lens.style.transform = "rotate(" + (cur * 28 - 70) + "deg) scale(.86)";
    menu.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      menu.classList.add("open");
      if (lens) lens.style.transform = "rotate(" + (cur * 28) + "deg)";
    }); });
    if (!reduce) lmLater(function () { iris(true); }, 650);
    html.classList.add("menu-open"); btn.setAttribute("aria-expanded", "true");
    setTimeout(function () { if (links[cur]) links[cur].focus({ preventScroll: true }); }, 60);
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    lmT.forEach(clearTimeout); lmT = []; busy = false;
    menu.classList.remove("open"); html.classList.remove("menu-open"); btn.setAttribute("aria-expanded", "false");
    hideT = setTimeout(function () { menu.hidden = true; }, reduce ? 0 : 500);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (menu && btn) {
    btn.addEventListener("click", function () { menu.hidden ? openMenu() : closeMenu(); });
    closeB.addEventListener("click", closeMenu);
    links.forEach(function (a, k) {
      a.addEventListener("mouseenter", function () { camSelect(k, false); });
      a.addEventListener("focus", function () { camSelect(k, false); });
    });
    document.addEventListener("keydown", function (e) {
      if (menu.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeMenu(); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); camStep(1); return; }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); camStep(-1); return; }
      if (e.key === "Tab") { // el foco no sale del menú
        var f = $$("a, button", menu).filter(function (x) { return x.offsetParent !== null && x.tabIndex >= 0; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    }, true);
  }
  // la página actual también se marca en la lista (shell.js ya puso .on donde corresponde)
  if (page === "inicio") { var a0 = $('.mnu-list a[data-sec="inicio"]'); if (a0) { a0.classList.add("on"); a0.setAttribute("aria-current", "page"); } }

  /* ---------- 3 · Transición entre páginas: el diafragma de un lente ----------
     Al salir, las hojas del iris giran y se cierran hacia el centro; en la página nueva se abren.
     Se dibuja en un canvas: un polígono (la apertura) y, por fuera, una cuña por cada hoja. */
  var cut = $("#cut");
  if (cut) {
    var cv = $("canvas", cut), cx = cv.getContext("2d"), IR = { n: 7, raf: 0, w: 0, h: 0, dpr: 1 };
    var irSize = function () {
      IR.dpr = Math.min(window.devicePixelRatio || 1, 2); IR.w = innerWidth; IR.h = innerHeight;
      cv.width = Math.round(IR.w * IR.dpr); cv.height = Math.round(IR.h * IR.dpr);
      cx.setTransform(IR.dpr, 0, 0, IR.dpr, 0, 0);
    };
    // t = 0 abierto del todo, t = 1 cerrado del todo.
    // Diafragma realista (opción A, dic. 2026): hojas curvas de metal mate, cada una le hace sombra a la siguiente,
    // filo pulido y la imagen se oscurece a medida que cierra (entra menos luz). Sin colores de marca: es metal.
    var irDraw = function (t) {
      var w = IR.w, h = IR.h, n = IR.n, ox = w / 2, oy = h / 2, half = Math.hypot(w, h) / 2, far = half * 4;
      cx.clearRect(0, 0, w, h);
      if (t <= .001) return;
      if (t >= .999) { cx.fillStyle = "#070808"; cx.fillRect(0, 0, w, h); return; }
      var rMax = half / Math.cos(Math.PI / n) * 1.15, r = rMax * (1 - t), rot = -Math.PI / 2 + t * 1.05, bulge = .13;
      cx.fillStyle = "rgba(0,0,0," + (.5 * t).toFixed(3) + ")"; cx.fillRect(0, 0, w, h);
      var v = [];
      for (var i = 0; i < n; i++) { var a = rot + i * 2 * Math.PI / n; v.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]); }
      var dir = function (i) { var p = v[i % n], q = v[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
      for (var k = 0; k < n; k++) {
        var p1 = v[(k + 1) % n], p2 = v[(k + 2) % n], d0 = dir(k), d1 = dir(k + 1);
        var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, nl = Math.hypot(mx - ox, my - oy) || 1, len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        var nx = (mx - ox) / nl, ny = (my - oy) / nl, c0 = mx + nx * len * bulge, c1 = my + ny * len * bulge;
        cx.save();
        // la hoja: del filo curvo hacia afuera, entre las prolongaciones de los bordes vecinos
        cx.beginPath();
        cx.moveTo(p1[0] + d0[0] * far, p1[1] + d0[1] * far);
        cx.lineTo(p1[0], p1[1]);
        cx.quadraticCurveTo(c0, c1, p2[0], p2[1]);
        cx.lineTo(p2[0] + d1[0] * far, p2[1] + d1[1] * far);
        cx.closePath();
        var gx = mx + nx * len * bulge * .5, gy = my + ny * len * bulge * .5;
        var g = cx.createLinearGradient(gx, gy, gx + nx * half * .9, gy + ny * half * .9);
        g.addColorStop(0, "#2e3335"); g.addColorStop(.05, "#1b1f20"); g.addColorStop(.35, "#0f1112"); g.addColorStop(1, "#070808");
        cx.shadowColor = "rgba(0,0,0,.85)"; cx.shadowBlur = 28;
        cx.fillStyle = g; cx.fill();
        cx.shadowColor = "transparent";
        // brillo suave a lo largo de la hoja (metal anodizado)
        var sg = cx.createLinearGradient(p1[0], p1[1], p1[0] + d0[0] * half, p1[1] + d0[1] * half);
        sg.addColorStop(0, "rgba(255,255,255,.05)"); sg.addColorStop(.5, "rgba(255,255,255,0)"); sg.addColorStop(1, "rgba(255,255,255,.025)");
        cx.fillStyle = sg; cx.fill();
        // filo pulido
        cx.beginPath(); cx.moveTo(p1[0], p1[1]); cx.quadraticCurveTo(c0, c1, p2[0], p2[1]);
        cx.strokeStyle = "rgba(220,225,226,.22)"; cx.lineWidth = 1.1; cx.stroke();
        cx.restore();
      }
    };
    var irRun = function (from, to, ms, done) {
      cancelAnimationFrame(IR.raf); irSize(); cut.classList.add("on");
      var t0 = performance.now(), ease = to > from ? function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; } : function (x) { return 1 - Math.pow(1 - x, 3); };
      var step = function (now) {
        var x = Math.min(1, (now - t0) / ms), t = from + (to - from) * ease(x);
        irDraw(t);
        if (x < 1) IR.raf = requestAnimationFrame(step);
        else { if (to === 0) { cut.classList.remove("on"); cx.clearRect(0, 0, IR.w, IR.h); } if (done) done(); }
      };
      IR.raf = requestAnimationFrame(step);
    };
    if (html.classList.contains("cutting")) {
      try { sessionStorage.removeItem("ap-cut"); } catch (e) {}
      irSize(); cut.classList.add("on"); irDraw(1);
      html.classList.remove("cutting");
      setTimeout(function () { irRun(1, 0, 700); }, 120); // un respiro con el lente cerrado y se abre
    }
    document.addEventListener("click", function (e) {
      if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      var url; try { url = new URL(a.href, location.href); } catch (er) { return; }
      if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.hash) return; // ancla en la misma página
      e.preventDefault();
      try { sessionStorage.setItem("ap-cut", "1"); } catch (er) {}
      closeMenu();
      irRun(0, 1, 480, function () { location.href = url.href; });
    });
    window.addEventListener("pageshow", function (e) { if (e.persisted) { cancelAnimationFrame(IR.raf); cut.classList.remove("on"); cx.clearRect(0, 0, IR.w, IR.h); } });
  }

  /* ---------- 4 · Videos que se reproducen al pasar el mouse ---------- */
  var touch = window.matchMedia("(hover: none)").matches;
  function hoverPlay(v) {
    if (v._hp) return; v._hp = true; v.muted = true; v.playsInline = true;
    var play = function () { if (reduce) return; var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    var stop = function () { v.pause(); };
    if (touch && "IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { es.forEach(function (en) { en.isIntersecting && en.intersectionRatio > .6 ? play() : stop(); }); }, { threshold: [0, .6, 1] }).observe(v);
    } else {
      var host = v.closest("a, .hp-host") || v;
      host.addEventListener("mouseenter", play); host.addEventListener("mouseleave", stop);
      host.addEventListener("focus", play); host.addEventListener("blur", stop);
    }
  }
  window.APP = window.APP || {}; window.APP.hoverPlay = hoverPlay;
  $$("video[data-hover]").forEach(hoverPlay);
  /* video[data-view]: corre solo mientras está en pantalla (silencio, en bucle) */
  (function () {
    var vs = $$("video[data-view]");
    if (!vs.length || reduce || !("IntersectionObserver" in window)) return;
    var saver = navigator.connection && navigator.connection.saveData;
    if (saver) return;
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { if (v.preload === "none") v.preload = "auto"; var q = v.play(); if (q && q.catch) q.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: .45 });
    vs.forEach(function (v) { vio.observe(v); });
  })();


  /* ---------- 5 · Presentación: «¿Quién soy?» se arma y se desarma ---------- */
  var title = $("[data-kin]");
  if (title) {
    var words = T(title.textContent.trim());
    var n = 0, out = words.split(" ").map(function (w, wi, arr) {
      var chars = w.split("").map(function (ch, ci) {
        var k = n++;
        var dx = ((k % 5) - 2) * 26, dy = ((k * 37) % 7 - 3) * 22, rot = ((k * 53) % 9 - 4) * 3;
        var st = ' style="--i:' + k + ";--dx:" + dx + ";--dy:" + dy + ";--rot:" + rot + '"';
        return '<span class="ch"' + st + ">" + esc(ch) + "</span>";
      }).join("");
      // rack focus: el foco pasa de la primera palabra a la última (como la foto pasa del fondo a Alex)
      return '<span class="w' + (wi === 0 ? " rf-a" : wi === arr.length - 1 ? " rf-b" : "") + '">' + chars + "</span>";
    }).join(" ");
    title.setAttribute("aria-label", words);
    title.setAttribute("data-no-i18n", "");
    title.innerHTML = '<span class="kin-vis" aria-hidden="true">' + out + "</span>";
    var pin = $("#hero-pin"), hero = $(".hero-x");
    if (pin && hero && !reduce) {
      // nombres propios: «tick»/«upd» ya existen más abajo en esta misma función y se pisaban
      var kTick = false;
      var kUpd = function () {
        kTick = false;
        var r = pin.getBoundingClientRect(), span = pin.offsetHeight - innerHeight;
        var k = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
        hero.style.setProperty("--k", k.toFixed(4));
        hero.classList.toggle("kin-moving", k > .02);
      };
      window.addEventListener("scroll", function () { if (!kTick) { kTick = true; requestAnimationFrame(kUpd); } }, { passive: true });
      window.addEventListener("resize", kUpd); kUpd();
    } else if (pin) { pin.classList.add("static"); }
  }

  /* ---------- 6 · El programa: las 5 escenas pasan por un mismo cuadro ---------- */
  var slidesEl = $("#prog-slides");
  if (slidesEl && LIST.length) {
    var big = function (v) { return v.tipo === "youtube" ? "https://i.ytimg.com/vi/" + v.id + "/maxresdefault.jpg" : (v.poster || ""); };
    var small = function (v) { return v.tipo === "youtube" ? "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg" : (v.poster || ""); };
    var N = LIST.length;
    var bg = $(".prg .prog-bg"), tl = $("#prog-tl"), numEl = $("#prog-n");
    var pinEl = $("#prog-pin"); if (pinEl) pinEl.style.setProperty("--n", N); var totEl = $("#prog-total"); if (totEl) totEl.textContent = pad(N);
    bg.innerHTML = LIST.map(function (d, i) { var v = (d.videos || [])[0] || {}; return '<img src="' + esc(small(v)) + '" alt="" data-i="' + i + '" loading="lazy">'; }).join("");
    slidesEl.innerHTML = LIST.map(function (d, i) {
      var v = (d.videos || [])[0] || {};
      var local = v.tipo === "local" && v.src;
      var vertical = local && v.vertical;
      var pic = local
        ? '<video src="' + esc(v.src) + '" poster="' + esc(v.poster || "") + '" muted loop playsinline preload="none"' + (vertical ? ' class="vert"' : "") + "></video>" + (vertical ? '<img class="fill" src="' + esc(v.poster || "") + '" alt="" loading="lazy">' : "")
        : '<img src="' + esc(big(v)) + '" alt="" loading="lazy" onerror="if(!this.dataset.f){this.dataset.f=1;this.src=\'' + esc(small(v)) + '\'}">';
      var ln = function (inner, cls) { return '<span class="ln' + (cls ? " " + cls : "") + '"><span>' + inner + "</span></span>"; };
      return '<article class="pslide" data-i="' + i + '">' +
        '<div class="pmeta">' +
          ln('<b class="pnum">' + pad(i + 1) + "</b>", "ln-num") +
          ln(esc(d.cliente || ""), "ln-cli label") +
          '<h3 class="ptitle">' + ln(esc(d.titulo)) + "</h3>" +
          ln("Aquí soy", "ln-lab label") +
          ln(esc(d.soy || ""), "ln-rol") +
          ln((d.roles || []).map(function (r) { return '<span class="chip">' + esc(r) + "</span>"; }).join(""), "ln-chips") +
          (d.cifra ? ln('<b class="pcifra">' + esc(d.cifra) + "</b> " + esc(d.cifraTexto || ""), "ln-cifra") : "") +
          ln('<a class="plink" href="audiovisual.html?e=' + (i + 1) + '">' + esc(T("Verla en la sala")) + ' →</a>', "ln-go") +
        "</div>" +
        '<a class="pframe hp-host" href="audiovisual.html?e=' + (i + 1) + '" aria-label="' + esc(T("Ver") + " " + d.titulo + " " + T("en la sala de proyección")) + '">' +
          '<span class="pframe-in">' + pic + "</span>" +
          '<span class="ptag"><b class="rec"></b>' + esc(d.anio || T("Escena")) + "</span>" +
          '<span class="pyear">' + esc(d.anio || "") + "</span>" +
          '<i class="pc tl"></i><i class="pc tr"></i><i class="pc bl"></i><i class="pc br"></i>' +
        "</a>" +
      "</article>";
    }).join("");
    tl.innerHTML = '<div class="ptl-track">' + LIST.map(function (d, i) {
      return '<button type="button" class="ptl-clip" data-i="' + i + '"><span>' + esc(d.titulo.split(" · ")[0]) + "</span></button>";
    }).join("") + '<span class="ptl-head" aria-hidden="true"></span></div>';

    var slides = $$(".pslide", slidesEl), bgs = $$("img", bg), clips = $$(".ptl-clip", tl), head = $(".ptl-head", tl);
    var progPin = $("#prog-pin"), cur = -1;
    var setActive = function (i) {
      if (i === cur) return; cur = i;
      slides.forEach(function (s, j) {
        var on = j === i; s.classList.toggle("on", on); s.classList.toggle("past", j < i);
        $$("a", s).forEach(function (a) { a.tabIndex = on || reduce ? 0 : -1; });
        s.setAttribute("aria-hidden", on || reduce ? "false" : "true");
        var vid = $("video", s);
        if (vid) { if (on && !reduce && !(navigator.connection && navigator.connection.saveData)) { vid.preload = "auto"; var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else vid.pause(); }
      });
      bgs.forEach(function (b, j) { b.classList.toggle("on", j === i); });
      clips.forEach(function (c, j) { c.classList.toggle("on", j === i); c.classList.toggle("done", j < i); });
      if (numEl) numEl.textContent = pad(i + 1);
    };
    if (reduce) {
      progPin.classList.add("static"); slides.forEach(function (s) { s.classList.add("on"); }); setActive(0);
    } else {
      var t2 = false;
      var upd2 = function () {
        t2 = false;
        var r = progPin.getBoundingClientRect(), span = progPin.offsetHeight - innerHeight;
        var p = span > 0 ? clamp(-r.top / span, 0, .9999) : 0;
        setActive(Math.floor(p * N));
        head.style.left = (p * 100).toFixed(2) + "%";
      };
      window.addEventListener("scroll", function () { if (!t2) { t2 = true; requestAnimationFrame(upd2); } }, { passive: true });
      window.addEventListener("resize", upd2); upd2();
      clips.forEach(function (c) {
        c.addEventListener("click", function () {
          var i = +c.dataset.i, span = progPin.offsetHeight - innerHeight;
          var y = progPin.getBoundingClientRect().top + window.scrollY + span * ((i + .5) / N);
          window.scrollTo({ top: y, behavior: "smooth" });
        });
      });
    }
  }

  /* ---------- 7 · Audiovisual: la sala de proyección ----------
     Las escenas en un arco de pantallas (referencia: Studio Mirage). La del
     centro va grande, con su título encima; las de los lados giran hacia
     adentro. Se avanza con los botones, las flechas del teclado, arrastrando
     o tocando una pantalla lateral. Los filtros por oficio dejan solo las
     escenas de ese oficio. La pantalla central corre su video si es local. */
  var esc0 = $("#escenas");
  if (page === "audiovisual" && esc0 && LIST.length) {
    var cards = $$(".scard", esc0);
    var sala = document.createElement("section");
    sala.className = "sala"; sala.setAttribute("aria-label", T("Escenas")); sala.setAttribute("aria-roledescription", "carrusel");
    var ROLE = function (d) { return (d.roles || []).map(function (r) { return T(r); }).join(" · "); };
    sala.innerHTML =
      '<div class="sala-stage">' +
      '<div class="sala-floor" aria-hidden="true"></div>' +
      LIST.map(function (d, i) {
        var v = (d.videos || [])[0] || {};
        var vid = d.salaVid && !LITE ? '<video muted loop playsinline preload="none" src="' + esc(d.salaVid) + '"></video>' : ""; // avance de 10 s (no el video completo)
        return '<a class="sala-scr" href="' + esc(d.pagina) + '" data-i="' + i + '" tabindex="-1" draggable="false"><img draggable="false" src="' + esc(d.sala || v.poster || "") + '" alt="" loading="' + (i < 3 ? "eager" : "lazy") + '">' + vid + '<span class="sala-shade" aria-hidden="true"></span></a>';
      }).join("") +
      LIST.map(function (d, i) {
        return '<div class="sala-tt" data-i="' + i + '" aria-hidden="true"><span class="sala-k">' + esc(d.anio || "") + "</span><h2>" + esc(d.titulo) + "</h2><p>" + esc(T("Aquí soy")) + " " + esc(T(d.soy || "")) + ".</p></div>";
      }).join("") +
      "</div>" +
      '<div class="sala-top"><span class="label">' + esc(T("Audiovisual")) + '</span><span class="sala-n" aria-hidden="true"><b id="sala-n">01</b> / <span id="sala-t">' + pad(LIST.length) + "</span></span></div>" +
      '<div class="sala-bot">' +
      '<button class="sala-nav prev" type="button"><small>← ' + esc(T("Anterior")) + '</small><b id="sala-pv"></b></button>' +
      '<div class="sala-mid"><p class="sala-meta" id="sala-meta"></p><a class="sala-go" id="sala-go" href="#">' + esc(T("Entrar a la escena")) + ' <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg></i></a></div>' +
      '<button class="sala-nav next" type="button"><small>' + esc(T("Siguiente")) + ' →</small><b id="sala-nx"></b></button>' +
      "</div>" +
      '<p class="sala-live" id="sala-live" aria-live="polite"></p>';
    var avSec = $("#audiovisual"); avSec.parentNode.insertBefore(sala, avSec); // a lo ancho, fuera del contenedor
    esc0.classList.add("sala-src"); // la grilla original queda oculta: la usan los filtros

    var scrs = $$(".sala-scr", sala), tts = $$(".sala-tt", sala), stageEl = $(".sala-stage", sala);
    var cur = 0, visible = LIST.map(function (_, i) { return i; });
    var nEl = $("#sala-n"), tEl = $("#sala-t"), pv = $("#sala-pv"), nx = $("#sala-nx"), meta = $("#sala-meta"), goEl = $("#sala-go"), live = $("#sala-live");
    var saveData = !!(navigator.connection && navigator.connection.saveData), salaVis = !("IntersectionObserver" in window); // el observador lo enciende cuando la sala entra en pantalla
    // la sala fuera de pantalla no reproduce nada
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { salaVis = es[0].isIntersecting; var v = $(".sala-scr.on video", sala); if (v) { if (salaVis && !reduce && !saveData) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } else v.pause(); } }, { threshold: .15 }).observe(sala);
    var layout = function () {
      var w = scrs[0] ? scrs[0].offsetWidth : 800, n = visible.length, pos = visible.indexOf(cur);
      var step = w * (innerWidth <= 760 ? .9 : .78), depth = w * .42, turn = innerWidth <= 760 ? 18 : 34;
      scrs.forEach(function (el, i) {
        var k = visible.indexOf(i);
        if (k < 0) { el.classList.add("off"); el.style.transform = "translateZ(-2000px)"; return; }
        el.classList.remove("off");
        var d = k - pos; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
        var a = Math.abs(d);
        el.style.transform = "translateX(" + (d * step).toFixed(1) + "px) translateZ(" + (-a * depth).toFixed(1) + "px) rotateY(" + (-d * turn) + "deg)";
        el.style.zIndex = 10 - a;
        el.classList.toggle("on", a === 0); el.classList.toggle("far", a > 2);
        el.setAttribute("aria-hidden", a === 0 ? "false" : "true");
        el.tabIndex = a === 0 ? 0 : -1;
        var v = $("video", el);
        if (v) { if (a === 0 && !reduce && !saveData && salaVis) { v.preload = "auto"; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); el.classList.add("playing"); } else { v.pause(); el.classList.remove("playing"); } }
      });
      tts.forEach(function (t, i) { t.classList.toggle("on", i === cur); });
    };
    var go = function (i, quiet) {
      if (visible.indexOf(i) < 0) i = visible[0];
      cur = i;
      var d = LIST[i], n = visible.length, pos = visible.indexOf(i);
      var prev = LIST[visible[(pos - 1 + n) % n]], next = LIST[visible[(pos + 1) % n]];
      nEl.textContent = pad(pos + 1); tEl.textContent = pad(n);
      pv.textContent = prev.titulo; nx.textContent = next.titulo;
      meta.innerHTML = esc(ROLE(d)) + (d.cifra ? ' · <b>' + esc(d.cifra) + "</b> " + esc(T(d.cifraTexto || "")) : "");
      goEl.href = d.pagina;
      sala.classList.toggle("solo", n < 2);
      if (!quiet) live.textContent = d.titulo;
      layout();
    };
    var step = function (dir) { var n = visible.length, pos = visible.indexOf(cur); go(visible[(pos + dir + n) % n]); };
    $(".sala-nav.prev", sala).addEventListener("click", function () { step(-1); });
    $(".sala-nav.next", sala).addEventListener("click", function () { step(1); });
    scrs.forEach(function (el, i) {
      el.addEventListener("click", function (e) { if (i !== cur) { e.preventDefault(); go(i); } });
    });
    // flechas del teclado mientras la sala está en pantalla
    var inView = false;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { threshold: .5 }).observe(sala); else inView = true;
    document.addEventListener("keydown", function (e) {
      if (!inView || html.classList.contains("menu-open") || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test((e.target.tagName || ""))) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });
    // arrastrar con el mouse o el dedo
    var sx = null, moved = false;
    stageEl.addEventListener("pointerdown", function (e) { sx = e.clientX; moved = false; });
    stageEl.addEventListener("pointercancel", function () { sx = null; });
    stageEl.addEventListener("pointermove", function (e) { if (sx !== null && Math.abs(e.clientX - sx) > 12) moved = true; });
    stageEl.addEventListener("pointerup", function (e) { if (sx === null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1); });
    stageEl.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    stageEl.addEventListener("dragstart", function (e) { e.preventDefault(); });
    // los filtros por oficio: solo las escenas de ese oficio
    var syncFilter = function () {
      var vis = []; cards.forEach(function (c, i) { if (!c.classList.contains("f-out")) vis.push(i); });
      visible = vis.length ? vis : LIST.map(function (_, i) { return i; });
      go(visible.indexOf(cur) >= 0 ? cur : visible[0], true);
    };
    var chipsEl = $("#fbar-chips");
    if (chipsEl) chipsEl.addEventListener("click", function () { [80, 450, 900].forEach(function (t) { setTimeout(syncFilter, t); }); });
    window.addEventListener("resize", layout);
    if (reduce) sala.classList.add("still");
    try { var eq = parseInt(new URLSearchParams(location.search).get("e"), 10); if (eq >= 1 && eq <= LIST.length) cur = eq - 1; } catch (e) {}
    syncFilter();
    if (cur > 0) setTimeout(function () { sala.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }, 400);
  }

  /* ---------- 7b · Reels en un carril con flechas (pedido: menos muro, más fluido) ---------- */
  (function () {
    var rl = $("#reels"); if (page !== "audiovisual" || !rl) return;
    var wrap = rl.parentNode, nav = document.createElement("div");
    nav.className = "reels-nav";
    nav.innerHTML = '<button type="button" class="rn-p" aria-label="' + esc(T("Anterior")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><button type="button" class="rn-n" aria-label="' + esc(T("Siguiente")) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>';
    wrap.insertBefore(nav, rl);
    var by = function (d) { var r = $(".reel", rl); rl.scrollBy({ left: d * ((r ? r.offsetWidth : 200) + 24) * 2, behavior: reduce ? "auto" : "smooth" }); };
    $(".rn-p", nav).addEventListener("click", function () { by(-1); });
    $(".rn-n", nav).addEventListener("click", function () { by(1); });
  })();

  /* ---------- 8 · Web: un escenario con el sitio en su ventana y la tira para elegir ----------
     Filtros: todos · las programé yo · páginas que sumé. Flechas del teclado y de la tira. */
  var websEl = $("#webs");
  if (page === "web" && websEl && D.web) {
    var host = function (u) { try { var x = new URL(u); return x.host.replace(/^www\./, "") + (x.pathname.length > 1 ? x.pathname.replace(/\/$/, "") : ""); } catch (e) { return u; } };
    var FILT = [["todos", "Todos"], ["cero", "Las programé yo"], ["modificadas", "Páginas que sumé"]];
    var WL = D.web.slice(), wcur = 0, wf = "todos";
    var vis = function () { return WL.filter(function (w) { return wf === "todos" || w.grupo === wf; }); };
    var scrOf = function (w) {
      return w.img ? '<img src="' + esc(w.img) + '" alt="' + esc(T("Captura de") + " " + w.titulo) + '">'
        : '<span class="wb-tile"><b>' + esc(w.titulo) + "</b><small>" + esc(T(w.tipo)) + "</small></span>";
    };
    websEl.innerHTML =
      '<div class="wx-filt" role="tablist" aria-label="' + esc(T("Tipo de sitio")) + '">' + FILT.map(function (f, i) {
        return '<button type="button" role="tab" class="wx-f' + (i === 0 ? " on" : "") + '" data-f="' + f[0] + '" aria-selected="' + (i === 0) + '">' + esc(T(f[1])) + "</button>";
      }).join("") + "</div>" +
      '<div class="wx-main"><a class="wx-win" id="wx-win" target="_blank" rel="noopener"><span class="wb-bar" aria-hidden="true"><i></i><i></i><i></i><span class="wb-url" id="wx-url"></span><span class="wb-go">' + esc(T("Abrir")) + ' ↗</span></span><span class="wx-scr" id="wx-scr"></span></a>' +
      '<div class="wx-info" id="wx-info" aria-live="polite"></div></div>' +
      '<div class="wx-stripw"><button type="button" class="wx-arr wx-prev" aria-label="' + esc(T("Anterior")) + '">←</button><div class="wx-strip" id="wx-strip" role="tablist" aria-label="' + esc(T("Sitios")) + '"></div><button type="button" class="wx-arr wx-next" aria-label="' + esc(T("Siguiente")) + '">→</button></div>';
    var winEl = $("#wx-win"), urlEl = $("#wx-url"), scrEl = $("#wx-scr"), infoEl = $("#wx-info"), stripEl = $("#wx-strip");
    var drawWeb = function (swap) {
      var L = vis(); if (wcur >= L.length) wcur = 0; var w = L[wcur];
      winEl.href = w.url; winEl.setAttribute("aria-label", T("Abrir") + " " + w.titulo + " " + T("en una pestaña nueva")); urlEl.textContent = host(w.url);
      var paint = function () {
        scrEl.innerHTML = scrOf(w);
        infoEl.innerHTML = '<p class="label">' + esc(T(w.tipo)) + "</p><h2>" + esc(w.titulo) + "</h2>" +
          '<dl class="ficha"><div><dt>' + esc(T("Lo que hice")) + "</dt><dd>" + esc(T(w.hice)) + "</dd></div><div><dt>" + esc(T("Con qué")) + "</dt><dd>" + esc(T(w.con)) + "</dd></div>" +
          (w.anio ? "<div><dt>" + esc(T("Año")) + "</dt><dd>" + esc(w.anio) + "</dd></div>" : "") + "</dl>" +
          '<p class="wb-why">' + esc(T(w.funciona)) + '</p><a class="btn primary" href="' + esc(w.url) + '" target="_blank" rel="noopener">' + esc(T("Ver en vivo")) + " ↗</a>";
        winEl.classList.remove("wx-in"); infoEl.classList.remove("wx-in"); void winEl.offsetWidth; winEl.classList.add("wx-in"); infoEl.classList.add("wx-in");
      };
      if (swap && !reduce) { winEl.classList.add("wx-out"); setTimeout(function () { winEl.classList.remove("wx-out"); paint(); }, 160); } else paint();
      var keep = stripEl.scrollLeft;
      stripEl.innerHTML = L.map(function (s, i) {
        return '<button type="button" role="tab" class="wx-t' + (i === wcur ? " on" : "") + '" data-i="' + i + '" aria-selected="' + (i === wcur) + '" aria-label="' + esc(s.titulo) + '"><span class="wx-th">' + scrOf(s) + "</span><b>" + esc(s.titulo) + "</b></button>";
      }).join("");
      stripEl.scrollLeft = keep;
      var on = stripEl.querySelector(".wx-t.on");
      if (on) stripEl.scrollTo({ left: on.offsetLeft - (stripEl.clientWidth - on.offsetWidth) / 2, behavior: reduce || !swap ? "auto" : "smooth" });
    };
    var wxMove = function (d) { stripEl.scrollBy({ left: d * stripEl.clientWidth * .8, behavior: reduce ? "auto" : "smooth" }); };
    $(".wx-prev", websEl).addEventListener("click", function () { wxMove(-1); });
    $(".wx-next", websEl).addEventListener("click", function () { wxMove(1); });
    stripEl.addEventListener("wheel", function (e) { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && stripEl.scrollWidth > stripEl.clientWidth) { var m = stripEl.scrollLeft, mx = stripEl.scrollWidth - stripEl.clientWidth; if ((e.deltaY > 0 && m < mx) || (e.deltaY < 0 && m > 0)) { e.preventDefault(); stripEl.scrollLeft += e.deltaY; } } }, { passive: false });
    (function () { var dn = false, x0 = 0, s0 = 0, moved = false;
      stripEl.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse") { dn = true; moved = false; x0 = e.clientX; s0 = stripEl.scrollLeft; } });
      window.addEventListener("pointermove", function (e) { if (dn) { var dx = e.clientX - x0; if (Math.abs(dx) > 5) moved = true; stripEl.scrollLeft = s0 - dx; } });
      window.addEventListener("pointerup", function () { dn = false; });
      stripEl.addEventListener("click", function (e) { if (moved) { e.stopImmediatePropagation(); e.preventDefault(); moved = false; } }, true);
    })();
    stripEl.addEventListener("click", function (e) { var b = e.target.closest(".wx-t"); if (b) { wcur = +b.dataset.i; drawWeb(true); } });
    $(".wx-filt", websEl).addEventListener("click", function (e) {
      var b = e.target.closest(".wx-f"); if (!b) return; wf = b.dataset.f; wcur = 0;
      $$(".wx-f", websEl).forEach(function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-selected", on); });
      drawWeb(true);
    });
    document.addEventListener("keydown", function (e) {
      if (html.classList.contains("menu-open") || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test((e.target.tagName || ""))) return;
      var n = vis().length; if (e.key === "ArrowRight") { wcur = (wcur + 1) % n; drawWeb(true); } else if (e.key === "ArrowLeft") { wcur = (wcur - 1 + n) % n; drawWeb(true); }
    });
    drawWeb(false);
  }

  /* ---------- 9 · La luz de set: una sola luz suave que sigue a la sección ----------
     Cada sección grande tiene su color (data-light="teal|sand|terra|petrol");
     si no lo declara, se alternan. La luz cambia de color y de lugar con calma. */
  (function () {
    var LIGHT = { teal: ["rgba(46,166,144,.22)", "rgba(42,81,89,.18)"], sand: ["rgba(242,197,114,.16)", "rgba(46,166,144,.1)"], terra: ["rgba(217,103,78,.18)", "rgba(242,152,99,.1)"], petrol: ["rgba(42,81,89,.32)", "rgba(46,166,144,.08)"] };
    var ORDER = ["teal", "sand", "petrol", "terra"];
    var POS = [["82%", "18%"], ["16%", "30%"], ["74%", "62%"], ["22%", "70%"]];
    var secs = $$("main > section, main > header, main > div, .sala, .cas, .remate, .nxt").filter(function (el) { return el.offsetHeight > 120; });
    if (!secs.length || !("IntersectionObserver" in window)) return;
    var apply = function (el) {
      var i = secs.indexOf(el), key = el.dataset.light || (el.matches(".cta,.remate,.tone-terra") ? "terra" : ORDER[i % ORDER.length]), c = LIGHT[key] || LIGHT.teal, p = POS[i % POS.length];
      var bgEl = document.querySelector(".bg"); if (!bgEl) return; var st = bgEl.style; st.setProperty("--lc", c[0]); st.setProperty("--lc2", c[1]); st.setProperty("--lx", p[0]); st.setProperty("--ly", p[1]);
    };
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) apply(e.target); }); }, { rootMargin: "-45% 0px -45% 0px" });
    secs.forEach(function (el) { io.observe(el); });
    apply(secs[0]);
  })();

  /* ---------- 10 · Recorrido lineal ----------
     La portada es un tráiler por capítulos (cada uno lleva a su página) y
     cada página termina con «Siguiente capítulo». Así el visitante sigue un
     orden: Inicio → Sobre mí → Audiovisual → Diseño → Web → Contacto. */
  var CHAPS = [
    ["index.html", "inicio", "00", "Inicio", "¿Quién soy?"],
    ["sobre-mi.html", "sobre-mi", "01", "Sobre mí", "El origen"],
    ["audiovisual.html", "audiovisual", "02", "Audiovisual", "Seis escenas"],
    ["diseno.html", "diseno", "03", "Diseño", "Marca, impresos y editorial"],
    ["web.html", "web", "04", "Web", "Sitios que se navegan"],
    ["contacto.html", "contacto", "05", "Contacto", "Próxima escena"]
  ];
  var chIdx = -1; CHAPS.forEach(function (c, i) { if (c[1] === page) chIdx = i; });
  var mainEl = $("main");
  if (chIdx >= 1 && chIdx < CHAPS.length - 1 && mainEl) {
    var nx2 = CHAPS[chIdx + 1];
    var old = $(".cta", mainEl); if (old && page === "sobre-mi") old.remove(); // el cierre propio se reemplaza por el capítulo siguiente
    mainEl.insertAdjacentHTML("beforeend",
      '<nav class="nextch wrap" aria-label="' + esc(T("Siguiente capítulo")) + '"><a href="' + nx2[0] + '">' +
      '<span class="label"><b class="rec"></b>' + esc(T("Siguiente capítulo")) + '</span>' +
      '<span class="nc-row"><em>' + nx2[2] + '</em><b>' + esc(T(nx2[3])) + '</b><i aria-hidden="true">→</i></span>' +
      '<small>' + esc(T(nx2[4])) + "</small></a>" +
      '<a class="nc-back" href="' + CHAPS[chIdx - 1][0] + '">← ' + esc(T("Capítulo anterior")) + ": " + esc(T(CHAPS[chIdx - 1][3])) + "</a></nav>");
  }

  // los adelantos de la portada: gráfico (#gcomp) y web (#wcomp) son composiciones quietas en index.html; aquí solo editorial
  // Diseño · editorial «a sangre» (opción F, elegida por Alex dic. 2026): una doble página a todo el ancho con el título encima
  // y las cuatro publicaciones en una sola fila debajo; al pasar el mouse (o con el foco) por una, esa toma la pantalla.
  var edEl = $("#edsang");
  if (edEl && D.editorial) {
    var ED_ABRE = [3, 1, 3, 10]; // qué página abre cada publicación (las que no tienen dobles muestran dos páginas seguidas)
    var edPubs = D.editorial.slice(0, 4);
    var edBg = "", edTh = "";
    edPubs.forEach(function (b, k) {
      var pg = b.paginas || [], i = ED_ABRE[k] || 1, dob = (b.dobles || []).indexOf(i) > -1, u = pg[i] || b.portada;
      edBg += '<div class="eds-bg' + (k === 1 ? " on" : "") + (dob ? "" : " two") + '" aria-hidden="true"><img src="' + esc(u) + '" alt="" loading="lazy">' +
        (dob ? "" : '<img src="' + esc(pg[i + 1] || u) + '" alt="" loading="lazy">') + "</div>";
      edTh += '<a class="eds-th' + (k === 1 ? " on" : "") + '" href="diseno.html#editorial" data-i="' + k + '"><img src="' + esc(b.portada || pg[0]) + '" alt="" loading="lazy">' +
        '<span><small data-no-i18n>' + esc(T(b.tipo)) + '</small><b data-no-i18n>' + esc(b.titulo) + "</b></span></a>";
    });
    $(".eds-stage", edEl).insertAdjacentHTML("afterbegin", edBg);
    $(".eds-row", edEl).innerHTML = edTh;
    var edCur = 1, edT = $(".eds-tt", edEl), edK = $(".eds-k", edEl);
    var edShow = function (k) {
      if (k === edCur) return; edCur = k;
      $$(".eds-bg", edEl).forEach(function (x, j) { x.classList.toggle("on", j === k); });
      $$(".eds-th", edEl).forEach(function (x, j) { x.classList.toggle("on", j === k); });
      edT.textContent = edPubs[k].titulo; edK.textContent = T(edPubs[k].tipo);
    };
    edT.textContent = edPubs[1].titulo; edK.textContent = T(edPubs[1].tipo);
    $$(".eds-th", edEl).forEach(function (a) {
      var go = function () { edShow(+a.dataset.i); };
      a.addEventListener("mouseenter", go); a.addEventListener("focus", go);
      // en pantallas táctiles el primer toque muestra la publicación; el segundo abre Diseño
      a.addEventListener("click", function (e) { if (!a.classList.contains("on")) { e.preventDefault(); go(); } });
    });
  }
  // --p de 0 a 1 mientras el elemento cruza la pantalla (los adelantos se arman con el scroll)
  var scrubs = $$("[data-scrub]"), words = $$("[data-words]");
  // la frase del capítulo 01: cada palabra se «enciende» al bajar
  words.forEach(function (h) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          T(n.textContent).split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var sp = document.createElement("span"); sp.className = "wd"; sp.textContent = w; frag.appendChild(sp);
          });
          n.parentNode.replaceChild(frag, n);
        }
      });
    };
    walk(h);
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
  });
  if (reduce) { scrubs.forEach(function (el) { el.style.setProperty("--p", 1); }); words.forEach(function (h) { $$(".wd, .pill", h).forEach(function (w) { w.classList.add("on"); }); }); }
  else if (scrubs.length || words.length) {
    var tick = false;
    var upd = function () {
      tick = false; var vh = innerHeight;
      scrubs.forEach(function (el) {
        var r = el.getBoundingClientRect(), p = clamp((vh - r.top) / (vh * .55 + r.height * .5), 0, 1);
        el.style.setProperty("--p", p.toFixed(3));
      });
      words.forEach(function (h) {
        var r = h.getBoundingClientRect(), p = clamp((vh * .85 - r.top) / (r.height + vh * .35), 0, 1);
        var ws = $$(".wd, .pill", h), n = Math.round(p * ws.length);
        ws.forEach(function (w, i) { w.classList.toggle("on", i < n); });
      });
    };
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener("resize", upd); upd();
  }

  // en la portada, la barra lateral dice en qué capítulo vas
  if (page === "inicio" && scene && "IntersectionObserver" in window) {
    var chs = $$("[data-chap]");
    var baseLabel = scene.textContent;
    var cio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) scene.textContent = T(e.target.dataset.chap); }); }, { rootMargin: "-45% 0px -45% 0px" });
    chs.forEach(function (c) { cio.observe(c); });
    var top = new IntersectionObserver(function (es) { if (es[0].isIntersecting) scene.textContent = baseLabel; }, { rootMargin: "-45% 0px -45% 0px" });
    var hp = $("#hero-pin"); if (hp) top.observe(hp);
  }
})();
