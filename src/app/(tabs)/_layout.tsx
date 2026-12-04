import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLOR } from '../../estilos';

export default function LayoutPestanas() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLOR.acento,
        tabBarInactiveTintColor: COLOR.textoSuave,
        tabBarStyle: {
          backgroundColor: COLOR.superficie,
          borderTopColor: COLOR.borde,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="mapa"
        options={{
          title: 'Mapa',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="map" size={size} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="camiones"
        options={{
          title: 'Camiones',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="truck-outline" size={size} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="horarios"
        options={{
          title: 'Horarios',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="clock-time-four" size={size} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="guia"
        options={{
          title: 'Separación',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="recycle-variant" size={size} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}
