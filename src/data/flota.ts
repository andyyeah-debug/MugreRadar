export type Punto = {
  latitude: number;
  longitude: number;
};

export type Parada = {
  desde: number; // fracción de la ruta donde inicia la parada
  hasta: number; // fracción donde reanuda
  etiqueta: string;
};

export type Camion = {
  id: string;
  unidad: string;
  tipo: string;
  color: string;
  icono: string;
  horario: string;
  diasSemana: number[]; // 0 domingo ... 6 sábado; [] = agenda mensual
  agendaEspecial?: 'primer-sabado' | 'ultimo-viernes';
  duracionMinutos: number;
  ruta: Punto[];
  paradas: Parada[];
  vias: string[];
  recibe: string;
  noRecibe: string;
  beneficios: string[];
};

// Coordenadas del punto de referencia en Pueblo Nuevo, Oaxaca
export const CENTRO_PUEBLO_NUEVO = { latitude: 17.114, longitude: -96.7582 };

export const DIAS_NOMBRE = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

// Indica si la unidad circula en la fecha dada
export function circulaEn(camion: Camion, fecha: Date): boolean {
  if (camion.agendaEspecial === 'primer-sabado') {
    return fecha.getDay() === 6 && fecha.getDate() <= 7;
  }
  if (camion.agendaEspecial === 'ultimo-viernes') {
    const ultimoDia = new Date(fecha.getFullYear(), fecha.getMonth() + 1, 0).getDate();
    return fecha.getDay() === 5 && ultimoDia - fecha.getDate() < 7;
  }
  return camion.diasSemana.includes(fecha.getDay());
}

export function textoDias(camion: Camion): string {
  if (camion.agendaEspecial === 'primer-sabado') return 'Primer sábado de cada mes';
  if (camion.agendaEspecial === 'ultimo-viernes') return 'Último viernes de cada mes';
  if (camion.diasSemana.length === 7) return 'Todos los días';
  return camion.diasSemana
    .slice()
    .sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)) // lunes primero
    .map((d) => DIAS_NOMBRE[d])
    .map((d) => d[0].toUpperCase() + d.slice(1))
    .join(', ');
}

// Circuito 1 — Orgánica: sector oriente y norte
const RUTA_ORGANICA: Punto[] = [
  { latitude: 17.1098, longitude: -96.7559 },
  { latitude: 17.1109, longitude: -96.7568 },
  { latitude: 17.1118, longitude: -96.7574 },
  { latitude: 17.1127, longitude: -96.7563 },
  { latitude: 17.1131, longitude: -96.7552 },
  { latitude: 17.1138, longitude: -96.7547 },
  { latitude: 17.1146, longitude: -96.7551 },
  { latitude: 17.1152, longitude: -96.7559 },
  { latitude: 17.1157, longitude: -96.7568 },
  { latitude: 17.115, longitude: -96.7578 },
  { latitude: 17.1143, longitude: -96.7586 },
  { latitude: 17.1136, longitude: -96.759 },
  { latitude: 17.1128, longitude: -96.7596 },
  { latitude: 17.1119, longitude: -96.7593 },
  { latitude: 17.1112, longitude: -96.7581 },
  { latitude: 17.1103, longitude: -96.7572 },
];

// Circuito 2 — Inorgánica mixta: sector poniente, recorrido diario
const RUTA_MIXTA: Punto[] = [
  { latitude: 17.1164, longitude: -96.7589 },
  { latitude: 17.1157, longitude: -96.7598 },
  { latitude: 17.1149, longitude: -96.7604 },
  { latitude: 17.114, longitude: -96.76 },
  { latitude: 17.1132, longitude: -96.7608 },
  { latitude: 17.1123, longitude: -96.7607 },
  { latitude: 17.1116, longitude: -96.7611 },
  { latitude: 17.1109, longitude: -96.7602 },
  { latitude: 17.1104, longitude: -96.7591 },
  { latitude: 17.111, longitude: -96.758 },
  { latitude: 17.1117, longitude: -96.7571 },
  { latitude: 17.1126, longitude: -96.7566 },
  { latitude: 17.1135, longitude: -96.7571 },
  { latitude: 17.1144, longitude: -96.7576 },
  { latitude: 17.1153, longitude: -96.7581 },
  { latitude: 17.116, longitude: -96.7584 },
];

