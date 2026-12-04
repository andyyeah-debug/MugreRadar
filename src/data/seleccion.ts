// Selección pendiente de camión para pasar entre pestañas
// (la pestaña Camiones puede pedirle al mapa que enfoque una unidad).
let pendiente: string | null = null;

export function seleccionarCamion(id: string | null) {
  pendiente = id;
}

export function consumirSeleccion(): string | null {
  const s = pendiente;
  pendiente = null;
  return s;
}
