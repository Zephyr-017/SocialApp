// screens/ContactsScreen.js
import { useState } from 'react';
import { View, FlatList, Text, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import * as Contacts from 'expo-contacts';
export default function ContactsScreen() {
    const [contacts, setContacts] = useState([]);
    const loadContacts = async () => {
        const { status, canAskAgain } = await Contacts.requestPermissionsAsync();
        if (status !== 'granted') {
            if (!canAskAgain) {
                Alert.alert(
                    "Akses Diblokir",
                    "Kamu telah menolak izin kontak secara permanen. Mohon izinkan lewat Pengaturan HP.",
                    [
                        { text: "Batal", style: "cancel" },
                        { text: "Buka Pengaturan", onPress: () => Linking.openSettings() }
                    ]
                );
            }
            return;
        }
        const { data } = await Contacts.getContactsAsync({
            fields: [
                Contacts.Fields.Name,
                Contacts.Fields.PhoneNumbers,
                Contacts.Fields.Emails,
                Contacts.Fields.Image,
            ],
        });
        setContacts(data);
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Daftar Kontak</Text>
            <TouchableOpacity style={styles.blackButton} onPress={loadContacts}>
                <Text style={styles.buttonText}>Muat Kontak</Text>
            </TouchableOpacity>
            <FlatList
                data={contacts}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.contactCard}>
                        <Text style={styles.contactName}>{item.name}</Text>
                        <Text style={styles.contactNumber}>{item.phoneNumbers?.[0]?.number || 'Tidak ada nomor'}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f9f9f9', padding: 20 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#000' },
    blackButton: { backgroundColor: '#111', padding: 15, alignItems: 'center', marginBottom: 20, borderRadius: 30 },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    contactCard: { padding: 15, backgroundColor: '#fff', marginBottom: 10, borderRadius: 12, borderWidth: 1, borderColor: '#eee' },
    contactName: { fontSize: 18, fontWeight: 'bold', color: '#000', marginBottom: 5 },
    contactNumber: { fontSize: 14, color: '#666' }
});