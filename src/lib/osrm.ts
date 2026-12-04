import type { Punto } from '../data/flota';

// Ajusta los puntos base a las calles reales con el enrutador público OSRM
// (el mismo que usaba el prototipo web). Si falla, se usa el trazado base.
export async function ajustarRutaACalles(puntos: Punto[]): Promise<Punto[]> {
  try {
    const coords = puntos.map((p) => `${p.longitude},${p.latitude}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`;
    const resp = await fetch(url);
    const data = await resp.json();
    if (data?.routes?.length > 0) {
      const geometry = data.routes[0].geometry.coordinates;
      if (Array.isArray(geometry) && geometry.length > 1) {
        return geometry.map((c: [number, number]) => ({
          latitude: c[1],
          longitude: c[0],
        }));
      }
    }
  } catch {
    // Sin conexión o servicio no disponible: se usa el trazado base
  }
  return puntos;
}
