import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HORARIOS, proximaRecoleccion } from '../../data/servicios';
import { COLOR, ESPACIO, RADIO, SOMBRA_TARJETA } from '../../estilos';

export default function HorariosScreen() {
  const router = useRouter();
  const proxima = proximaRecoleccion();

  return (
    <SafeAreaView style={styles.pantalla} edges={['top']}>
      <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
        <Text style={styles.titulo}>Horarios y Rutas</Text>
        <Text style={styles.subtitulo}>Agencia Municipal de Pueblo Nuevo, Oaxaca</Text>

        {proxima && (
          <View style={[styles.proxima, SOMBRA_TARJETA]}>
            <View style={[styles.proximaEmblema, { backgroundColor: `${proxima.horario.color}14` }]}>
              <MaterialCommunityIcons name={proxima.horario.icono as never} size={22} color={proxima.horario.color} />
            </View>
            <View style={styles.proximaDatos}>
              <Text style={styles.proximaEtiqueta}>Próxima recolección</Text>
              <Text style={styles.proximaTitulo}>
                {proxima.cuando}: {proxima.horario.categoria}
              </Text>
              <Text style={styles.proximaDetalle}>
                {proxima.horario.horario} · {proxima.horario.unidad}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.lista}>
          {HORARIOS.map((h) => (
            <View key={h.categoria} style={[styles.tarjeta, SOMBRA_TARJETA, { borderLeftColor: h.color }]}>
              <View style={[styles.emblema, { backgroundColor: `${h.color}14` }]}>
                <MaterialCommunityIcons name={h.icono as never} size={22} color={h.color} />
              </View>
              <View style={styles.datos}>
                <Text style={styles.categoria}>{h.categoria}</Text>
                <Text style={styles.renglon}>
                  <Text style={styles.etiqueta}>Días: </Text>
                  {h.dias}
                </Text>
                <Text style={styles.renglon}>
                  <Text style={styles.etiqueta}>Horario: </Text>
                  {h.horario}
                </Text>
                <Text style={styles.renglon}>
                  <Text style={styles.etiqueta}>Unidad: </Text>
                  {h.unidad}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.boton}
          activeOpacity={0.8}
          onPress={() => router.navigate('/(tabs)/guia')}
        >
          <MaterialCommunityIcons name="recycle-variant" size={18} color={COLOR.superficie} />
          <Text style={styles.botonTexto}>¿Cómo separar correctamente mi basura?</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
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
    fontSize: 12,
    color: COLOR.textoSuave,
    marginBottom: ESPACIO.lg,
  },
  proxima: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.md,
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.md,
    borderWidth: 1,
    borderColor: COLOR.acento,
    padding: ESPACIO.md,
    marginBottom: ESPACIO.lg,
  },
  proximaEmblema: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proximaDatos: {
    flex: 1,
    gap: 1,
  },
  proximaEtiqueta: {
    fontSize: 10,
    fontWeight: '800',
    color: COLOR.acento,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  proximaTitulo: {
    fontSize: 14,
    fontWeight: '800',
    color: COLOR.texto,
  },
  proximaDetalle: {
    fontSize: 11,
    color: COLOR.textoMedio,
  },
  lista: {
    gap: ESPACIO.md,
  },
  tarjeta: {
    flexDirection: 'row',
    gap: ESPACIO.md,
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.md,
    borderWidth: 1,
    borderColor: COLOR.borde,
    borderLeftWidth: 4,
    padding: ESPACIO.md,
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
    gap: 2,
  },
  categoria: {
    fontSize: 14,
    fontWeight: '800',
    color: COLOR.texto,
    marginBottom: 2,
  },
  renglon: {
    fontSize: 12,
    color: COLOR.textoMedio,
    lineHeight: 18,
  },
  etiqueta: {
    fontWeight: '700',
    color: COLOR.texto,
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ESPACIO.xs,
    backgroundColor: COLOR.acento,
    borderRadius: RADIO.md,
    paddingVertical: 14,
    marginTop: ESPACIO.lg,
  },
  botonTexto: {
    fontSize: 13,
    fontWeight: '700',
    color: COLOR.superficie,
  },
});
