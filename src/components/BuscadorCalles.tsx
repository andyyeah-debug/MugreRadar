import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLOR, ESPACIO, RADIO, SOMBRA_TARJETA } from '../estilos';
import { CALLES } from '../data/flota';

type Props = {
  onIr: (coords: { latitude: number; longitude: number }, nombre: string) => void;
  onCentrar: () => void;
};

export function BuscadorCalles({ onIr, onCentrar }: Props) {
  const [texto, setTexto] = useState('');

  const coincidencias = useMemo(() => {
    const t = texto.trim().toLowerCase();
    if (!t) return [];
    return CALLES.filter((c) => c.nombre.toLowerCase().includes(t)).slice(0, 5);
  }, [texto]);

  const buscar = (nombre: string, coords: { latitude: number; longitude: number }) => {
    setTexto(nombre);
    onIr(coords, nombre);
  };

  return (
    <View>
      <View style={[styles.barra, SOMBRA_TARJETA]}>
        <MaterialCommunityIcons name="magnify" size={18} color={COLOR.textoSuave} />
        <TextInput
          style={styles.entrada}
          placeholder="Buscar calle o zona en Pueblo Nuevo"
          placeholderTextColor={COLOR.textoSuave}
          value={texto}
          onChangeText={setTexto}
          returnKeyType="search"
          onSubmitEditing={() => {
            if (coincidencias[0]) buscar(coincidencias[0].nombre, coincidencias[0].coords);
          }}
        />
        {texto.length > 0 && (
          <TouchableOpacity activeOpacity={0.7} onPress={() => setTexto('')}>
            <MaterialCommunityIcons name="close" size={16} color={COLOR.textoSuave} />
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.botonCentrar} activeOpacity={0.7} onPress={onCentrar}>
          <MaterialCommunityIcons name="crosshairs-gps" size={13} color={COLOR.acento} />
          <Text style={styles.botonCentrarTexto}>Centro</Text>
        </TouchableOpacity>
      </View>

      {coincidencias.length > 0 && (
        <View style={[styles.resultados, SOMBRA_TARJETA]}>
          {coincidencias.map((c) => (
            <TouchableOpacity
              key={c.nombre}
              style={styles.resultado}
              activeOpacity={0.7}
              onPress={() => buscar(c.nombre, c.coords)}
            >
              <MaterialCommunityIcons name="map-marker" size={14} color={COLOR.acento} />
              <Text style={styles.resultadoTexto}>{c.nombre}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.sm,
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.md,
    borderWidth: 1,
    borderColor: COLOR.borde,
    paddingHorizontal: ESPACIO.md,
    paddingVertical: 10,
  },
  entrada: {
    flex: 1,
    fontSize: 13,
    color: COLOR.texto,
    padding: 0,
  },
  botonCentrar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLOR.acentoSuave,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  botonCentrarTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: COLOR.acentoOscuro,
  },
  resultados: {
    marginTop: ESPACIO.xs,
    backgroundColor: COLOR.superficie,
    borderRadius: RADIO.md,
    borderWidth: 1,
    borderColor: COLOR.borde,
    overflow: 'hidden',
  },
  resultado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIO.sm,
    paddingHorizontal: ESPACIO.md,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.borde,
  },
  resultadoTexto: {
    flex: 1,
    fontSize: 12,
    color: COLOR.textoMedio,
  },
});
