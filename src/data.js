export const steps = [
  ["Diagnóstico", "Media hora para entender tu proceso y qué conviene automatizar."],
  ["Propuesta", "Alcance, precio y fecha por escrito. Tú decides."],
  ["Construcción", "Entregas cada una o dos semanas, con avance visible."],
  ["Acompañamiento", "Soporte después de la entrega, según el contrato."],
].map(([title, text], i) => ({ n: i + 1, title, text }));

export const faqs = [
  ["¿Qué necesito de mi lado?", "Acceso a las herramientas que ya usas y una persona de tu equipo que conozca el proceso."],
  ["¿Tengo que cambiar los sistemas que ya uso?", "No. Nos conectamos a lo que ya tienes."],
  ["¿El código es mío?", "Sí. El repositorio (la carpeta donde vive el código) queda a tu nombre desde el primer día."],
  ["¿Cuánto cuesta?", "Depende del proceso. El diagnóstico es gratis y la propuesta llega por escrito antes de que decidas."],
].map(([q, a]) => ({ q, a }));

export const services = [
  { icon: "agent", title: "Agentes de IA", text: "Un asistente que atiende, responde preguntas repetidas y hace seguimiento, conectado a tus datos.", note: "Un agente de IA es un programa que entiende lo que le escriben y actúa sobre tu información." },
  { icon: "refresh", title: "Automatización de procesos", text: "Tareas repetitivas (reportes, recordatorios, consolidación de información) que se ejecutan solas, dentro de tus sistemas actuales.", note: "Automatizar es dejar que el sistema haga el trabajo manual por ti." },
  { icon: "code", title: "Desarrollo de software a medida", text: "Sistemas web, plataformas y paneles de administración, construidos para tu operación.", note: "Un panel de administración es la pantalla desde la que gestionas tu sistema o tu tienda." },
];

export const capabilities = [
  { icon: "chart", title: "Análisis de datos", text: "Convertimos hojas de cálculo y registros dispersos en información confiable para decidir." },
  { icon: "integrations", title: "Integraciones", text: "Conectamos tus herramientas actuales para que compartan información sin que tú la copies a mano." },
  { icon: "panel", title: "Paneles de administración", text: "Un solo lugar para ver y gestionar tu operación." },
  { icon: "check", title: "Validación y trazabilidad", text: "Revisamos los datos al ingresar y guardamos quién hizo qué y cuándo." },
];

/*
 * Casos reales. Cada imagen puede ser:
 *   { art: "vista", caption: "..." }   -> usa la ilustración generada (CaseArt)
 *   { src: "/casos/cartera-1.png", caption: "..." } -> tu captura real (ponla en /public/casos/)
 * Para reemplazar una ilustración por una captura real, cambia `art` por `src`.
 */
export const cases = [
  {
    id: "caso-cartera", kind: "table", tag: "Análisis de datos",
    title: "Sistema de seguimiento de cartera morosa",
    text: "Registro de deudores con validación de datos, etapas de cobranza, pagos y trazabilidad para las áreas legal y de cobranzas.",
    note: "Trazabilidad: poder ver quién hizo qué y cuándo.",
    long: "Un sistema web donde legal y cobranzas trabajan sobre la misma información: cada deudor avanza por etapas, cada pago queda registrado y cada cambio guarda quién lo hizo y cuándo.",
    highlights: ["Validación de datos al ingresar", "Etapas de cobranza", "Historial completo de cambios"],
    images: [
      { art: "list", caption: "Listado de deudores con su etapa de cobranza" },
      { art: "stats", caption: "Indicadores de cartera y pagos recibidos" },
      { art: "trace", caption: "Trazabilidad: quién hizo qué y cuándo" },
      //{ src: "/casos/cartera-1.png", caption: "Listado de deudores con su etapa de cobranza" },
      //{ src: "/casos/cartera-2.png", caption: "Indicadores de cartera y pagos recibidos" },
    ],
  },
  {
    id: "caso-convocatorias", kind: "sheet", tag: "Automatización", featured: true,
    title: "Consolidación de convocatorias en Google Sheets",
    text: "Extrae y consolida información de forma automática.",
    result: "Buscar una licitación pasó de 30 minutos a 10 segundos.",
    long: "Las convocatorias llegaban dispersas en distintos portales. Ahora se extraen y consolidan solas en una hoja de Google Sheets, lista para buscar y filtrar.",
    highlights: ["Extracción automática", "Todo en una sola hoja", "30 min → 10 s por búsqueda"],
    images: [
      //{ art: "sheet", caption: "Convocatorias consolidadas en una sola hoja" },
      //{ art: "search", caption: "Búsqueda de una licitación en segundos" },
      { src: "/proyectos/seace_1.jpg", caption: "Búsqueda de una licitación en segundos" },
      { src: "/proyectos/seace_2.jpg", caption: "Búsqueda de una licitación en segundos realizada" },
      //{ art: "flow", caption: "De varias fuentes a un solo lugar, sin copiar a mano" },
    ],
  },
  {
    id: "caso-ecommerce", kind: "store", tag: "Desarrollo web",
    title: "E-commerce para Grupo Lumtec y tienda de joyas",
    text: "Tiendas en línea con panel de administración y presencia digital.",
    note: "E-commerce: venta de productos por internet.",
    long: "Tiendas en línea completas para dos empresas: catálogo, carrito y un panel de administración para gestionar productos y pedidos sin depender de nadie.",
    highlights: ["Catálogo y carrito", "Panel de administración", "Presencia digital propia"],
    images: [
      //{ art: "home", caption: "Portada de la tienda y catálogo" },
      { src: "/proyectos/ecom_1.jpg", caption: "Ecommerce de Grupo Lumtec" },
      { src: "/proyectos/ecom_2.jpg", caption: "Ecommerce de Grupo Lumtec" },
      { src: "/proyectos/ecom_3.jpg", caption: "Ecommerce de Tempus VIR" },
      { src: "/proyectos/ecom_4.jpg", caption: "Ecommerce de Tempus VIR" },
      //{ src: "/casos/lumtec_1.jpg", caption: "Listado de deudores con su etapa de cobranza" },
      //{ src: "/casos/lumtec_5.jpg", caption: "Listado de deudores con su etapa de cobranza" },
      //{ art: "product", caption: "Ficha de producto" },
      //{ art: "admin", caption: "Panel de administración de pedidos" },
    ],
  },
];

