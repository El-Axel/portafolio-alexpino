# Portafolio de Alexander Pino Caro (alexpino.netlify.app)

## Quién es y cómo hablarle
- Alex: Diseñador Crossmedia (8.º semestre) y Técnico en Elaboración de Medios Audiovisuales, en Pereira.
  Fuerte en cámara, dirección de fotografía, edición rítmica, color y motion graphics.
  Odia la preproducción y la burocracia: ve al grano, propón y haz.
- Háblale en español, cercano y directo, como un colega con experiencia.
- Los textos del sitio van en su voz: primera persona, frases cortas, contrastes con dos puntos, nada de adornos.

## Reglas que no se rompen (curso de Portafolio, profe Leandro Hernández)
- NO inventar cifras, clientes ni experiencia. Cifras reales:
  - Austin Marchese: 80.000 seguidores en 4 meses.
  - La Cepa · Hotel Pinares Plaza: +40 % en reservas.
  - Por encima de la mesa: salió al aire en Telecafé.
- Nada de porcentajes, barras ni puntitos para medir habilidades.
- Máximo 2 familias tipográficas: Krona One (títulos) y Figtree (texto).
- Cada proyecto justifica su efectividad: Problema → Proceso → Solución → Resultado.
- La bio debe tener entre 50 y 80 palabras.
- Si algo no se sabe (años, herramientas, gustos), no se inventa: se deja vacío y se le pregunta a Alex.

## Narrativa (elegida por Alex)
"¿Quién soy? Depende del proyecto." Es el hilo de todo el sitio:
- Claqueta con REC al entrar.
- Portada con su presentación.
- Sobre mí.
- Cifras.
- Cada proyecto es una "Escena" con "Aquí soy…", ficha técnica y "Lo que hice".
- Línea de tiempo.
- Cierre que repite quién fue en cada proyecto: "Ahora ya sabes quién soy. Hablemos."
- Créditos finales.

## Cómo está hecho (v5: sitio con páginas internas)
- HTML, CSS y JavaScript sin frameworks ni build. Los scripts son clásicos (no módulos); se prueba con Live Server.
- Páginas:
  - `index.html` (Inicio: claqueta REC, portada con la cámara jugable, cifras, Escenas, Quién soy en corto, Más trabajo, llamado a contacto)
  - `sobre-mi.html`, `audiovisual.html`, `diseno.html` (Gráfico + Editorial en una página con pestañas; `grafico.html` y `editorial.html` solo redirigen), `web.html`, `contacto.html`, `404.html`
  - una por proyecto: `proyecto-austin.html`, `proyecto-la-cepa.html`, `proyecto-telecafe.html`, `proyecto-paisajes-intimos.html`, `proyecto-nos-fui-pues-mijo.html`. Cada una es casi vacía (`<body data-page="proyecto" data-id="...">`) y la arma `js/proyecto.js`.
- `js/data.js`: TODO el contenido. Cada proyecto tiene `pagina` (su archivo) y `set` (su puesta en escena). Cada pieza de Gráfico tiene `vitrina`.
- `js/shell.js`: barra superior, fondo, pie, créditos finales, visor y ayudas de TODAS las páginas. Se cambian aquí una sola vez.
- `js/main.js`: lo común (casos, reels, visor, claqueta, cámara jugable, filtro por oficio, Arma tu pedido, atajos J K L / 1–5 / H, tarjetas de escena). Todo revisa si su parte existe en la página antes de actuar.
- `js/proyecto.js` + `css/sets.css`: un set por proyecto:
  - `editor` (Austin): interfaz de edición + contador del canal;
  - `celulares` (La Cepa): reels dentro de celulares + "Y en la mesa";
  - `television` (Telecafé): televisor al aire + hoja de contactos con fotogramas del tráiler (`assets/telecafe/`);
  - `cine` (Paisajes Íntimos): formato panorámico 2.39;
  - `control` (Nos fui pues mijo): sala de control, monitor PROGRAMA, cámaras por rol, escaleta con `bloques`.
- `js/impresos.js` + `css/impresos.css`: gráfico y editorial.
  - Vitrinas: `libro3d` (pasa página), `hablador` (se gira arrastrando), `marca` (colores que se copian, patrón, lupa), `presentacion` (diapositivas), `feed` (perfil en un celular).
  - Editorial: estantería + libro abierto en la mesa.
- `js/paginas.js`: Sobre mí (Grabo/Edito/Cuento con pruebas y el "casting" de papeles).
- `js/cursors.js`: cursores con nombre de oficio que "diseñan" partes del sitio. Cada escena corre una vez y solo si su parte existe en la página.
- `css/style.css`: lo común, organizado por secciones numeradas.
  - Colores: petrol #2A5159, teal #2EA690, sand #F2C572, peach #F29863, terra #D9674E, fondo #0B1315, texto #F4F1EA.
  - Ojo: la clase `.empty` ya existe (borde punteado); no la reuses para otra cosa.
- Línea de tiempo funcional (`Timeline` en `js/main.js`, estilos en la sección 21 de `css/style.css`). Va debajo de TODOS los videos horizontales: cada video es un clip y el cabezal se arrastra.
  - Antes del play recorre la vista previa.
  - Con el video andando lo adelanta de verdad: los locales con `currentTime` y los de YouTube con su API (`enablejsapi`).
  - Los videos verticales siguen sin línea de tiempo.
