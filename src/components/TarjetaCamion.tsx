import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLOR, ESPACIO, RADIO, SOMBRA_TARJETA } from '../estilos';
import type { Camion } from '../data/flota';

type Props = {
  camion: Camion;
  minutos: number | null;
  enParada: boolean;
  alertaActiva: boolean;
  onAbrir: () => void;
  onToggleAlerta: () => void;
};

export function TarjetaCamion({ camion, minutos, enParada, alertaActiva, onAbrir, onToggleAlerta }: Props) {
  return (
    <View style={[styles.tarjeta, SOMBRA_TARJETA]}>
      <TouchableOpacity style={styles.fila} activeOpacity={0.7} onPress={onAbrir}>
        <View style={[styles.emblema, { backgroundColor: `${camion.color}18` }]}>
          <MaterialCommunityIcons name="truck" size={22} color={camion.color} />
        </View>

        <View style={styles.datos}>
          <Text style={styles.unidad}>{camion.unidad}</Text>
          <View style={styles.etiquetas}>
            <View style={[styles.etiqueta, { backgroundColor: `${camion.color}14` }]}>
              <Text style={[styles.etiquetaTexto, { color: camion.color }]}>{camion.tipo}</Text>
            </View>
            {enParada && (
              <View style={styles.etiquetaParada}>
                <Text style={styles.etiquetaParadaTexto}>En parada</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.tiempo}>
          <Text style={[styles.minutos, { color: camion.color }]}>{minutos ?? '—'} min</Text>
          <Text style={styles.pista}>Ver detalle</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.boton, alertaActiva && styles.botonActivo]}
        activeOpacity={0.7}
        onPress={onToggleAlerta}
      >
        <MaterialCommunityIcons
          name={alertaActiva ? 'bell-check' : 'bell-ring-outline'}
          size={16}
          color={alertaActiva ? '#8A6D00' : COLOR.superficie}
        />
        <Text style={[styles.botonTexto, alertaActiva && { color: '#8A6D00' }]}>
          {alertaActiva ? 'Alerta activada' : 'Avisarme cuando esté cerca'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.md,
    borderWidth: 1,
    borderColor: COLOR.borde,
    padding: ESPACIO.md,
    gap: ESPACIO.sm,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.md,
  },
  emblema: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  datos: {
    flex: 1,
    gap: 3,
  },
  unidad: {
    fontSize: 15,
    fontWeight: '700',
    color: COLOR.texto,
  },
  etiquetas: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.sm,
  },
  etiqueta: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  etiquetaTexto: {
    fontSize: 11,
    fontWeight: '700',
  },
  etiquetaParada: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: COLOR.amarilloSuave,
  },
  etiquetaParadaTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8A6D00',
  },
  tiempo: {
    alignItems: 'flex-end',
    gap: 2,
  },
  minutos: {
    fontSize: 14,
    fontWeight: '800',
  },
  pista: {
    fontSize: 10,
    color: COLOR.textoSuave,
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ESPACIO.xs,
    backgroundColor: COLOR.acento,
    borderRadius: RADIO.sm,
    paddingVertical: 8,
  },
  botonActivo: {
    backgroundColor: COLOR.amarilloSuave,
    borderWidth: 1,
    borderColor: COLOR.amarillo,
  },
  botonTexto: {
    fontSize: 12,
    fontWeight: '700',
    color: COLOR.superficie,
  },
});
