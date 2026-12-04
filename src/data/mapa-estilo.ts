import type { Punto } from '../data/flota';

// Estilo claro para Google Maps, alineado a la paleta de la app
export const MAPA_CLARO = [
  { elementType: 'geometry', stylers: [{ color: '#F0F3F1' }] },
  { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#5F7A6C' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#F7FAF8' }] },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{ color: '#E8F0EA' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#DDF0E2' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#FFFFFF' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#E4EAE6' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#6E8579' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#FDF3D7' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#F0E3B8' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#EBF0EC' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#CFE4E8' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#7FA0AA' }],
  },
];

// Posición interpolada a lo largo de la ruta; t en [0, 1) recorre el circuito
export function interpolar(ruta: Punto[], t: number): Punto {
  const x = ((t % 1) + 1) % 1;
  const tramos = ruta.length - 1;
  const pos = x * tramos;
  const i = Math.min(Math.floor(pos), tramos - 1);
  const f = pos - i;
  const a = ruta[i];
  const b = ruta[i + 1];
  return {
    latitude: a.latitude + (b.latitude - a.latitude) * f,
    longitude: a.longitude + (b.longitude - a.longitude) * f,
  };
}

// Rumbo (0-360°) del desplazamiento de a hacia b
export function rumbo(a: Punto, b: Punto): number {
  const dLon = ((b.longitude - a.longitude) * Math.PI) / 180;
  const lat1 = (a.latitude * Math.PI) / 180;
  const lat2 = (b.latitude * Math.PI) / 180;
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}
