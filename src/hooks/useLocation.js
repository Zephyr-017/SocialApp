// hooks/useLocation.js
import { useState, useEffect } from 'react';
import { Linking, Alert } from 'react-native';
import * as Location from 'expo-location';
export function useLocation() {
  const [loc, setLoc] = useState(null);
  const [error, setError] = useState(null);
  const requestPermission = async () => {
    setError(null);
    const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      setError('Izin lokasi ditolak');
      if (!canAskAgain) {
        Alert.alert(
          "Akses Diblokir",
          "Kamu telah menolak izin lokasi secara permanen. Mohon izinkan lewat Pengaturan HP.",
          [
            { text: "Batal", style: "cancel" },
            { text: "Buka Pengaturan", onPress: () => Linking.openSettings() }
          ]
        );
      }
      return false;
    }
    
    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    setLoc(pos.coords);
    return true;
  };

  useEffect(() => {
    let subscription;
    (async () => {
      const { status } = await Location.getForegroundPermissionsAsync();
      if (status === 'granted') {
        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
        setLoc(pos.coords);
        subscription = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.Balanced, distanceInterval: 10 },
          (newPos) => setLoc(newPos.coords)
        );
      } else {
        // Tampilkan tombol Izinkan (jangan otomatis popup)
        setError('Izin lokasi diperlukan');
      }
    })();
    // WAJIB: hentikan tracking saat komponen unmount
    return () => subscription?.remove();
  }, []);
  return { loc, error, requestPermission };
}
export async function getAlamat(latitude, longitude) {
  const results = await Location.reverseGeocodeAsync({
    latitude,
    longitude,
  });
  const r = results[0];
  return `${r.street}, ${r.district}, ${r.city}, ${r.region}`;
}