import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import { useLocation } from '../hooks/useLocation';
export default function MapScreen() {
  const { loc, error, requestPermission } = useLocation();

  // Bikin dummy marker untuk "user lain" berdasarkan posisi user saat ini
  // Hooks harus dipanggil sebelum early return (aturan React)
  const nearbyUsers = useMemo(() => {
    if (!loc) return [];
    return [
      { id: '1', title: 'Budi', desc: 'Lagi ngopi', latOffset: 0.002, lngOffset: 0.001 },
      { id: '2', title: 'Siti', desc: 'Jalan-jalan', latOffset: -0.001, lngOffset: -0.002 },
      { id: '3', title: 'Agus', desc: 'Di kantor', latOffset: 0.003, lngOffset: -0.003 },
    ].map(u => ({
      ...u,
      coordinate: {
        latitude: loc.latitude + u.latOffset,
        longitude: loc.longitude + u.lngOffset,
      }
    }));
  }, [loc?.latitude, loc?.longitude]);
  
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>{error}</Text>
        <TouchableOpacity style={styles.blackButton} onPress={requestPermission}>
          <Text style={styles.buttonText}>Izinkan</Text>
        </TouchableOpacity>
      </View>
    );
  }
  if (!loc) return <View style={styles.center}><Text style={styles.text}>Mengambil lokasi...</Text></View>;

  return (
    <MapView
      style={{ flex: 1 }}
      showsUserLocation={true}
      region={{
        latitude: loc.latitude,
        longitude: loc.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}>
      {/* Pin posisi user */}
      <Marker
        coordinate={loc}
        title='Posisi Saya'
        description='Lokasi saat ini'
        pinColor='blue'
      />
      
      {/* Pin User Lain */}
      {nearbyUsers.map(user => (
        <Marker
          key={user.id}
          coordinate={user.coordinate}
          title={user.title}
          description={user.desc}
          pinColor='red'
        />
      ))}
      
      {/* Lingkaran radius 200m */}
      <Circle
        center={loc}
        radius={200}
        fillColor='rgba(0,0,0,0.1)'
        strokeColor='#000'
        strokeWidth={2}
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  text: { fontSize: 18, fontWeight: 'bold', color: '#000', textTransform: 'uppercase' },
  permissionText: { fontSize: 16, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#000' },
  blackButton: { backgroundColor: '#111', padding: 15, borderRadius: 30, alignItems: 'center', width: '80%' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});