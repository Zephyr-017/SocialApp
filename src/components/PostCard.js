import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as MediaLibrary from 'expo-media-library';
import { sharePostUrl } from '../utils/Sharing';
import { downloadAndCache } from '../utils/FileSystem';
import { PostContext } from '../context/PostContext';

export default function PostCard({ post }) {
  const { deletePost } = useContext(PostContext);

  const handleDelete = () => {
    Alert.alert(
      "Hapus Postingan",
      "Yakin mau menghapus postingan ini?",
      [
        { text: "Batal", style: "cancel" },
        { text: "Hapus", style: "destructive", onPress: () => deletePost(post.id) }
      ]
    );
  };

  const handleSaveToGallery = async () => {
    try {
      const mediaPerm = await MediaLibrary.requestPermissionsAsync();
      if (mediaPerm.status !== 'granted') {
        Alert.alert('Izin Ditolak', 'Duh, izin akses galeri ditolak.');
        return;
      }
      
      let localUri = post.image;
      // Jika image dari internet (dummy picsum), download ke cache dulu
      if (post.image.startsWith('http')) {
        localUri = await downloadAndCache(post.image);
      }
      
      await MediaLibrary.saveToLibraryAsync(localUri);
      Alert.alert('Sukses', 'Gambar berhasil disimpan ke Galeri!');
    } catch (e) {
      console.log('Gagal menyimpan gambar:', e);
      Alert.alert('Error', 'Gagal menyimpan gambar.');
    }
  };

  const handleShare = async () => {
    try {
      let localUri = post.image;
      if (post.image.startsWith('http')) {
        localUri = await downloadAndCache(post.image);
      }
      sharePostUrl(post, localUri);
    } catch (e) {
      console.log('Gagal share:', e);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.user}>{post.user}</Text>
        {post.user === 'Saya' && (
          <TouchableOpacity onPress={handleDelete}>
            <Ionicons name="trash-outline" size={24} color="red" />
          </TouchableOpacity>
        )}
      </View>
      <Image source={{ uri: post.image }} style={styles.image} />
      
      <View style={styles.igActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="heart-outline" size={28} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={26} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
          <Ionicons name="paper-plane-outline" size={26} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, { marginLeft: 'auto', marginRight: 0 }]} onPress={handleSaveToGallery}>
          <Ionicons name="bookmark-outline" size={26} color="black" />
        </TouchableOpacity>
      </View>

      <Text style={styles.text}>
        <Text style={{ fontWeight: 'bold' }}>{post.user} </Text>
        {post.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, marginHorizontal: 15, marginBottom: 15, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', borderRadius: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  user: { fontWeight: 'bold', fontSize: 18, color: '#000' },
  image: { width: '100%', height: 250, marginBottom: 15, borderRadius: 12 },
  text: { fontSize: 16, color: '#333', lineHeight: 24 },
  igActions: { flexDirection: 'row', marginBottom: 10, marginTop: 5 },
  actionButton: { marginRight: 15 },
});
