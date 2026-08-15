import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { configureNotifications, scheduleTestNotification } from '../services/notifications';

export default function NotificationsScreen() {
  const [configured, setConfigured] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    configureNotifications().then(setConfigured).catch(() => setConfigured(false));
  }, []);

  async function testNotification() {
    try {
      await scheduleTestNotification();
      setMessage('Test notification scheduled successfully. Check your notification tray.');
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Notifications</Text>
      <Text style={styles.subtitle}>Notification configuration and testing</Text>

      <View style={styles.card}>
        <Text style={styles.section}>Configuration</Text>
        <Text style={styles.status}>{configured ? '✓ Permission/configuration ready' : 'Permission not granted yet'}</Text>
        <Text style={styles.details}>The app creates an Android notification channel, requests permission, and configures the foreground notification handler.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Test Alert</Text>
        <Text style={styles.details}>Press the button to trigger a local notification immediately.</Text>
        <Pressable style={styles.button} onPress={testNotification}>
          <Text style={styles.buttonText}>Trigger Test Notification</Text>
        </Pressable>
        {message ? <Text style={styles.message}>{message}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 24, paddingTop: 70, backgroundColor: '#F8FAFC' },
  title: { fontSize: 30, fontWeight: '800', color: '#111827' },
  subtitle: { color: '#64748B', marginTop: 5, marginBottom: 22 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: '#E5E7EB' },
  section: { fontSize: 18, fontWeight: '800', color: '#111827' },
  status: { color: '#166534', fontWeight: '800', marginTop: 12 },
  details: { color: '#64748B', lineHeight: 21, marginTop: 8 },
  button: { backgroundColor: '#2563EB', padding: 16, borderRadius: 12, marginTop: 18, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '800' },
  message: { marginTop: 14, color: '#1E40AF', fontWeight: '700', lineHeight: 20 },
});