// Circuito 3 — Reciclable entre semana: sector oriente
const RUTA_RECICLABLE: Punto[] = [
  { latitude: 17.113, longitude: -96.754 },
  { latitude: 17.1137, longitude: -96.7544 },
  { latitude: 17.1144, longitude: -96.7538 },
  { latitude: 17.1151, longitude: -96.7543 },
  { latitude: 17.1158, longitude: -96.7548 },
  { latitude: 17.1163, longitude: -96.7556 },
  { latitude: 17.1159, longitude: -96.7564 },
  { latitude: 17.1152, longitude: -96.7569 },
  { latitude: 17.1146, longitude: -96.7576 },
  { latitude: 17.114, longitude: -96.7572 },
  { latitude: 17.1134, longitude: -96.7565 },
  { latitude: 17.1128, longitude: -96.7558 },
  { latitude: 17.1124, longitude: -96.7549 },
];

// Circuito 4 — Reciclable de fin de semana: perímetro largo
const RUTA_SABATINA: Punto[] = [
  { latitude: 17.1106, longitude: -96.7608 },
  { latitude: 17.1114, longitude: -96.7612 },
  { latitude: 17.1122, longitude: -96.7606 },
  { latitude: 17.113, longitude: -96.7611 },
  { latitude: 17.1138, longitude: -96.7605 },
  { latitude: 17.1146, longitude: -96.7599 },
  { latitude: 17.1154, longitude: -96.7594 },
  { latitude: 17.116, longitude: -96.7588 },
  { latitude: 17.1163, longitude: -96.7579 },
  { latitude: 17.1157, longitude: -96.7572 },
  { latitude: 17.115, longitude: -96.7566 },
  { latitude: 17.1143, longitude: -96.7561 },
  { latitude: 17.1136, longitude: -96.7555 },
  { latitude: 17.1128, longitude: -96.755 },
  { latitude: 17.112, longitude: -96.7545 },
  { latitude: 17.1112, longitude: -96.7552 },
  { latitude: 17.1107, longitude: -96.756 },
  { latitude: 17.1104, longitude: -96.757 },
  { latitude: 17.1105, longitude: -96.758 },
  { latitude: 17.1105, longitude: -96.7594 },
];

// Circuito 5 — Apoyo orgánico turno tarde
const RUTA_APOYO: Punto[] = [
  { latitude: 17.1121, longitude: -96.7553 },
  { latitude: 17.1128, longitude: -96.7547 },
  { latitude: 17.1135, longitude: -96.7541 },
  { latitude: 17.1142, longitude: -96.7546 },
  { latitude: 17.1148, longitude: -96.7553 },
  { latitude: 17.1143, longitude: -96.756 },
  { latitude: 17.1136, longitude: -96.7558 },
  { latitude: 17.1129, longitude: -96.7561 },
  { latitude: 17.1124, longitude: -96.7558 },
];

// Circuito 6 — Plataforma voluminosos: ida y vuelta por la Carretera 190
const RUTA_PLATAFORMA: Punto[] = [
  { latitude: 17.1095, longitude: -96.7553 },
  { latitude: 17.1106, longitude: -96.7564 },
  { latitude: 17.1118, longitude: -96.7576 },
  { latitude: 17.113, longitude: -96.7588 },
  { latitude: 17.1142, longitude: -96.7599 },
  { latitude: 17.1154, longitude: -96.7609 },
  { latitude: 17.1166, longitude: -96.7599 },
  { latitude: 17.116, longitude: -96.7588 },
  { latitude: 17.1148, longitude: -96.7578 },
  { latitude: 17.1136, longitude: -96.7567 },
  { latitude: 17.1124, longitude: -96.7556 },
  { latitude: 17.1112, longitude: -96.7547 },
  { latitude: 17.1101, longitude: -96.7544 },
];

// Circuito 7 — Peligrosos: ruta al centro de acopio
const RUTA_PELIGROSOS: Punto[] = [
  { latitude: 17.1139, longitude: -96.7583 },
  { latitude: 17.1147, longitude: -96.7577 },
  { latitude: 17.1155, longitude: -96.757 },
  { latitude: 17.1162, longitude: -96.7562 },
  { latitude: 17.1166, longitude: -96.7552 },
  { latitude: 17.1159, longitude: -96.7546 },
  { latitude: 17.115, longitude: -96.754 },
  { latitude: 17.1141, longitude: -96.7537 },
  { latitude: 17.1133, longitude: -96.7542 },
  { latitude: 17.1127, longitude: -96.755 },
  { latitude: 17.1121, longitude: -96.7559 },
  { latitude: 17.112, longitude: -96.757 },
  { latitude: 17.1126, longitude: -96.7578 },
  { latitude: 17.1133, longitude: -96.7581 },
];

