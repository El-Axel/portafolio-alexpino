/* ==========================================================================
   Sobre mí: los tres verbos con sus pruebas y el "casting" de papeles
   ========================================================================== */
(function () {
  "use strict";
  var D = window.PORTFOLIO || {}, APP = window.APP || {}, U = APP.u;
  if (!U) return;
  var $ = U.$, $$ = U.$$, esc = U.esc, pad = U.pad;
  var S = D.sobre || {}, P = D.destacados || [];
  var byId = {}; P.forEach(function (p, i) { p._n = i + 1; byId[p.id] = p; });

  // Departamentos: Grabo. Edito. Cuento. — cada verbo con las escenas donde se ve (como en los créditos)
  var verbs = $("#verbs");
  if (verbs) {
    var colors = ["var(--teal)", "var(--sand)", "var(--peach)"];
    verbs.innerHTML = (S.pasos || []).map(function (v, i) {
      var pr = (v.pruebas || []).map(function (id) { return byId[id]; }).filter(Boolean);
      return '<article class="cr-dep reveal" style="--c:' + colors[i % 3] + ';--i:' + i + '"><h3>' + esc(v.verbo) + ".</h3><p>" + esc(v.texto) + "</p>" +
        (pr.length ? '<p class="cr-k">En escena</p><p class="cr-in">' + pr.map(function (p) {
          return '<a href="' + esc(p.pagina) + '">' + esc(p.titulo.split(" · ")[0]) + "</a>";
        }).join(" · ") + ' <i aria-hidden="true">→</i></p>' : "") + "</article>";
    }).join("");
  }

  // En pocas palabras: la bio partida en una frase grande y tres ideas cortas (el texto sale de data.js)
  var bx = $("#bio-x");
  if (bx && S.bio) {
    var ss = S.bio.split(/(?<=\.)\s+/), lab = ["Qué traduzco", "Qué soluciono", "Qué me interesa"];
    if (ss.length === 4) {
      bx.innerHTML = '<p class="bx-lead">' + esc(ss[0]) + '</p><div class="bx-grid">' + ss.slice(1).map(function (t, i) {
        return '<div class="bx-card" style="--i:' + i + '"><b>' + lab[i] + "</b><p>" + esc(t) + "</p></div>";
      }).join("") + "</div>";
    } else { var q = $(".cr-quote"); if (q) q.hidden = false; bx.remove(); }
  }

  // Qué hago: un oficio a la vez, con ejemplos (sin contar proyectos)
  var hc = $("#hg-chips"), hs = $("#hg-show"), H = S.hago || [];
  if (hc && hs && H.length) {
    hc.innerHTML = H.map(function (a, i) { return '<button type="button" role="tab" class="hg-c' + (i === 0 ? " on" : "") + '" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + esc(a.nombre) + "</button>"; }).join("");
    var showHago = function (i) {
      var a = H[i];
      $$(".hg-c", hc).forEach(function (b) { var on = +b.dataset.i === i; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
      hs.innerHTML = '<div class="hg-tx"><p class="hg-v">' + esc(a.verbos) + "</p><h3>" + esc(a.nombre) + "</h3><p>" + esc(a.texto) + '</p><p class="hg-ex">' +
        a.ejemplos.map(function (e) { return "<span>" + esc(e) + "</span>"; }).join("") + "</p>" + (a.resultado ? '<p class="hg-res">' + esc(a.resultado) + "</p>" : "") +
        '<a class="see-also" href="' + esc(a.href) + '">Ver ' + esc(a.nombre.toLowerCase()) + " →</a></div>" +
        '<div class="hg-gal hg-f' + a.fmt + '">' + a.imgs.map(function (s) { return '<img src="' + esc(s) + '" alt="" loading="lazy">'; }).join("") + "</div>";
    };
    hc.addEventListener("click", function (e) { var b = e.target.closest(".hg-c"); if (b) showHago(+b.dataset.i); });
    showHago(0);
  }
  // Con qué trabajo: agrupadas por cuánto las uso, en palabras (regla del curso: nada de barras ni puntitos)
  var ht = $("#hg-tools");
  if (ht && S.uso && S.uso.length) {
    ht.classList.add("by-use");
    ht.innerHTML = S.uso.map(function (g) {
      return '<div class="tu-row"><p class="tu-k">' + esc(g.cuanto) + '</p><p class="tu-t">' + g.items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</p></div>";
    }).join("");
  } else if (ht && S.herramientas) ht.innerHTML = S.herramientas.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");

  // Nota del director: una regla a la vez
  var mf = $("#manifest");
  if (mf) {
    var lines = $$("p:not(.cr-sign)", mf).map(function (p) { return { t: p.textContent, neg: p.classList.contains("neg") }; });
    if (lines.length > 1) {
      mf.innerHTML = '<blockquote class="mf-q" id="mf-q" aria-live="polite"></blockquote><div class="mf-dots" id="mf-dots">' + lines.map(function (_, i) { return '<button type="button" aria-label="Regla ' + (i + 1) + '"></button>'; }).join("") + '</div><p class="cr-sign">— Alex Pino</p>';
      var q2 = $("#mf-q"), dots = $$("#mf-dots button");
      var setM = function (i) { q2.textContent = lines[i].t; q2.className = "mf-q" + (lines[i].neg ? " neg" : ""); dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i); }); };
      dots.forEach(function (d, k) { d.addEventListener("click", function () { setM(k); }); });
      setM(0);
    }
  }
  // el enlace del CV sale de data.js
  var cvA = $("#cv-dl"); if (cvA && S.cv) cvA.href = S.cv;

  // Depende del proyecto: un papel por escena, como en un casting
  var cast = $("#casting");
  if (cast && P.length) {
    cast.innerHTML = '<div class="cast-tabs" role="tablist" aria-label="Proyectos">' + P.map(function (p, i) {
      return '<button type="button" role="tab" class="ct' + (i === 0 ? " on" : "") + '" aria-selected="' + (i === 0) + '" data-i="' + i + '"><small>Escena ' + pad(i + 1) + "</small>" + esc(p.titulo.split(" · ")[0]) + "</button>";
    }).join("") + '</div><div class="cast-panel" role="tabpanel" aria-live="polite"></div>';
    var panel = $(".cast-panel", cast), cur = 0, timer = 0;
    function show(i) {
      cur = i; var p = P[i];
      $$(".ct", cast).forEach(function (b) { var on = +b.dataset.i === i; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
      panel.innerHTML = '<p class="cp-q">¿Quién soy en ' + esc(p.titulo.split(" · ")[0]) + "?</p>" +
        '<p class="cp-a">Soy <em>' + esc(p.soy || "") + "</em>.</p>" +
        '<p class="cp-roles">' + (p.roles || []).map(function (r) { return '<span class="chip">' + esc(r) + "</span>"; }).join("") + "</p>" +
        '<a class="see-also" href="' + esc(p.pagina) + '">Entrar a la escena →</a>';
      panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    }
    cast.addEventListener("click", function (e) { var b = e.target.closest(".ct"); if (b) { clearInterval(timer); show(+b.dataset.i); } });
    show(0);
    if (!APP.reduce) {
      timer = setInterval(function () { show((cur + 1) % P.length); }, 4200);
      cast.addEventListener("mouseenter", function () { clearInterval(timer); });
      cast.addEventListener("focusin", function () { clearInterval(timer); });
    }
  }

  var rev = $$("#verbs .reveal");
  if (APP.reduce || !("IntersectionObserver" in window)) rev.forEach(function (r) { r.classList.add("in"); });
  else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" }); rev.forEach(function (r) { io.observe(r); }); }
})();
