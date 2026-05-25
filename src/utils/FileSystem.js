// utils/fileSystem.js
import * as FileSystem from 'expo-file-system/legacy';
const DATA_URI = FileSystem.documentDirectory + 'app-data.json';
const PROFILE_URI = FileSystem.documentDirectory + 'app-profile.json';
// Simpan data JSON ke file
export async function saveData(data) {
    await FileSystem.writeAsStringAsync(
        DATA_URI,
        JSON.stringify(data),
        { encoding: FileSystem.EncodingType.UTF8 }
    );
}
// Baca data dari file
export async function loadData() {
    const info = await FileSystem.getInfoAsync(DATA_URI);
    if (!info.exists) return null; // file belum ada
    const content = await FileSystem.readAsStringAsync(DATA_URI);
    return JSON.parse(content);
}
// Download gambar dari URL dan cache
export async function downloadAndCache(url) {
    const filename = url.split('/').pop();
    const dest = FileSystem.cacheDirectory + filename;
    // Cek cache dulu
    const info = await FileSystem.getInfoAsync(dest);
    if (info.exists) return dest; // sudah ada di cache
    // Download dari network
    const { uri } = await FileSystem.downloadAsync(url, dest);
    return uri;
}
// Hapus file
export async function deleteData() {
    await FileSystem.deleteAsync(DATA_URI, { idempotent: true });
}

// Fitur Foto Profil Permanen
export async function saveProfile(imageUri) {
    await FileSystem.writeAsStringAsync(
        PROFILE_URI,
        JSON.stringify({ image: imageUri }),
        { encoding: FileSystem.EncodingType.UTF8 }
    );
}

export async function loadProfile() {
    const info = await FileSystem.getInfoAsync(PROFILE_URI);
    if (!info.exists) return null;
    const content = await FileSystem.readAsStringAsync(PROFILE_URI);
    return JSON.parse(content).image;
}

export async function deleteProfile() {
    const info = await FileSystem.getInfoAsync(PROFILE_URI);
    if (info.exists) {
        await FileSystem.deleteAsync(PROFILE_URI);
    }
}