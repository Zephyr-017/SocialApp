import React, { createContext, useState, useEffect } from 'react';
import { saveData, loadData } from '../utils/FileSystem';

const initialPosts = [
  { id: '1', user: 'Budi', image: 'https://picsum.photos/400/300?random=1', text: 'Pemandangan yang indah!' },
  { id: '2', user: 'Siti', image: 'https://picsum.photos/400/300?random=2', text: 'Lagi jalan-jalan nih.' }
];

export const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState(initialPosts);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const savedPosts = await loadData();
        console.log("Load data dari FileSystem:", savedPosts ? savedPosts.length : "kosong");
        // Kalau file sudah ada isinya, kita pakai itu. Jika kosong/null, tetap pakai initialPosts
        if (savedPosts && savedPosts.length > 0) {
          setPosts(savedPosts);
        }
      } catch (e) {
        console.error("Gagal load data:", e);
      }
    };
    fetchData();
  }, []);

  const addPost = async (newPost) => {
    // Taruh post baru di paling atas (index 0)
    const newPostsArray = [newPost, ...posts];
    setPosts(newPostsArray);
    
    // Simpan data terbaru ke dalam penyimpanan perangkat
    try {
      await saveData(newPostsArray);
      console.log("Berhasil simpan ke FileSystem!");
    } catch (e) {
      console.error("Gagal simpan ke FileSystem:", e);
    }
  };

  const deletePost = async (id) => {
    const filteredPosts = posts.filter(post => post.id !== id);
    setPosts(filteredPosts);
    try {
      await saveData(filteredPosts);
      console.log("Berhasil menghapus dari FileSystem!");
    } catch (e) {
      console.error("Gagal menghapus dari FileSystem:", e);
    }
  };

  return (
    <PostContext.Provider value={{ posts, addPost, deletePost }}>
      {children}
    </PostContext.Provider>
  );
};
