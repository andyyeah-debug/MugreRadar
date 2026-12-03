// Coordenadas exactas del punto de referencia en Pueblo Nuevo
const CENTRO_PUEBLO_NUEVO = [17.1140, -96.7582];

// Circuito 1 (Orgánica - Camión #04): Recorre sector oriente y norte de Pueblo Nuevo
// Entra por Carretera 190 -> sube por Vicente Guerrero -> gira en Constitución -> baja por Pino Suárez -> pasa frente a la Agencia
const RUTA_ORGANICA = [
  [17.1105, -96.7564], // Sur sobre Carretera Cristóbal Colón (190)
  [17.1120, -96.7571], // Cruce Vicente Guerrero
  [17.1132, -96.7544], // Calle Vicente Guerrero hacia el oriente
  [17.1156, -96.7556], // Sube por Calle Constitución
  [17.1167, -96.7562], // Esquina con Calle José María Pino Suárez
  [17.1153, -96.7591], // Baja por Calle José María Pino Suárez
  [17.1140, -96.7582], // Pasa frente a la Agencia Municipal (Abelardo Rodríguez)
  [17.1128, -96.7608]  // Continúa hacia Avenida Ferrocarril
];

// Circuito 2 (Inorgánica - Camión #05): Recorre sector poniente y sur de Pueblo Nuevo
// Entra por José María Pino Suárez -> baja por Francisco I. Madero -> gira en Vicente Guerrero -> sube por Carretera 190
const RUTA_INORGANICA = [
  [17.1162, -96.7573], // Calle José María Pino Suárez
  [17.1148, -96.7603], // Esquina Calle Francisco I. Madero
  [17.1123, -96.7591], // Baja por Francisco I. Madero
  [17.1114, -96.7586], // Gira hacia el oriente
  [17.1122, -96.7572], // Incorporación a Carretera Cristóbal Colón (190)
  [17.1140, -96.7582], // Pasa por la Agencia Municipal
  [17.1165, -96.7595]  // Sigue rumbo norte por Carretera 190
];

// Unidades activas (Pantallas 3, 6 y 7 del PDF)
const CAMIONES = [
  {
    id: "camion-04",
    tipo: "Orgánica",
    unidad: "Camión #04",
    zona: "Pueblo Nuevo",
    minutos: 8,
    color: "#16a34a", // Verde
    badgeBg: "bg-green-100 text-green-800",
    ruta: RUTA_ORGANICA,
    siAcepta: "Cáscaras, restos de comida, café, cascarón de huevo, hojas y ramas.",
    noAcepta: "Heces de mascota, aceite quemado, pañales ni colillas de cigarro.",
    beneficios: [
      "50% menos basura acumulada en tu hogar.",
      "Cero malos olores ni plagas al no mezclarse.",
      "Se convierte en abono (composta) para parques.",
      "Salva el reciclaje al no ensuciar cartón ni plástico."
    ]
  },
  {
    id: "camion-05",
    tipo: "Inorgánica",
    unidad: "Camión #05",
    zona: "Pueblo Nuevo",
    minutos: 12,
    color: "#2563eb", // Azul
    badgeBg: "bg-blue-100 text-blue-800",
    ruta: RUTA_INORGANICA,
    siAcepta: "Plástico PET, cartón, papel limpio, latas de aluminio y envases vacíos.",
    noAcepta: "Restos de comida, papel higiénico usado, unicel sucio ni pilas.",
    beneficios: [
      "Facilita el trabajo de separación y valorización.",
      "Evita que plásticos y latas tapen coladeras en lluvias.",
      "Reduce la extracción de materias primas nuevas.",
      "Permite el aprovechamiento directo en centros de acopio."
    ]
  }
];

