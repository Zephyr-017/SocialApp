import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { PostContext } from '../context/PostContext';
import PostCard from '../components/PostCard';
import { useNotifications } from '../hooks/useNotifications';

export default function HomeScreen() {
  const { posts } = useContext(PostContext);
  const { sendTestNotification } = useNotifications();

  const renderPost = ({ item }) => (
    <PostCard post={item} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.blackButton} onPress={sendTestNotification}>
          <Text style={styles.buttonText}>Kirim Test Notif (3s)</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={posts}
        keyExtractor={item => item.id}
        renderItem={renderPost}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
  blackButton: { backgroundColor: '#111', padding: 15, alignItems: 'center', borderRadius: 30 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
