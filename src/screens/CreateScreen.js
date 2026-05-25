import React, { useState, useEffect, useRef, useContext } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, Alert, FlatList, Dimensions, KeyboardAvoidingView, Platform, Linking } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import * as ImageManipulator from 'expo-image-manipulator';
import { Ionicons } from '@expo/vector-icons';
import { PostContext } from '../context/PostContext';
import CameraPreview from '../components/CameraPreview';
import PhotoGrid from '../components/PhotoGrid';

const { width } = Dimensions.get('window');

export default function CreateScreen({ navigation }) {
  const { addPost } = useContext(PostContext);
  const [camPerm, requestCamPerm] = useCameraPermissions();
  const [mediaPerm, requestMediaPerm] = MediaLibrary.usePermissions();
  
  const [photos, setPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null); // URI string
  const [isCameraMode, setIsCameraMode] = useState(false); // Default ke foto terbaru dari galeri
  
  const [step, setStep] = useState(1); // 1 = Pilih/Foto, 2 = Caption
  const [caption, setCaption] = useState('');
  
  const [facing, setFacing] = useState('back');
  const [flash, setFlash] = useState('off');
  const [countdown, setCountdown] = useState(0);
  const camRef = useRef(null);

  useEffect(() => {
    const askPermissions = async () => {
      // Jika izin belum diberikan, otomatis minta
      if (mediaPerm && mediaPerm.status === 'undetermined') {
        await requestMediaPerm();
      }
      if (camPerm && camPerm.status === 'undetermined') {
        await requestCamPerm();
      }
    };
    askPermissions();
  }, [mediaPerm?.status, camPerm?.status]);

  useEffect(() => {
    // Load photos jika izin media sudah diberikan
    if (mediaPerm?.status === 'granted') {
      loadPhotos();
    }
  }, [mediaPerm?.status]);

  const loadPhotos = async () => {
    const { assets } = await MediaLibrary.getAssetsAsync({
      mediaType: 'photo',
      first: 1000,
      sortBy: [[MediaLibrary.SortBy.creationTime, false]],
    });
    setPhotos(assets);
    
    if (assets.length > 0) {
      // Default: Tampilkan gambar terakhir yang disimpan di layar preview
      setSelectedPhoto(assets[0].uri);
      setIsCameraMode(false);
    } else {
      // Jika galeri kosong melompong, barulah default ke mode kamera
      setIsCameraMode(true);
    }
  };

  const takePicture = async () => {
    if (!camRef.current) return null;
    const pic = await camRef.current.takePictureAsync({ quality: 0.8 });
    const resized = await ImageManipulator.manipulateAsync(
      pic.uri,
      [{ resize: { width: 800 } }],
      { compress: 0.75, format: ImageManipulator.SaveFormat.JPEG }
    );
    
    // Simpan foto hasil jepretan ke album Galeri perangkat
    try {
      if (mediaPerm?.status === 'granted') {
        await MediaLibrary.saveToLibraryAsync(resized.uri);
      }
    } catch (error) {
      console.log('Gagal menyimpan ke galeri:', error);
    }
    
    return resized.uri;
  };

  const handleShutter = () => {
    if (countdown > 0) return; // Cegah pencet berkali-kali
    let count = 3;
    setCountdown(count);
    const timer = setInterval(() => {
      count -= 1;
      setCountdown(count);
      if (count === 0) {
        clearInterval(timer);
        handleNext();
      }
    }, 1000);
  };

  const handleNext = async () => {
    if (isCameraMode) {
      const newPhotoUri = await takePicture();
      if (newPhotoUri) {
        setSelectedPhoto(newPhotoUri);
        setIsCameraMode(false);
        setStep(2);
      }
    } else {
      if (!selectedPhoto) {
        Alert.alert('Pilih Foto', 'Silakan pilih foto terlebih dahulu');
        return;
      }
      setStep(2);
    }
  };

  const handlePost = () => {
    const newPost = {
      id: Date.now().toString(),
      user: 'Saya',
      image: selectedPhoto,
      text: caption || '...'
    };
    addPost(newPost);

    Alert.alert('Berhasil', 'Postingan berhasil dibuat!');
    // Reset state
    setStep(1);
    setCaption('');
    setIsCameraMode(false);
    setSelectedPhoto(photos.length > 0 ? photos[0].uri : null);
    // Navigasi ke Home
    if (navigation) {
      navigation.navigate('Home');
    }
  };

  // ----- UI: Izin Belum Diberikan -----
  if (!camPerm?.granted || !mediaPerm?.granted) {
    const handleRequestPerms = async () => {
      let cPerm = camPerm;
      let mPerm = mediaPerm;
      
      if (!cPerm?.granted) cPerm = await requestCamPerm();
      if (!mPerm?.granted) mPerm = await requestMediaPerm();
      
      const cBlocked = !cPerm?.granted && cPerm?.canAskAgain === false;
      const mBlocked = !mPerm?.granted && mPerm?.canAskAgain === false;
      
      if (cBlocked || mBlocked) {
        Alert.alert(
          "Akses Diblokir",
          "Kamu telah menolak izin secara permanen. Mohon izinkan Kamera & Galeri lewat Pengaturan HP.",
          [
            { text: "Batal", style: "cancel" },
            { text: "Buka Pengaturan", onPress: () => Linking.openSettings() }
          ]
        );
      }
    };

    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>Akses Kamera & Galeri diperlukan</Text>
        <TouchableOpacity style={styles.blackButton} onPress={handleRequestPerms}>
          <Text style={styles.buttonText}>Izinkan</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ----- UI: Step 2 (Caption) -----
  if (step === 2) {
    return (
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : null}>
        {/* Header Step 2 */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setStep(1)} style={{ padding: 5 }}>
            <Ionicons name="arrow-back" size={28} color="black" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Postingan Baru</Text>
          <TouchableOpacity onPress={handlePost} style={{ padding: 5 }}>
            <Text style={styles.headerAction}>Bagikan</Text>
          </TouchableOpacity>
        </View>
        
        {/* Body Step 2 */}
        <View style={styles.captionContainer}>
          <Image source={{ uri: selectedPhoto }} style={styles.captionImage} />
          <TextInput
            style={styles.captionInput}
            placeholder="Tulis caption..."
            placeholderTextColor="#999"
            multiline
            value={caption}
            onChangeText={setCaption}
            autoFocus
          />
        </View>
      </KeyboardAvoidingView>
    );
  }

  // ----- UI: Step 1 (Galeri / Kamera) -----
  return (
    <View style={styles.container}>
      {/* Header Step 1 */}
      <View style={styles.header}>
        <Text style={styles.headerTitleLeft}>Postingan Baru</Text>
        <TouchableOpacity onPress={handleNext} style={{ padding: 5 }}>
          <Text style={styles.headerAction}>Selanjutnya</Text>
        </TouchableOpacity>
      </View>

      {/* Top Half: Preview */}
      <View style={styles.previewContainer}>
        {isCameraMode ? (
          <CameraPreview 
            camRef={camRef}
            facing={facing}
            setFacing={setFacing}
            flash={flash}
            setFlash={setFlash}
            countdown={countdown}
            handleShutter={handleShutter}
          />
        ) : (
          selectedPhoto ? (
            <Image source={{ uri: selectedPhoto }} style={{ flex: 1 }} resizeMode="cover" />
          ) : (
            <View style={[styles.center, { backgroundColor: '#f9f9f9' }]}>
              <Text style={{color: '#999'}}>Belum ada foto</Text>
            </View>
          )
        )}
      </View>

      {/* Bottom Half: Grid */}
      <PhotoGrid 
        photos={photos}
        isCameraMode={isCameraMode}
        setIsCameraMode={setIsCameraMode}
        selectedPhoto={selectedPhoto}
        setSelectedPhoto={setSelectedPhoto}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  permissionText: { fontSize: 16, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  blackButton: { backgroundColor: '#111', padding: 15, borderRadius: 30, alignItems: 'center', width: '100%' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  
  // Header
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee', backgroundColor: '#fff' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  headerTitleLeft: { fontSize: 20, fontWeight: 'bold' },
  headerAction: { color: '#000', fontSize: 16, fontWeight: 'bold' },

  // Step 1: Preview Container
  previewContainer: { width: '100%', height: width, backgroundColor: '#000' }, // Square aspect ratio

  // Step 2: Caption
  captionContainer: { flexDirection: 'row', padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  captionImage: { width: 60, height: 60, borderRadius: 8, marginRight: 15 },
  captionInput: { flex: 1, fontSize: 16, minHeight: 60, textAlignVertical: 'top' },
});
