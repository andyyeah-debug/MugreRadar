import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GUIA } from '../../data/servicios';
import { COLOR, ESPACIO, RADIO, SOMBRA_TARJETA } from '../../estilos';

export default function GuiaScreen() {
  const [filtro, setFiltro] = useState('');
  const [abierta, setAbierta] = useState<string | null>(null);

  const resultados = useMemo(() => {
    const t = filtro.trim().toLowerCase();
    if (!t) return GUIA;
    return GUIA.filter(
      (g) =>
        g.nombre.toLowerCase().includes(t) ||
        g.resumen.toLowerCase().includes(t) ||
        g.items.some((it) => it.toLowerCase().includes(t)) ||
        g.tip.toLowerCase().includes(t),
    );
  }, [filtro]);

  return (
    <SafeAreaView style={styles.pantalla} edges={['top']}>
      <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
        <Text style={styles.titulo}>¿Cómo separar correctamente mi basura?</Text>
        <Text style={styles.subtitulo}>
          Toca una tarjeta para ver qué corresponde a cada bolsa
        </Text>

        <View style={[styles.busqueda, SOMBRA_TARJETA]}>
          <MaterialCommunityIcons name="magnify" size={18} color={COLOR.textoSuave} />
          <TextInput
            style={styles.entrada}
            placeholder="Ej. pilas, pañales, cartón, cáscaras..."
            placeholderTextColor={COLOR.textoSuave}
            value={filtro}
            onChangeText={setFiltro}
            returnKeyType="search"
          />
        </View>

        <View style={styles.lista}>
          {resultados.length === 0 && (
            <Text style={styles.sinResultados}>
              No encontramos esa categoría. Revisa con otra palabra.
            </Text>
          )}
          {resultados.map((g) => {
            const expandida = abierta === g.nombre;
            return (
              <TouchableOpacity
                key={g.nombre}
                style={[
                  styles.tarjeta,
                  SOMBRA_TARJETA,
                  expandida && { borderColor: `${g.color}55` },
                ]}
                activeOpacity={0.85}
                onPress={() => setAbierta(expandida ? null : g.nombre)}
              >
                <View style={styles.tarjetaCabecera}>
                  <View style={[styles.emblema, { backgroundColor: g.tinte }]}>
                    <MaterialCommunityIcons name={g.icono as never} size={22} color={g.color} />
                  </View>
                  <View style={styles.tarjetaDatos}>
                    <Text style={[styles.tituloTarjeta, { color: g.color }]}>{g.nombre}</Text>
                    <Text style={styles.ejemplos} numberOfLines={expandida ? undefined : 1}>
                      {g.resumen}
                    </Text>
                  </View>
                  <MaterialCommunityIcons
                    name={expandida ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={COLOR.textoSuave}
                  />
                </View>

                {expandida && (
                  <Animated.View entering={FadeIn.duration(180)} exiting={FadeOut.duration(120)}>
                    <View style={styles.detalle}>
                      <Text style={styles.detalleTitulo}>¿Qué va en esta bolsa?</Text>
                      {g.items.map((i: string) => (
                        <View key={i} style={styles.item}>
                          <View style={[styles.vineta, { backgroundColor: g.color }]} />
                          <Text style={styles.itemTexto}>{i}</Text>
                        </View>
                      ))}
                    </View>
                    <View style={[styles.tip, { backgroundColor: g.tinte }]}>
                      <MaterialCommunityIcons name="lightbulb-on" size={14} color={g.color} />
                      <Text style={[styles.tipTexto, { color: g.color }]}>{g.tip}</Text>
                    </View>
                  </Animated.View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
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
  busqueda: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.sm,
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.md,
    borderWidth: 1,
    borderColor: COLOR.borde,
    paddingHorizontal: ESPACIO.md,
    paddingVertical: 10,
    marginBottom: ESPACIO.lg,
  },
  entrada: {
    flex: 1,
    fontSize: 13,
    color: COLOR.texto,
    padding: 0,
  },
  lista: {
    gap: ESPACIO.md,
  },
  sinResultados: {
    fontSize: 13,
    color: COLOR.textoSuave,
    textAlign: 'center',
    paddingVertical: ESPACIO.xl,
  },
  tarjeta: {
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.lg,
    borderWidth: 1,
    borderColor: COLOR.borde,
    padding: ESPACIO.md,
  },
  tarjetaCabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.md,
  },
  emblema: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tarjetaDatos: {
    flex: 1,
    gap: 2,
  },
  tituloTarjeta: {
    fontSize: 15,
    fontWeight: '800',
  },
  ejemplos: {
    fontSize: 12,
    color: COLOR.textoMedio,
    lineHeight: 17,
  },
  detalle: {
    marginTop: ESPACIO.md,
    paddingTop: ESPACIO.md,
    borderTopWidth: 1,
    borderTopColor: COLOR.borde,
    gap: 7,
  },
  detalleTitulo: {
    fontSize: 11,
    fontWeight: '800',
    color: COLOR.textoMedio,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  vineta: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 6,
  },
  itemTexto: {
    flex: 1,
    fontSize: 13,
    color: COLOR.textoMedio,
    lineHeight: 18,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: RADIO.sm,
    paddingHorizontal: ESPACIO.md,
    paddingVertical: 9,
    marginTop: ESPACIO.sm,
  },
  tipTexto: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
  },
});
