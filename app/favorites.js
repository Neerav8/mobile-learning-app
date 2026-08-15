import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import AppHeader from '../components/AppHeader';
import { getFavorites, getUser, getStorageSnapshot } from '../services/storage';

export default function FavoritesScreen() {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [snapshot, setSnapshot] = useState({});

  useEffect(() => {
    Promise.all([getUser(), getFavorites(), getStorageSnapshot()])
      .then(([u, f, s]) => {
        setUser(u);
        setFavorites(f);
        setSnapshot(s);
      });
  }, []);

  return (
    <View style={styles.screen}>
      <AppHeader title="Favorites / Profile" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.section}>Profile</Text>
          <Text style={styles.name}>{user?.username || 'Demo User'}</Text>
          <Text style={styles.email}>{user?.email || 'No saved account'}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Favorites</Text>
          {favorites.length === 0 ? <Text style={styles.muted}>No favorites saved yet. Return to Home and tap ☆.</Text> : null}
          {favorites.map((item) => <Text key={item.id} style={styles.favorite}>★ {item.title}</Text>)}
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Local Storage Evidence</Text>
          <Text style={styles.muted}>The JSON below is read directly from AsyncStorage.</Text>
          <Text style={styles.code}>{JSON.stringify(snapshot, null, 2)}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 20, paddingBottom: 40 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: '#E5E7EB' },
  section: { fontSize: 18, fontWeight: '800', color: '#111827', marginBottom: 10 },
  name: { fontSize: 23, fontWeight: '800', color: '#2563EB' },
  email: { color: '#64748B', marginTop: 4 },
  muted: { color: '#64748B', lineHeight: 21 },
  favorite: { color: '#374151', paddingVertical: 7 },
  code: { marginTop: 12, backgroundColor: '#111827', color: '#E5E7EB', padding: 12, borderRadius: 10, fontSize: 11 },
});
