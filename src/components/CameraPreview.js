import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';

export default function CameraPreview({ camRef, facing, setFacing, flash, setFlash, countdown, handleShutter }) {
  return (
    <View style={{ flex: 1 }}>
      <CameraView ref={camRef} style={{ flex: 1 }} facing={facing} flash={flash} />
      
      {/* Flash Toggle */}
      <TouchableOpacity 
        style={styles.flashButton} 
        onPress={() => setFlash(f => f === 'off' ? 'on' : 'off')}
      >
        <Ionicons name={flash === 'on' ? "flash" : "flash-off"} size={24} color="white" />
      </TouchableOpacity>

      {/* Countdown Text */}
      {countdown > 0 && (
        <View style={styles.countdownContainer}>
          <Text style={styles.countdownText}>{countdown}</Text>
        </View>
      )}

      {/* Shutter Button */}
      <View style={styles.shutterContainer}>
        <TouchableOpacity style={styles.shutterButton} onPress={handleShutter}>
          <View style={styles.shutterInner} />
        </TouchableOpacity>
      </View>

      {/* Flip Camera */}
      <TouchableOpacity style={styles.flipButton} onPress={() => setFacing(f => f === 'back' ? 'front' : 'back')}>
        <Ionicons name="camera-reverse" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  flipButton: { position: 'absolute', bottom: 20, right: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 12, borderRadius: 30 },
  flashButton: { position: 'absolute', top: 20, right: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 12, borderRadius: 30 },
  countdownContainer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center' },
  countdownText: { fontSize: 80, fontWeight: 'bold', color: 'rgba(255,255,255,0.8)', textShadowColor: '#000', textShadowRadius: 10 },
  shutterContainer: { position: 'absolute', bottom: 20, width: '100%', alignItems: 'center' },
  shutterButton: { width: 70, height: 70, borderRadius: 35, backgroundColor: 'transparent', borderWidth: 4, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  shutterInner: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#fff' },
});
