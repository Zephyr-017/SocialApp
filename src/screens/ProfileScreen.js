import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, FlatList } from 'react-native';
import { PostContext } from '../context/PostContext';
import PostCard from '../components/PostCard';
import { useImagePicker } from '../hooks/useImagePicker';

export default function ProfileScreen() {
  const { posts } = useContext(PostContext);
  const { image, pickAndCompressImage, removeImage } = useImagePicker();

  // Hanya tampilkan postingan milik 'Saya'
  const myPosts = posts.filter(post => post.user === 'Saya');

  const renderPost = ({ item }) => (
    <PostCard post={item} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        {image ? (
          <Image source={{ uri: image }} style={styles.profileImage} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={{color: 'gray'}}>Belum ada foto</Text>
          </View>
        )}
        <Text style={styles.title}>Profil Saya</Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity style={styles.blackButton} onPress={pickAndCompressImage}>
            <Text style={styles.buttonText}>Ubah Foto</Text>
          </TouchableOpacity>
          {image && (
            <TouchableOpacity style={[styles.blackButton, { backgroundColor: 'red' }]} onPress={removeImage}>
              <Text style={styles.buttonText}>Hapus</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <Text style={styles.sectionTitle}>Postingan Saya</Text>
      <FlatList
        data={myPosts}
        keyExtractor={item => item.id}
        renderItem={renderPost}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  profileHeader: { alignItems: 'center', padding: 30, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee', marginBottom: 15 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#000' },
  profileImage: { width: 120, height: 120, borderRadius: 60, marginBottom: 20, borderWidth: 1, borderColor: '#ddd' },
  placeholder: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#f9f9f9', justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#ccc', borderStyle: 'dashed' },
  blackButton: { backgroundColor: '#111', padding: 10, paddingHorizontal: 20, alignItems: 'center', borderRadius: 30 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#000', marginHorizontal: 20, marginBottom: 10 },
});
