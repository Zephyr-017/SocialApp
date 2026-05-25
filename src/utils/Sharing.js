
import * as Sharing from 'expo-sharing';
import { Linking, Share, Platform, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';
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
export async function openLink(url) {
    const bisa = await Linking.canOpenURL(url);
    if (bisa) await Linking.openURL(url);
}
export async function sharePostUrl(post, localImageUri) {
    try {
        const message = `Keren banget! Cek postingan dari ${post.user} di SocialApp\n\nBuka diaplikasi: namaapp://home`;

        if (Platform.OS === 'ios') {
            await Share.share({
                message: message,
                url: localImageUri,
            });
        } else {
            await Clipboard.setStringAsync(message);
            await Sharing.shareAsync(localImageUri, { dialogTitle: 'Bagikan Postingan (Paste teks untuk link)' });
        }
    } catch (error) {
        console.error("Gagal membagikan:", error.message);
    }
}
export async function getInitialLink() {
    const url = await Linking.getInitialURL();
    return url;
}