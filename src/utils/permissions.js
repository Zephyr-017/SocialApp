import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotifications() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    console.warn('Permission notifikasi ditolak');
    return null;
  }

  return null;
}

export async function scheduleLocalNotification(judul, isi, detik) {
  try {
    const settings = await Notifications.getPermissionsAsync();
    console.log('Status Izin Notif saat kirim:', settings.status);
    if (settings.status !== 'granted') {
      console.warn('Gagal menjadwalkan notif karena izin belum diberikan!');
      return;
    }

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: judul,
        body: isi,
        data: { screen: 'HomeScreen' },
        sound: true,
      },
      trigger: {
        type: 'timeInterval',
        seconds: detik,
        channelId: 'default',
      },
    });
    console.log('Notifikasi berhasil dijadwalkan dengan ID:', id);
  } catch (error) {
    console.error('Error saat menjadwalkan notifikasi:', error);
  }
}
export async function cancelAllNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}