/* ───────── Proyectos (ruta /proyectos) ─────────
 * Las 3 landing pages y los 2 proyectos de automatización marcados "ejemplo" son
 * PLANTILLAS: cambia título, textos e imágenes por tus proyectos reales.
 */
export const projectCategories = [
  { id: "landing", label: "Landing pages", short: "Landing", art: "landingA" },
  { id: "webapp", label: "Aplicaciones web", short: "Apps web", art: "stats" },
  { id: "automatizacion", label: "Automatización", short: "Automatización", art: "flow" },
];

const landing = (id, title, text, long, highlights, images) => ({
  id, category: "landing", tag: "Landing page", title, text, long, highlights, images,
});

export const projects = [
  /*
  landing("landing-1", "Landing para servicios profesionales (ejemplo)", "Una página que presenta el servicio y lleva al visitante a contactarte.",
    "Página de una sola vista pensada para convertir: propuesta clara, prueba social y un botón de contacto siempre al alcance.",
    ["Diseño enfocado en conversión", "Carga rápida y adaptada a móvil", "Botón directo a WhatsApp"],
    [{ art: "landingA", caption: "Portada con propuesta de valor y llamado a la acción" }, { art: "landingB", caption: "Beneficios y planes" }, { art: "landingC", caption: "Formulario de contacto" }]),
  landing("landing-2", "Landing para lanzamiento de producto (ejemplo)", "Presenta un producto nuevo, sus beneficios y los planes disponibles.",
    "Una página para lanzar un producto o servicio: qué hace, por qué elegirlo y cuánto cuesta, en una sola pantalla fluida.",
    ["Secciones de beneficios y precios", "Animaciones suaves", "Lista para campañas de anuncios"],
    [{ art: "landingB", caption: "Beneficios y planes" }, { art: "landingA", caption: "Portada del lanzamiento" }, { art: "landingC", caption: "Cuenta regresiva y registro" }]),
  landing("landing-3", "Landing para evento o curso (ejemplo)", "Registro de asistentes con cuenta regresiva y formulario.",
    "Una página para llenar un evento o un curso: fecha visible, cuenta regresiva y un formulario corto de inscripción.",
    ["Cuenta regresiva", "Formulario de inscripción", "Pensada para compartir en redes"],
    [{ art: "landingC", caption: "Cuenta regresiva y registro" }, { art: "landingA", caption: "Portada del evento" }, { art: "landingB", caption: "Programa y precios" }]),
  */
  {
    id: "landing-infraestructura", category: "landing", tag: "Sitio web corporativo",
    title: "Landing para empresa de infraestructura tecnológica",
    text: "Una web que presenta servicios técnicos complejos con claridad, muestra proyectos y clientes reales, y lleva al visitante a pedir una cotización.",
    long: "Una web hecha para que constructoras e instituciones entiendan qué hace la empresa, vean que ya trabajó en proyectos como los suyos y pidan una propuesta sin vueltas: servicios claros, proyectos y clientes que dan confianza, y contacto directo por formulario o WhatsApp.",
    highlights: [
      "Servicios técnicos explicados en lenguaje claro",
      "Proyectos, clientes y partners como prueba de confianza",
      "Cotización por formulario o WhatsApp en un clic",
    ],
    images: [1, 2, 3, 4, 5].map((n) => ({ src: `/proyectos/lumtec_${n}.jpg`, caption: "Sitio web corporativo para empresa de infraestructura tecnológica" })),
  },
  {
    id: "landing-seguridad", category: "landing", tag: "Landing page",
    title: "Landing page para empresa de seguridad tecnológica",
    text: "Una web que explica servicios técnicos en lenguaje claro, muestra proyectos reales y lleva al visitante a pedir asesoría.",
    long: "Una web que presenta cada servicio con el problema que resuelve. El visitante entiende qué contratar, ve proyectos reales y llega al botón de contacto sin perderse.",
    highlights: [
      "Servicios explicados por el problema que resuelven",
      "Antes y después con proyectos reales",
      "Contacto directo para pedir asesoría gratuita",
    ],
    images: [1, 2, 3, 4].map((n) => ({ src: `/proyectos/dec_tech_${n}.jpg`, caption: "Landing page para empresa de seguridad tecnológica" })),
  },
  {
    id: "landing-drops", category: "landing", tag: "Landing + tienda web",
    title: "Landing de ventas para marca de ropa por drops",
    text: "Una web que convierte la escasez en ventas: stock a la vista, prendas numeradas y una lista de correos para el próximo lanzamiento.",
    long: "Tu marca vende tiradas cortas, y tu web tiene que transmitirlo. Esta landing muestra cuántas prendas quedan, marca lo agotado como agotado y lleva al cliente de la portada al carrito sin distracciones. Lo que no compra hoy te deja su correo para el próximo drop.",
    highlights: [
      "Contador de stock y barra de escasez en cada prenda",
      "Catálogo por categoría, con ficha de producto y talles",
      "Registro de correos para avisar del próximo drop",
    ],
    images: [1, 2, 3, 4].map((n) => ({ src: `/proyectos/crudo_${n}.jpg`, caption: "Landing de ventas para marca de ropa por drops" })),
  },
  {
    id: "landing-estudio-contable", category: "landing", tag: "Sitio web + automatización",
    title: "Web institucional que genera confianza y responde consultas",
    text: "Landing para un estudio contable: transmite seriedad desde el primer vistazo y deja listas las respuestas a cada consulta.",
    long: "Un estudio contable vive de recomendaciones, pero quien las recibe busca el nombre en internet y desconfía si no encuentra nada serio. Esta web resuelve eso: muestra años de trayectoria, matrículas y equipo desde el primer vistazo, y explica los servicios en el lenguaje de quien nunca hizo un trámite. Cuando alguien escribe, el formulario avisa por mail y la respuesta ya espera como borrador, con el tono del estudio. El dueño solo la revisa y la envía.",
    highlights: [
      "Confianza visible: matrículas, años de experiencia y equipo real",
      "Servicios explicados por etapa del cliente, sin jerga",
      "Borrador de respuesta listo para cada consulta, y nada se envía sin tu revisión",
    ],
    images: [1, 2, 3, 4].map((n) => ({ src: `/proyectos/ferreyra_${n}.jpg`, caption: "Web institucional para estudio contable" })),
  },
  {
    id: "webapp-busqueda-mapa", category: "webapp", tag: "Aplicación web · En desarrollo",
    title: "Plataforma de búsqueda con mapa e IA",
    text: "Una app web móvil que reunirá precios, ubicación y opiniones en un solo mapa, con un buscador conversacional y moderación de contenido.",
    long: "Una plataforma que convertirá información dispersa en una sola búsqueda. El usuario verá en un mapa lo que tiene cerca, filtrará por presupuesto y servicios, o simplemente escribirá lo que quiere (\"algo barato cerca de Plaza Norte con jacuzzi\") y la IA aplicará los filtros por él. Cada negocio nuevo pasará por una revisión antes de publicarse. Es un proyecto propio que seguiremos construyendo.",
    highlights: [
      "Permitirá buscar en lenguaje natural con un asistente de IA",
      "Mostrará un mapa interactivo con filtros de precio, calidad y servicios",
      "Revisará cada registro nuevo antes de publicarlo",
    ],
    images: [1, 2, 3].map((n) => ({ src: `/proyectos/telo_${n}.jpg`, caption: "Plataforma de búsqueda con mapa e IA (en desarrollo)" })),
  },
  {
    id: "auto-videos-vision", category: "automatizacion", tag: "Automatización con IA",
    title: "Sistema de ordenamiento de videos con visión por computadora",
    modalTitle: "Del material suelto al video listo para publicar",
    text: "Tus grabaciones cortadas en partes se unen solas, en el orden correcto. La IA compara escenas, propone cada pareja y tú confirmas. Lo que antes te tomaba horas de edición manual queda listo para publicar en minutos.",
    long: "Si grabas entrenamientos, eventos o contenido por partes, ordenarlo a mano consume horas: abrir archivo por archivo, comparar escenas y adivinar qué sigue a qué. Este sistema analiza los fotogramas con un modelo de visión, propone las uniones más probables y genera el video completo. La decisión final siempre es tuya.",
    highlights: [
      "Análisis de escenas con visión por computadora (DINOv2)",
      "Propuestas automáticas de uniones con revisión humana",
      "Reglas del negocio que descartan parejas imposibles, como la duración máxima de cada clip",
      "Unión automática y exportación del video final",
    ],
    images: [1, 2, 3].map((n) => ({ src: `/proyectos/boxeo_yt_${n}.jpg`, caption: "Sistema de ordenamiento de videos con visión por computadora" })),
  },

  { ...cases[0], category: "webapp", tag: "Aplicación web" },
  { ...cases[2], category: "webapp", tag: "Aplicación web" },
  {
    id: "webapp-copytrading", category: "webapp", tag: "Plataforma web",
    title: "Plataforma de copytrading de criptomonedas",
    modalTitle: "Bitcruxcrypto: sistema de copytrading",
    text: "Los inversionistas copian a traders verificados y sus ganancias se reparten solas, en proporción a lo que puso cada uno. Incluye billeteras, depósitos con aprobación, red de referidos y panel de administración.",
    long: "Una plataforma donde el líder opera y sus seguidores ganan con él. Cada operación se replica y cada ganancia se reparte según el capital de cada copytrader. Nadie calcula nada a mano, y cada movimiento queda registrado.",
    highlights: [
      "Copia a traders verificados y reparto automático de ganancias",
      "Billeteras separadas y depósitos y retiros con aprobación",
      "Red de referidos con recompensas multinivel",
      "Seguridad con 2FA, verificación de identidad y bloqueo de cuentas",
      "Panel de administración para gestionar usuarios y operaciones",
    ],
    images: [1, 2, 3, 4, 5, 6].map((n) => ({ src: `/proyectos/bitcrux_${n}.jpg`, caption: "Bitcruxcrypto: plataforma de copytrading" })),
  },

  { ...cases[1], category: "automatizacion", tag: "Automatización" },
  /*
  {
    id: "auto-agente", category: "automatizacion", tag: "Agente de IA",
    title: "Asistente de IA para atención al cliente (ejemplo)",
    text: "Responde preguntas frecuentes y deriva a una persona cuando hace falta.",
    long: "Un asistente conectado a la información de tu negocio que atiende consultas repetidas a cualquier hora y avisa a tu equipo solo cuando se necesita una persona.",
    highlights: ["Responde a cualquier hora", "Usa tus datos reales", "Deriva a una persona"],
    images: [{ art: "bot", caption: "Conversación con el asistente" }, { art: "report", caption: "Resumen diario para el equipo" }, { art: "flow", caption: "Conexión con tus herramientas" }],
  },
  {
    id: "auto-reportes", category: "automatizacion", tag: "Automatización",
    title: "Reportes automáticos por correo (ejemplo)",
    text: "Cada mañana, el informe llega solo a quien lo necesita.",
    long: "Se juntan los datos de varias fuentes, se calculan los indicadores y el reporte llega por correo todos los días, sin que nadie lo arme a mano.",
    highlights: ["Se ejecuta solo", "Datos siempre al día", "Llega a quien corresponde"],
    images: [
      //{ art: "report", caption: "Reporte diario por correo" },
      { src: "/proyectos/boxeo_yt_1.jpg", caption: "Listado de deudores con su etapa de cobranza" },
      { src: "/proyectos/boxeo_yt_2.jpg", caption: "Listado de deudores con su etapa de cobranza" },
      { src: "/proyectos/boxeo_yt_3.jpg", caption: "Listado de deudores con su etapa de cobranza" }
      //{ art: "sheet", caption: "Datos consolidados" },
      //{ art: "flow", caption: "De varias fuentes a un solo informe" }
    ],
  },*/
];