export const CAMIONES: Camion[] = [
  {
    id: 'camion-04',
    unidad: 'Camión #04',
    tipo: 'Orgánica',
    color: '#16A34A',
    icono: 'leaf',
    horario: '7:30 a. m. – 9:00 a. m.',
    diasSemana: [1, 3, 5],
    duracionMinutos: 9,
    ruta: RUTA_ORGANICA,
    paradas: [
      { desde: 0.42, hasta: 0.46, etiqueta: 'Entrega frente a la Agencia Municipal' },
      { desde: 0.72, hasta: 0.75, etiqueta: 'Recolección en la primaria' },
    ],
    vias: [
      'Carretera Cristóbal Colón (190)',
      'Calle Vicente Guerrero',
      'Calle Aquiles Serdán',
      'Calle Constitución',
      'Calle José María Pino Suárez',
      'Calle Abelardo Rodríguez',
    ],
    recibe: 'Cáscaras, restos de comida, café, cascarón de huevo, hojas y ramas.',
    noRecibe: 'Heces de mascota, aceite quemado, pañales ni colillas de cigarro.',
    beneficios: [
      '50% menos basura acumulada en tu hogar.',
      'Cero malos olores ni plagas al no mezclarse.',
      'Se convierte en abono (composta) para parques.',
      'Salva el reciclaje al no ensuciar cartón ni plástico.',
    ],
  },
  {
    id: 'camion-05',
    unidad: 'Camión #05',
    tipo: 'Inorgánica mixta',
    color: '#2563EB',
    icono: 'truck',
    horario: '6:00 a. m. – 10:00 a. m.',
    diasSemana: [0, 1, 2, 3, 4, 5, 6],
    duracionMinutos: 14,
    ruta: RUTA_MIXTA,
    paradas: [
      { desde: 0.28, hasta: 0.32, etiqueta: 'Parada de descanso del operador' },
      { desde: 0.62, hasta: 0.66, etiqueta: 'Entrega en la Agencia Municipal' },
    ],
    vias: [
      'Calle José María Pino Suárez',
      'Calle Francisco I. Madero',
      'Avenida Ferrocarril',
      'Jardines de la Primavera',
      'Carretera Cristóbal Colón (190)',
      'Calle Álvaro Obregón',
    ],
    recibe: 'Bolsas bien cerradas con residuos no aprovechables.',
    noRecibe: 'Escombros, llantas ni residuos voluminosos.',
    beneficios: [
      'Retira lo que no se aprovecha y no va a reciclarse.',
      'Reduce la basura acumulada en calles y lotes baldíos.',
      'Complementa la separación orgánica y reciclable.',
    ],
  },
  {
    id: 'camion-12',
    unidad: 'Camión #12',
    tipo: 'Reciclable',
    color: '#0284C7',
    icono: 'recycle-variant',
    horario: '8:00 a. m. – 9:30 a. m.',
    diasSemana: [2, 4],
    duracionMinutos: 8,
    ruta: RUTA_RECICLABLE,
    paradas: [{ desde: 0.5, hasta: 0.54, etiqueta: 'Acopio en la escuela primaria' }],
    vias: [
      'Calle Aquiles Serdán',
      'Calle Constitución',
      'Calle Vicente Guerrero',
      'Calle José María Pino Suárez',
    ],
    recibe: 'Plástico PET, cartón, papel limpio, latas de aluminio y vidrio.',
    noRecibe: 'Papel higiénico usado, unicel sucio ni pañales.',
    beneficios: [
      'El material limpio y seco sí se recicla.',
      'Evita que plásticos y latas tapen coladeras en lluvias.',
      'Permite el aprovechamiento directo en centros de acopio.',
    ],
  },
  {
    id: 'camion-08',
    unidad: 'Camión #08',
    tipo: 'Reciclable fin de semana',
    color: '#7C3AED',
    icono: 'package-variant-closed',
    horario: '9:00 a. m. – 10:30 a. m.',
    diasSemana: [6],
    duracionMinutos: 16,
    ruta: RUTA_SABATINA,
    paradas: [
      { desde: 0.35, hasta: 0.39, etiqueta: 'Acopio en el mercado' },
      { desde: 0.78, hasta: 0.82, etiqueta: 'Descarga en centro de acopio' },
    ],
    vias: [
      'Jardines de la Primavera',
      'Avenida Ferrocarril',
      'Carretera Cristóbal Colón (190)',
      'Calle Aquiles Serdán',
      'Calle Vicente Guerrero',
    ],
    recibe: 'Cartón, plástico, papel, latas y vidrio limpio y seco.',
    noRecibe: 'Orgánicos ni residuos sanitarios.',
    beneficios: [
      'Ideal para quienes acumulan reciclaje entre semana.',
      'El material llega limpio al centro de acopio.',
      'Menos reciclable termina en el relleno sanitario.',
    ],
  },
  {
    id: 'camion-07',
    unidad: 'Camión #07',
    tipo: 'Orgánica (turno tarde)',
    color: '#15803D',
    icono: 'leaf',
    horario: '4:00 p. m. – 5:00 p. m.',
    diasSemana: [1, 2, 3, 4, 5],
    duracionMinutos: 7,
    ruta: RUTA_APOYO,
    paradas: [{ desde: 0.55, hasta: 0.6, etiqueta: 'Entrega en la Agencia Municipal' }],
    vias: ['Calle Aquiles Serdán', 'Calle Vicente Guerrero', 'Calle Constitución'],
    recibe: 'Restos de comida y cáscaras del día.',
    noRecibe: 'Residuos sanitarios ni voluminosos.',
    beneficios: [
      'Cubre a quienes no alcanzan el turno matutino.',
      'Evita que los orgánicos pasen la noche en casa.',
    ],
  },
  {
    id: 'camion-02',
    unidad: 'Plataforma #02',
    tipo: 'Voluminosos',
    color: '#D97706',
    icono: 'sofa-outline',
    horario: '10:00 a. m. – 1:00 p. m.',
    diasSemana: [],
    agendaEspecial: 'primer-sabado',
    duracionMinutos: 20,
    ruta: RUTA_PLATAFORMA,
    paradas: [{ desde: 0.5, hasta: 0.55, etiqueta: 'Carga frente a la Agencia Municipal' }],
    vias: ['Carretera Cristóbal Colón (190)', 'Calle Vicente Guerrero', 'Calle Álvaro Obregón'],
    recibe: 'Muebles, colchones, electrodomésticos y enseres grandes.',
    noRecibe: 'Escombros de obra ni residuos peligrosos.',
    beneficios: [
      'Evita el abandono de muebles en la vía pública.',
      'Los enseres útiles se donan o se valorizan.',
    ],
  },
  {
    id: 'camion-01',
    unidad: 'Unidad Especial #01',
    tipo: 'Peligrosos',
    color: '#DC2626',
    icono: 'battery-alert',
    horario: '9:00 a. m. – 12:00 p. m.',
    diasSemana: [],
    agendaEspecial: 'ultimo-viernes',
    duracionMinutos: 12,
    ruta: RUTA_PELIGROSOS,
    paradas: [{ desde: 0.4, hasta: 0.45, etiqueta: 'Recepción en el punto de acopio' }],
    vias: [
      'Calle José María Pino Suárez',
      'Calle Constitución',
      'Carretera Cristóbal Colón (190)',
      'Punto de acopio municipal',
    ],
    recibe: 'Pilas, focos, medicamentos caducos, aceite usado y electrónicos pequeños.',
    noRecibe: 'Basura común ni orgánicos.',
    beneficios: [
      'Evita que metales pesados lleguen al suelo y al agua.',
      'Los materiales se tratan de forma segura.',
    ],
  },
];