- Claqueta de entrada (sección 22): foco que entra, REC, cuenta regresiva 3-2-1 de película, destello y obturador. La portada se "revela" con `html.revealing` (sección 23: fugas de luz, destello anamórfico, barras de cine).
- Tonos por zona (sección 24): `tone` + `tone-sand` | `tone-mist` | `tone-petrol` | `tone-terra` | `tone-film`, y `pad` para el aire de abajo. Los tonos claros vuelven el texto oscuro solos.
  - Vidrios de color: `glass-teal`, `glass-peach`, `glass-sand`, `frost`.
  - Regla: no repetir el mismo material en dos zonas seguidas.
  - Todos los tonos son OSCUROS con un lavado de color suave (como los vidrios de las cifras). Alex rechazó los fondos claros (beige, amarillo y naranja plenos): no volver a usarlos.
- Las páginas HTML las genera un script interno a partir de la portada; si las editas a mano, no pasa nada.
- Todo respeta "reducir movimiento": sin claqueta, sin cursores y el sitio se ve terminado.

## Narrativa compacta (v8): una idea por página, sin repetir
- Inicio plantea la pregunta ("¿Quién soy? Depende del proyecto.") + gancho al origen (`sobre.gancho`) + cifras + escenas.
- Sobre mí cuenta el origen: Escena 00 (`sobre.origen`, con marcas de "corte") + bio sin cifras + Grabo/Edito/Cuento con pruebas + línea de tiempo.
- Las escenas muestran las pruebas: "Aquí soy…" solo en las tarjetas de escena y en la página de cada proyecto.
- Contacto cierra: "Ahora ya sabes quién soy. ¿Y en tu proyecto?" + pedido + créditos finales (los créditos SOLO salen en Contacto).
- Las cifras viven solo en las tarjetas de cifras y en cada escena. No repetirlas en la bio ni en la línea de tiempo.
- Alex pidió NO agregar más secciones narrativas (conflicto, sección para el cliente, etc.): se siente redundante. Antes de sumar texto, revisar si ya se dice en otra página.

## Tema claro / oscuro e idioma (pedido del profe, nov. 2026)
- En la barra superior hay dos switches (`.tgl-theme` y `.tgl-lang`, en `js/shell.js`; estilos en la sección 27 de `css/style.css`). OJO: `.sw` ya existe en impresos.css (muestras de color), no usarlo.
- Cada página tiene en el `<head>` un script corto que decide tema e idioma ANTES de pintar (localStorage `ap-theme` / `ap-lang`, o `?lang=en` en el enlace; si no hay nada, idioma del navegador). El tema por defecto es oscuro.
- Tema claro:
  - colores base y ajustes a mano: sección 27 de `css/style.css`;
  - `css/claro.css` lo GENERA `tools/gen_light.py` (`python3 tools/gen_light.py css/style.css css/sets.css css/impresos.css css/claro.css`). Si cambias colores fijos en el CSS, vuelve a correrlo. No lo edites a mano.
  - "Islas oscuras" que no cambian: portada, claqueta, visor, sets de cada proyecto, pantallas, celulares, televisor.
- Inglés: `js/i18n.js`. El sitio se escribe en español; si el visitante elige inglés, i18n.js cambia cada texto por su traducción apenas aparece (diccionario `EN` + reglas para textos con números o nombres).
  - Texto nuevo en el sitio = agregar su traducción en `EN` con la frase EXACTA en español.
  - Nombres propios y títulos de piezas (La Cepa, Austin Marchese, títulos de reels y publicaciones) no se traducen.
  - El mensaje de WhatsApp del pedido también sale en inglés.
  - Para mandarle el portafolio a un cliente de EE. UU.: `https://alexpino.netlify.app/?lang=en`.
- En el inicio se quitaron el panel de "Capas" y la cinta de oficios (pedido del profe: menos movimiento). Lo demás de la portada sigue igual.

## Tokens y framework (Aplicaciones móviles y web, Momento 2)
- Framework CSS: Open Props (`css/vendor/open-props.min.css`, se carga antes de style.css). Solo variables: no trae componentes.
- Escalas en la sección 01 de style.css: espaciado `--space-1…12` (base 4 px) y tipografía `--fs-2xs…xl` + fluidas `--fs-lead/h3/h2/h1/display`.
- Regla: nada de px sueltos en padding, margin, gap ni font-size. Usa el token más cercano.
- README.md documenta la tecnología, la estructura, los tokens y el Atomic Design (con los nombres reales de las clases). Si renombras un componente, actualiza el README y Figma.

## Antes de dar algo por terminado
- Probar en escritorio y en celular de 390 px y 360 px de ancho: sin errores en consola y sin scroll horizontal.
- Probar en los dos temas (claro y oscuro) y en los dos idiomas.
- Revisar también con "reducir movimiento" activado.
- Publicar: commit y push a `main`; Netlify publica solo.

## Pendientes que dependen de Alex
- Nos fui pues mijo:
  - (LISTO PARA ACTIVAR: ver tools/nosfui/LEEME.md) YouTube bloquea el video fuera de su página por una canción con derechos (LatinAutor - UMPG). Por eso tiene `embed: false` y muestra un botón para verlo allá. Para que se reproduzca dentro del sitio, Alex tiene que subir una versión sin esa canción o un mp4 de su parte;
  - caso (propuesta C, nov. 2026, ya cargado): confirmar nombre del evento del Colombo y duración del magazine si quiere sumarlos;
  - los bloques del magazine con su segundo de inicio, para la escaleta;
  - los segundos de `camaras` (los monitores CAM 1-3 muestran el magazine desde 40:25, 43:25 y 47:25; ajustarlos a momentos buenos);
  - confirmar la frase "Aquí soy…".
