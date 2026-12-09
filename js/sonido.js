/* ============ El sonido del cuarto ============
   Todo se sintetiza aquí con Web Audio: no hay archivos de audio que cargar.
   Dos cosas separadas, cada una con su botón y su recuerdo:
   · la música: en el tráiler, una banda sonora escrita sobre sus cortes (cambia de acorde en cada plano
     y se abre cuando se prende el softbox); en el escritorio, otra música propia, cálida y en bucle.
   · los efectos: sonidos cortos y bajitos que imitan lo que se toca (el obturador, el papel, el aviso…).
   El navegador no deja sonar nada hasta el primer toque o tecla (salvo que ya conozca el sitio). */
(function () {
  var K_MUS = "alexpino-musica", K_SFX = "alexpino-sfx";
  var musOn = true, sfxOn = true;
  try {
    var viejo = localStorage.getItem("alexpino-sonido") === "0";
    musOn = (localStorage.getItem(K_MUS) || (viejo ? "0" : "1")) !== "0";
    sfxOn = (localStorage.getItem(K_SFX) || (viejo ? "0" : "1")) !== "0";
  } catch (e) {}
  var VOL = 0.55;
  var ctx = null, master = null, sfxBus = null, musBus = null, duck = null, rev = null, ruido = null, abierto = false, recien = 0;

  function crear() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = VOL;
    // nada pica: un compresor suave al final
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = .004; comp.release.value = .2;
    master.connect(comp); comp.connect(ctx.destination);
    // dos canales: efectos y música, cada uno con su llave
    sfxBus = ctx.createGain(); sfxBus.gain.value = sfxOn ? 1 : 0; sfxBus.connect(master);
    musBus = ctx.createGain(); musBus.gain.value = musOn ? 1 : 0;
    duck = ctx.createGain(); duck.gain.value = 1; // baja la música cuando suena un video
    musBus.connect(duck); duck.connect(master);
    // una sala chica para los efectos
    rev = ctx.createConvolver(); rev.buffer = impulso(1.1);
    var rg = ctx.createGain(); rg.gain.value = .25; rev.connect(rg); rg.connect(sfxBus);
    ruido = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    var d = ruido.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    ctx.onstatechange = function () { if (ctx.state === "running") abrir(); };
    return ctx;
  }
  function impulso(seg) {
    var n = Math.floor(ctx.sampleRate * seg), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = b.getChannelData(c);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2);
    }
    return b;
  }
  // el navegador ya deja sonar
  function abrir() {
    if (abierto) return;
    abierto = true; recien = Date.now();
    repintar();
    arrancarMusica();
  }
  function desbloquear() {
    if (!crear()) return;
    if (cedida) { cedida = false; setTimeout(arrancarMusica, 0); }
    if ((musOn || sfxOn) && ctx.state !== "running") ctx.resume().then(abrir, function () {});
    else if (ctx.state === "running") abrir();
  }
  ["pointerdown", "keydown", "touchend"].forEach(function (ev) { document.addEventListener(ev, desbloquear, true); });
  // si el navegador ya conoce el sitio y deja sonar sin toque, la música empieza con la página
  window.addEventListener("DOMContentLoaded", function () {
    var pol = navigator.getAutoplayPolicy ? navigator.getAutoplayPolicy("audiocontext") : null;
    if (pol === "disallowed") return;
    if (!crear()) return;
    if (ctx.state === "running") abrir();
  });

  function corre() { return abierto && ctx && ctx.state === "running"; }
  function vivo() { return sfxOn && corre(); }

  /* ---------- piezas de los efectos ---------- */
  function salida(conRev) {
    var g = ctx.createGain(); g.gain.value = 0;
    g.connect(sfxBus);
    if (conRev) g.connect(rev);
    return g;
  }
  // envolvente: sube en «a», cae en «d»
  function env(g, t, pico, a, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(pico, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function tono(tipo, f, t, pico, a, d, conRev, f2) {
    var o = ctx.createOscillator(), g = salida(conRev);
    o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    o.connect(g); env(g, t, pico, a, d);
    o.start(t); o.stop(t + a + d + .05);
  }
  function soplo(t, pico, a, d, filtro, f, q, f2, conRev) {
    var s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = salida(conRev);
    s.buffer = ruido; s.loop = true;
    fl.type = filtro; fl.frequency.setValueAtTime(f, t); fl.Q.value = q || 1;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    s.connect(fl); fl.connect(g); env(g, t, pico, a, d);
    s.start(t, Math.random() * 1.5); s.stop(t + a + d + .05);
  }

/* ---------- el catálogo ---------- */
  var S = {
    // pasar por encima de un objeto: un toque mínimo, como rozar un botón
    roce: function () { var t = ctx.currentTime; tono("sine", 1760, t, .018, .004, .06); tono("sine", 2640, t + .012, .008, .004, .05); },
    // un clic de interfaz
    clic: function () { var t = ctx.currentTime; soplo(t, .09, .001, .018, "highpass", 3200, .7); tono("sine", 1250, t, .03, .001, .04); },
    // el aire de la cámara que se acerca (entra) o se aleja (sale)
    aire: function (sale) {
      var t = ctx.currentTime, d = sale ? 1.1 : 1.3;
      if (sale) soplo(t, .085, .35, d, "bandpass", 2200, .9, 260, true);
      else soplo(t, .085, .55, d, "bandpass", 260, .9, 2000, true);
      tono("sine", sale ? 90 : 70, t + (sale ? 0 : .3), .05, .4, .9, false, sale ? 60 : 110);
    },
    // de una interna a otra: un barrido corto
    barrido: function () { var t = ctx.currentTime; soplo(t, .06, .12, .42, "bandpass", 700, 1.1, 2600, true); },
    // el obturador: dos golpes mecánicos y un cuerpo grave
    obturador: function () {
      var t = ctx.currentTime;
      soplo(t, .2, .001, .03, "bandpass", 2600, 1.2); tono("sine", 140, t, .08, .001, .05);
      soplo(t + .075, .14, .001, .04, "bandpass", 1900, 1.2); tono("sine", 110, t + .075, .06, .001, .06);
    },
    // pasar una hoja del cuaderno
    papel: function () {
      var t = ctx.currentTime;
      for (var i = 0; i < 5; i++) soplo(t + i * .045 + Math.random() * .02, .05 + Math.random() * .04, .015, .07 + Math.random() * .05, "bandpass", 2600 + Math.random() * 1800, .8);
      soplo(t + .25, .04, .03, .2, "highpass", 1800, .6);
    },
    // el aviso del celular: dos notas suaves
    aviso: function () { var t = ctx.currentTime; tono("sine", 988, t, .06, .006, .22, true); tono("sine", 1480, t + .11, .05, .006, .32, true); },
    // el editor que arranca: un acorde que se abre
    arranque: function () {
      var t = ctx.currentTime;
      [[392, 0], [587, .07], [784, .14]].forEach(function (n) { tono("sine", n[0], t + n[1], .04, .02, 1.1, true); tono("triangle", n[0] * 2, t + n[1], .006, .02, .5, true); });
    },
    // el cuadro: un golpe suave de madera contra la pared
    cuadro: function () { var t = ctx.currentTime; tono("sine", 170, t, .1, .003, .16, true, 95); soplo(t, .05, .002, .05, "lowpass", 1400, .7); },
    // el navegador: una pestaña que carga
    pestana: function () { var t = ctx.currentTime; tono("sine", 660, t, .03, .004, .08); tono("sine", 990, t + .06, .025, .004, .12, true); },
    // en la entrada: el corte de plano y el bip del REC
    corte: function () { var t = ctx.currentTime; soplo(t, .05, .001, .025, "highpass", 4000, .7); tono("sine", 2400, t, .012, .001, .03); },
    rec: function () { var t = ctx.currentTime; tono("sine", 1046, t, .035, .004, .09); },
    // el softbox que se prende: el clac del interruptor y un zumbido que se apaga
    softbox: function () {
      var t = ctx.currentTime;
      soplo(t, .16, .001, .025, "highpass", 1600, .8); tono("sine", 120, t, .09, .002, .09);
      tono("sine", 100, t + .02, .012, .05, 1.6); tono("sine", 200, t + .02, .006, .05, 1.2);
      soplo(t + .03, .05, .15, 1.4, "bandpass", 900, .6, 300, true);
    }
  };

  /* ================= la música ================= */
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  var salaBuf = null;
  // una sala grande y oscura solo para la música
  function salaGrande() {
    if (salaBuf) return salaBuf;
    var seg = 4.2, n = Math.floor(ctx.sampleRate * seg), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = b.getChannelData(c), prev = 0;
      for (var i = 0; i < n; i++) { prev = prev * .82 + (Math.random() * 2 - 1) * .18; d[i] = prev * Math.pow(1 - i / n, 2.4); }
    }
    return (salaBuf = b);
  }
  // cada pieza suena en su propia «sesión»: una salida con su sala, que se puede soltar sin cortar en seco
  function sesion(vol, entra) {
    var t = ctx.currentTime, out = ctx.createGain();
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(vol, t + entra);
    out.connect(musBus);
    var seco = ctx.createGain(); seco.gain.value = .55; seco.connect(out);
    var conv = ctx.createConvolver(); conv.buffer = salaGrande();
    var oscuro = ctx.createBiquadFilter(); oscuro.type = "lowpass"; oscuro.frequency.value = 2600;
    var sala = ctx.createGain(); sala.connect(conv); conv.connect(oscuro);
    var vuelve = ctx.createGain(); vuelve.gain.value = .9; oscuro.connect(vuelve); vuelve.connect(out);
    var padF = ctx.createBiquadFilter(); padF.type = "lowpass"; padF.frequency.value = 700; padF.Q.value = .2;
    padF.connect(seco); padF.connect(sala);
    // el colchón respira: el filtro se abre y se cierra muy despacio
    var lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .07; lg.gain.value = 160; lfo.connect(lg); lg.connect(padF.frequency); lfo.start(t);
    return { out: out, seco: seco, sala: sala, padF: padF, lfo: lfo };
  }
  function soltar(s, seg) {
    var t = ctx.currentTime;
    s.out.gain.cancelScheduledValues(t); s.out.gain.setValueAtTime(s.out.gain.value, t);
    s.out.gain.linearRampToValueAtTime(0, t + seg);
    try { s.lfo.stop(t + seg + .1); } catch (e) {}
    setTimeout(function () { try { s.out.disconnect(); } catch (e) {} }, (seg + .3) * 1000);
  }

  /* ---------- los instrumentos ---------- */
  // el piano apagado: ataque blando, casi sin armónicos
  function piano(s, m, t, vel) {
    var f = hz(m), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 1300; lp.Q.value = .3;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vel, t + .025);
    g.gain.exponentialRampToValueAtTime(vel * .4, t + .6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4.2);
    [[1, 1, "sine"], [2, .12, "sine"], [1, .18, "triangle"]].forEach(function (p) {
      var o = ctx.createOscillator(), og = ctx.createGain();
      o.type = p[2]; o.frequency.value = f * p[0]; o.detune.value = (Math.random() - .5) * 5; og.gain.value = p[1];
      o.connect(og); og.connect(lp); o.start(t); o.stop(t + 4.3);
    });
    lp.connect(g); g.connect(s.seco); g.connect(s.sala);
  }
  // el piano eléctrico del escritorio: redondo, con un brillo corto al golpear
  function ep(s, m, t, vel) {
    var f = hz(m), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 2000; lp.Q.value = .4;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vel, t + .01);
    g.gain.exponentialRampToValueAtTime(vel * .35, t + 1.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.8);
    var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f; o.detune.value = (Math.random() - .5) * 6;
    o.connect(lp); o.start(t); o.stop(t + 3.9);
    var o2 = ctx.createOscillator(), g2 = ctx.createGain(); o2.type = "sine"; o2.frequency.value = f * 2;
    g2.gain.setValueAtTime(.3, t); g2.gain.exponentialRampToValueAtTime(.01, t + .8);
    o2.connect(g2); g2.connect(lp); o2.start(t); o2.stop(t + .9);
    var o3 = ctx.createOscillator(), g3 = ctx.createGain(); o3.type = "sine"; o3.frequency.value = f * 7;
    g3.gain.setValueAtTime(.05, t); g3.gain.exponentialRampToValueAtTime(.001, t + .12);
    o3.connect(g3); g3.connect(lp); o3.start(t); o3.stop(t + .15);
    lp.connect(g); g.connect(s.seco); g.connect(s.sala);
  }
  // el colchón: triángulos desafinados apenas, que entran y salen despacio
  function colchon(s, notas, t, dur, vol, ataque, cola) {
    notas.forEach(function (m, k) {
      [-6, 6].forEach(function (c) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = k === 0 ? "sine" : "triangle"; o.frequency.value = hz(m); o.detune.value = c + (Math.random() - .5) * 3;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + ataque);
        g.gain.setValueAtTime(vol, t + Math.max(ataque, dur));
        g.gain.linearRampToValueAtTime(0.0001, t + Math.max(ataque, dur) + cola);
        o.connect(g); g.connect(s.padF); o.start(t); o.stop(t + Math.max(ataque, dur) + cola + .1);
      });
    });
  }
  // el grave: una ola lenta que sube y baja
  function grave(s, m, t, dur, vol) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * .45); g.gain.linearRampToValueAtTime(0.0001, t + dur + 1.5);
    [[.5, 1], [1, .5]].forEach(function (p) {
      var o = ctx.createOscillator(), og = ctx.createGain();
      o.type = "sine"; o.frequency.value = hz(m) * p[0]; og.gain.value = p[1];
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 1.6);
    });
    g.connect(s.seco); g.connect(s.sala);
  }
  // el bajo del escritorio: una nota redonda que se apaga sola
  function bajo(s, m, t, vol) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + .06); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5);
    [[1, 1], [2, .35]].forEach(function (p) {
      var o = ctx.createOscillator(), og = ctx.createGain();
      o.type = "sine"; o.frequency.value = hz(m) * p[0]; og.gain.value = p[1];
      o.connect(og); og.connect(g); o.start(t); o.stop(t + 4.6);
    });
    g.connect(s.seco);
  }
  // el brillo: notas altas muy suaves, casi solo reverberación
  function brillo(s, m, t, vol) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + .4); g.gain.exponentialRampToValueAtTime(0.0001, t + 5);
    o.connect(g); g.connect(s.sala); o.start(t); o.stop(t + 5.1);
  }

  var modo = "escritorio";

  /* ---------- la banda sonora del tráiler ----------
     Escrita sobre los planos: cada corte cambia de acorde y el piano marca el plano en cuatro tiempos.
     Am9 en la reunión (casi sola), los proyectos recorren F – C – Em – Am – F, la pregunta queda en Dm9
     con un grave que crece, la cámara se aleja en Esus y cuando se prende el softbox abre a Cmaj9 con brillo;
     el cuarto resuelve en La menor con un acorde de piano que se queda sonando. */
  var TR_VOL = .6, guion = [], tr = null;
  function armarGuion(beats) {
    var ev = [];
    function pad(at, notas, dur, vol, ataque, cola) { ev.push({ at: at, k: "pad", notas: notas, dur: dur, vol: vol || .013, ataque: ataque || 1.1, cola: cola || 2.4 }); }
    function nota(at, m, vel) { ev.push({ at: at, k: "piano", m: m, vel: vel || .036 }); }
    function gr(at, m, dur, vol) { ev.push({ at: at, k: "grave", m: m, dur: dur, vol: vol }); }
    function br(at, m) { ev.push({ at: at, k: "brillo", m: m, vol: .012 }); }
    function fl(at, f) { ev.push({ at: at, k: "filtro", f: f }); }
    function cuatro(b, mel) {
      for (var i = 0; i < 4; i++) nota(b.ini + b.d * i / 4 + (i ? (Math.random() - .5) * .04 : 0), mel[i], i === 0 ? .04 : .034);
      nota(b.ini + b.d * 1.5 / 4, mel[3] - 12, .024); // un eco grave, a destiempo, para que respire
    }
    var POR = {
      origen: function (b) { pad(b.ini, [45, 57, 64, 67, 71], b.d, .011, .5); fl(b.ini, 650); [[.15, 76], [1.5, 72], [3, 71], [4.3, 69]].forEach(function (n) { nota(b.ini + n[0], n[1], .034); }); },
      pregon: function (b) { pad(b.ini, [41, 57, 60, 64, 67], b.d); fl(b.ini, 780); cuatro(b, [72, 69, 67, 64]); },
      lacepa: function (b) { pad(b.ini, [48, 55, 60, 62, 64], b.d); cuatro(b, [74, 72, 67, 64]); },
      austin: function (b) { pad(b.ini, [40, 55, 59, 62, 67], b.d); cuatro(b, [71, 67, 66, 62]); },
      donde: function (b) { pad(b.ini, [45, 57, 60, 64, 71], b.d); cuatro(b, [76, 72, 71, 69]); },
      nosfui: function (b) { pad(b.ini, [41, 57, 60, 64, 71], b.d, .015); fl(b.ini, 950); gr(b.ini, 41, b.d, .045); cuatro(b, [72, 71, 69, 64]); },
      pregunta: function (b) { pad(b.ini, [38, 53, 57, 60, 64], b.d, .016); gr(b.ini, 38, b.d, .055); nota(b.ini + .2, 69, .04); nota(b.ini + 2, 65, .032); },
      vuelve: function (b) {
        var luz = 3.8; // cuando se prende el softbox (entrada.js: Z1 + 2,55 s)
        pad(b.ini, [40, 52, 57, 59, 64], luz, .015); nota(b.ini + .3, 71, .036); nota(b.ini + 1.8, 69, .032);
        pad(b.ini + luz, [36, 55, 59, 62, 64], b.d - luz, .017, .8); fl(b.ini + luz, 1300); gr(b.ini + luz, 36, b.d - luz, .07);
        nota(b.ini + luz, 76, .042); nota(b.ini + luz + 1.4, 72, .036); nota(b.ini + luz + 2.4, 71, .034);
        br(b.ini + luz + .1, 83); br(b.ini + luz + 1, 79);
      },
      cuarto: function (b) {
        pad(b.ini, [45, 57, 60, 64, 71], b.d, .015, 1, 4.5);
        [57, 64, 71, 72].forEach(function (m, k) { nota(b.ini + .3 + k * .06, m, .03); });
        nota(b.ini + 1.6, 76, .036); br(b.ini + .4, 88);
      }
    };
    beats.forEach(function (b) { if (POR[b.id]) POR[b.id](b); });
    ev.sort(function (a, b) { return a.at - b.at; });
    return ev;
  }
  function tocarEv(s, e, cuando, recorte) {
    if (e.k === "pad") colchon(s, e.notas, cuando, e.dur - (recorte || 0), e.vol, recorte ? .5 : e.ataque, e.cola);
    else if (e.k === "piano") piano(s, e.m, cuando, e.vel);
    else if (e.k === "grave") grave(s, e.m, cuando, Math.max(1, e.dur - (recorte || 0)), e.vol);
    else if (e.k === "brillo") brillo(s, e.m, cuando, e.vol);
    else if (e.k === "filtro") s.padF.frequency.setTargetAtTime(e.f, cuando, recorte === undefined ? 1.2 : .05);
  }
  // entrada.js la llama en cada cuadro con el tiempo del tráiler: la música va pegada a la imagen
  function trailer(t) {
    if (modo !== "trailer") { modo = "trailer"; escSoltar(1); }
    if (!musOn || cedida || !corre() || !guion.length) return;
    if (tr && t < tr.t - .5) { soltar(tr.s, .3); tr = null; } // volvió a empezar
    var ahora = ctx.currentTime;
    if (!tr) {
      // entra enseguida, en el punto exacto del tráiler: lo que ya sonaba se retoma desde ahí
      tomar();
      tr = { s: sesion(TR_VOL, .35), i: 0, t: t };
      while (tr.i < guion.length && guion[tr.i].at < t - .02) {
        var e = guion[tr.i++], dentro = t - e.at;
        if (e.k === "filtro") tocarEv(tr.s, e, ahora, 0);
        else if ((e.k === "pad" || e.k === "grave") && dentro < e.dur - .3) tocarEv(tr.s, e, ahora, dentro);
      }
    }
    tr.t = t;
    while (tr.i < guion.length && guion[tr.i].at < t + .35) {
      var ev = guion[tr.i++];
      tocarEv(tr.s, ev, ahora + Math.max(0, ev.at - t));
    }
  }
  function trailerFin(seg) {
    if (tr && ctx) soltar(tr.s, seg);
    tr = null; modo = "escritorio";
    clearTimeout(escEspera);
    escEspera = setTimeout(arrancarMusica, seg * 500 + 600);
  }

  /* ---------- la música del escritorio ----------
     Otra cosa: Re mayor, cálida, sin prisa. Un piano eléctrico que toca el acorde, un bajo redondo,
     un colchón muy bajo y notas sueltas de la pentatónica, distintas en cada vuelta.
     Dmaj9 – Bm11 – Gmaj9 – A6sus, un acorde cada 6,4 s. Más baja que la del tráiler: acompaña mientras miras. */
  var ESC_VOL = .5, ESC_PULSO = .8, ESC_POR = 8, esc = null, escEspera = 0;
  var ESC = [
    { raiz: 38, pad: [50, 54, 57, 61, 64], ep: [57, 61, 64, 66] },  // Dmaj9
    { raiz: 47, pad: [47, 50, 54, 57, 64], ep: [54, 57, 62, 64] },  // Bm11
    { raiz: 43, pad: [43, 55, 59, 62, 66], ep: [59, 62, 66, 69] },  // Gmaj9
    { raiz: 45, pad: [45, 57, 62, 64, 66], ep: [57, 62, 64, 66] }   // A6sus4
  ];
  var PENTA = [74, 76, 78, 81, 83, 86];
  function escPulso() {
    var n = esc.paso, ac = ESC[Math.floor(n / ESC_POR) % ESC.length], i = n % ESC_POR, t = esc.prox, s = esc.s;
    if (i === 0) {
      colchon(s, ac.pad, t, ESC_PULSO * ESC_POR, .007, 2, 3);
      ac.ep.forEach(function (m, k) { ep(s, m, t + k * .07, .02); });
      bajo(s, ac.raiz, t, .04);
    }
    if (i === 4 && Math.random() < .6) ac.ep.slice(2).forEach(function (m, k) { ep(s, m, t + k * .06, .012); });
    if ((i === 2 || i === 5 || i === 7) && Math.random() < .55 && n > 2) ep(s, PENTA[Math.floor(Math.random() * PENTA.length)], t + (Math.random() - .5) * .05, .017);
    esc.paso++; esc.prox += ESC_PULSO;
  }
  function escProgramar() {
    if (!esc) return;
    if (esc.prox < ctx.currentTime - .05) esc.prox = ctx.currentTime + .05;
    while (esc.prox < ctx.currentTime + .5) escPulso();
  }
  function escIniciar() {
    if (esc || cedida || modo !== "escritorio" || !musOn || !corre()) return;
    tomar();
    esc = { s: sesion(ESC_VOL, 2.5), paso: 0, prox: ctx.currentTime + .1, reloj: setInterval(escProgramar, 100) };
    escProgramar();
  }
  function escSoltar(seg) {
    clearTimeout(escEspera);
    if (!esc) return;
    clearInterval(esc.reloj); soltar(esc.s, seg); esc = null;
  }
  function arrancarMusica() { if (modo === "escritorio") escIniciar(); }

  /* una sola pestaña con música: la que empieza a sonar avisa y las demás se callan
     (vuelven cuando las tocas); apagar o prender en una pestaña vale para todas */
  var canal = null, cedida = false;
  try { canal = new BroadcastChannel("alexpino-sonido"); } catch (e) {}
  function tomar() { cedida = false; if (canal) canal.postMessage("toma"); }
  if (canal) canal.onmessage = function (e) {
    if (e.data !== "toma") return;
    cedida = true;
    escSoltar(.6);
    if (tr && ctx) { soltar(tr.s, .6); tr = null; }
  };
  window.addEventListener("storage", function (e) {
    if (e.key !== K_MUS && e.key !== K_SFX) return;
    var tipo = e.key === K_SFX ? "sfx" : "musica", si = e.newValue !== "0";
    if (si !== encendido(tipo)) poner(tipo, si, true);
  });

  // cuando suena un video con audio (o la pestaña se esconde), la música se hace a un lado
  function duckear() {
    if (!ctx) return;
    var suena = [].some.call(document.querySelectorAll("video,audio"), function (m) { return !m.paused && !m.muted && m.volume > 0 && !m.closest(".entrada"); });
    duck.gain.setTargetAtTime(document.hidden ? 0 : suena ? .08 : 1, ctx.currentTime, .2);
  }
  ["play", "pause", "ended", "volumechange"].forEach(function (ev) { document.addEventListener(ev, duckear, true); });
  document.addEventListener("visibilitychange", duckear);

  /* ---------- las llaves ---------- */
  function tocar(nombre, arg) { if (vivo() && S[nombre]) { try { S[nombre](arg); } catch (e) {} } }
  var POR_SKIN = { editor: "arranque", navegador: "pestana", camara: "obturador", cuaderno: "papel", cuadro: "cuadro", celular: "aviso" };
  var cambios = [];

  // apagar es apagar: el canal cae a cero, la música se suelta y, si todo está apagado, el motor se detiene
  function poner(tipo, si, deOtra) {
    if (tipo === "sfx") sfxOn = si; else musOn = si;
    if (!deOtra) try { localStorage.setItem(tipo === "sfx" ? K_SFX : K_MUS, si ? "1" : "0"); } catch (e) {}
    if (ctx) {
      var t = ctx.currentTime, bus = tipo === "sfx" ? sfxBus : musBus;
      bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value, t);
      bus.gain.linearRampToValueAtTime(si ? 1 : 0, t + (si ? .2 : .08));
      if (tipo !== "sfx" && !si) { escSoltar(.1); if (tr) { soltar(tr.s, .1); tr = null; } }
      if (si && !deOtra) {
        if (ctx.state !== "running") ctx.resume().then(function () { abrir(); arrancarMusica(); }, function () {});
        else arrancarMusica();
      } else if (!si && !musOn && !sfxOn) setTimeout(function () { if (!musOn && !sfxOn && ctx.state === "running") ctx.suspend(); }, 250);
    }
    repintar();
    cambios.forEach(function (f) { try { f(tipo, si); } catch (e) {} });
  }
  function encendido(tipo) { return tipo === "sfx" ? sfxOn : musOn; }
  function repintar() {
    [].forEach.call(document.querySelectorAll("[data-sonido]"), pintar);
    // la clase espera a que termine el toque que la cambia (si no, el clic cae en otro lado)
    setTimeout(function () { document.documentElement.classList.toggle("suena-ya", musOn && abierto); }, 350);
  }
  var NOMBRES = { musica: ["Apagar la música", "Poner la música", "Música"], sfx: ["Apagar los efectos de sonido", "Poner los efectos de sonido", "Efectos de sonido"] };
  // antes del primer toque el navegador no deja sonar: el botón se ve apagado y el primer clic solo lo enciende
  function pintar(b) {
    var tipo = b.getAttribute("data-sonido") || "musica", suena = encendido(tipo) && abierto, n = NOMBRES[tipo];
    b.setAttribute("aria-pressed", suena ? "true" : "false");
    b.setAttribute("aria-label", suena ? n[0] : n[1]);
    if (b.classList.contains("sonido")) b.title = n[2];
    b.classList.toggle("mudo", !suena);
  }

  window.Sonido = {
    tocar: tocar,
    abrir: function (skin) { tocar(POR_SKIN[skin]); },
    // moverse dentro del mismo aparato: más corto que abrirlo
    dentro: function (skin) { tocar({ editor: "clic", navegador: "pestana", camara: "obturador", cuaderno: "papel" }[skin]); },
    // el tráiler: le pasa sus planos (id, inicio, duración), su reloj en cada cuadro y su final
    trailerPreparar: function (beats) { guion = armarGuion(beats); if (tr && ctx) { soltar(tr.s, .3); tr = null; } },
    trailer: trailer,
    trailerFin: trailerFin,
    musica: function () { return musOn; },
    efectos: function () { return sfxOn; },
    poner: poner,
    alCambiar: function (f) { cambios.push(f); },
    boton: function (b, tipo) {
      tipo = tipo || "musica";
      b.setAttribute("data-sonido", tipo);
      pintar(b);
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        // si este mismo toque fue el que abrió el sonido, el clic solo lo deja encendido
        var primero = !abierto || Date.now() - recien < 800;
        desbloquear();
        if (primero) { recien = 0; if (!encendido(tipo)) poner(tipo, true); else repintar(); return; }
        poner(tipo, !encendido(tipo));
      });
    }
  };
})();
