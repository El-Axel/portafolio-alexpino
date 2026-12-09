/* ============ La entrada: «¿Quién soy?» ============
   Solo en la primera visita, sin ruta (#/…) y con «Saltar» siempre a la vista.
   Termina exactamente en el encuadre del cuarto: el último fotograma de camara-vuelta.mp4
   es la foto del cuarto, así que el cambio al cuarto real no se nota.
   El cuarto (cuarto.js) se conecta con Entrada.conectar(revelar, terminar). */
(function () {
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CLAVE = "alexpino-entrada-vista";
  var visto = false;
  try { visto = localStorage.getItem(CLAVE) === "1"; } catch (e) {}
  var conRuta = /^#\/?[a-z]/i.test(location.hash);
  var pedida = /[?&]entrada\b/.test(location.search);

  // el isotipo de Alex: firma la última frase de la entrada
  var ISO = '<svg class="en-iso" viewBox="70 50 360 370" aria-hidden="true"><path d="M117 384 Q106 384 111 374 L246 104 Q262 72 278 104 L331 230 C368 244 389 288 387 322 C385 362 357 389 319 389 C288 389 263 373 257 352 C254 340 262 333 271 341 C283 351 300 355 317 351 C337 345 345 323 341 300 C337 276 323 259 304 259 C279 259 259 285 247 318 C239 340 233 362 227 375 C200 383 150 384 117 384 Z"/></svg>';
  var hooks = { revelar: null, terminar: null };
  var api = {
    activa: pedida || (!visto && !conRuta),
    conectar: function (revelar, terminar) {
      hooks.revelar = revelar; hooks.terminar = terminar;
      if (!api.activa) { revelar(); terminar(); }
    },
    ver: function () { if (!corriendo) montar(false); }
  };
  window.Entrada = api;

  /* ---------- el guion ---------- */
  var VID = { pregon: "Pregón de la plaza", lacepa: "La Cepa", austin: "Austin Marchese", donde: "Donde la música muere", nosfui: "Nos fui pues mijo" };
  var B = [
    { id: "origen", d: 5.4, negro: true, lineas: [["Una reunión. Un cliente:", .25], ["«¿Y tú qué haces? Porque pruebas de todo».", 1.3, "cita"]] },
    { id: "pregon", d: 4.1, v: "pregon", txt: "Soy el que lleva la cámara a la plaza." },
    { id: "lacepa", d: 4.1, v: "lacepa", txt: "Soy el que hace que la gente reserve." },
    { id: "austin", d: 4.2, v: "austin", txt: "Soy el que hace que la gente se quede hasta el final." },
    { id: "donde", d: 4.1, v: "donde", txt: "Soy el que decide dónde cae la luz." },
    { id: "nosfui", d: 4.5, v: "nosfui", txt: "Soy el que arma un programa entero, del lente a la línea de tiempo." },
    { id: "pregunta", d: 4.1, v: "nosfui", grande: true },
    { id: "vuelve", d: 7.4, v: "nosfui", zoom: true, txt: "Todo vuelve aquí." },
    { id: "cuarto", d: 4.4, cuarto: true, txt: "Hoy esa pregunta es mi respuesta." }
  ];
  var total = 0;
  B.forEach(function (b, i) {
    b.ini = total; total += b.d;
    var j = i; while (j > 0 && B[j - 1].v === b.v) j--; // el plano sigue del anterior sin cortarse
    b.vIni = B[j].ini;
  });

  /* la pantalla de la cámara en camara-vuelta.mp4 (1920 × 1072), medida a mano en cada momento */
  var VEL = 1.0, Z0 = .35, Z1 = 1.25;
  var PISTA = [[0, 556, 280, 1290, 830], [.5, 550, 280, 1280, 826], [1, 544, 298, 1240, 808], [1.5, 550, 318, 1130, 758],
    [2, 536, 356, 966, 674], [2.5, 540, 386, 790, 600], [3, 524, 382, 700, 552], [3.5, 510, 364, 680, 538]];
  function pantalla(vt) {
    var i = 0; while (i < PISTA.length - 2 && vt > PISTA[i + 1][0]) i++;
    var a = PISTA[i], b = PISTA[i + 1], f = Math.min(1, Math.max(0, (vt - a[0]) / (b[0] - a[0])));
    function m(j) { return a[j] + (b[j] - a[j]) * f; }
    return { x: m(1) / 1920, y: m(2) / 1072, w: (m(3) - m(1)) / 1920, h: (m(4) - m(2)) / 1072 };
  }
  function ease(x) { x = Math.min(1, Math.max(0, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function aparecer(local, d, ent, sal) { return Math.min(1, Math.max(0, local / ent), Math.max(0, (d - local) / sal)); }

  /* ---------- montaje ---------- */
  var el, cam, slot, luz, negro, sombra, osd, tc, linea, saltarB, videos, corriendo = false, primera = true;
  var t = 0, ultimo = null, ultimoId = null, revelado = false, espera = 0;

  function montar(esPrimera) {
    var vertical = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
    primera = esPrimera;
    try { localStorage.setItem(CLAVE, "1"); } catch (e) {}
    el = document.createElement("section");
    el.className = "entrada"; el.id = "entrada"; el.setAttribute("aria-label", "Entrada: ¿Quién soy?");
    el.innerHTML =
      '<video class="en-cam" muted playsinline preload="auto" src="assets/cuarto/camara-vuelta.mp4" aria-hidden="true"></video>' +
      '<div class="en-luz" aria-hidden="true"></div>' +
      '<div class="en-slot" aria-hidden="true">' +
        Object.keys(VID).map(function (k) {
          // en el celular, La Cepa y Donde la música muere van en su versión vertical (recortada siguiendo a las personas)
          var f = "assets/entrada/" + k + ((k === "lacepa" || k === "donde") && vertical ? "-v" : "");
          return '<video data-v="' + k + '" muted playsinline preload="auto" poster="' + f + '.jpg" src="' + f + '.mp4"></video>';
        }).join("") +
        '<div class="en-osd"><div class="tercios"></div><span class="rec"><i></i>REC</span><span class="tc">00:00:00:00</span><span class="foco"></span>' +
        '<span class="dat"><span>4K 24p</span><span>ISO 800 · f/2.8 · 1/50</span><span>▮▮▮</span></span></div>' +
      "</div>" +
      '<div class="en-negro"></div><div class="en-sombra"></div>' +
      '<div class="en-texto"><p class="en-linea"></p></div>' +
      '<button type="button" class="en-saltar">Saltar ›</button>' +
      // el navegador no deja sonar sin un toque: la invitación se va en cuanto suena
      '<button type="button" class="en-sonido"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3l4-3.5v12l-4-3.5H3z"/><path class="o" d="M13 7.2a4 4 0 0 1 0 5.6M15.4 5a7 7 0 0 1 0 10"/><path class="x" d="M13.5 7.5l5 5m0-5-5 5"/></svg><span class="t-no">Verla con sonido</span><span class="t-si">Silenciar</span></button>';
    document.body.appendChild(el);
    document.body.classList.add("con-entrada");
    cam = el.querySelector(".en-cam"); slot = el.querySelector(".en-slot"); luz = el.querySelector(".en-luz");
    negro = el.querySelector(".en-negro"); sombra = el.querySelector(".en-sombra"); osd = el.querySelector(".en-osd");
    tc = osd.querySelector(".tc"); linea = el.querySelector(".en-linea"); saltarB = el.querySelector(".en-saltar");
    videos = {};
    [].forEach.call(slot.querySelectorAll("video"), function (v) { videos[v.getAttribute("data-v")] = v; });
    cam.playbackRate = VEL;
    saltarB.addEventListener("click", saltar);
    var bs = el.querySelector(".en-sonido");
    // en la entrada este es el botón de la música: «Verla con sonido» o «Silenciar»
    // la banda sonora está escrita sobre estos planos: sonido.js la toca al ritmo del reloj del tráiler
    if (window.Sonido) {
      window.Sonido.boton(bs, "musica");
      window.Sonido.trailerPreparar(B.map(function (b) { return { id: b.id, ini: b.ini, d: b.d }; }));
      window.Sonido.trailer(0);
    }
    t = 0; ultimo = null; ultimoId = null; revelado = false; espera = 0; corriendo = true;
    requestAnimationFrame(bucle);
  }

  function listo(v) { return quieto || v.readyState >= 3; }

  function bucle(ahora) {
    if (!corriendo) return;
    var dt = ultimo === null ? 0 : Math.min(.1, (ahora - ultimo) / 1000);
    ultimo = ahora;
    // si el plano que sigue no ha cargado, la entrada espera en lo que está (sin saltos);
    // con internet muy lento, a los 8 s se va directo al cuarto
    var b = beat(t + dt), local = t + dt - b.ini;
    var falta = (b.v && !listo(videos[b.v])) || (b.zoom && local >= Z1 && !listo(cam));
    if (falta) { espera += dt; if (espera > 8) { saltar(); return; } }
    else t += dt;
    if (t >= total) { acabar(); return; }
    if (window.Sonido) window.Sonido.trailer(t);
    pintar();
    requestAnimationFrame(bucle);
  }
  function beat(x) { for (var i = 0; i < B.length; i++) if (x < B[i].ini + B[i].d) return B[i]; return B[B.length - 1]; }

  /* el encuadre: de la pantalla de la cámara al cuarto, que termina donde está la toma del cuarto */
  function camara(k, pan, R) {
    var W = el.clientWidth, H = el.clientHeight, F = document.getElementById("toma").getBoundingClientRect();
    var mw = F.width, mh = F.height;
    var sx = (R.x + R.w / 2) * mw, sy = (R.y + R.h / 2) * mh;
    var ox0 = Math.min(0, Math.max(W - mw, W / 2 - sx)), oy0 = Math.min(0, Math.max(H - mh, H / 2 - sy));
    var ox = ox0 + (F.left - ox0) * pan, oy = oy0 + (F.top - oy0) * pan;
    var S = Math.max(W / (R.w * mw), H / (R.h * mh)) * 1.001, s = Math.pow(S, 1 - k);
    var cx = W / 2 + (ox + sx - W / 2) * k, cy = H / 2 + (oy + sy - H / 2) * k;
    var tx = cx - s * sx, ty = cy - s * sy;
    cam.style.left = tx + "px"; cam.style.top = ty + "px"; cam.style.width = mw * s + "px"; cam.style.height = mh * s + "px";
    var l = Math.max(0, tx + s * R.x * mw), tp = Math.max(0, ty + s * R.y * mh);
    var r = Math.min(W, tx + s * (R.x + R.w) * mw), bt = Math.min(H, ty + s * (R.y + R.h) * mh);
    slot.style.left = l + "px"; slot.style.top = tp + "px";
    slot.style.width = Math.max(0, r - l) + "px"; slot.style.height = Math.max(0, bt - tp) + "px";
    var lr = .3 * mw; // el destello del softbox, que entra por la izquierda
    luz.style.left = (ox - lr * .45) + "px"; luz.style.top = (oy + .36 * mh - lr) + "px";
    luz.style.width = 2 * lr + "px"; luz.style.height = 2 * lr + "px";
  }

  function pintar() {
    var b = beat(t), i = B.indexOf(b), local = t - b.ini;
    var dur = cam.duration || 6.04, k = 0, vt = 0, pan = 0, R = pantalla(0);
    if (b.zoom) {
      k = quieto ? 1 : ease((local - Z0) / (Z1 - Z0));
      vt = quieto ? dur : Math.min(dur, Math.max(0, (local - Z1) * VEL));
      R = pantalla(vt); pan = ease(vt / dur);
    } else if (b.cuarto) { k = 1; vt = dur; pan = 1; }
    camara(k, pan, R);
    slot.style.setProperty("--k", b.zoom ? k.toFixed(3) : 0); // el plano se mete en el visor al alejarse
    cam.style.opacity = b.zoom ? 1 : 0;
    osd.style.opacity = b.zoom ? Math.min(1, local / .3) * (1 - Math.min(1, Math.max(0, (vt - 1.6) / .8))) : 0;
    tc.textContent = "00:00:" + String(Math.floor(t)).padStart(2, "0") + ":" + String(Math.floor((t % 1) * 24)).padStart(2, "0");
    // las luces: la cámara se aleja en penumbra; entra el softbox y se prende de golpe, luego todo el set
    var br = 1, glow = 0;
    if (b.zoom && !quieto) {
      var a1 = vt - 2.55, a2 = vt - 2.75;
      br = a1 < 0 ? .5 : a2 < 0 ? .5 + .3 * (a1 / .2) : .8 + .2 * Math.min(1, a2 / 1.2);
      glow = a1 < 0 ? 0 : a2 < 0 ? a1 / .2 : Math.max(0, 1 - a2 / 1.6);
    }
    cam.style.filter = br < 1 ? "brightness(" + br.toFixed(3) + ") saturate(" + (.7 + .3 * br).toFixed(3) + ")" : "";
    luz.style.opacity = (glow * .85).toFixed(3);
    negro.style.opacity = b.negro ? 1 : (i === 1 ? Math.max(0, 1 - local / .25) : 0);
    sombra.style.opacity = b.cuarto ? .55 : 1;
    // el plano sigue en la pantalla de la cámara mientras retrocede, y se apaga antes de que gire
    slot.style.opacity = b.cuarto ? 0 : b.zoom ? 1 - Math.min(1, Math.max(0, (vt - 2.1) / .8)) : 1;
    slot.style.filter = b.zoom && k > .5 ? "brightness(.88)" : "";

    // los planos de campo
    Object.keys(videos).forEach(function (key) {
      var v = videos[key], on = b.v === key;
      v.classList.toggle("on", on);
      if (on) {
        var fin = (v.duration || 100) - .08, want = Math.min(t - b.vIni, fin);
        // al terminar el plano se queda en su último fotograma (play() lo reiniciaría desde cero)
        var sigue = !quieto && want < fin;
        if (!sigue || Math.abs(v.currentTime - want) > .35) { if (Math.abs(v.currentTime - want) > .04) { try { v.currentTime = want; } catch (e) {} } }
        if (sigue && v.paused) v.play().catch(function () {});
        if (!sigue && !v.paused) v.pause();
      } else if (!v.paused) v.pause();
    });
    // el video de la cámara al set
    if (b.zoom) {
      var corre = !quieto && local >= Z1 && vt < dur;
      if (!corre || Math.abs(cam.currentTime - vt) > .25) { try { cam.currentTime = Math.min(vt, dur - .04); } catch (e) {} }
      if (corre && cam.paused) cam.play().catch(function () {});
      if (!corre && !cam.paused) cam.pause();
    } else if (!cam.paused) cam.pause();

    // al llegar al cuarto: aparece el cuarto real debajo (ya con Alex moviéndose)
    if (b.cuarto && !revelado) { revelado = true; el.classList.add("suelta"); if (primera && hooks.revelar) hooks.revelar(); }

    // las frases
    if (b.id !== ultimoId) {
      ultimoId = b.id;
      linea.className = "en-linea" + (b.grande ? " grande" : "");
      linea.innerHTML = b.grande ? "¿Quién soy?<span>Depende del proyecto.</span>" :
        b.lineas ? b.lineas.map(function (l) { return '<span class="' + (l[2] || "") + '" data-a="' + l[1] + '">' + l[0] + "</span>"; }).join(" ") : b.cuarto ? ISO + b.txt : b.txt;
    }
    var op = aparecer(local, b.d, .28, .3);
    if (b.zoom) op = aparecer(local - 2.1, b.d - 2.1, .35, .3);
    if (b.cuarto) op = aparecer(local - .3, b.d - .3, .4, .5);
    linea.style.opacity = op;
    [].forEach.call(linea.querySelectorAll("[data-a]"), function (s) { s.style.opacity = Math.min(1, Math.max(0, (local - +s.getAttribute("data-a")) / .35)); });
  }

  function acabar() {
    if (!corriendo) return;
    corriendo = false;
    if (window.Sonido) window.Sonido.trailerFin(t >= total ? 5 : 1.5);
    if (!revelado) { revelado = true; if (primera && hooks.revelar) hooks.revelar(); }
    el.classList.add("suelta", "fuera");
    document.body.classList.remove("con-entrada");
    if (primera && hooks.terminar) hooks.terminar();
    var viejo = el;
    setTimeout(function () {
      [].forEach.call(viejo.querySelectorAll("video"), function (v) { v.pause(); v.removeAttribute("src"); v.load(); });
      viejo.remove();
    }, 700);
  }
  function saltar() { acabar(); }

  document.addEventListener("keydown", function (e) { if (corriendo && e.key === "Escape") saltar(); });
  // con la pestaña escondida el reloj se detiene solo (no hay requestAnimationFrame); al volver, sigue
  document.addEventListener("visibilitychange", function () { ultimo = null; });

  /* «Ver la entrada»: un enlace pequeño en el cuarto */
  function botonOtraVez() {
    var b = document.createElement("button");
    b.type = "button"; b.className = "otra-vez"; b.textContent = "↺ Ver la entrada";
    b.addEventListener("click", function () { api.ver(); });
    var cuarto = document.getElementById("cuarto");
    cuarto.parentNode.insertBefore(b, cuarto.nextSibling);
  }
  botonOtraVez();
  if (api.activa) montar(true);
})();
