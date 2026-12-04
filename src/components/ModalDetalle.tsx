import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLOR, ESPACIO, RADIO } from '../estilos';
import type { Camion } from '../data/flota';

type Props = {
  camion: Camion | null;
  minutos: number | null;
  alertaActiva: boolean;
  onToggleAlerta: () => void;
  onCerrar: () => void;
};

export function ModalDetalle({ camion, minutos, alertaActiva, onToggleAlerta, onCerrar }: Props) {
  if (!camion) return null;

  return (
    <View style={styles.fondo}>
      <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} onPress={onCerrar} />
      <View style={styles.hoja}>
        <View style={styles.asa} />

        <View style={styles.cabecera}>
          <View style={styles.cabeceraDatos}>
            <View style={[styles.etiqueta, { backgroundColor: `${camion.color}14` }]}>
              <Text style={[styles.etiquetaTexto, { color: camion.color }]}>{camion.tipo}</Text>
            </View>
            <Text style={styles.titulo}>{camion.unidad} — Pueblo Nuevo</Text>
            <Text style={[styles.llegada, { color: camion.color }]}>
              Llega en {minutos ?? '—'} min
            </Text>
          </View>
          <TouchableOpacity style={styles.cerrar} activeOpacity={0.7} onPress={onCerrar}>
            <MaterialCommunityIcons name="close" size={18} color={COLOR.textoMedio} />
          </TouchableOpacity>
        </View>

        <View style={[styles.seccion, { backgroundColor: '#EAF7EF', borderColor: '#C9E9D4' }]}>
          <View style={styles.seccionCabecera}>
            <MaterialCommunityIcons name="check-circle" size={15} color={COLOR.organica} />
            <Text style={[styles.seccionTitulo, { color: '#0F7A38' }]}>Sí recibe</Text>
          </View>
          <Text style={styles.seccionTexto}>{camion.recibe}</Text>
        </View>

        <View style={[styles.seccion, { backgroundColor: COLOR.peligroSuave, borderColor: '#F6CFCD' }]}>
          <View style={styles.seccionCabecera}>
            <MaterialCommunityIcons name="close-circle" size={15} color={COLOR.peligro} />
            <Text style={[styles.seccionTitulo, { color: COLOR.peligro }]}>No recibe</Text>
          </View>
          <Text style={styles.seccionTexto}>{camion.noRecibe}</Text>
        </View>

        <View style={styles.seccion}>
          <View style={styles.seccionCabecera}>
            <MaterialCommunityIcons name="sprout" size={15} color={COLOR.acento} />
            <Text style={[styles.seccionTitulo, { color: COLOR.acentoOscuro }]}>
              ¿Por qué separar correctamente?
            </Text>
          </View>
          {camion.beneficios.map((b) => (
            <View key={b} style={styles.beneficio}>
              <View style={styles.vineta} />
              <Text style={styles.beneficioTexto}>{b}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.boton, alertaActiva && styles.botonActivo]}
          activeOpacity={0.7}
          onPress={onToggleAlerta}
        >
          <MaterialCommunityIcons
            name={alertaActiva ? 'bell-check' : 'bell-ring-outline'}
            size={17}
            color={alertaActiva ? '#8A6D00' : COLOR.superficie}
          />
          <Text style={[styles.botonTexto, alertaActiva && { color: '#8A6D00' }]}>
            {alertaActiva ? 'Alerta activada' : 'Avisarme cuando esté cerca'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  },
  cabecera: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cabeceraDatos: {
    gap: 4,
  },
  etiqueta: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  etiquetaTexto: {
    fontSize: 11,
    fontWeight: '700',
  },
  titulo: {
    fontSize: 19,
    fontWeight: '800',
    color: COLOR.texto,
  },
  llegada: {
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
  seccion: {
    borderRadius: RADIO.md,
    borderWidth: 1,
    padding: ESPACIO.md,
    gap: 6,
  },
  seccionCabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  seccionTitulo: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  seccionTexto: {
    fontSize: 13,
    color: COLOR.textoMedio,
    lineHeight: 19,
  },
  beneficio: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  vineta: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLOR.acento,
    marginTop: 7,
  },
  beneficioTexto: {
    flex: 1,
    fontSize: 13,
    color: COLOR.textoMedio,
    lineHeight: 18,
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
  botonActivo: {
    backgroundColor: COLOR.amarilloSuave,
    borderWidth: 1,
    borderColor: COLOR.amarillo,
  },
  botonTexto: {
    fontSize: 13,
    fontWeight: '700',
    color: COLOR.superficie,
  },
});
