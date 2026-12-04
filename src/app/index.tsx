import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path } from 'react-native-svg';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { router } from 'expo-router';

const SPLASH_DURATION_MS = 2700;
const FADE_DURATION_MS = 400;

const COLOR = {
  fondoSuperior: '#FFFFFF',
  fondoInferior: '#F0F5F2',
  texto: '#10241B',
  textoSuave: '#8AA397',
  acento: '#059669',
  amarillo: '#F5C400',
};

const MARCA_LADO = 148;
const ANILLO_RADIO = 70;
const INDICADOR_ANCHO = 220;

export default function SplashScreen() {
  const anillo1 = useSharedValue(0);
  const anillo2 = useSharedValue(0);
  const anillo3 = useSharedValue(0);
  const punto = useSharedValue(0);
  const barrido = useSharedValue(0);
  const nombre = useSharedValue(0);
  const eslogan = useSharedValue(0);
  const indicador = useSharedValue(0);
  const pantalla = useSharedValue(1);

  useEffect(() => {
    anillo1.value = withDelay(100, withTiming(1, { duration: 550, easing: Easing.out(Easing.cubic) }));
    anillo2.value = withDelay(240, withTiming(1, { duration: 550, easing: Easing.out(Easing.cubic) }));
    anillo3.value = withDelay(380, withTiming(1, { duration: 550, easing: Easing.out(Easing.cubic) }));

    punto.value = withDelay(650, withTiming(1, { duration: 350, easing: Easing.out(Easing.back(2)) }));

    barrido.value = withRepeat(
      withTiming(360, { duration: 2400, easing: Easing.inOut(Easing.quad) }),
      -1,
      false,
    );

    nombre.value = withDelay(500, withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) }));
    eslogan.value = withDelay(800, withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) }));

    indicador.value = withDelay(900, withTiming(1, {
      duration: SPLASH_DURATION_MS - 900,
      easing: Easing.inOut(Easing.quad),
    }));

    pantalla.value = withDelay(
      SPLASH_DURATION_MS,
      withTiming(0, { duration: FADE_DURATION_MS, easing: Easing.in(Easing.quad) }, (termino) => {
        if (termino) runOnJS(router.replace)('/(tabs)/mapa');
      }),
    );
  }, [
    anillo1, anillo2, anillo3, barrido, eslogan, indicador,
    nombre, pantalla, punto,
  ]);

  const estiloAnillo1 = useAnimatedStyle(() => ({
    opacity: anillo1.value,
    transform: [{ scale: 0.82 + 0.18 * anillo1.value }],
  }));
  const estiloAnillo2 = useAnimatedStyle(() => ({
    opacity: anillo2.value,
    transform: [{ scale: 0.82 + 0.18 * anillo2.value }],
  }));
  const estiloAnillo3 = useAnimatedStyle(() => ({
    opacity: anillo3.value,
    transform: [{ scale: 0.82 + 0.18 * anillo3.value }],
  }));

  const estiloPunto = useAnimatedStyle(() => ({
    transform: [{ scale: punto.value }],
  }));

  const estiloBarrido = useAnimatedStyle(() => ({
    transform: [{ rotate: `${barrido.value}deg` }],
  }));

  const estiloNombre = useAnimatedStyle(() => ({
    opacity: nombre.value,
    transform: [{ translateY: (1 - nombre.value) * 14 }],
  }));

  const estiloEslogan = useAnimatedStyle(() => ({
    opacity: eslogan.value,
    transform: [{ translateY: (1 - eslogan.value) * 10 }],
  }));

  const estiloIndicador = useAnimatedStyle(() => ({
    width: INDICADOR_ANCHO * indicador.value,
  }));

  const estiloPantalla = useAnimatedStyle(() => ({
    opacity: pantalla.value,
  }));

  return (
    <Animated.View style={[styles.pantalla, estiloPantalla]}>
      <LinearGradient
        colors={[COLOR.fondoSuperior, COLOR.fondoInferior]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.contenido}>
        <View style={styles.marca}>
          <Animated.View style={[StyleSheet.absoluteFill, estiloAnillo3]}>
            <Svg width={MARCA_LADO} height={MARCA_LADO}>
              <Circle
                cx={MARCA_LADO / 2}
                cy={MARCA_LADO / 2}
                r={ANILLO_RADIO}
                fill="none"
                stroke={COLOR.acento}
                strokeWidth={1}
                opacity={0.2}
              />
            </Svg>
          </Animated.View>

          <Animated.View style={[StyleSheet.absoluteFill, estiloAnillo2]}>
            <Svg width={MARCA_LADO} height={MARCA_LADO}>
              <Circle
                cx={MARCA_LADO / 2}
                cy={MARCA_LADO / 2}
                r={52}
                fill="none"
                stroke={COLOR.acento}
                strokeWidth={1.25}
                opacity={0.34}
              />
            </Svg>
          </Animated.View>

          <Animated.View style={[StyleSheet.absoluteFill, estiloAnillo1]}>
            <Svg width={MARCA_LADO} height={MARCA_LADO}>
              <Circle
                cx={MARCA_LADO / 2}
                cy={MARCA_LADO / 2}
                r={34}
                fill="none"
                stroke={COLOR.acento}
                strokeWidth={1.5}
                opacity={0.55}
              />
            </Svg>
          </Animated.View>

          <Animated.View style={[StyleSheet.absoluteFill, estiloBarrido]}>
            <Svg width={MARCA_LADO} height={MARCA_LADO}>
              <Path
                d="M74 74 L74 4 A70 70 0 0 1 131.3 33.8 Z"
                fill={COLOR.acento}
                opacity={0.1}
              />
            </Svg>
          </Animated.View>

          <Animated.View style={[StyleSheet.absoluteFill, estiloPunto]}>
            <Svg width={MARCA_LADO} height={MARCA_LADO}>
              <Circle
                cx={MARCA_LADO / 2}
                cy={MARCA_LADO / 2}
                r={7}
                fill={COLOR.amarillo}
              />
            </Svg>
          </Animated.View>
        </View>

        <Animated.Text style={[styles.nombre, estiloNombre]}>MugreRadar</Animated.Text>

        <Animated.Text style={[styles.eslogan, estiloEslogan]}>
          AGENCIA MUNICIPAL · PUEBLO NUEVO, OAXACA
        </Animated.Text>

        <View style={styles.indicadorFondo}>
          <Animated.View style={[styles.indicadorLinea, estiloIndicador]} />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
  },
  contenido: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marca: {
    width: MARCA_LADO,
    height: MARCA_LADO,
    marginBottom: 34,
  },
  nombre: {
    fontSize: 34,
    fontWeight: '700',
    color: COLOR.texto,
    letterSpacing: 0.5,
  },
  eslogan: {
    marginTop: 12,
    fontSize: 11,
    fontWeight: '500',
    color: COLOR.textoSuave,
    letterSpacing: 2.2,
  },
  indicadorFondo: {
    marginTop: 32,
    width: INDICADOR_ANCHO,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#E3EAE5',
    overflow: 'hidden',
  },
  indicadorLinea: {
    height: '100%',
    backgroundColor: COLOR.acento,
  },
});
