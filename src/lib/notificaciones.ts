import * as Notifications from 'expo-notifications';

// Muestra las notificaciones mientras la app está abierta
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function notificarCamionCerca(unidad: string, tipo: string): Promise<boolean> {
  const permiso = await Notifications.getPermissionsAsync();
  let concedido = permiso.granted;
  if (!concedido) {
    const pedido = await Notifications.requestPermissionsAsync();
    concedido = pedido.granted;
  }
  if (!concedido) return false;

  await Notifications.scheduleNotificationAsync({
    content: {
      title: `${unidad} está cerca`,
      body: `La unidad de ${tipo.toLowerCase()} llegará en pocos minutos. Prepara tus bolsas separadas.`,
      sound: true,
    },
    trigger: null,
  });
  return true;
}
