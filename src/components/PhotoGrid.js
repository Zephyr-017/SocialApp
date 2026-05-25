import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Dimensions, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function PhotoGrid({ photos, isCameraMode, setIsCameraMode, selectedPhoto, setSelectedPhoto }) {
  const gridData = [{ id: 'camera-button', isCamera: true }, ...photos];

  const renderGridItem = ({ item }) => {
    if (item.isCamera) {
      return (
        <TouchableOpacity 
          style={[styles.gridItem, isCameraMode && styles.gridItemSelected, { justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' }]} 
          onPress={() => setIsCameraMode(true)}
        >
          <Ionicons name="camera-outline" size={32} color="black" />
        </TouchableOpacity>
      );
    }
    
    const isSelected = !isCameraMode && selectedPhoto === item.uri;
    return (
      <TouchableOpacity 
        style={[styles.gridItem]} 
        onPress={() => {
          setSelectedPhoto(item.uri);
          setIsCameraMode(false);
        }}
      >
        <Image source={{ uri: item.uri }} style={styles.gridImage} />
        {isSelected && <View style={styles.overlay} />}
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={gridData}
      numColumns={4}
      keyExtractor={(item) => item.id}
      renderItem={renderGridItem}
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
}

const styles = StyleSheet.create({
  gridItem: { width: width / 4, height: width / 4, borderRightWidth: 1, borderBottomWidth: 1, borderColor: '#fff' },
  gridImage: { width: '100%', height: '100%' },
  gridItemSelected: { opacity: 0.6 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(255,255,255,0.4)', borderWidth: 2, borderColor: '#000' },
});
