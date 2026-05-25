import { useEffect } from 'react';
import { Alert } from 'react-native';
import { registerForPushNotifications, scheduleLocalNotification } from '../utils/permissions';

export const useNotifications = () => {
  useEffect(() => {
    // Daftarkan push token saat awal
    registerForPushNotifications();
  }, []);

  const sendTestNotification = () => {
    scheduleLocalNotification('Chat Masuk', 'Hai, lagi apa nih?', 3);
    Alert.alert('Terkirim', 'Tunggu 3 detik, notifikasi sungguhan akan muncul dari atas layar!');
  };

  return { sendTestNotification };
};
