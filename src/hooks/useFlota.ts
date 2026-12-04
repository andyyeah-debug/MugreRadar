import { useEffect, useRef, useState } from 'react';
import { CAMIONES, circulaEn, type Camion, type Punto } from '../data/flota';
import { interpolar, rumbo } from '../data/mapa-estilo';
import { ajustarRutaACalles } from '../lib/osrm';

const INTERVALO_MS = 600;
const PARADA_MS = 9000;
const AVISO_MINUTOS = 3;

export type EstadoCamion = {
  posicion: Punto;
  rumbo: number;
  minutos: number | null;
  estado: 'en_ruta' | 'en_parada' | 'fuera_de_servicio';
  parada: string | null;
  circulaHoy: boolean;
};

export type EstadoFlota = {
  estado: Record<string, EstadoCamion>;
  rutas: Record<string, Punto[]>;
};

type Opciones = {
  alertas: Record<string, boolean>;
  onAvisoCerca: (camion: Camion) => void;
};

// Simulación de la flota: cada unidad activa recorre su circuito a velocidad
// constante, se detiene en sus paradas programadas y emite avisos de
// proximidad. Las rutas se ajustan a las calles reales con OSRM.
export function useFlota({ alertas, onAvisoCerca }: Opciones): EstadoFlota {
  const avance = useRef<Record<string, number>>({});
  const congeladoHasta = useRef<Record<string, number>>({});
  const avisados = useRef<Record<string, boolean>>({});
  const alertasRef = useRef(alertas);
  const avisoRef = useRef(onAvisoCerca);
  const rutasRef = useRef<Record<string, Punto[]>>({});

  const [rutas, setRutas] = useState<Record<string, Punto[]>>({});
  const [estado, setEstado] = useState<Record<string, EstadoCamion>>(() =>
    Object.fromEntries(CAMIONES.map((c) => [c.id, calcular(c, c.ruta, 0)])),
  );

  useEffect(() => {
    alertasRef.current = alertas;
  }, [alertas]);

  useEffect(() => {
    avisoRef.current = onAvisoCerca;
  }, [onAvisoCerca]);

  // Ajuste de rutas a calles reales (con respaldo al trazado base)
  useEffect(() => {
    let vigente = true;
    (async () => {
      const ajustadas = await Promise.all(
        CAMIONES.map(async (c) => [c.id, await ajustarRutaACalles(c.ruta)] as const),
      );
      if (!vigente) return;
      const mapa = Object.fromEntries(ajustadas);
      rutasRef.current = mapa;
      setRutas(mapa);
    })();
    return () => {
      vigente = false;
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      const ahora = Date.now();
      const paso = INTERVALO_MS / 1000 / 60;
      const siguiente = Object.fromEntries(
        CAMIONES.map((c) => {
          if (!circulaEn(c, new Date(ahora))) {
            return [c.id, fueraDeServicio(c)];
          }

          const ruta = rutasRef.current[c.id] ?? c.ruta;
          let t = (avance.current[c.id] ?? 0) + paso;

          // Si venía de una parada que ya terminó, reanuda desde su salida
          const paradaEnCurso = c.paradas.find(
            (p) => (avance.current[c.id] ?? 0) >= p.desde && (avance.current[c.id] ?? 0) < p.hasta,
          );
          if (paradaEnCurso) {
            if (ahora < (congeladoHasta.current[c.id] ?? 0)) {
              return [c.id, calcular(c, ruta, paradaEnCurso.desde, true, paradaEnCurso.etiqueta)];
            }
            t = paradaEnCurso.hasta;
          }

          // ¿Entra a una parada programada?
          const paradaEntrante = c.paradas.find((p) => t >= p.desde && t < p.hasta);
          if (paradaEntrante) {
            congeladoHasta.current[c.id] = ahora + PARADA_MS;
            avance.current[c.id] = paradaEntrante.desde;
            return [
              c.id,
              calcular(c, ruta, paradaEntrante.desde, true, paradaEntrante.etiqueta),
            ];
          }

          avance.current[c.id] = t % 1;
          const e = calcular(c, ruta, t % 1);

          // Aviso de proximidad (a los N minutos del paso por el punto central)
          if (e.minutos === AVISO_MINUTOS) {
            if (!avisados.current[c.id] && alertasRef.current[c.id]) {
              avisados.current[c.id] = true;
              avisoRef.current(c);
            }
          } else {
            avisados.current[c.id] = false;
          }

          return [c.id, e];
        }),
      );
      setEstado(siguiente);
    }, INTERVALO_MS);
    return () => clearInterval(id);
  }, []);

  return { estado, rutas };
}

function fueraDeServicio(c: Camion): EstadoCamion {
  return {
    posicion: c.ruta[0],
    rumbo: 0,
    minutos: null,
    estado: 'fuera_de_servicio',
    parada: null,
    circulaHoy: false,
  };
}

function calcular(
  camion: Camion,
  ruta: Punto[],
  t: number,
  enParada = false,
  etiqueta: string | null = null,
): EstadoCamion {
  const posicion = interpolar(ruta, t);
  const siguiente = interpolar(ruta, t + 0.008);
  const restante = 1 - ((t % 1) + 1) % 1;
  const minutos = Math.max(1, Math.round(restante * camion.duracionMinutos));
  return {
    posicion,
    rumbo: rumbo(posicion, siguiente),
    minutos,
    estado: enParada ? 'en_parada' : 'en_ruta',
    parada: etiqueta,
    circulaHoy: true,
  };
}
