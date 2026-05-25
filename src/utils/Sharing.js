// utils/sharing.js
import * as Sharing from 'expo-sharing';
import { Linking, Share, Platform, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';

// Share file ke app lain (WhatsApp, Telegram, dll)
export async function shareFile(uri, mimeType) {
    const bisa = await Sharing.isAvailableAsync();
    if (!bisa) {
        console.warn('Sharing tidak tersedia di perangkat ini');
        return;
    }
    await Sharing.shareAsync(uri, {
        mimeType: mimeType || 'image/jpeg',
        dialogTitle: 'Bagikan via...',
    });
}
// Buka URL di browser atau app
export async function openLink(url) {
    const bisa = await Linking.canOpenURL(url);
    if (bisa) await Linking.openURL(url);
}

// Bagikan gambar beserta teks Deep Link
export async function sharePostUrl(post, localImageUri) {
    try {
        const message = `Keren banget! Cek postingan dari ${post.user} di SocialApp\n\nBuka diaplikasi: namaapp://home`;
        
        if (Platform.OS === 'ios') {
            // iOS mendukung kirim gambar + teks sekaligus via RN Share
            await Share.share({
                message: message,
                url: localImageUri,
            });
        } else {
            // Android sering bermasalah menggabungkan gambar & teks.
            // Solusi: Salin teks ke Clipboard secara diam-diam, lalu buka pengirim gambar.
            await Clipboard.setStringAsync(message);
            await Sharing.shareAsync(localImageUri, { dialogTitle: 'Bagikan Postingan (Paste teks untuk link)' });
        }
    } catch (error) {
        console.error("Gagal membagikan:", error.message);
    }
}
// Baca deep link saat app pertama dibuka
export async function getInitialLink() {
    const url = await Linking.getInitialURL();
    return url; // contoh: 'namaapp://post/123'
}
// app.json tambahkan: "scheme": "namaapp"
// Deep link: namaapp://screen/parameter