// Horarios y rutas oficiales (Pantalla 4 del PDF)
const HORARIOS_RUTAS = [
  {
    categoria: "Orgánica",
    dias: "Lunes, Miércoles y Viernes",
    horario: "7:30 a. m. – 9:00 a. m.",
    unidad: "Camión #04",
    colorBorde: "border-green-500",
    icono: "🌱"
  },
  {
    categoria: "Inorgánica Reciclable",
    dias: "Martes y Jueves",
    horario: "8:00 a. m. – 9:30 a. m.",
    unidad: "Camión #12",
    colorBorde: "border-blue-500",
    icono: "♻️"
  },
  {
    categoria: "Inorgánica Reciclable (Fin de semana)",
    dias: "Sábados",
    horario: "9:00 a. m. – 10:30 a. m.",
    unidad: "Camión #08",
    colorBorde: "border-sky-500",
    icono: "📦"
  },
  {
    categoria: "Voluminosos / Manejo especial",
    dias: "Primer sábado de cada mes",
    horario: "10:00 a. m. – 1:00 p. m.",
    unidad: "Camión Plataforma #02",
    colorBorde: "border-amber-500",
    icono: "🛋️"
  },
  {
    categoria: "Residuos peligrosos",
    dias: "Último viernes de cada mes",
    horario: "9:00 a. m. – 12:00 p. m.",
    unidad: "Unidad Especial #01 (o punto de acopio)",
    colorBorde: "border-red-500",
    icono: "🔋"
  }
];

// Guía de separación (Pantalla 5 del PDF)
const GUIA_SEPARACION = [
  {
    titulo: "Orgánica",
    ejemplos: "Restos de comida, cáscaras, restos de jardinería.",
    tip: "Ideal para composta.",
    colorCard: "bg-green-50 border-green-400 text-green-900",
    icono: "🍎"
  },
  {
    titulo: "Reciclable",
    ejemplos: "Plástico, cartón, papel limpio, latas de metal.",
    tip: "Entregar limpio, seco y aplastado.",
    colorCard: "bg-blue-50 border-blue-400 text-blue-900",
    icono: "🧴"
  },
  {
    titulo: "No Reciclable",
    ejemplos: "Pañales, papel higiénico, envolturas sucias, toallas sanitarias.",
    tip: "Cerrar la bolsa muy bien.",
    colorCard: "bg-gray-100 border-gray-400 text-gray-900",
    icono: "🗑️"
  },
  {
    titulo: "Voluminosos",
    ejemplos: "Muebles, colchones, electrodomésticos viejos.",
    tip: "Recolección bajo agenda mensual.",
    colorCard: "bg-amber-50 border-amber-400 text-amber-900",
    icono: "📺"
  },
  {
    titulo: "Peligrosos",
    ejemplos: "Pilas, focos ahorradores, medicamentos caducos, aceite.",
    tip: "Entregar únicamente en centros autorizados.",
    colorCard: "bg-red-50 border-red-400 text-red-900",
    icono: "⚠️"
  }
];

// Catálogo de calles y zonas de Pueblo Nuevo para el buscador
const CALLES_PUEBLO_NUEVO = [
  { nombre: "Agencia Municipal de Pueblo Nuevo (Centro)", coords: [17.1140, -96.7582] },
  { nombre: "Carretera Cristóbal Colón (190)", coords: [17.1135, -96.7579] },
  { nombre: "Calle José María Pino Suárez", coords: [17.1158, -96.7585] },
  { nombre: "Calle Abelardo Rodríguez", coords: [17.1144, -96.7573] },
  { nombre: "Calle Aquiles Serdán", coords: [17.1137, -96.7568] },
  { nombre: "Calle Vicente Guerrero", coords: [17.1128, -96.7562] },
  { nombre: "Calle Constitución", coords: [17.1152, -96.7554] },
  { nombre: "Calle Francisco I. Madero", coords: [17.1135, -96.7597] },
  { nombre: "Calle Álvaro Obregón", coords: [17.1138, -96.7589] },
  { nombre: "Avenida Ferrocarril", coords: [17.1122, -96.7604] },
  { nombre: "Jardines de la Primavera", coords: [17.1116, -96.7610] }
];