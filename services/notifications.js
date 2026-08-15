import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function configureNotifications() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const permissions = await Notifications.getPermissionsAsync();

  if (permissions.status !== 'granted') {
    const requested = await Notifications.requestPermissionsAsync();
    return requested.status === 'granted';
  }

  return true;
}

export async function scheduleTestNotification() {
  const granted = await configureNotifications();

  if (!granted) {
    throw new Error('Notification permission was not granted.');
  }

  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Learning App',
      body: 'This is a successful test notification.',
      data: { source: 'evidence-test' },
    },
    trigger: null,
  });
}
