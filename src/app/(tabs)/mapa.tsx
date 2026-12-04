import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline, type Region } from 'react-native-maps';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import Animated, {
  FadeInDown,
  FadeOutUp,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CAMIONES, CENTRO_PUEBLO_NUEVO } from '../../data/flota';
import { MAPA_CLARO } from '../../data/mapa-estilo';
import { consumirSeleccion } from '../../data/seleccion';
import { useFlota } from '../../hooks/useFlota';
import { notificarCamionCerca } from '../../lib/notificaciones';
import { TarjetaCamion } from '../../components/TarjetaCamion';
import { ModalDetalle } from '../../components/ModalDetalle';
import { BuscadorCalles } from '../../components/BuscadorCalles';
import { COLOR, ESPACIO, RADIO, SOMBRA_TARJETA } from '../../estilos';

const CLAVE_ALERTAS = 'mr_alertas';

const REGION_INICIAL: Region = {
  latitude: CENTRO_PUEBLO_NUEVO.latitude,
  longitude: CENTRO_PUEBLO_NUEVO.longitude,
  latitudeDelta: 0.009,
  longitudeDelta: 0.009,
};

export default function MapaScreen() {
  const mapa = useRef<MapView>(null);
  const [detalleId, setDetalleId] = useState<string | null>(null);
  const [alertas, setAlertas] = useState<Record<string, boolean>>({});
  const [ubicacion, setUbicacion] = useState<{ latitude: number; longitude: number } | null>(null);
  const [toast, setToast] = useState<{ titulo: string; mensaje: string } | null>(null);
  const toastVisible = useSharedValue(0);
  const insets = useSafeAreaInsets();

  const { estado: flota, rutas } = useFlota({
    alertas,
    onAvisoCerca: (c) => {
      notificarCamionCerca(c.unidad, c.tipo);
      setToast({
        titulo: `${c.unidad} está cerca`,
        mensaje: 'Prepara tus bolsas separadas y sal a entregarlas.',
      });
    },
  });

  useEffect(() => {
    (async () => {
      try {
        const guardadas = await AsyncStorage.getItem(CLAVE_ALERTAS);
        if (guardadas) setAlertas(JSON.parse(guardadas));
      } catch {
        // Sin alertas previas
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(CLAVE_ALERTAS, JSON.stringify(alertas));
      } catch {
        // Persistencia no disponible
      }
    })();
  }, [alertas]);

  useEffect(() => {
    if (!toast) return;
    toastVisible.value = withTiming(1, { duration: 250 });
    const id = setTimeout(() => {
      toastVisible.value = withTiming(0, { duration: 250 });
      setTimeout(() => setToast(null), 300);
    }, 4000);
    return () => clearTimeout(id);
  }, [toast, toastVisible]);

  // Enfoque de una unidad pedida desde la pestaña Camiones
  useFocusEffect(
    useCallback(() => {
      const id = consumirSeleccion();
      if (!id) return;
      setDetalleId(id);
      const e = flota[id];
      if (e?.estado !== 'fuera_de_servicio') {
        mapa.current?.animateCamera(
          { center: e.posicion, zoom: 17 },
          { duration: 700 },
        );
      }
    }, [flota]),
  );

  const activos = CAMIONES.filter((c) => flota[c.id]?.estado !== 'fuera_de_servicio');
  const detalle = activos.find((c) => c.id === detalleId) ?? null;
  const minutosDetalle = detalle ? flota[detalle.id]?.minutos ?? null : null;

  const alternarAlerta = (id: string, unidad: string, tipo: string) => {
    const activa = !alertas[id];
    setAlertas({ ...alertas, [id]: activa });
    setToast(
      activa
        ? {
            titulo: 'Alerta activada',
            mensaje: `Te avisaremos cuando ${unidad} (${tipo.toLowerCase()}) esté a 3 min.`,
          }
        : {
            titulo: 'Alerta desactivada',
            mensaje: `Ya no recibirás avisos de ${unidad}.`,
          },
    );
  };

  const irAMiUbicacion = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setToast({
          titulo: 'Permiso de ubicación',
          mensaje: 'Activa el permiso para centrar el mapa en tu posición.',
        });
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const punto = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
      setUbicacion(punto);
      mapa.current?.animateCamera({ center: punto, zoom: 17 }, { duration: 800 });
    } catch {
      setToast({
        titulo: 'Ubicación no disponible',
        mensaje: 'No pudimos obtener tu posición en este momento.',
      });
    }
  };

  const centrar = () => mapa.current?.animateToRegion(REGION_INICIAL, 600);

  const estiloToast = useAnimatedStyle(() => ({ opacity: toastVisible.value }));

  return (
    <View style={styles.pantalla}>
      <MapView
        ref={mapa}
        style={StyleSheet.absoluteFill}
        provider="google"
        customMapStyle={MAPA_CLARO}
        initialRegion={REGION_INICIAL}
        toolbarEnabled={false}
        showsCompass={false}
        showsMyLocationButton={false}
      >
        {activos.map((c) => (
          <Polyline
            key={c.id}
            coordinates={rutas[c.id] ?? c.ruta}
            strokeColor={`${c.color}B3`}
            strokeWidth={4}
            lineJoin="round"
          />
        ))}

        <Marker coordinate={CENTRO_PUEBLO_NUEVO} anchor={{ x: 0.5, y: 1 }}>
          <View style={styles.pinAgencia}>
            <MaterialCommunityIcons name="home-map-marker" size={15} color={COLOR.superficie} />
          </View>
        </Marker>

        {ubicacion && (
          <Marker coordinate={ubicacion} anchor={{ x: 0.5, y: 0.5 }}>
            <View style={styles.pinUsuario}>
              <View style={styles.pinUsuarioPunto} />
            </View>
          </Marker>
        )}

        {activos.map((c) => {
          const e = flota[c.id];
          if (!e) return null;
          return (
            <Marker
              key={c.id}
              coordinate={e.posicion}
              rotation={e.rumbo}
              flat
              anchor={{ x: 0.5, y: 0.5 }}
              onPress={() => setDetalleId(c.id)}
            >
              <View style={styles.pinCamion}>
                <View style={[styles.pinCamionPunto, { borderColor: c.color }]}>
                  <MaterialCommunityIcons
                    name={e.estado === 'en_parada' ? 'truck-delivery' : 'truck'}
                    size={14}
                    color={c.color}
                  />
                </View>
                <View style={[styles.pinCamionEtiqueta, SOMBRA_TARJETA]}>
                  <Text style={[styles.pinCamionTexto, { color: c.color }]}>{e.minutos} min</Text>
                </View>
              </View>
            </Marker>
          );
        })}
      </MapView>

      <SafeAreaView style={styles.capa} edges={['top']} pointerEvents="box-none">
        <View style={[styles.buscador, { marginTop: ESPACIO.sm }]} pointerEvents="box-none">
          <BuscadorCalles
            onIr={(coords, nombre) => {
              mapa.current?.animateCamera(
                { center: coords, zoom: 17 },
                { duration: 700 },
              );
              setToast({ titulo: 'Destino fijado', mensaje: nombre });
            }}
            onCentrar={centrar}
          />
        </View>
      </SafeAreaView>

      <TouchableOpacity
        style={[styles.botonUbicacion, SOMBRA_TARJETA, { bottom: 232 }]}
        activeOpacity={0.8}
        onPress={irAMiUbicacion}
      >
        <MaterialCommunityIcons name="crosshairs-gps" size={20} color={COLOR.acento} />
      </TouchableOpacity>

      {toast && (
        <Animated.View
          entering={FadeInDown.duration(250)}
          exiting={FadeOutUp.duration(250)}
          pointerEvents="none"
          style={[styles.toast, { top: insets.top + 64 }, SOMBRA_TARJETA, estiloToast]}
        >
          <MaterialCommunityIcons name="bell-ring" size={18} color={COLOR.acento} />
          <View style={styles.toastDatos}>
            <Text style={styles.toastTitulo}>{toast.titulo}</Text>
            <Text style={styles.toastMensaje}>{toast.mensaje}</Text>
          </View>
        </Animated.View>
      )}

      <View style={[styles.panel, { paddingBottom: insets.bottom + ESPACIO.md }]}>
        <View style={styles.panelAsa} />
        <View style={styles.panelCabecera}>
          <Text style={styles.panelTitulo}>Unidades en servicio hoy</Text>
          <View style={styles.vivo}>
            <View style={styles.vivoPunto} />
            <Text style={styles.vivoTexto}>En vivo</Text>
          </View>
        </View>

        {activos.length === 0 ? (
          <Text style={styles.sinActivos}>
            Hoy no hay unidades en servicio. Consulta los horarios para saber cuándo pasa tu camión.
          </Text>
        ) : (
          <View style={styles.tarjetas}>
            {activos.map((c) => (
              <TarjetaCamion
                key={c.id}
                camion={c}
                minutos={flota[c.id]?.minutos ?? null}
                enParada={flota[c.id]?.estado === 'en_parada'}
                alertaActiva={!!alertas[c.id]}
                onAbrir={() => setDetalleId(c.id)}
                onToggleAlerta={() => alternarAlerta(c.id, c.unidad, c.tipo)}
              />
            ))}
          </View>
        )}
      </View>

      <ModalDetalle
        camion={detalle}
        minutos={minutosDetalle}
        alertaActiva={!!detalle && !!alertas[detalle.id]}
        onToggleAlerta={() =>
          detalle && alternarAlerta(detalle.id, detalle.unidad, detalle.tipo)
        }
        onCerrar={() => setDetalleId(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLOR.fondo,
  },
  capa: {
    flex: 1,
  },
  buscador: {
    paddingHorizontal: ESPACIO.lg,
  },
  botonUbicacion: {
    position: 'absolute',
    right: ESPACIO.lg,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLOR.superficie,
    borderWidth: 1,
    borderColor: COLOR.borde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinAgencia: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLOR.acento,
    borderWidth: 2,
    borderColor: COLOR.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinUsuario: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(37, 99, 235, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinUsuarioPunto: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2563EB',
    borderWidth: 2,
    borderColor: COLOR.superficie,
  },
  pinCamion: {
    alignItems: 'center',
    gap: 3,
  },
  pinCamionPunto: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLOR.superficie,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinCamionEtiqueta: {
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: 999,
    backgroundColor: COLOR.superficie,
  },
  pinCamionTexto: {
    fontSize: 10,
    fontWeight: '800',
  },
  toast: {
    position: 'absolute',
    left: ESPACIO.lg,
    right: ESPACIO.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.md,
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.md,
    borderWidth: 1,
    borderColor: COLOR.borde,
    borderLeftWidth: 3,
    borderLeftColor: COLOR.acento,
    padding: ESPACIO.md,
  },
  toastDatos: {
    flex: 1,
    gap: 2,
  },
  toastTitulo: {
    fontSize: 13,
    fontWeight: '700',
    color: COLOR.texto,
  },
  toastMensaje: {
    fontSize: 12,
    color: COLOR.textoMedio,
  },
  panel: {
    backgroundColor: COLOR.superficie,
    borderTopLeftRadius: RADIO.lg,
    borderTopRightRadius: RADIO.lg,
    borderWidth: 1,
    borderColor: COLOR.borde,
    paddingHorizontal: ESPACIO.lg,
    paddingTop: ESPACIO.sm,
    gap: ESPACIO.md,
  },
  panelAsa: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6DFD9',
  },
  panelCabecera: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  panelTitulo: {
    fontSize: 14,
    fontWeight: '800',
    color: COLOR.texto,
  },
  vivo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  vivoPunto: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLOR.acento,
  },
  vivoTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: COLOR.acento,
    letterSpacing: 0.6,
  },
  sinActivos: {
    fontSize: 12,
    color: COLOR.textoSuave,
    textAlign: 'center',
    paddingVertical: ESPACIO.md,
  },
  tarjetas: {
    gap: ESPACIO.sm,
  },
});
