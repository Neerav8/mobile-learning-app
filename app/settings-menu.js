import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';

export default function SettingsMenu() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Settings Menu</Text>
      <Text style={styles.subtitle}>Application options</Text>

      <Pressable style={styles.item} onPress={() => router.push('/settings')}>
        <Text style={styles.icon}>⚙</Text>
        <View><Text style={styles.itemTitle}>Settings</Text><Text style={styles.itemSub}>Preferences and app configuration</Text></View>
      </Pressable>

      <Pressable style={styles.item} onPress={() => router.push('/notifications')}>
        <Text style={styles.icon}>🔔</Text>
        <View><Text style={styles.itemTitle}>Notifications</Text><Text style={styles.itemSub}>Configure and test notifications</Text></View>
      </Pressable>

      <Pressable style={styles.item} onPress={() => router.push('/favorites')}>
        <Text style={styles.icon}>★</Text>
        <View><Text style={styles.itemTitle}>Favorites / Profile</Text><Text style={styles.itemSub}>Saved data and local storage</Text></View>
      </Pressable>

      <Pressable onPress={() => router.back()} style={styles.close}><Text style={styles.closeText}>Close menu</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 24, paddingTop: 70, backgroundColor: '#F8FAFC' },
  title: { fontSize: 30, fontWeight: '800', color: '#111827' },
  subtitle: { color: '#64748B', marginTop: 5, marginBottom: 22 },
  item: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  icon: { fontSize: 28, width: 48 },
  itemTitle: { fontSize: 17, fontWeight: '800', color: '#111827' },
  itemSub: { color: '#64748B', marginTop: 4 },
  close: { marginTop: 14, padding: 15, alignItems: 'center' },
  closeText: { color: '#2563EB', fontWeight: '800' },
});
