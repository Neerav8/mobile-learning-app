import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { getUser } from '../services/storage';

export default function Index() {
  useEffect(() => {
    getUser().then((user) => {
      router.replace(user ? '/home' : '/login');
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>L</Text>
      <Text style={styles.title}>Learning App</Text>
      <Text style={styles.subtitle}>Loading…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EFF6FF' },
  logo: { fontSize: 64, fontWeight: '900', color: '#2563EB' },
  title: { fontSize: 28, fontWeight: '800', color: '#111827' },
  subtitle: { marginTop: 8, color: '#6B7280' },
});
