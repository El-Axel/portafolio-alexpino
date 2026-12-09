/* ============================================================
   CONTENIDO DEL PORTAFOLIO
   Edita aquí títulos, textos y archivos. El sitio se arma solo.
   ============================================================ */
window.PORTFOLIO = {
  contacto: {
    correo: "alexpinocaro@gmail.com",
    ciudad: "Pereira, Risaralda",
    telefono: "+57 304 296 9936",
    instagram: "https://www.instagram.com/alexander._715/",
    behance: "https://www.behance.net/alexandpinoca1",
    whatsapp: "573042969936", // mensaje inicial abajo
    mensajeWhatsapp: "👋 ¡Hola Alex! Vi tu portafolio y quiero hablar de un proyecto contigo 🎬", // mensaje si no eligen nada (WhatsApp y correo)
    /* la app para los clientes (también sirve a otros freelancers): sale en Contacto, debajo del pedido por WhatsApp */
    app: {
      nombre: "Claqueta",
      url: "https://claqueta-alexpino.netlify.app/",
      cliente: "Ahí ves los rodajes que tenemos disponibles, las fechas y las notas, me dejas notas a mí y me pides lo que necesites.",
      freelance: "¿Eres freelancer? También te sirve para manejar tus clientes, agendar, cotizar y llevar tus finanzas."
    },
    /* "Arma tu pedido": tres preguntas rápidas que llenan el mensaje de WhatsApp.
       Cambia, quita o agrega opciones. Si borras "presupuesto", esa pregunta desaparece. */
    brief: {
      que: ["Reels o videos cortos", "Video para mi marca", "Videoclip", "Fotografía", "Diseño gráfico o de marca", "Otra cosa"],
      cuando: ["Lo antes posible", "Este mes", "Sin afán"],
      presupuesto: ["Menos de $1 millón", "$1 a $3 millones", "Más de $3 millones", "Aún no sé"]
    }
  },

  /* ---------- SOBRE MÍ ----------
     bio: entre 50 y 80 palabras (regla del curso). */
  sobre: {
    /* intro: la primera frase que se lee en la portada, debajo de "¿Quién soy? Depende del proyecto." */
    intro: "Soy Alexander Pino Caro, diseñador crossmedia en Pereira. Grabo, edito y cuento historias para marcas, y después las mido.",
    /* origen: la Escena 00 de Sobre mí. "corte" es la marca de corte entre una línea y otra. */
    origen: [
      "Una reunión. Un cliente: «¿Y tú qué haces? Porque pruebas de todo».",
      "corte",
      "Durante un tiempo intenté quedarme con un solo oficio. Cada proyecto me pedía otro.",
      "corte",
      "Lo que él vio como falta de foco es justo de donde sale mi rango. Hoy esa pregunta es mi respuesta."
    ],
    /* gancho: la línea del Inicio que lleva al origen */
    gancho: "Me preguntaron qué hacía y no supe responder con un solo oficio. Así que respondo con proyectos.",
    /* bio aprobada (58 palabras, regla del curso 50–80). Título: Diseñador Crossmedia (decisión de Alex, nov. 2026) */
    bio: "Soy Diseñador Crossmedia. Traduzco conceptos abstractos en narrativas visuales dinámicas que retienen la atención. Soluciono la falta de claridad comunicativa de las marcas mediante dirección de fotografía, edición rítmica y estrategias de contenido digital que generan resultados medibles. Me interesan los proyectos comerciales donde el video marketing sea el motor real de crecimiento para el cliente.",
    pasos: [
      { verbo: "Grabo", pruebas: ["lacepa", "nosfui"], texto: "Cámara, luz y dirección de fotografía. Busco lo que hace única a la marca y lo registro con intención." },
      { verbo: "Edito", pruebas: ["austin", "ckabai"], texto: "Escojo el material, corto con ritmo y le doy color. Si no engancha en los primeros segundos, lo vuelvo a cortar." },
      { verbo: "Cuento", pruebas: ["telecafe", "lacepa"], texto: "Uno video, diseño y web en una sola historia, y la mido: seguidores, reservas, pantalla." }
    ],
    oficios: ["Cámara", "Dirección de fotografía", "Edición", "Color", "Motion graphics", "Diseño gráfico", "Diseño editorial", "Diseño web"],
    /* manifiesto: la «nota del director» de Sobre mí. "negativa" es la línea que dice lo que NO haría (guía de Semana 7) */
    manifiesto: [
      "No grabo por grabar: cada plano tiene que ganarse su lugar en el corte.",
      "Creo en la imagen que se siente antes de entenderse, en el ritmo que no te deja soltar el video y en los números que confirman que funcionó.",
      "No hago videos bonitos que nadie termina de ver. No tapo con efectos lo que no se resolvió en cámara.",
      "Cambio de oficio según lo que pida la historia. Lo único fijo es eso: la historia manda."
    ],
    negativa: 2,
    /* el CV en PDF (lo genera tools/cv.html; ver CLAUDE.md) */
    cv: "assets/cv/CV-Alex-Pino.pdf",
    hago: [
      { k: "vertical", nombre: "Contenido vertical", texto: "Reels y videos cortos para Meta y TikTok, pensados para que el primer segundo enganche.", verbos: "Grabo · Edito", ejemplos: ["La Cepa · Hotel Pinares Plaza", "San Isidro · Puerto Caldas"], resultado: "+40 % en reservas · La Cepa", href: "audiovisual.html#reels-wrap", fmt: "v", imgs: ["assets/poster/la-cepa-vacaciones.webp", "assets/poster/san-isidro.webp", "assets/poster/video-corto-web.webp", "assets/poster/corto-03.webp"] },
      { k: "horizontal", nombre: "Contenido horizontal", texto: "Documental, magazine, YouTube y televisión: historias largas que se sostienen con ritmo.", verbos: "Grabo · Edito · Cuento", ejemplos: ["Por encima de la mesa · Telecafé", "Nos fui pues mijo", "Pregón de la plaza", "Austin Marchese"], resultado: "Al aire en Telecafé · +80.000 seguidores en 4 meses (Austin)", href: "audiovisual.html", fmt: "h", imgs: ["assets/poster/por-encima-de-la-mesa.webp", "assets/poster/sala-nosfui.jpg", "assets/poster/sala-pregon.webp", "assets/poster/sala-austin.jpg"] },
      { k: "diseno", nombre: "Diseño", texto: "Marca, impresos y editorial con la misma línea que el video: carta, hablador, manual de marca y piezas para redes.", verbos: "Cuento", ejemplos: ["Carta y hablador de La Cepa", "Bai Rural", "Arbórea"], resultado: "", href: "diseno.html", fmt: "s", imgs: ["assets/grafico/carta-la-cepa/p01.jpg", "assets/grafico/bai-rural/portada.jpg", "assets/grafico/arborea/p01.jpg", "assets/grafico/importadora-maka/p01.jpg"] },
      { k: "fotografia", nombre: "Fotografía", texto: "Dirección de fotografía en rodaje, foto fija en set y fotografía propia: calle, oficios y eventos.", verbos: "Grabo", ejemplos: ["Dirección de fotografía en Nos fui pues mijo y Pregón de la plaza", "Foto fija en Por encima de la mesa", "Eventos de la Areandina"], resultado: "", href: "audiovisual.html#fotografia", fmt: "h", imgs: ["assets/foto/artistica/arti-04-m.jpg", "assets/foto/artistica/arti-12-m.jpg", "assets/foto/institucional/inst-01-m.jpg", "assets/foto/artistica/arti-08-m.jpg"] },
      { k: "web", nombre: "Web", texto: "Sitios hechos en código y páginas en WordPress que se ven bien y cargan rápido.", verbos: "Cuento", ejemplos: ["Pregón de la plaza", "Gladys del Campo", "Audigesco"], resultado: "", href: "web.html", fmt: "h", imgs: ["assets/web/pregon-web.jpg", "assets/web/gladys.jpg", "assets/web/audigesco.jpg", "assets/web/claqueta.jpg"] }
    ],
    herramientas: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Photoshop", "Illustrator", "Figma"],
    // cuánto las uso, según Alex (dic. 2026: Premiere 5, After 5, Photoshop 4, Figma 4, DaVinci 3, Illustrator 3), dicho en palabras
    uso: [
      { cuanto: "Todos los días", items: ["Premiere Pro", "After Effects"] },
      { cuanto: "Seguido", items: ["Photoshop", "Figma"] },
      { cuanto: "Cuando el proyecto lo pide", items: ["DaVinci Resolve", "Illustrator"] }
    ],

    /* Fuera de cámara: lo que te gusta cuando no estás grabando (música, fútbol, cine…).
       Mientras esté vacío, no aparece. Ej: ["Cine de autor", "Fútbol", "Música urbana"] */
    fueraDeCamara: []
  },

  /* ---------- MI LÍNEA DE TIEMPO ----------
     Formación y trabajos en orden. "cuando" puede ser un año o un texto corto.
     "resultado" es la cifra o el logro real (no inventar). */
  trayectoria: [
    { cuando: "2022", que: "Técnico en Elaboración de Medios Audiovisuales", donde: "Aquí aprendí cámara, luz y montaje." },
    { cuando: "2025", que: "Paisajes Íntimos · Ckabai", donde: "Edición de cápsulas documentales.", href: "proyecto-paisajes-intimos.html" },
    { cuando: "2025", que: "Nos fui pues mijo", donde: "Magazine: dirección de fotografía, cámara y edición.", href: "proyecto-nos-fui-pues-mijo.html" },
    { cuando: "2026", que: "Austin Marchese", donde: "Edición y motion graphics para un canal de YouTube.", resultado: "+80.000 seguidores en 4 meses", href: "proyecto-austin.html" },
    { cuando: "2026", que: "La Cepa · Hotel Pinares Plaza", donde: "Cámara, edición y diseño para un hotel y su restaurante.", resultado: "+40 % en reservas", href: "proyecto-la-cepa.html" },
    { cuando: "2026", que: "Por encima de la mesa · Telecafé", donde: "Edición, foto fija y making of de una serie documental.", resultado: "Emitida en Telecafé", href: "proyecto-telecafe.html" },
    { cuando: "2026", que: "Pregón de la plaza", donde: "Cámara, dirección de fotografía y producción de las cápsulas, y el sitio web.", resultado: "Proyecto universitario", href: "proyecto-pregon-de-la-plaza.html" },
    { cuando: "Hoy", que: "Diseño Crossmedia · 8.º semestre", donde: "Uno video, diseño y web en una sola historia." }
  ],

  /* ---------- CRÉDITOS FINALES (pie de página) ---------- */
  creditos: [
    ["Dirección", "Alexander Pino Caro"], ["Cámara", "Alexander Pino Caro"], ["Edición", "Alexander Pino Caro"],
    ["Color", "Alexander Pino Caro"], ["Diseño", "Alexander Pino Caro"], ["Y el próximo proyecto", "Tú"]
  ],

  /* ---------- AUDIOVISUAL ----------
     Cada caso: problema → proceso → solución → resultado.
     "cifra" y "cifraTexto" son el resultado medible.

     FILTRO POR OFICIO: cada caso se filtra según sus "roles"
     (Edición, Cámara, Color, Motion graphics, Diseño gráfico…).
     Si quieres control total, agrega oficios: ["edicion", "color"]
     (claves: edicion, camara, color, motion, grafico, editorial, web).
     Una capa sin proyectos aparece apagada.

     COMPARAR (opcional, por caso). Pon los archivos en assets/compare/:
       comparar: { tipo: "color",            // barra que se arrastra
                   antes: "assets/compare/austin-log.jpg",   // o .mp4
                   despues: "assets/compare/austin-final.jpg",
                   textoAntes: "LOG", textoDespues: "Color final" }
       comparar: { tipo: "corte",            // botón bruto / final
                   antes: "assets/compare/cepa-bruto.mp4",
                   despues: "assets/video/la-cepa-vacaciones.mp4",
                   poster: "assets/poster/la-cepa-vacaciones.webp" }
     Para tener los dos en un caso, usa una lista: comparar: [ {...}, {...} ] */
  destacados: [
    {
      id: "pregon",
      // entrada de su página: título lleno + contorno y el formato de su pantalla (cine 2.39 · yt 16:9 · vertical 9:16 · tv 4:3 · multicam)
      tt: ["Pregón", "de la plaza"], pantalla: "cine",
      sala: "assets/poster/sala-pregon.webp", salaVid: "assets/video/sala/pregon.mp4", // avance liviano de 10 s para la sala
      pagina: "proyecto-pregon-de-la-plaza.html",
      set: "cine",
      titulo: "Pregón de la plaza",
      cliente: "Proyecto universitario",
      anio: "2026",
      roles: ["Cámara", "Dirección de fotografía", "Producción"],
      soy: "el que lleva la cámara a la plaza",
      formato: "Cápsulas documentales · Web",
      hice: ["Fui camarógrafo y director de fotografía de las cápsulas documentales.", "Produje el rodaje en las plazas de mercado.", "Diseñé y programé el sitio web del proyecto."],
      cifra: "",
      cifraTexto: "Cápsulas documentales y sitio web",
      descripcion: "Cámara, dirección de fotografía y producción de cápsulas documentales sobre las plazas de mercado del Eje Cafetero, y el sitio web del proyecto.",
      caso: {
        problema: "Las plazas de mercado del Eje Cafetero son memoria viva, pero desde afuera solo parecen ruido y desorden.",
        proceso: "Rodaje en las plazas, con la gente que las mueve, para unas cápsulas documentales.",
        solucion: "Cápsulas con la imagen al servicio de la gente de la plaza, y un sitio web que las reúne con el archivo visual y el mapa de las plazas.",
        resultado: "El tráiler de las cápsulas está publicado y el sitio está en línea con 14 plazas mapeadas."
      },
      videos: [
        { tipo: "local", src: "assets/video/cortes/pregon-trailer.mp4", poster: "assets/poster/sala-pregon.webp", titulo: "Tráiler de las cápsulas", yt: "9jISh5-TYGk" }
      ],
      verTambien: { href: "web.html", texto: "Ver el sitio web del proyecto" }
    },
    {
      id: "nosfui",
      // entrada de su página: título lleno + contorno y el formato de su pantalla (cine 2.39 · yt 16:9 · vertical 9:16 · tv 4:3 · multicam)
      tt: ["Nos fui", "pues mijo"], pantalla: "multicam", cams: [{ img: "assets/poster/nosfui-cam1.jpg", rol: "Dirección de fotografía" }, { img: "assets/poster/nosfui-cam2.jpg", rol: "Cámara" }, { img: "assets/poster/nosfui-cam3.jpg", rol: "Edición" }],
      sala: "assets/poster/sala-nosfui.webp", salaVid: "assets/video/sala/nosfui.mp4", // avance liviano de 10 s para la sala
      pagina: "proyecto-nos-fui-pues-mijo.html",
      set: "control",
      titulo: "Nos fui pues mijo",
      cliente: "Proyecto académico · Diseño Crossmedia, 5.º semestre",
      anio: "2025",
      roles: ["Dirección de fotografía", "Cámara", "Edición"],
      soy: "el que arma un programa entero, del lente a la línea de tiempo",
      formato: "Magazine",
      hice: ["Dirigí la fotografía del magazine.", "Operé la cámara.", "Edité el programa completo."],
      cifra: "",
      cifraTexto: "Magazine completo",
      descripcion: "Magazine: dirección de fotografía, cámara y edición.",
      /* PENDIENTE (Alex): problema, proceso, solución y resultado. Mientras estén vacíos, no se muestran. */
      caso: { problema: "Era un trabajo de clase, pero lo planteé como un programa de verdad: que alguien lo viera de principio a fin sin notar que es de universidad.", proceso: "Hice la dirección de fotografía, la cámara y la edición completa, con las decisiones de un programa que sale al aire.", solucion: "Cuidé cada plano y cada corte como si fuera para televisión.", resultado: "El Colombo lleno viendo el magazine." },
      /* Bloques del magazine para los monitores de la sala de control: { titulo, t } con t en segundos.
         El primero es donde arranca el magazine dentro del video (39:25). Agrega más bloques cuando los tengas. */
      bloques: [{ titulo: "Arranca el magazine", t: 2365 }],
      /* Cámaras de la sala de control: cada una muestra el magazine desde un segundo distinto
         y al tocarla "corta" el programa a ese momento. Ajusta "t" (en segundos) a los momentos que quieras mostrar. */
      camaras: [{ rol: "Dirección de fotografía", t: 2425 }, { rol: "Cámara", t: 2605 }, { rol: "Edición", t: 2845 }],
      /* embed: false → YouTube bloquea este video fuera de su página por una canción con derechos
         (reclamo de LatinAutor - UMPG). El sitio lo muestra con vista previa y un botón para verlo en YouTube.
         Si subes una versión sin esa canción (o un mp4 en assets/video), quita "embed: false" o cambia el video. */
      videos: [{ tipo: "local", src: "assets/video/nosfui-avance.mp4", poster: "assets/poster/nosfui-avance.jpg", titulo: "Avance del magazine" }, { tipo: "youtube", id: "pH4I3-CPcwU", inicio: 2365, embed: false, titulo: "Nos fui pues mijo" }]
    },
    {
      id: "donde",
      // los créditos del corto: «Director de fotografía» y «Cámara principal: Alexander Pino»; dirigido por Wilmer Buriticá
      tt: ["Donde la música", "muere"], pantalla: "cine",
      sala: "assets/poster/sala-donde.webp", salaVid: "assets/video/sala/donde.mp4",
      pagina: "",
      set: "cine",
      titulo: "Donde la música muere",
      cliente: "Cortometraje · Dirigido por Wilmer Buriticá",
      anio: "2024",
      roles: ["Dirección de fotografía", "Cámara principal"],
      soy: "el que decide dónde cae la luz",
      formato: "Cortometraje",
      hice: ["Dirigí la fotografía.", "Fui el cámara principal."],
      cifra: "",
      descripcion: "Cortometraje: dirección de fotografía y cámara principal.",
      caso: {
        problema: "Un cortometraje de ficción que necesitaba una imagen con carácter propio, al servicio de la historia de su director.",
        proceso: "Diseñé la fotografía junto a Wilmer Buriticá, el director, y llevé la cámara principal en el rodaje.",
        solucion: "Una luz y unos encuadres pensados para cada escena, con la cámara al servicio de los personajes.",
        resultado: "El corto está terminado y se puede ver completo aquí."
      },
      videos: [{ tipo: "local", src: "assets/video/donde-la-musica-muere.mp4", poster: "assets/poster/donde-la-musica-muere.jpg", titulo: "Donde la música muere · corto completo", yt: "dAaUGrENSRQ" }]
    },
    {
      id: "conaltura",
      tt: ["Fachadas", "con Altura"], pantalla: "cine",
      sala: "assets/poster/sala-conaltura.webp", salaVid: "assets/video/sala/conaltura.mp4",
      pagina: "",
      set: "cine",
      titulo: "Fachadas con Altura",
      cliente: "Consorcio Fachadas con Altura · Video corporativo",
      anio: "2025",
      roles: ["Cámara", "Edición"],
      soy: "el que pone la obra a la altura",
      formato: "Video corporativo",
      cifra: "",
      descripcion: "Video corporativo: el consorcio cuenta sus obras, del conjunto Teka al Mirador de Altagracia.",
      caso: {
        problema: "El consorcio tenía obras terminadas, del conjunto Teka al Mirador de Altagracia, pero ninguna pieza que las contara juntas.",
        proceso: "Grabé las obras y edité el video recorriendo cada proyecto.",
        solucion: "Un video corporativo que recorre las obras una por una, con la escala de las fachadas como protagonista.",
        resultado: "El consorcio tiene un video para presentar sus obras."
      },
      videos: [{ tipo: "local", src: "assets/video/con-altura.mp4", poster: "assets/poster/con-altura.jpg", titulo: "Fachadas con Altura · video corporativo" }]
    },
    {
      id: "austin",
      // entrada de su página: título lleno + contorno y el formato de su pantalla (cine 2.39 · yt 16:9 · vertical 9:16 · tv 4:3 · multicam)
      tt: ["Austin", "Marchese"], pantalla: "yt",
      sala: "assets/poster/sala-austin.webp", salaVid: "assets/video/sala/austin.mp4", // avance liviano de 10 s para la sala
      pagina: "proyecto-austin.html",
      set: "editor",        // diseño especial de su página (ver js/proyecto.js)
      avatar: "assets/img/austin-canal.jpg", // foto de perfil del canal (tarjeta «Canal» del editor)
      titulo: "Austin Marchese",
      cliente: "YouTube · Cliente internacional",
      anio: "2026",
      roles: ["Edición", "Motion graphics"],
      soy: "el que hace que la gente se quede hasta el final",
      formato: "Videos para YouTube, en inglés",
      hice: ["Edité los videos del canal a partir del guion.", "Escogí la mejor toma de cada frase y corté lo que sobraba.", "Diseñé y animé los motion graphics que explican las ideas."],
      cifra: "80.000",
      cifraTexto: "seguidores en 4 meses",
      descripcion: "Edición rítmica y motion graphics para un canal de YouTube en inglés.",
      caso: {
        problema: "Un canal en inglés con ideas complejas que tenían que entenderse rápido y retener a la audiencia hasta el final.",
        proceso: "Edición desde el guion: escoger la mejor toma por frase, cortar lo que sobra y marcar dónde entra cada animación.",
        solucion: "Ganchos en los primeros segundos, cortes precisos y motion graphics para explicar las ideas sin frenar el ritmo.",
        resultado: "El canal llegó a 80.000 seguidores en cuatro meses. Arranqué con miedo por el idioma; el ritmo terminó hablando por mí."
      },
      videos: [
        { tipo: "local", src: "assets/video/cortes/austin-01.mp4", poster: "assets/poster/cortes/austin-01.jpg", titulo: "Master Claude Models & Effort Level in 19 Minutes", yt: "BZluE67z1MA" },
        { tipo: "local", src: "assets/video/cortes/austin-02.mp4", poster: "assets/poster/cortes/austin-02.jpg", titulo: "8 Free AI Tools Every Claude User Must Use", yt: "DMlBzXvG22g" },
        { tipo: "local", src: "assets/video/cortes/austin-03.mp4", poster: "assets/poster/cortes/austin-03.jpg", titulo: "Anthropic Just Released 13 New Skills", yt: "CNsP0mi1DLw" },
        { tipo: "local", src: "assets/video/cortes/austin-04.mp4", poster: "assets/poster/cortes/austin-04.jpg", titulo: "Matt Pocock's EXACT System To 10x Your Claude Skills", yt: "QsU0f-547rQ" },
        { tipo: "local", src: "assets/video/cortes/austin-05.mp4", poster: "assets/poster/cortes/austin-05.jpg", titulo: "How to Rebuild Your Claude Setup From Scratch", yt: "g6tmqwTULk8" }
      ]
    },
    {
      id: "lacepa",
      // entrada de su página: título lleno + contorno y el formato de su pantalla (cine 2.39 · yt 16:9 · vertical 9:16 · tv 4:3 · multicam)
      tt: ["La Cepa", "Hotel Pinares Plaza"], pantalla: "vertical",
      sala: "assets/poster/sala-lacepa.webp", salaVid: "assets/video/sala/lacepa.mp4", // avance: tres reels lado a lado
      pagina: "proyecto-la-cepa.html",
      set: "celulares",
      titulo: "La Cepa · Hotel Pinares Plaza",
      cliente: "Hotel y restaurante · Contenido para Meta",
      anio: "2026",
      roles: ["Cámara", "Edición", "Diseño gráfico"],
      soy: "el que hace que la gente reserve",
      formato: "Reels verticales para Meta y piezas impresas",
      hice: ["Grabé en el hotel y en el restaurante.", "Edité los reels en vertical para Meta.", "Diseñé la carta del restaurante y el hablador de mesa."],
      cifra: "+40 %",
      cifraTexto: "en reservas",
      descripcion: "Reels para Meta, carta del restaurante y hablador de mesa para el hotel.",
      caso: {
        problema: "El hotel y su restaurante necesitaban que su oferta se viera en redes y se convirtiera en reservas.",
        proceso: "Grabación en el hotel y el restaurante, edición en formato vertical y diseño de las piezas impresas con la misma línea.",
        solucion: "Reels cortos para Meta que muestran la experiencia, más la carta y el hablador de mesa para el punto de venta.",
        resultado: "Las reservas subieron un 40 %. El contenido dejó de ser solo bonito y empezó a vender."
      },
      videos: [
        { tipo: "local", vertical: true, src: "assets/video/lacepa/vacaciones.mp4", poster: "assets/poster/lacepa/vacaciones.jpg", titulo: "Vacaciones en La Cepa" },
        { tipo: "local", vertical: true, src: "assets/video/lacepa/primer-comensal.mp4", poster: "assets/poster/lacepa/primer-comensal.jpg", titulo: "Primer comensal" },
        { tipo: "local", vertical: true, src: "assets/video/lacepa/hay-algo-que-no-se-ve.mp4", poster: "assets/poster/lacepa/hay-algo-que-no-se-ve.jpg", titulo: "Hay algo que no se ve" },
        { tipo: "local", vertical: true, src: "assets/video/lacepa/la-sobremesa.mp4", poster: "assets/poster/lacepa/la-sobremesa.jpg", titulo: "La sobremesa" },
        { tipo: "local", vertical: true, src: "assets/video/lacepa/octubre.mp4", poster: "assets/poster/lacepa/octubre.jpg", titulo: "Octubre" },
        { tipo: "local", vertical: true, src: "assets/video/lacepa/pereira-te-espera.mp4", poster: "assets/poster/lacepa/pereira-te-espera.jpg", titulo: "Pereira te espera" },
        { tipo: "local", vertical: true, src: "assets/video/lacepa/plan-pareja.mp4", poster: "assets/poster/lacepa/plan-pareja.jpg", titulo: "Plan pareja" },
        { tipo: "local", vertical: true, src: "assets/video/corto-01.mp4", poster: "assets/poster/corto-01.webp", titulo: "Volver a La Cepa" },
        { tipo: "local", vertical: true, src: "assets/video/corto-03.mp4", poster: "assets/poster/corto-03.webp", titulo: "Cocina y barra" },
        { tipo: "local", vertical: true, src: "assets/video/corto-05.mp4", poster: "assets/poster/corto-05.webp", titulo: "Sabores que cuentan historias" },
        // horizontales: para las pantallas del hotel
        { tipo: "local", src: "assets/video/lacepa/diciembre-1.mp4", poster: "assets/poster/lacepa/diciembre-1.jpg", titulo: "Diciembre tiene algo particular" },
        { tipo: "local", src: "assets/video/lacepa/diciembre-2.mp4", poster: "assets/poster/lacepa/diciembre-2.jpg", titulo: "Pereira en diciembre es otra cosa" },
        { tipo: "local", src: "assets/video/lacepa/diciembre-3.mp4", poster: "assets/poster/lacepa/diciembre-3.jpg", titulo: "Una carta nueva" },
        { tipo: "local", src: "assets/video/lacepa/hotel-y-la-cepa.mp4", poster: "assets/poster/lacepa/hotel-y-la-cepa.jpg", titulo: "Hotel Pinares Plaza y La Cepa" },
        { tipo: "local", src: "assets/video/lacepa/restaurante-la-cepa.mp4", poster: "assets/poster/lacepa/restaurante-la-cepa.jpg", titulo: "Restaurante La Cepa" }
      ],
      verTambien: { texto: "Ver la carta y el hablador", href: "diseno.html#carta-la-cepa" }
    },
    {
      id: "ckabai",
      // entrada de su página: título lleno + contorno y el formato de su pantalla (cine 2.39 · yt 16:9 · vertical 9:16 · tv 4:3 · multicam)
      tt: ["Paisajes", "Íntimos"], pantalla: "cine",
      sala: "assets/poster/sala-paisajes.webp", salaVid: "assets/video/sala/ckabai.mp4", // avance liviano de 10 s para la sala
      pagina: "proyecto-paisajes-intimos.html",
      set: "cine",
      titulo: "Paisajes Íntimos",
      cliente: "Ckabai",
      anio: "2025",
      roles: ["Edición"],
      soy: "el que deja respirar las imágenes",
      formato: "Cápsulas documentales",
      hice: ["Escogí el material y armé la estructura de cada cápsula.", "Edité con un ritmo pausado para sostener la emoción."],
      cifra: "",
      cifraTexto: "Serie de cápsulas documentales",
      descripcion: "Edición de cápsulas documentales.",
      caso: {
        problema: "Contar historias íntimas en cápsulas cortas sin perder lo que las hace humanas.",
        proceso: "Selección del material y estructura del relato antes de cortar.",
        solucion: "Un ritmo pausado que deja respirar las imágenes y sostiene la emoción.",
        resultado: "Una serie de cápsulas con una misma voz visual."
      },
      videos: [
        { tipo: "local", src: "assets/video/cortes/paisajes-01.mp4", poster: "assets/poster/cortes/paisajes-01.jpg", titulo: "Cuenca media del Río Otún", yt: "VzGc5tcptno" },
        { tipo: "local", src: "assets/video/cortes/paisajes-02.mp4", poster: "assets/poster/cortes/paisajes-02.jpg", titulo: "Santa Rosa de Cabal", yt: "udC6kL8bDzU" }
      ]
    },
    {
      id: "telecafe",
      // entrada de su página: título lleno + contorno y el formato de su pantalla (cine 2.39 · yt 16:9 · vertical 9:16 · tv 4:3 · multicam)
      tt: ["Por encima", "de la mesa"], pantalla: "tv",
      sala: "assets/poster/por-encima-de-la-mesa.webp", salaVid: "assets/video/sala/telecafe.mp4", // avance liviano de 10 s para la sala
      pagina: "proyecto-telecafe.html",
      set: "television",
      // fotogramas sacados del tráiler (no son la foto fija; si tienes la foto fija, ponla en "fotos")
      fotogramas: ["assets/telecafe/f01.jpg", "assets/telecafe/f02.jpg", "assets/telecafe/f03.jpg", "assets/telecafe/f04.jpg", "assets/telecafe/f05.jpg", "assets/telecafe/f06.jpg", "assets/telecafe/f07.jpg", "assets/telecafe/f08.jpg", "assets/telecafe/f09.jpg", "assets/telecafe/f10.jpg", "assets/telecafe/f11.jpg", "assets/telecafe/f12.jpg"],
      fotos: [],            // foto fija del set: agrega aquí las rutas cuando las tengas
      titulo: "Por encima de la mesa",
      cliente: "Telecafé · InsignVisualMedia",
      anio: "2026",
      roles: ["Edición", "Foto fija", "Making of"],
      soy: "el que cuida la historia hasta que llega a la televisión",
      formato: "Serie documental para televisión abierta",
      hice: ["Edité los capítulos de la serie.", "Hice la foto fija en el set.", "Registré el making of del rodaje."],
      cifra: "Al aire",
      cifraTexto: "en Telecafé",
      descripcion: "Serie documental para televisión abierta.",
      caso: {
        problema: "Una serie documental que tenía que cumplir el estándar técnico de un canal de televisión abierta.",
        proceso: "Edición de los capítulos, foto fija en el set y registro del making of durante el rodaje.",
        solucion: "Un montaje que respeta el relato de cada capítulo y entrega con las especificaciones del canal.",
        resultado: "La serie salió al aire en Telecafé. Cumplir el estándar de la televisión abierta fue la prueba."
      },
      videos: [
        { tipo: "local", src: "assets/video/por-encima-de-la-mesa.mp4", poster: "assets/poster/por-encima-de-la-mesa.webp", titulo: "Tráiler" }
      ]
    }

  ],

  /* Fotografía (dic. 2026): fotos tomadas por Alex. Artística = calle, música, oficios, plaza de mercado;
     Institucional = eventos de la Areandina. Se rehacen con tools/fotos.py (ahí está la selección). */
  fotografia: {
    artistica: [
      { src: "assets/foto/artistica/arti-01.jpg", m: "assets/foto/artistica/arti-01-m.jpg", w: 640, h: 480 },
      { src: "assets/foto/artistica/arti-02.jpg", m: "assets/foto/artistica/arti-02-m.jpg", w: 480, h: 640 },
      { src: "assets/foto/artistica/arti-03.jpg", m: "assets/foto/artistica/arti-03-m.jpg", w: 480, h: 640 },
      { src: "assets/foto/artistica/arti-04.jpg", m: "assets/foto/artistica/arti-04-m.jpg", w: 640, h: 480 },
      { src: "assets/foto/artistica/arti-05.jpg", m: "assets/foto/artistica/arti-05-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/artistica/arti-06.jpg", m: "assets/foto/artistica/arti-06-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/artistica/arti-07.jpg", m: "assets/foto/artistica/arti-07-m.jpg", w: 360, h: 640 },
      { src: "assets/foto/artistica/arti-08.jpg", m: "assets/foto/artistica/arti-08-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/artistica/arti-09.jpg", m: "assets/foto/artistica/arti-09-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/artistica/arti-10.jpg", m: "assets/foto/artistica/arti-10-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/artistica/arti-11.jpg", m: "assets/foto/artistica/arti-11-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/artistica/arti-12.jpg", m: "assets/foto/artistica/arti-12-m.jpg", w: 640, h: 427 }
    ],
    institucional: [
      // Creative Mornings: «Altitud» (octubre) y «Devoción» (noviembre)
      { src: "assets/foto/institucional/cm-01.jpg", m: "assets/foto/institucional/cm-01-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-02.jpg", m: "assets/foto/institucional/cm-02-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-03.jpg", m: "assets/foto/institucional/cm-03-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-04.jpg", m: "assets/foto/institucional/cm-04-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-05.jpg", m: "assets/foto/institucional/cm-05-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-06.jpg", m: "assets/foto/institucional/cm-06-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-07.jpg", m: "assets/foto/institucional/cm-07-m.jpg", w: 438, h: 640 },
      { src: "assets/foto/institucional/cm-08.jpg", m: "assets/foto/institucional/cm-08-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-09.jpg", m: "assets/foto/institucional/cm-09-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-10.jpg", m: "assets/foto/institucional/cm-10-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-11.jpg", m: "assets/foto/institucional/cm-11-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-12.jpg", m: "assets/foto/institucional/cm-12-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-13.jpg", m: "assets/foto/institucional/cm-13-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-14.jpg", m: "assets/foto/institucional/cm-14-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-15.jpg", m: "assets/foto/institucional/cm-15-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-16.jpg", m: "assets/foto/institucional/cm-16-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-17.jpg", m: "assets/foto/institucional/cm-17-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-18.jpg", m: "assets/foto/institucional/cm-18-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-19.jpg", m: "assets/foto/institucional/cm-19-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-20.jpg", m: "assets/foto/institucional/cm-20-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-21.jpg", m: "assets/foto/institucional/cm-21-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-22.jpg", m: "assets/foto/institucional/cm-22-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-23.jpg", m: "assets/foto/institucional/cm-23-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-24.jpg", m: "assets/foto/institucional/cm-24-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-25.jpg", m: "assets/foto/institucional/cm-25-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-26.jpg", m: "assets/foto/institucional/cm-26-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/cm-27.jpg", m: "assets/foto/institucional/cm-27-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-28.jpg", m: "assets/foto/institucional/cm-28-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-29.jpg", m: "assets/foto/institucional/cm-29-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-30.jpg", m: "assets/foto/institucional/cm-30-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-31.jpg", m: "assets/foto/institucional/cm-31-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-32.jpg", m: "assets/foto/institucional/cm-32-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-33.jpg", m: "assets/foto/institucional/cm-33-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-34.jpg", m: "assets/foto/institucional/cm-34-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-35.jpg", m: "assets/foto/institucional/cm-35-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/cm-36.jpg", m: "assets/foto/institucional/cm-36-m.jpg", w: 640, h: 427 },
      // Areandina
      { src: "assets/foto/institucional/inst-01.jpg", m: "assets/foto/institucional/inst-01-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-02.jpg", m: "assets/foto/institucional/inst-02-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-03.jpg", m: "assets/foto/institucional/inst-03-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-04.jpg", m: "assets/foto/institucional/inst-04-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-05.jpg", m: "assets/foto/institucional/inst-05-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-06.jpg", m: "assets/foto/institucional/inst-06-m.jpg", w: 427, h: 640 },
      { src: "assets/foto/institucional/inst-07.jpg", m: "assets/foto/institucional/inst-07-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-08.jpg", m: "assets/foto/institucional/inst-08-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-09.jpg", m: "assets/foto/institucional/inst-09-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-10.jpg", m: "assets/foto/institucional/inst-10-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-11.jpg", m: "assets/foto/institucional/inst-11-m.jpg", w: 640, h: 427 },
      { src: "assets/foto/institucional/inst-12.jpg", m: "assets/foto/institucional/inst-12-m.jpg", w: 640, h: 454 }
    ]
  },

  /* Videoclips: títulos reales (canción · artista, según YouTube). Falta confirmar el rol. */
  videoclips: [
    {
      id: "videoclips",
      // entrada de su página: título lleno + contorno y el formato de su pantalla (cine 2.39 · yt 16:9 · vertical 9:16 · tv 4:3 · multicam)
      tt: ["Videoclips", ""], pantalla: "cine",
      pagina: "proyecto-videoclips.html", // su interna: sala de cine con los cinco clips en la línea de tiempo
      set: "cine",
      verTambien: { href: "proyecto-videoclips.html", texto: "Ver los videoclips" },
      titulo: "Videoclips",
      cliente: "Música · artistas independientes",
      anio: "2026",
      roles: ["Videoclip"],
      descripcion: "Cinco videoclips: la música manda el ritmo del corte.",
      videos: [
        { tipo: "local", src: "assets/video/cortes/clip-amor-de-calle.mp4", poster: "assets/poster/cortes/clip-amor-de-calle.jpg", titulo: "Amor de calle · Apóstol", yt: "4RtfGuRQXYw" },
        { tipo: "local", src: "assets/video/cortes/clip-otro-amanecer.mp4", poster: "assets/poster/cortes/clip-otro-amanecer.jpg", titulo: "Otro amanecer · Apóstol", yt: "Yv687H7gZnk" },
        { tipo: "local", src: "assets/video/cortes/clip-casualidad.mp4", poster: "assets/poster/cortes/clip-casualidad.jpg", titulo: "Casualidad · Leo Méndez", yt: "zzhdbEWIKj8" },
        { tipo: "local", src: "assets/video/cortes/clip-distante-amor.mp4", poster: "assets/poster/cortes/clip-distante-amor.jpg", titulo: "Distante amor · Leo Méndez", yt: "e9Jl1wr8j24" },
        { tipo: "local", src: "assets/video/cortes/clip-noche-de-sabado.mp4", poster: "assets/poster/cortes/clip-noche-de-sabado.jpg", titulo: "Noche de sábado · Danny Road", yt: "2KBNRGW3v3w" }
      ]
    }
  ],

  /* Reels: todo el formato vertical y corto en una sola sección. */
  reels: [
    {
      "src": "assets/video/activa-inmobiliaria.mp4",
      "poster": "assets/poster/activa-inmobiliaria.jpg",
      "titulo": "Activa Inmobiliaria",
      "cliente": "Activa Inmobiliaria",
      "dur": "1:04"
    },
    {
      "src": "assets/video/lacepa/vacaciones.mp4",
      "poster": "assets/poster/lacepa/vacaciones.jpg",
      "titulo": "Vacaciones en La Cepa",
      "cliente": "La Cepa · Hotel Pinares Plaza",
      "dur": "0:20"
    },
    {
      "src": "assets/video/lacepa/primer-comensal.mp4",
      "poster": "assets/poster/lacepa/primer-comensal.jpg",
      "titulo": "Primer comensal",
      "cliente": "La Cepa · Hotel Pinares Plaza",
      "dur": "0:21"
    },
    {
      "src": "assets/video/lacepa/hay-algo-que-no-se-ve.mp4",
      "poster": "assets/poster/lacepa/hay-algo-que-no-se-ve.jpg",
      "titulo": "Hay algo que no se ve",
      "cliente": "La Cepa · Hotel Pinares Plaza",
      "dur": "0:34"
    },
    {
      "src": "assets/video/lacepa/la-sobremesa.mp4",
      "poster": "assets/poster/lacepa/la-sobremesa.jpg",
      "titulo": "La sobremesa",
      "cliente": "La Cepa · Hotel Pinares Plaza",
      "dur": "0:20"
    },
    {
      "src": "assets/video/lacepa/octubre.mp4",
      "poster": "assets/poster/lacepa/octubre.jpg",
      "titulo": "Octubre",
      "cliente": "La Cepa · Hotel Pinares Plaza",
      "dur": "0:18"
    },
    {
      "src": "assets/video/lacepa/pereira-te-espera.mp4",
      "poster": "assets/poster/lacepa/pereira-te-espera.jpg",
      "titulo": "Pereira te espera",
      "cliente": "La Cepa · Hotel Pinares Plaza",
      "dur": "0:21"
    },
    {
      "src": "assets/video/lacepa/plan-pareja.mp4",
      "poster": "assets/poster/lacepa/plan-pareja.jpg",
      "titulo": "Plan pareja",
      "cliente": "La Cepa · Hotel Pinares Plaza",
      "dur": "0:26"
    },
    {
      "src": "assets/video/san-isidro.mp4",
      "poster": "assets/poster/san-isidro.webp",
      "titulo": "San Isidro",
      "cliente": "Puerto Caldas",
      "dur": "0:45"
    },
    {
      "src": "assets/video/video-corto-web.mp4",
      "poster": "assets/poster/video-corto-web.webp",
      "titulo": "Video corto para web",
      "cliente": "Taller",
      "dur": "1:36"
    },
    {
      "src": "assets/video/corto-01.mp4",
      "poster": "assets/poster/corto-01.webp",
      "titulo": "Volver a La Cepa",
      "cliente": "La Cepa · Hotel Pinares Plaza",
      "dur": "1:28"
    },
    {
      "src": "assets/video/corto-03.mp4",
      "poster": "assets/poster/corto-03.webp",
      "titulo": "Cocina y barra",
      "cliente": "La Cepa",
      "dur": "0:25"
    },
    {
      "src": "assets/video/corto-05.mp4",
      "poster": "assets/poster/corto-05.webp",
      "titulo": "Sabores que cuentan historias",
      "cliente": "La Cepa",
      "dur": "0:38"
    },
    {
      "src": "assets/video/corto-02.mp4",
      "poster": "assets/poster/corto-02.webp",
      "titulo": "Reto ArisFitness",
      "cliente": "Aristena",
      "dur": "2:17"
    },
    {
      "src": "assets/video/corto-08.mp4",
      "poster": "assets/poster/corto-08.webp",
      "titulo": "Hábitos y entrenamiento",
      "cliente": "Aristena",
      "dur": "1:03"
    },
    {
      "src": "assets/video/corto-11.mp4",
      "poster": "assets/poster/corto-11.webp",
      "titulo": "Reacción",
      "cliente": "Aristena",
      "dur": "2:50"
    },
    {
      "src": "assets/video/corto-06.mp4",
      "poster": "assets/poster/corto-06.webp",
      "titulo": "Escribe la palabra proceso",
      "cliente": "Santiffit",
      "dur": "0:27"
    },
    {
      "src": "assets/video/corto-07.mp4",
      "poster": "assets/poster/corto-07.webp",
      "titulo": "8 semanas",
      "cliente": "Santiffit",
      "dur": "0:25"
    },
    {
      "src": "assets/video/corto-10.mp4",
      "poster": "assets/poster/corto-10.webp",
      "titulo": "Hidratación estratégica",
      "cliente": "Santiffit",
      "dur": "0:37"
    },
    {
      "src": "assets/video/corto-09.mp4",
      "poster": "assets/poster/corto-09.webp",
      "titulo": "No es casualidad",
      "cliente": "Testimonio",
      "dur": "0:32"
    },
    {
      "src": "assets/video/corto-04.mp4",
      "poster": "assets/poster/corto-04.webp",
      "titulo": "Historia de grado",
      "cliente": "Testimonio",
      "dur": "0:52"
    }
  ],

  /* ---------- GRÁFICO ---------- */
  grafico: [
    {
      "id": "carta-la-cepa",
      "vitrina": "libro3d",
      "texto": "La carta del restaurante, pensada para hojearse en la mesa: cada plato con su foto y su precio a la vista.",
      "titulo": "Carta La Cepa",
      "tipo": "Menú · restaurante",
      "ancho": "w8",
      "modo": "libro",
      "portada": "assets/grafico/carta-la-cepa/p01.jpg",
      "paginas": [
        "assets/grafico/carta-la-cepa/p01.jpg",
        "assets/grafico/carta-la-cepa/p02.jpg",
        "assets/grafico/carta-la-cepa/p03.jpg",
        "assets/grafico/carta-la-cepa/p04.jpg",
        "assets/grafico/carta-la-cepa/p05.jpg",
        "assets/grafico/carta-la-cepa/p06.jpg",
        "assets/grafico/carta-la-cepa/p07.jpg",
        "assets/grafico/carta-la-cepa/p08.jpg",
        "assets/grafico/carta-la-cepa/p09.jpg",
        "assets/grafico/carta-la-cepa/p10.jpg",
        "assets/grafico/carta-la-cepa/p11.jpg",
        "assets/grafico/carta-la-cepa/p12.jpg",
        "assets/grafico/carta-la-cepa/p13.jpg",
        "assets/grafico/carta-la-cepa/p14.jpg",
        "assets/grafico/carta-la-cepa/p15.jpg",
        "assets/grafico/carta-la-cepa/p16.jpg",
        "assets/grafico/carta-la-cepa/p17.jpg",
        "assets/grafico/carta-la-cepa/p18.jpg"
      ],
      "dobles": [],
      "ar": "16/10",
      "mockup": "menu"
    },
    {
      "id": "hablador",
      "vitrina": "hablador",
      "texto": "Una cara invita a pedir desde la habitación con un QR; la otra recuerda las reglas del huésped.",
      "titulo": "Hablador La Cepa · Hotel Pinares Plaza",
      "tipo": "Impreso de mesa",
      "ancho": "w4",
      "modo": "galeria",
      "portada": "assets/grafico/hablador/p01.jpg",
      "imagenes": [
        "assets/grafico/hablador/p01.jpg",
        "assets/grafico/hablador/p02.jpg"
      ],
      "mockup": "hablador",
      "ar": "4/5"
    },
    {
      "id": "importadora-maka",
      "vitrina": "marca",
      "colores": ["#28A8B5", "#FFBB12", "#D85B95"],
      "texto": "Logo, patrón y aplicaciones de una importadora.",
      "titulo": "Importadora Maka",
      "tipo": "Logo · identidad de marca",
      "ancho": "w12",
      "modo": "galeria",
      "mockup": "marca",
      "portada": "assets/grafico/importadora-maka/p01.jpg",
      "imagenes": [
        "assets/grafico/importadora-maka/p01.jpg",
        "assets/grafico/importadora-maka/p02.jpg",
        "assets/grafico/importadora-maka/p03.jpg",
        "assets/grafico/importadora-maka/p04.jpg",
        "assets/grafico/importadora-maka/p05.jpg",
        "assets/grafico/importadora-maka/p06.jpg",
        "assets/grafico/importadora-maka/p07.jpg",
        "assets/grafico/importadora-maka/p08.jpg"
      ],
      "ar": "21/9"
    },
    {
      "id": "arborea",
      "vitrina": "presentacion",
      "texto": "Identidad visual y manual de marca: de dónde sale el nombre, el logo y cómo se usa.",
      "titulo": "Arbórea",
      "tipo": "Identidad visual · manual de marca",
      "ancho": "w6",
      "modo": "libro",
      "portada": "assets/grafico/arborea/p01.jpg",
      "paginas": [
        "assets/grafico/arborea/p01.jpg",
        "assets/grafico/arborea/p02.jpg",
        "assets/grafico/arborea/p03.jpg",
        "assets/grafico/arborea/p04.jpg",
        "assets/grafico/arborea/p05.jpg",
        "assets/grafico/arborea/p06.jpg",
        "assets/grafico/arborea/p07.jpg",
        "assets/grafico/arborea/p08.jpg",
        "assets/grafico/arborea/p09.jpg",
        "assets/grafico/arborea/p10.jpg",
        "assets/grafico/arborea/p11.jpg",
        "assets/grafico/arborea/p12.jpg",
        "assets/grafico/arborea/p13.jpg",
        "assets/grafico/arborea/p14.jpg",
        "assets/grafico/arborea/p15.jpg",
        "assets/grafico/arborea/p16.jpg",
        "assets/grafico/arborea/p17.jpg",
        "assets/grafico/arborea/p18.jpg",
        "assets/grafico/arborea/p19.jpg",
        "assets/grafico/arborea/p20.jpg",
        "assets/grafico/arborea/p21.jpg",
        "assets/grafico/arborea/p22.jpg",
        "assets/grafico/arborea/p23.jpg",
        "assets/grafico/arborea/p24.jpg",
        "assets/grafico/arborea/p25.jpg"
      ],
      "dobles": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ],
      "ar": "16/9"
    },
    {
      "id": "bai-rural",
      "vitrina": "podcast",
      "texto": "Portadas para el podcast de Bai Rural: la del programa y una por episodio.",
      "titulo": "Bai Rural",
      "tipo": "Portadas de podcast",
      "episodios": ["En voces", "Memorias", "Luz de la colina"],
      "ancho": "w6",
      "modo": "galeria",
      "portada": "assets/grafico/bai-rural/portada.jpg",
      "imagenes": [
        "assets/grafico/bai-rural/p01.jpg",
        "assets/grafico/bai-rural/p02.jpg",
        "assets/grafico/bai-rural/p03.jpg",
        "assets/grafico/bai-rural/p04.jpg"
      ],
      "ar": "16/9"
    }
  ],

  /* ---------- EDITORIAL ---------- */
  editorial: [
    {
      "titulo": "Punta al Pie",
      "tipo": "Catálogo de moda",
      "portada": "assets/editorial/punta-al-pie/p01.jpg",
      "paginas": [
        "assets/editorial/punta-al-pie/p01.jpg",
        "assets/editorial/punta-al-pie/p02.jpg",
        "assets/editorial/punta-al-pie/p03.jpg",
        "assets/editorial/punta-al-pie/p04.jpg",
        "assets/editorial/punta-al-pie/p05.jpg",
        "assets/editorial/punta-al-pie/p06.jpg",
        "assets/editorial/punta-al-pie/p07.jpg",
        "assets/editorial/punta-al-pie/p08.jpg",
        "assets/editorial/punta-al-pie/p09.jpg"
      ],
      "dobles": [
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "ar": "920/1300"
    },
    {
      "titulo": "Voces Libres",
      "tipo": "Revista",
      "portada": "assets/editorial/voces-libres/p01.jpg",
      "paginas": [
        "assets/editorial/voces-libres/p01.jpg",
        "assets/editorial/voces-libres/p02.jpg",
        "assets/editorial/voces-libres/p03.jpg",
        "assets/editorial/voces-libres/p04.jpg",
        "assets/editorial/voces-libres/p05.jpg"
      ],
      "dobles": [
        1,
        2,
        3
      ],
      "ar": "1005/1300"
    },
    {
      "titulo": "Palestina, Chele Ojo",
      "tipo": "Álbum ilustrado",
      "portada": "assets/editorial/palestina-chele-ojo/p01.jpg",
      "paginas": [
        "assets/editorial/palestina-chele-ojo/p01.jpg",
        "assets/editorial/palestina-chele-ojo/p02.jpg",
        "assets/editorial/palestina-chele-ojo/p03.jpg",
        "assets/editorial/palestina-chele-ojo/p04.jpg",
        "assets/editorial/palestina-chele-ojo/p05.jpg",
        "assets/editorial/palestina-chele-ojo/p06.jpg",
        "assets/editorial/palestina-chele-ojo/p07.jpg",
        "assets/editorial/palestina-chele-ojo/p08.jpg",
        "assets/editorial/palestina-chele-ojo/p09.jpg",
        "assets/editorial/palestina-chele-ojo/p10.jpg",
        "assets/editorial/palestina-chele-ojo/p11.jpg"
      ],
      "dobles": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "ar": "976/1300"
    },
    {
      "titulo": "¡Qué tan bueno! Palestina",
      "tipo": "Librito",
      "portada": "assets/editorial/que-tan-bueno/p01.jpg",
      "paginas": [
        "assets/editorial/que-tan-bueno/p01.jpg",
        "assets/editorial/que-tan-bueno/p02.jpg",
        "assets/editorial/que-tan-bueno/p03.jpg",
        "assets/editorial/que-tan-bueno/p04.jpg",
        "assets/editorial/que-tan-bueno/p05.jpg",
        "assets/editorial/que-tan-bueno/p06.jpg",
        "assets/editorial/que-tan-bueno/p07.jpg",
        "assets/editorial/que-tan-bueno/p08.jpg",
        "assets/editorial/que-tan-bueno/p09.jpg",
        "assets/editorial/que-tan-bueno/p10.jpg",
        "assets/editorial/que-tan-bueno/p11.jpg",
        "assets/editorial/que-tan-bueno/p12.jpg",
        "assets/editorial/que-tan-bueno/p13.jpg",
        "assets/editorial/que-tan-bueno/p14.jpg",
        "assets/editorial/que-tan-bueno/p15.jpg",
        "assets/editorial/que-tan-bueno/p16.jpg",
        "assets/editorial/que-tan-bueno/p17.jpg",
        "assets/editorial/que-tan-bueno/p18.jpg",
        "assets/editorial/que-tan-bueno/p19.jpg",
        "assets/editorial/que-tan-bueno/p20.jpg"
      ],
      "dobles": [],
      "ar": "867/1300"
    }
    ],

  /* ---------- WEB ----------
     grupo "cero": las hice completas, en código (HTML, CSS y JavaScript).
     grupo "modificadas": sitios de otros a los que les hice home, páginas
     o micrositios internos en WordPress + Elementor.
     "img": captura del primer pantallazo (assets/web). Sin captura → tarjeta tipográfica. */
  web: [
    { id: "pregon-web", grupo: "cero", titulo: "Pregón de la plaza", tipo: "Sitio de un proyecto transmedia", url: "https://pregondelaplaza.netlify.app/", img: "assets/web/pregon-web.jpg", larga: "assets/web/largas/pregon-web.jpg", anio: "2026",
      hice: "Todo el sitio: diseño, código y contenido.", con: "Código · HTML, CSS y JavaScript",
      funciona: "Reúne en un solo lugar el archivo visual, el mapa de 14 plazas, el documental y el podcast del proyecto." },
    { id: "claqueta", grupo: "cero", titulo: "Claqueta", tipo: "App web para editores de video", url: "https://gestordetareass.netlify.app/", img: "assets/web/claqueta.jpg", larga: "assets/web/largas/claqueta.jpg", anio: "",
      hice: "Todo: la idea, el diseño y el código.", con: "Código · HTML, CSS y JavaScript",
      funciona: "Una mesa de trabajo para editores: cola de videos, entregas y calendario de rodaje, y se conecta con Google Calendar." },
    { id: "gladys", grupo: "cero", titulo: "Gladys del Campo", tipo: "Sitio homenaje", url: "https://gladydelcampo.netlify.app/", img: "assets/web/gladys.jpg", larga: "assets/web/largas/gladys.jpg", anio: "2025",
      hice: "Todo el sitio: diseño, código y contenido.", con: "Código · HTML, CSS y JavaScript",
      funciona: "Cuenta la vida de una pionera de la radio y la televisión colombiana en cuatro paradas: inicio, biografía, carrera y legado." },
    { id: "finanzas", grupo: "cero", titulo: "Mis Finanzas", tipo: "App web de presupuesto personal", url: "https://finanzas-personale.netlify.app/", img: "", larga: "assets/web/largas/finanzas.jpg", anio: "",
      hice: "Todo: la idea, el diseño y el código.", con: "Código · HTML, CSS y JavaScript",
      funciona: "Escribes un gasto como en WhatsApp («almuerzo 25000») y queda anotado. Muestra lo que te queda en el mes, lo pendiente y las metas de ahorro, con respaldo en archivo o en Google." },
    { id: "audigesco", grupo: "modificadas", titulo: "Audigesco", tipo: "Firma contable y de SST · Pereira", url: "https://audigesco.com/", img: "assets/web/audigesco.jpg", larga: "assets/web/largas/audigesco.jpg", anio: "",
      hice: "Rediseñé el home y agregué las páginas de Contabilidad, Servicios y Seguridad y Salud en el Trabajo.", con: "WordPress + Elementor",
      funciona: "Cada servicio de la firma tiene ahora su propia página, y el home lleva a ellas." },
    { id: "astilla-sostiene", grupo: "modificadas", titulo: "¿Qué sostiene a la cultura?", tipo: "Micrositio · La Astilla en el Ojo", url: "https://laaao.com/que-sostiene-a-la-cultura/", img: "assets/web/astilla-sostiene.jpg", larga: "assets/web/largas/astilla-sostiene.jpg", anio: "2026",
      hice: "Diseñé y armé esta interna completa dentro del sitio de La Astilla.", con: "WordPress + Elementor",
      funciona: "Es la memoria digital de un proyecto del Programa Nacional de Concertación Cultural 2026: encuentros, modelo, voces y descargas en una sola página." },
    { id: "astilla-ciclo", grupo: "modificadas", titulo: "Ciclo de Comunicación Cultural", tipo: "Micrositio · La Astilla en el Ojo", url: "https://laaao.com/ciclo-de-comunicacion-cultural/", img: "assets/web/astilla-ciclo.jpg", larga: "assets/web/largas/astilla-ciclo.jpg", anio: "2026",
      hice: "Diseñé y armé esta interna completa dentro del sitio de La Astilla.", con: "WordPress + Elementor",
      funciona: "Guarda las memorias de los 3 encuentros, el kit de herramientas y la venta del libro del ciclo, ganador de la Concertación Municipal de Pereira." }
  ]
};
