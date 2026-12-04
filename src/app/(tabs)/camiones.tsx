import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CAMIONES, circulaEn, textoDias, type Camion } from '../../data/flota';
import { seleccionarCamion } from '../../data/seleccion';
import { useRouter } from 'expo-router';
import { COLOR, ESPACIO, RADIO, SOMBRA_TARJETA } from '../../estilos';

const ETIQUETAS_ESTADO = {
  en_ruta: { texto: 'En ruta', color: COLOR.acento, tinte: COLOR.acentoSuave },
  en_parada: { texto: 'En parada', color: '#8A6D00', tinte: COLOR.amarilloSuave },
  fuera_de_servicio: { texto: 'Fuera de servicio', color: '#5B6B62', tinte: '#EDF1EE' },
} as const;

export default function CamionesScreen() {
  const router = useRouter();
  const [detalleId, setDetalleId] = useState<string | null>(null);
  const detalle = CAMIONES.find((c) => c.id === detalleId) ?? null;
  const detalleActivo = detalle ? circulaEn(detalle, new Date()) : false;

  return (
    <SafeAreaView style={styles.pantalla} edges={['top']}>
      <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
        <Text style={styles.titulo}>Camiones de Pueblo Nuevo</Text>
        <Text style={styles.subtitulo}>
          Todas las unidades destinadas a la agencia y su estado de hoy
        </Text>

        <View style={styles.lista}>
          {CAMIONES.map((c) => (
            <TarjetaCamion
              key={c.id}
              camion={c}
              activoHoy={circulaEn(c, new Date())}
              onAbrir={() => setDetalleId(c.id)}
            />
          ))}
        </View>
      </ScrollView>

      {detalle && (
        <View style={styles.fondo}>
          <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={() => setDetalleId(null)} />
          <View style={styles.hoja}>
            <View style={styles.asa} />
            <View style={styles.cabecera}>
              <View style={[styles.emblema, { backgroundColor: `${detalle.color}14` }]}>
                <MaterialCommunityIcons name={detalle.icono as never} size={24} color={detalle.color} />
              </View>
              <View style={styles.cabeceraDatos}>
                <Text style={styles.unidad}>{detalle.unidad}</Text>
                <Text style={[styles.tipoHoja, { color: detalle.color }]}>{detalle.tipo}</Text>
              </View>
              <TouchableOpacity style={styles.cerrar} activeOpacity={0.7} onPress={() => setDetalleId(null)}>
                <MaterialCommunityIcons name="close" size={18} color={COLOR.textoMedio} />
              </TouchableOpacity>
            </View>

            <View style={styles.renglones}>
              <Renglon icono="calendar-range" etiqueta="Días" valor={textoDias(detalle)} />
              <Renglon icono="clock-time-four" etiqueta="Horario" valor={detalle.horario} />
              <Renglon
                icono="information-outline"
                etiqueta="Estado hoy"
                valor={detalleActivo ? 'Circula hoy' : 'Fuera de servicio (no es su día)'}
              />
            </View>

            <Text style={styles.seccionTitulo}>Por dónde pasa</Text>
            <View style={styles.vias}>
              {detalle.vias.map((v) => (
                <View key={v} style={styles.via}>
                  <MaterialCommunityIcons name="road-variant" size={13} color={COLOR.acento} />
                  <Text style={styles.viaTexto}>{v}</Text>
                </View>
              ))}
            </View>

            {detalleActivo && (
              <TouchableOpacity
                style={styles.boton}
                activeOpacity={0.8}
                onPress={() => {
                  seleccionarCamion(detalle.id);
                  setDetalleId(null);
                  router.navigate('/(tabs)/mapa');
                }}
              >
                <MaterialCommunityIcons name="map-marker-radius" size={18} color={COLOR.superficie} />
                <Text style={styles.botonTexto}>Ver en el mapa</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

function TarjetaCamion({
  camion,
  activoHoy,
  onAbrir,
}: {
  camion: Camion;
  activoHoy: boolean;
  onAbrir: () => void;
}) {
  const estado = activoHoy ? ETIQUETAS_ESTADO.en_ruta : ETIQUETAS_ESTADO.fuera_de_servicio;

  return (
    <TouchableOpacity
      style={[styles.tarjeta, SOMBRA_TARJETA, !activoHoy && styles.tarjetaApagada]}
      activeOpacity={0.7}
      onPress={onAbrir}
    >
      <View style={[styles.emblema, { backgroundColor: `${camion.color}14` }]}>
        <MaterialCommunityIcons name={camion.icono as never} size={22} color={camion.color} />
      </View>
      <View style={styles.datos}>
        <Text style={styles.unidad}>{camion.unidad}</Text>
        <Text style={styles.renglon}>
          {textoDias(camion)} · {camion.horario}
        </Text>
        <View style={styles.pie}>
          <View style={[styles.estado, { backgroundColor: estado.tinte }]}>
            <View style={[styles.estadoPunto, { backgroundColor: estado.color }]} />
            <Text style={[styles.estadoTexto, { color: estado.color }]}>{estado.texto}</Text>
          </View>
          <Text style={styles.tipo}>{camion.tipo}</Text>
        </View>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={COLOR.textoSuave} />
    </TouchableOpacity>
  );
}

function Renglon({ icono, etiqueta, valor }: { icono: string; etiqueta: string; valor: string }) {
  return (
    <View style={styles.renglonFila}>
      <MaterialCommunityIcons name={icono as never} size={15} color={COLOR.textoSuave} />
      <Text style={styles.renglonEtiqueta}>{etiqueta}:</Text>
      <Text style={styles.renglonValor}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLOR.fondo,
  },
  contenido: {
    padding: ESPACIO.lg,
    paddingBottom: ESPACIO.xl,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '800',
    color: COLOR.texto,
  },
  subtitulo: {
    marginTop: 4,
    marginBottom: ESPACIO.lg,
    fontSize: 12,
    color: COLOR.textoSuave,
  },
  lista: {
    gap: ESPACIO.md,
  },
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.md,
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.md,
    borderWidth: 1,
    borderColor: COLOR.borde,
    padding: ESPACIO.md,
  },
  tarjetaApagada: {
    opacity: 0.72,
  },
  emblema: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  datos: {
    flex: 1,
    gap: 4,
  },
  unidad: {
    fontSize: 15,
    fontWeight: '800',
    color: COLOR.texto,
  },
  renglon: {
    fontSize: 11,
    color: COLOR.textoMedio,
  },
  pie: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.sm,
  },
  estado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  estadoPunto: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  estadoTexto: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  tipo: {
    fontSize: 11,
    fontWeight: '600',
    color: COLOR.textoSuave,
  },
  fondo: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(16, 36, 27, 0.45)',
    justifyContent: 'flex-end',
  },
  hoja: {
    backgroundColor: COLOR.superficie,
    borderTopLeftRadius: RADIO.lg,
    borderTopRightRadius: RADIO.lg,
    paddingHorizontal: ESPACIO.lg,
    paddingTop: ESPACIO.sm,
    paddingBottom: ESPACIO.xl,
    gap: ESPACIO.md,
  },
  asa: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6DFD9',
    marginBottom: 4,
  },
  cabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.md,
  },
  cabeceraDatos: {
    flex: 1,
  },
  tipoHoja: {
    fontSize: 12,
    fontWeight: '700',
  },
  cerrar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLOR.superficieTintada,
    alignItems: 'center',
    justifyContent: 'center',
  },
  renglones: {
    gap: 8,
    backgroundColor: COLOR.superficieTintada,
    borderRadius: RADIO.md,
    padding: ESPACIO.md,
  },
  renglonFila: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
  },
  renglonEtiqueta: {
    fontSize: 13,
    fontWeight: '700',
    color: COLOR.texto,
  },
  renglonValor: {
    flex: 1,
    fontSize: 13,
    color: COLOR.textoMedio,
    lineHeight: 18,
  },
  seccionTitulo: {
    fontSize: 11,
    fontWeight: '800',
    color: COLOR.textoMedio,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginTop: ESPACIO.xs,
  },
  vias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: ESPACIO.xs,
  },
  via: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLOR.superficieTintada,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  viaTexto: {
    fontSize: 11,
    fontWeight: '600',
    color: COLOR.textoMedio,
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ESPACIO.xs,
    backgroundColor: COLOR.acento,
    borderRadius: RADIO.md,
    paddingVertical: 13,
    marginTop: ESPACIO.xs,
  },
  botonTexto: {
    fontSize: 14,
    fontWeight: '700',
    color: COLOR.superficie,
  },
});