export type Calle = {
  nombre: string;
  coords: Punto;
};

export const CALLES: Calle[] = [
  { nombre: 'Agencia Municipal de Pueblo Nuevo (Centro)', coords: CENTRO_PUEBLO_NUEVO },
  { nombre: 'Carretera Cristóbal Colón (190)', coords: { latitude: 17.1135, longitude: -96.7579 } },
  { nombre: 'Calle José María Pino Suárez', coords: { latitude: 17.1158, longitude: -96.7585 } },
  { nombre: 'Calle Abelardo Rodríguez', coords: { latitude: 17.1144, longitude: -96.7573 } },
  { nombre: 'Calle Aquiles Serdán', coords: { latitude: 17.1137, longitude: -96.7568 } },
  { nombre: 'Calle Vicente Guerrero', coords: { latitude: 17.1128, longitude: -96.7562 } },
  { nombre: 'Calle Constitución', coords: { latitude: 17.1152, longitude: -96.7554 } },
  { nombre: 'Calle Francisco I. Madero', coords: { latitude: 17.1135, longitude: -96.7597 } },
  { nombre: 'Calle Álvaro Obregón', coords: { latitude: 17.1138, longitude: -96.7589 } },
  { nombre: 'Avenida Ferrocarril', coords: { latitude: 17.1122, longitude: -96.7604 } },
  { nombre: 'Jardines de la Primavera', coords: { latitude: 17.1116, longitude: -96.761 } },
];
