// hooks/useImagePicker.js
import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { saveProfile, loadProfile, deleteProfile as deleteProfileFS } from '../utils/FileSystem';

export function useImagePicker() {
  const [image, setImage] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const savedImage = await loadProfile();
        if (savedImage) setImage(savedImage);
      } catch (error) {
        console.log("Gagal memuat foto profil", error);
      }
    };
    fetchProfile();
  }, []);

  const pickAndCompressImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;
        const manipulated = await ImageManipulator.manipulateAsync(
          uri,
          [{ resize: { width: 400 } }],
          { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
        );
        setImage(manipulated.uri);
        await saveProfile(manipulated.uri);
        Alert.alert('Sukses', 'Foto profil berhasil diubah!');
      }
    } catch (error) {
      console.error("ImagePicker Error: ", error);
      Alert.alert('Error', 'Terjadi kesalahan saat membuka galeri');
    }
  };

  const removeImage = async () => {
    setImage(null);
    await deleteProfileFS();
  };

  return { image, pickAndCompressImage, removeImage };
}