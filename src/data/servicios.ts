export type Horario = {
  categoria: string;
  dias: string;
  diasSemana: number[]; // 0 domingo ... 6 sábado; [] = agenda mensual
  horario: string;
  unidad: string;
  color: string;
  icono: string;
};

export type CategoriaGuia = {
  id: string;
  nombre: string;
  icono: string;
  color: string;
  tinte: string;
  resumen: string;
  porQue: string;
  items: string[];
  tip: string;
};

// Horarios y rutas oficiales de la Agencia Municipal de Pueblo Nuevo
export const HORARIOS: Horario[] = [
  {
    categoria: 'Orgánica',
    dias: 'Lunes, Miércoles y Viernes',
    diasSemana: [1, 3, 5],
    horario: '7:30 a. m. – 9:00 a. m.',
    unidad: 'Camión #04',
    color: '#16A34A',
    icono: 'leaf',
  },
  {
    categoria: 'Inorgánica mixta',
    dias: 'Todos los días',
    diasSemana: [0, 1, 2, 3, 4, 5, 6],
    horario: '6:00 a. m. – 10:00 a. m.',
    unidad: 'Camión #05',
    color: '#2563EB',
    icono: 'truck',
  },
  {
    categoria: 'Inorgánica Reciclable',
    dias: 'Martes y Jueves',
    diasSemana: [2, 4],
    horario: '8:00 a. m. – 9:30 a. m.',
    unidad: 'Camión #12',
    color: '#0284C7',
    icono: 'recycle-variant',
  },
  {
    categoria: 'Inorgánica Reciclable (Fin de semana)',
    dias: 'Sábados',
    diasSemana: [6],
    horario: '9:00 a. m. – 10:30 a. m.',
    unidad: 'Camión #08',
    color: '#7C3AED',
    icono: 'package-variant-closed',
  },
  {
    categoria: 'Voluminosos / Manejo especial',
    dias: 'Primer sábado de cada mes',
    diasSemana: [],
    horario: '10:00 a. m. – 1:00 p. m.',
    unidad: 'Camión Plataforma #02',
    color: '#D97706',
    icono: 'sofa-outline',
  },
  {
    categoria: 'Residuos peligrosos',
    dias: 'Último viernes de cada mes',
    diasSemana: [],
    horario: '9:00 a. m. – 12:00 p. m.',
    unidad: 'Unidad Especial #01 (o punto de acopio)',
    color: '#DC2626',
    icono: 'battery-alert',
  },
];

const DIAS_NOMBRE = [
  'domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado',
];

// Próxima recolección semanal a partir de hoy (las agendas mensuales
// no participan del cálculo porque dependen del calendario del mes).
export function proximaRecoleccion(): {
  cuando: string;
  horario: Horario;
} | null {
  const hoy = new Date();
  for (let i = 0; i < 7; i++) {
    const dia = (hoy.getDay() + i) % 7;
    const candidato = HORARIOS.find((h) => h.diasSemana.includes(dia));
    if (candidato) {
      const cuando =
        i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : `El ${DIAS_NOMBRE[dia]}`;
      return { cuando, horario: candidato };
    }
  }
  return null;
}

export const GUIA: CategoriaGuia[] = [
  {
    id: 'organica',
    nombre: 'Orgánica',
    icono: 'fruit-watermelon',
    color: '#16A34A',
    tinte: '#EAF7EF',
    resumen: 'Restos de comida y de jardín que se convierten en composta.',
    porQue: 'Separar la orgánica evita que contamine lo reciclable y permite producir composta para huertos y áreas verdes del pueblo.',
    items: [
      'Cáscaras de fruta y verdura',
      'Restos de comida y tortilla',
      'Borra de café y bolsas de té',
      'Cascarones de huevo',
      'Hojas secas y pasto',
    ],
    tip: 'Tápala para que no atraiga moscas: es la bolsa que se recolecta más seguido.',
  },
  {
    id: 'reciclable',
    nombre: 'Reciclable',
    icono: 'recycle-variant',
    color: '#2563EB',
    tinte: '#EAF1FD',
    resumen: 'Materiales con segunda vida: plástico, cartón, metal y vidrio.',
    porQue: 'Un kilo de reciclable evita extraer materia prima nueva: menos árboles talados, menos petróleo y menos basura en el tiradero.',
    items: [
      'Botellas y envases PET (enjuagados)',
      'Cartón y cajas de papel',
      'Papel y cuadernos usados',
      'Latas de aluminio y hojalata',
      'Vidrio (frascos y botellas)',
    ],
    tip: 'Enjuaga los envases antes de guardarlos: evita mal olor y mejora el reciclado.',
  },
  {
    id: 'no_reciclable',
    nombre: 'No reciclable',
    icono: 'trash-can-outline',
    color: '#4B5563',
    tinte: '#F0F1F3',
    resumen: 'Lo que no se puede reaprovechar y va al relleno sanitario.',
    porQue: 'Al separar bien, esta bolsa queda lo más limpia y compacta posible: menos volumen al tiradero y menos lixiviado.',
    items: [
      'Pañales y toallas sanitarias',
      'Papel higiénico usado',
      'Envolturas de frituras y dulces',
      'Unicel y plásticos de cambio',
      'Colillas de cigarro',
    ],
    tip: 'Esta es la bolsa de último: entrégala solo los días de recolección mixta.',
  },
  {
    id: 'voluminosos',
    nombre: 'Voluminosos',
    icono: 'television-classic',
    color: '#D97706',
    tinte: '#FCF3E3',
    resumen: 'Objetos grandes que no caben en la bolsa: se recogen por petición.',
    porQue: 'Los voluminosos mal depositados bloquean calles y esquinas. Con cita o día especial, la plataforma los recoge sin obstruir.',
    items: [
      'Muebles y puertas',
      'Colchones y sillones',
      'Electrodomésticos grandes',
      'Láminas y restos de construcción',
      'Enseres del hogar',
    ],
    tip: 'Saca los voluminosos solo el primer sábado del mes o llama a la agencia para agendar.',
  },
  {
    id: 'peligrosos',
    nombre: 'Peligrosos',
    icono: 'alert-rhombus',
    color: '#DC2626',
    tinte: '#FDECEC',
    resumen: 'Residuos que contaminan o lesionan: nunca van con la basura común.',
    porQue: 'Una pila en el tiradero contamina miles de litros de agua. Los peligrosos se entregan en la Unidad Especial para su manejo seguro.',
    items: [
      'Pilas y baterías',
      'Focos y lámparas ahorradoras',
      'Medicamentos vencidos',
      'Aceite de cocina usado',
      'Electrónicos y pinturas',
    ],
    tip: 'Guarda pilas y medicamentos en un recipiente aparte hasta el último viernes del mes.',
  },
];