- Confirmar "Aquí soy…" y "Lo que hice" de cada proyecto, sobre todo Paisajes Íntimos (Ckabai).
- Foto fija real de Telecafé para `fotos` (hoy solo hay fotogramas del tráiler).
- `fueraDeCamara`: 3 o 4 gustos personales.
- Lista real de herramientas para una sección "mesa de trabajo".
- Clips en LOG con su versión etalonada, y material en bruto, para `comparar`.
- Marcar "Color" en los `roles` de los proyectos donde hizo el color.
- Revisar los rangos de presupuesto del pedido de WhatsApp.

## Experiencia «transmisión en vivo» (entrega 1)
- Misma identidad (colores, Krona One + Figtree, vidrio estriado, isotipo); cambia la ESTRUCTURA.
- `js/experiencia.js` (va después de main.js en todas las páginas): barra lateral con la escena actual, menú «la cámara» (`.mnu` > `.cam`: pantalla con la lista de capítulos + vista previa, rueda de control que se arrastra o gira con el scroll/flechas, SET/▶ = abrir con pantalla REC 0.7 s, MENU = cerrar; Esc/Tab atrapado), transición entre páginas = DIAFRAGMA DE LENTE (`.corte#cut` con un canvas; experiencia.js §3: 7 hojas que giran y se cierran al salir en 0,48 s y se abren en la página nueva en 0,7 s; desde dic. 2026 es REALISTA (opción A elegida por Alex en el lienzo): hojas curvas de metal mate con sombra entre ellas, filo pulido, apertura casi redonda y la imagen se oscurece al cerrar; sin colores de marca en el diafragma; la tapa de llegada `html.cutting` es #070808, igual que el diafragma cerrado; sessionStorage `ap-cut` + `html.cutting` en el <head> para que la página nueva arranque tapada). Reemplazó a la cortinilla de franjas, que a Alex no le gustó, video que se reproduce al pasar el mouse (`video[data-hover]`), título cinético de la portada (`.hero-pin` → `--k`) y «el programa» de escenas (`#prog-pin`, una escena por pantalla, línea de tiempo abajo).
- CSS en style.css sección 28. Escritorio ≥901px: la barra superior es una barra lateral (`--rail: 76px`). Celular: una fila (marca · menú · timecode); los switches viven dentro del menú.
- Clases nuevas que NO se deben reutilizar: `.mnu`, `.corte`, `.prg`, `.pslide`, `.pframe`, `.ptl-*`, `.kin*`, `.lens-o`.
- `.prog-stage`, `.mnu` y `.corte` son islas oscuras (también en tema claro); están en la lista ISL de tools/gen_light.py.
- Reducir movimiento: sin corte, título quieto y todas las escenas una debajo de otra.

## Experiencia, entrega 2
- Portada: el bloque de texto de la derecha es grande en escritorio (título 8.4vw, subtítulo 2.9vw); reglas al final de style.css.
- Audiovisual (experiencia.js §7): `.reelv` envuelve `#escenas` (clase `.reel-col`): palabra «Escenas» fija detrás (`.reel-word`), la tarjeta del centro se enciende (`.on`) y su ficha se escribe en `.rv-l`/`.rv-r`. Snap suave (`html.snap-reel`). Los filtros por oficio siguen igual.
- Proyecto (proyecto.js): entrada `#entry` con el título partido en diagonal (`.en-a`/`.en-b`, `--e` por scroll); «El caso» en `.cas` > `.cas-row` (fila QUIETA de 4: Problema → Proceso → Solución → Resultado unidos por una línea; en celular se apila con la línea a la izquierda; sin números 01–04, sin timecode ni scroll fijo, elegida por Alex dic. 2026; tampoco va el «03» grande `.en-tc` detrás del título); `.remate` con la cifra contando (solo si el proyecto tiene `cifra`; no se inventan cifras); `.crt` en Telecafé (tv) y Nos fui (sala de control); `.nxt` = siguiente escena a lo ancho.
- `.entry`, `.nxt-go` y `.crt` son islas oscuras en gen_light.py.

## Inicio «El set» (v2, rama `v2`) · reemplaza a la intro #pre
- Marcado `#set` en index.html, lógica en `js/set.js` (define `window.APP.rolling`), CSS sección 36 de style.css (todo bajo `.set`; `.set` está en ISL de gen_light.py). La intro vieja (#pre) salió de index.html y de main.js; sus CSS (secciones 22/30) quedaron sin uso. `assets/video/monitor-reel.mp4` y `montaje.mp4` ahora son la materia prima del tráiler (`tools/trailer/`).
- Recorrido:
  1. Llegada: escritorio de Alex de noche en loop (`assets/set/ambiente.mp4`: humo, lámpara, luz REC). Escena generada con IA en Magnific (Seedance 2.5 desde una imagen); se puede reemplazar por el set real.
  2. El PC se enciende solo a los 1,5 s (o antes con clic, tecla o scroll, o el botón «Encender el PC»): parpadeo e isotipo en las dos pantallas.
  3. Pantalla izquierda = reproductor con el Play amarillo; derecha = recap de proyectos (`pantalla.mp4`).
  4. Play: dolly de 1 s directo a la pantalla izquierda (`dolly.mp4`, ya acelerado 7× con desenfoque de movimiento; se reproduce a 1,13×).
  5. Edición en vivo (`.nle`): leader 3·2·1 (1,8 s, 0,6 s cada número) y **tráiler de 24,6 s** en el monitor de programa (`assets/set/montaje.mp4`, 720p, ~3 MB): planos reales de ~3 s (reparto dic. 2026, pedido de Alex: Telecafé tenía demasiado protagonismo; ahora abre Nos fui, «Grabo.» = Pregón, «Edito.» = videoclips de Apóstol, «Cuento historias.» = Austin + La Cepa + Telecafé corto, y el cierre «¿Quién soy?» = Amor de calle · Apóstol, la pareja caminando con un destello; las miniaturas de la línea de tiempo están en `assets/set/clips/` y los nombres en `SHOTS`) con crossfades y fundidos a negro entre capítulos; en cada negro entra un título (pista V2, fade de 0,7 s): «Alex Pino presenta», «Grabo.», «Edito.», «Cuento historias.», y «¿Quién soy?» sobre el plano final. Cada plano hace un empuje lento de cámara por JS (`BEATS`, 4,5 %). Tiempos en `js/set.js`: `LEAD, PER, VID, END, BEATS, SHOTS, TITLES` (segundos del montaje; si rehaces el video hay que actualizarlos).
  6. **Logo final** (`#set-logo`, SVG 800×450, se dispara con la clase `.go`, ~4 s; es la pieza «Logo H · El trazo» que eligió Alex): el video cierra a negro, el editor se disuelve (`.set.logo`) y todo es plano, sin brillos ni partículas (referencia: animaciones de logo de marcas, limpias): el contorno de la A (isotipo, mismo path que `ISO`) se dibuja de un solo trazo → el color sube como un relleno de abajo hacia arriba (`clipPath` animado) → el trazo se desvanece y el isotipo sube a su lugar → «ALEX PINO» (Krona One) sale desde abajo detrás de una máscara (`lg-cn`) → «Diseñador Crossmedia» (Figtree; se traduce con `T_`) igual (`lg-cs`). CSS al final de la sección 36 (`lg*`). Luego `finish()`: destello + obturador + portada. Unos 32 s del Play a la portada; «Saltar» o Esc cortan en cualquier momento.
  7. **Música**: `assets/set/sfx/music.mp3` (32 s, sintetizada, sin derechos): pad Am-F-C-G, pulso que crece, riser, golpe en «¿Quién soy?» y campanas cuando se enciende el logo. Va con el botón «Sonido» (apagado por defecto; se puede encender a mitad y entra en el segundo que va, `musicPlay/musicStop`). El chip Sonido y Saltar quedan a la mano durante el tráiler (`.set.editing .set-ui{z-index:31}`; antes `.set-ui` quedaba detrás del editor y Saltar no se veía).
  - Rehacer el material: `python3 tools/trailer/build.py` (corta de `assets/video/monitor-reel.mp4` y `montaje.mp4`, necesita ffmpeg) y `python3 tools/trailer/music.py` (numpy, scipy, ffmpeg). Imprimen/respetan los tiempos de `js/set.js`.
- Pantallas: posición rastreada cuadro a cuadro (`TRK`, 12 por segundo del video original) y medida exacta sobre el cuadro del loop para el reposo (`STILL`). Se dibujan como luz (modo «screen»): el humo pasa por delante, tienen reflejo de vidrio y alumbran el cuarto con su color promedio.
- Sonido apagado por defecto (botón «Sonido»): `assets/set/sfx/` (sala en loop, encendido, pantallas, play, dolly, golpes de los títulos, obturador y `music.mp3` del tráiler), normalizados bajito.
- Cuándo sale: al entrar desde fuera del sitio y en cada recarga (pedido de Alex); no al volver al Inicio desde otra página del portafolio (referrer del mismo sitio o atrás/adelante). Nunca con `?lang=` (enlaces a clientes entran directo) ni con «reducir movimiento». `?intro` la fuerza. Si no salió, la portada muestra «Ver la intro ↺» (`.kin-replay`, `html.intro-skip`). «Saltar» o Esc entra directo.
- Textos nuevos traducidos en i18n.js (Bienvenido al set., Encender el PC, Alex Pino presenta, Cuento historias., etc.).

## Vidrio y sección Web
- Sección 31 de style.css: vidrio esmerilado (tokens `--gl-fill`, `--gl-hi`, `--gl-rim`, `--gl-drop`) aplicado con un solo `:is(...)` a paneles, chips, botones, barra lateral. Versión clara con los mismos tokens bajo `html[data-theme="light"]`; gen_light.py no regenera esas reglas.
- web.html (Capítulo 04 · Web): escenario con ventana + tira (experiencia.js §8, CSS «Web: escenario»), filtros Todos / «Las programé yo» / «Páginas que sumé»; datos en `D.web` (grupo "cero" = programadas por Alex; "modificadas" = WordPress + Elementor), render en experiencia.js §8, CSS sección 32. Capturas en assets/web (primer pantallazo, 1280 px). Contacto es el Capítulo 5; atajos 1–5.
- Mis Finanzas va sin captura a propósito: la app abierta mostraba datos personales de Alex. Tarjeta tipográfica hasta que él mande una captura con datos de ejemplo.
- Pregón de la plaza = Escena 06 (proyecto universitario; cámara, dirección de fotografía y producción de las cápsulas + la web). El podcast NO se menciona (pedido de Alex). Sin cifra: el resultado es el tráiler publicado y el sitio en línea. El número de escenas en el Inicio sale de `D.destacados.length` (`--n`).

## Audiovisual = sala de proyección
- experiencia.js §7 crea `.sala` (fuera del `.wrap`, antes de `#audiovisual`): pantallas en arco con `transform` calculado en JS (`layout()`), títulos `.sala-tt`, anterior/siguiente, flechas del teclado (solo con la sala en pantalla), arrastre, filtros por oficio (lee `.f-out` de las `.scard` ocultas de `#escenas`, que siguen existiendo solo para eso).
- Imagen de cada pantalla: campo `sala` en `D.destacados` (assets/poster/sala-*.jpg; las de YouTube son sus portadas guardadas en el repo). La central corre su video si es local y horizontal (Telecafé).
- CSS sección 33. `.sala` es isla oscura (también en tema claro).

## Fondo unificado («luz de set»)
- Sección 34 de style.css: `.bg` ya no pinta las manchas SVG (oculto); es el fondo liso + una luz radial (`--lc`, `--lc2`, `--lx`, `--ly`, registradas con @property para que transicionen). experiencia.js §9 cambia la luz según la sección en pantalla (data-light="teal|sand|terra|petrol" opcional; si no, se alternan; CTA/remate = terra).
- Las franjas `.tone*` ya no pintan fondo ni textura (::before/::after ocultos). Hero, entrada de proyecto, programa y siguiente escena se funden con el fondo por degradado. No volver a poner fondos propios con bordes duros por sección.
- cursors.js: las cifras de la portada tienen red de seguridad (si el cursor no las anima en 6 s, cuentan solas).

## Recorrido lineal (pedido de Alex: que el visitante no se salte capítulos)
- Orden: Inicio → Sobre mí (01) → Audiovisual (02) → Diseño (03: Marca e impresos + Editorial) → Web (04) → Contacto (05). Atajos 1–5. Lista CHAPS en experiencia.js §10.
- La portada es un tráiler por capítulos (`.chap#cap-0n`, data-chap, data-light). Ningún elemento de la portada lleva directo a un proyecto: el programa de escenas lleva a `audiovisual.html?e=N` (la sala abre en esa escena). Las cifras ya no son enlaces.
- Capítulo 01: frase con imágenes dentro (`[data-words]` + `.pill`, referencia Hero Studio); las palabras se encienden con el scroll. Si se cambia el texto, actualizar los fragmentos en i18n.js (se traducen antes de partir en palabras).
- Capítulos 03–05 (adelantos, elegidos por Alex en el artifact «Home con profundidad», nov. 2026):
  - Pedido del profe (nov. 2026): el home estaba demasiado cargado de animaciones e interacciones y se sentía brusco. Los adelantos 03 y 05 pasaron a ser COMPOSICIONES QUIETAS (el detalle de cada pieza vive en su página). No volver a meterles scroll fijo, carruseles ni efectos.
  - Diseño en el inicio = «una tira quieta» (dic. 2026, opción C; Alex pidió darle poco protagonismo frente a Audiovisual): `.dz` en index.html, sección 39 de style.css. Título y botón «Ver diseño» a la izquierda; las nueve piezas (5 de marca e impresos → `diseno.html#grafico`, 4 publicaciones → `#editorial`) al mismo alto en una tira que se desliza de lado (scroll nativo con snap). Sin JS. Reemplazó al bento (`#gcomp`, sus CSS `.gb*` quedaron sin uso) y a Editorial «a sangre» (`#edsang`; su JS revisa si existe y su CSS de la sección 38 queda listo por si vuelve). `.dz-im` es isla oscura.
  - 05 Web = varios equipos (`#wcomp`, HTML estático): monitor central con Pregón, dos monitores atrás (Audigesco, La Astilla, más oscuros) y dos portátiles al frente (Gladys del Campo, Claqueta), dibujados con CSS. Debajo, la leyenda con las etiquetas «Las programé yo» / «Páginas que sumé» (`.wt-chip`). Mis Finanzas solo va en la leyenda (sin captura). Las capturas largas de `assets/web/largas/` ya no se usan en el home (siguen en el repo).
  - `.gcomp` y `.wcomp` están en la lista ISL de gen_light.py (son objetos físicos: no cambian con el tema claro).
- Tema claro (dic. 2026, opción C elegida por Alex): la portada usa otra foto real, `assets/img/hero-claro.jpg` (2400×1200, armada con la foto de luz roja y azul y su pared extendida) y `hero-claro-movil.jpg`; capa `.hp-light`. El rack focus queda solo en tema oscuro. Originales de fotos en `assets/img/nuevas/` (fuera de git).
- Videoclips tiene interna: `proyecto-videoclips.html` (set `cine`, fuera de la lista de escenas: sin número, J/L llevan a la primera o última escena). Se llega desde la tarjeta de Videoclips en Audiovisual (`verTambien` y el título). Faltan los nombres reales (artista/canción) y confirmar el rol.
- Videos (dic. 2026, pedido de Alex: «que todo quede fluido»): los videos de YouTube pasaron a ser CORTES locales de 45–60 s en `assets/video/cortes/` (pósteres en `assets/poster/cortes/`), con `yt: "<id>"` en data.js → botón «Ver completo en YouTube ↗» (`.scr-yt`, `ytFull()` en main.js). Así la línea de tiempo adelanta el video de verdad. Austin = el gancho (0–45 s); videoclips = los 45 s más fuertes (por volumen); Paisajes = 60 s desde el minuto 1; Pregón = tráiler completo. Solo Nos fui completo sigue en YouTube (`embed:false`). Rehacer: `python tools/video/cortes.py todo` (yt-dlp + ffmpeg x264 CRF 23, preset slow, 720p, 1 fotograma clave por segundo, +faststart; el material bruto va a `Videos/yt`, fuera de git).
- La intro «El set» ya no descarga sus videos si no sale (preload="none" en index.html; set.js los carga al arrancar).
- Sobre mí · «Con qué trabajo»: agrupadas por uso EN PALABRAS (`D.sobre.uso`: Todos los días / Seguido / Cuando el proyecto lo pide), según los números de Alex; no medidores (regla del curso).
- Bai Rural son PORTADAS DE PODCAST (no feed de Instagram): vitrina `podcast` en impresos.js (portada del programa + episodios `episodios`).
- Audiovisual · Fotografía (dic. 2026): apartado `#fotografia` (sin interna) debajo de Videoclips, pestañas Artística / Institucional (eventos de la Areandina), grilla en FILAS JUSTIFICADAS sin huecos (cada fila llena el ancho; partición lineal en `layout()`, se recalcula al cambiar el ancho; pedido de Alex: nada asimétrico) que abre el visor. Datos en `D.fotografia` (miniatura `m` 640 px + `src` 1600 px en `assets/foto/`), render en main.js `fotos()`. Originales en `C:\PERSONAL\UNIVERSIDAD\PROYECTO\Portafolio fotos que he tomado`; la selección (12 + 12) y la exportación están en `tools/fotos.py`. El oficio «Fotografía» de Sobre mí ahora enlaza a `audiovisual.html#fotografia` con estas fotos.
- LENGUAJE DEL PDF EN LA WEB (dic. 2026, variante B elegida por Alex en el lienzo «Web con lenguaje del PDF»): la entrada de cada escena es LA PANTALLA (`.pnt#entry` en proyecto.js `head()`, CSS «Escena · LA PANTALLA» al final de style.css): bandas negras con REC/«Al aire», formato y código de tiempo; título lleno + contorno (`tt` en data.js); destello; «Aquí soy», botón de sonido (activa el clip de la entrada, apagado por defecto) y «Dale play» (baja al reproductor y lo arranca). La toma cambia con `pantalla`: `cine` 2.39 (Pregón, Paisajes, Videoclips) · `yt` 16:9 con la cifra como tarjeta de motion graphics (Austin) · `vertical` 9:16 × 3 (La Cepa) · `tv` 4:3 con «Al aire» (Telecafé) · `multicam` programa + 3 cámaras con rol (`cams`, Nos fui). Si la cifra va en la pantalla, no hay `.remate`. Las aperturas de Sobre mí, Audiovisual, Diseño y Web y el cierre de Contacto usan la misma base (`.pnt.co` + `.co-sm|.co-av|.co-dz|.co-web|.co-fin`, HTML estático en cada página). `.pnt` es isla oscura (ISL de gen_light.py) y redefine los tokens de color adentro. Los códigos de tiempo son decoración.
- Cursor: PNG de 32×32 (`assets/img/cursor.png`, `cursor-hover.png`, generados con `tools/cursor_png.py`); Windows cortaba el SVG.
- Se quitó el chip «J K L · Atajos de editor» (pedido de Alex); los atajos siguen con el teclado.
- Portada = rack focus: la foto del hero va en capas (`.hero-ph`: `.hp-bg` original, `.hp-bgb` fondo desenfocado sin el sujeto, `.hp-fg` Alex + vidrio recortados, `.hp-fgs` el recorte suave). Con `--k` el foco pasa del fondo a Alex. Archivos en `assets/img/hero/` (recorte por luminancia de hero-glass*.jpg). Si cambia la foto del hero, hay que regenerarlos. El filtro de la cámara jugable se aplica a `.hero-ph`.
- Ojo en experiencia.js: todo vive en una sola función; no repetir `var upd`/`var tick` entre secciones (se pisaban y la portada no recibía el scroll).
- gen_light.py en Windows: correrlo con `PYTHONUTF8=1`.
- Cada página (01–05) termina con `.nextch` «Siguiente capítulo» (y «← Capítulo anterior»). En Sobre mí reemplaza su cierre anterior.
- En la portada, la barra lateral muestra el capítulo actual.

## Menú = «el lente» (dic. 2026, reemplaza al menú «la cámara»)
- Pantalla completa oscura: lista grande en Krona a la izquierda (`.lm-list`, cada enlace con línea `.lm-ln`, nombre y una frase corta), redes y ciudad abajo; a la derecha un lente fotorrealista (`assets/img/lente.webp`, generado con IA en Magnific) cuyo vidrio muestra la imagen de la sección (`.mnu-media` con `data-src`, se carga al abrir).
- Al pasar el mouse o con las flechas, el diafragma se cierra y se abre con la nueva imagen (clip-path de 7 lados, `poly()`/`iris()` en experiencia.js §2; `.shut` = desenfoque) y el lente gira. `LOOK` = la focal que sale debajo (decoración).
- Marcado en js/shell.js (TOP), lógica en experiencia.js §2 (`camSelect`, `camStep` se conservaron de nombre), CSS en style.css «menú: el lente» (reglas con prefijo `.mnu `; `.mnu` es isla oscura). La fila elegida sigue siendo `.cam-on`. Celular: el lente arriba, la lista debajo, switches en `#mnu-prefs`.
- Escritorio = «lente grande» (opción A, 37d): el lente mide `min(118vh,58vw)`, pasa del alto de la pantalla y se corta en el borde derecho; la lista crece (hasta 4.4rem) y la frase de cada sección (`small`) sale en arena al lado del nombre activo (`.lm-desc` se oculta). Alex sentía mucho espacio vacío.

## Refinamiento «sin plantilla» (dic. 2026, sección 37 al final de style.css)
- SIN NÚMEROS en capítulos, escenas ni secciones (Alex: «los números de cada cosa gritan plantilla»). Se ocultan `.ch-n, .co-k, .pnum, .ln-num, .rv-n, .nc-row em, .sala-n, .en-tc`; donde había «Escena 0N» va el año del proyecto. No volver a numerar.
- SIN TEXTO EN CONTORNO (`-webkit-text-stroke`): la segunda línea de los títulos (`.pnt-t2`) va llena en arena.
- Botones SÓLIDOS (opción A, dic. 2026; 37e): bloque arena lleno, recto (radio 2 px), texto oscuro, brillo suave debajo y flecha que avanza al pasar el mouse. Aplica a `.btn.primary`, `.ch-btn` y `.pnt-play`. Lo secundario es enlace subrayado (`.kin-replay`); «Baja para rodar» (`.kin-hint`) se ocultó. Alex dijo que el contorno fino no se veía.
- UNA SOLA LÍNEA en todo el sitio (secciones 40 y 40b de style.css, dic. 2026). REGLA DE USO (Alex: «no sé si son botones o textos»): lo que se toca tiene CAJA o SUBRAYADO; las etiquetas (`.label`, mayúsculas pequeñas) van SIN caja y nunca se tocan.
  - Filtros y pestañas (`.fchip`, `.ft-tab`, `.wx-f`, `.hg-c`, `.dz-tab`, `.bo-t`) = botones rectos con borde (`--ctl-line`, por tema); el elegido, lleno en arena. Reglas con `:root` delante porque la sección 31 (vidrio) les ponía borde transparente con !important.
  - Enlaces de texto (`.nc-back`, `.pnt-back`, `.nxt-row a`, `.sala-nav b`, el dato de `.chan`) = subrayados (`--ctl-und`).
  - Etiquetas informativas (`main .chip`, `.wt-chip` salvo `.wt-app`, `.hg-ex span`) y subtítulos `.subhead` = texto suelto, sin caja. «La app» (`.wt-app`) sí es botón.
  - Botones de acción sólidos arena (`.sala-go`, `.see-go`); íconos y etiquetas con radio 2 px; «Siguiente capítulo» (`.nextch`) entre dos líneas. Sin números de orden en el pedido de Contacto ni en las pestañas de vitrinas.
  - Ojo: `color-mix(... currentColor ...)` no funcionó en el navegador de pruebas; usar variables por tema.
- Barra lateral delgada (`--rail: 60px`): MENÚ, nombre de la sección, tema e idioma en texto pequeño; sin timecode.
- Portada: «¿Quién soy?» hace un RACK FOCUS (primera y última palabra `.rf-a`/`.rf-b` pasan de desenfocadas a nítidas al terminar la intro); sin la «o» de diafragma.

## Contacto: WhatsApp + correo (nov. 2026)
- «Arma tu pedido» (main.js, función `brief`) arma DOS mensajes con lo que el visitante elige: `waMsg` (WhatsApp, con emojis y *negritas* que WhatsApp respeta) y `mailMsg` (correo: asunto «🎬 Proyecto nuevo · nombre» y cuerpo tipo ficha con separadores ━━━ y emojis, más un espacio para que cuente la idea).
- Botones en contacto.html: `#wa` y `#mail` (mailto a `D.contacto.correo`), más la línea «o escríbeme directo a…». La vista previa tiene pestañas WhatsApp / Correo (`.bo-t`, `.bo-wa`, `.bo-mail`).
- Límite: un enlace mailto solo lleva TEXTO PLANO (sin colores, imágenes ni HTML). Un correo con diseño de verdad necesita un servicio de envío (EmailJS, Formspree o Resend con una función de Netlify) y la cuenta de Alex.
- El mensaje por defecto (`mensajeWhatsapp` en data.js) también lleva emojis; su traducción en i18n.js usa la frase exacta.

## Sobre mí = «los créditos» (propuesta A, elegida por Alex, nov. 2026)
- Debajo de la Escena 00 (que se queda igual; el diálogo ahora va en Figtree, no en Krona): `.cred#creditos` con cinco bloques tipográficos, sin tarjetas ni vidrio (CSS «Sobre mí · los créditos» al final de style.css):
  1. «En pocas palabras»: la bio como cita grande (`#bio`, de `D.sobre.bio`).
  2. «Departamentos»: Grabo / Edito / Cuento (`#verbs`, paginas.js) con «En escena» = enlaces de texto a sus proyectos.
  3. «Filmografía»: `D.trayectoria` en filas año · proyecto · rol · resultado (`renderTray` en main.js). `resultado` = cifra o logro REAL.
  4. «Nota del director»: el manifiesto (`D.sobre.manifiesto`, arreglo de líneas; `negativa` = índice de la línea que dice lo que NO haría, va en arena). Versión 1 «La historia manda», elegida por Alex.
  5. CV: enlace discreto «Descargar CV (PDF)» (`.cr-cvl`, ruta en `D.sobre.cv`). Antes era el bloque «Hoja de llamado».
- Se quitaron de esta página: las chips de «Oficios», la línea de tiempo en cuadrícula y la barra de vidrio «Grabo. Edito. Cuento.».
- Título de Alex en todo el sitio: «Diseñador Crossmedia» (ya no «y Creador Audiovisual» ni «Director Audiovisual»). La bio aprobada quedó en 56 palabras.
- Años confirmados por Alex: técnico 2022; Paisajes Íntimos y Nos fui 2025; Austin, La Cepa, Por encima de la mesa y Pregón 2026.
- CV: lo arma `tools/cv.html` con data.js (perfil, formación, oficios, herramientas `D.sobre.herramientas`, resultados, filmografía). Para regenerarlo: abrirlo con Live Server → Ctrl+P → Guardar como PDF, tamaño Carta, márgenes «Ninguno», «Gráficos de fondo» activado.

## Rendimiento de Audiovisual (dic. 2026, «está muy pesada»)
- La sala usa AVANCES de 10 s (`salaVid` en `D.destacados`, `assets/video/sala/*.mp4`, 250–880 KB), no los cortes completos. El video solo se baja y corre cuando la sala está en pantalla (IntersectionObserver en experiencia.js §7).
- Imágenes de sala, pósteres de reels y el póster del menú «la cámara» en WebP. Los pósteres de los reels se ponen al acercarse (`data-poster` + IntersectionObserver en `renderReels`, main.js).
- Modo liviano `html.lite` (experiencia.js, arriba): ahorro de datos, 2G, ≤4 GB de RAM o ≤4 núcleos. Sin desenfoque de vidrio en todo el sitio, sin video en la sala y sin filtros en sus pantallas.
- La Cepa tiene avance propio en la sala: `assets/video/sala/lacepa.mp4` (tres reels verticales lado a lado sobre fondo desenfocado; su póster `sala-lacepa.webp` es el primer cuadro).
- Pantallas de la sala sin `-webkit-box-reflect` ni `filter`: las laterales se oscurecen con `.sala-scr::after` (opacity). Las vistas previas del menú «la cámara» van con `data-src`/`data-poster` y se cargan al abrirlo (experiencia.js `openMenu`).
- Reels, sus chips y los botones de play van sin `backdrop-filter` (fondo sólido): era lo que más costaba pintar. Bloque «Rendimiento» al final de style.css.

## Intro en celular = toma vertical (dic. 2026, elegida por Alex: «que solo afecte el responsive a móvil, no a pc»)
- `MOB` en set.js (vertical y ≤900 px, se decide al arrancar): usa `assets/set/ambiente-v.mp4` / `.jpg` (720×1280, 6 s, ~200 KB). Se hizo en Magnific: el cuadro del loop recortado a los dos monitores, extendido a 9:16 (expand) y animado con Seedance 2.5 (cámara fija, humo, mismo cuadro al inicio y al final).
- Pantallas medidas sobre ese cuadro: `STILL_V`. Sin `dolly.mp4` en celular: la cámara virtual se acerca 1 s a la pantalla del Play (llena el ancho). El PC no sale en la toma: se enciende solo o tocando las pantallas.
- En escritorio todo sigue igual (ambiente.mp4 + dolly rastreado).

## Contacto: canales directos (dic. 2026)
- `.chan` en contacto.html (columna izquierda, bajo la frase): WhatsApp +57 304 296 9936, correo, Instagram @alexander._715, Behance alexandpinoca1 y el CV. Datos también en `D.contacto` (telefono, instagram, behance).
- CV: ya no es el bloque «Hoja de llamado»; es un enlace discreto (`.cr-cvl` en Sobre mí y la fila CV en Contacto). `tools/cv.html` sigue igual.

## La app: Claqueta (Momento 3 de Aplicaciones móviles y web, dic. 2026)
- Sección `#claqueta` (`.app`) en web.html, debajo de la tira de sitios. Opción A «Ficha de la app», elegida por Alex en el lienzo https://claude.ai/artifact/Lj7yrFYEhhd2ZpVGRwc9AE: texto + 4 funciones en filas (Cotizar, Agendar, Cobrar, Cliente), botón «Descargar APK · 64 MB» (sin «Ver el código»: Alex lo quitó); a la derecha tres celulares (Inicio al frente, Agenda y Finanzas detrás). CSS al final de style.css.
- La APK NO va en el repo (64 MB): el botón baja del Release de GitHub `El-Axel/claqueta_app`, `releases/download/v1.1.0/Claqueta-1.1.0.apk`. Si sale otra versión, cambiar ese enlace y el texto «v1.1.0 · 64 MB».
- Capturas en `assets/app/` (540 px, WebP), sacadas de `C:\PERSONAL\UNIVERSIDAD\PROYECTO\claqueta_app\docs\capturas`.
- Acceso desde el Inicio: chip «La app» en la leyenda del adelanto Web (`.wt-app`, enlaza a `web.html#claqueta`).
