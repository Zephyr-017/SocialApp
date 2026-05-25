// utils/notifications.js
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Konfigurasi handler agar notifikasi muncul saat aplikasi sedang dibuka (foreground)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Dapatkan Expo Push Token untuk push notification
export async function registerForPushNotifications() {
  // 1. Setup channel untuk Android (Wajib untuk Android 8+)
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  // 2. Minta Izin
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
// Jadwalkan notifikasi lokal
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
        data: { screen: 'HomeScreen' }, // payload untuk deep link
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
// Batalkan semua notifikasi terjadwal
export async function cancelAllNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}