import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Switch, Pressable } from 'react-native';
import { getSettings, saveSettings } from '../services/storage';
import { router } from 'expo-router';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({ notifications: true, darkMode: false });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  async function update(key, value) {
    const next = { ...settings, [key]: value };
    setSettings(next);
    await saveSettings(next);
    setSaved(true);
    setTimeout(() => setSaved(false), 1200);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Manage your application preferences</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <View><Text style={styles.label}>Notifications</Text><Text style={styles.sub}>Allow app notification alerts</Text></View>
          <Switch value={settings.notifications} onValueChange={(v) => update('notifications', v)} />
        </View>

        <View style={styles.row}>
          <View><Text style={styles.label}>Dark mode</Text><Text style={styles.sub}>Save this preference locally</Text></View>
          <Switch value={settings.darkMode} onValueChange={(v) => update('darkMode', v)} />
        </View>
      </View>

      {saved ? <Text style={styles.saved}>Settings saved to local storage.</Text> : null}

      <Pressable style={styles.button} onPress={() => router.push('/notifications')}>
        <Text style={styles.buttonText}>Open Notifications</Text>
      </Pressable>
      <Pressable style={styles.link} onPress={() => router.back()}>
        <Text style={styles.linkText}>Back to Settings Menu</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 24, paddingTop: 70, backgroundColor: '#F8FAFC' },
  title: { fontSize: 30, fontWeight: '800', color: '#111827' },
  subtitle: { color: '#64748B', marginTop: 5, marginBottom: 22 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, paddingHorizontal: 18, borderWidth: 1, borderColor: '#E5E7EB' },
  row: { minHeight: 82, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontSize: 17, fontWeight: '800', color: '#111827' },
  sub: { color: '#64748B', marginTop: 4 },
  saved: { marginTop: 14, color: '#166534', fontWeight: '700' },
  button: { backgroundColor: '#2563EB', padding: 16, borderRadius: 12, marginTop: 22, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '800' },
  link: { padding: 16, alignItems: 'center' },
  linkText: { color: '#2563EB', fontWeight: '700' },
});
