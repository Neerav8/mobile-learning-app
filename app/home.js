import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import AppHeader from '../components/AppHeader';
import { fetchLearningItems } from '../services/api';
import { getFavorites, saveFavorites } from '../services/storage';

export default function HomeScreen() {
  const [items, setItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    Promise.all([fetchLearningItems(), getFavorites()])
      .then(([apiItems, saved]) => {
        setItems(apiItems);
        setFavorites(saved);
      })
      .catch(() => setApiError('Unable to fetch API data. Check your internet connection.'))
      .finally(() => setLoading(false));
  }, []);

  async function toggleFavorite(item) {
    const exists = favorites.some((x) => x.id === item.id);
    const next = exists ? favorites.filter((x) => x.id !== item.id) : [...favorites, item];
    setFavorites(next);
    await saveFavorites(next);
  }

  return (
    <View style={styles.screen}>
      <AppHeader title="Home" onMenu={() => router.push('/settings-menu')} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Featured learning</Text>
        <Text style={styles.description}>Data below is fetched from an external API.</Text>

        {loading ? <ActivityIndicator size="large" color="#2563EB" style={{ marginTop: 30 }} /> : null}
        {apiError ? <Text style={styles.error}>{apiError}</Text> : null}

        {items.map((item) => {
          const favorite = favorites.some((x) => x.id === item.id);
          return (
            <View key={item.id} style={styles.item}>
              <Pressable style={{ flex: 1 }} onPress={() => router.push({ pathname: '/detail', params: { id: item.id, title: item.title, body: item.body } })}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemBody} numberOfLines={2}>{item.body}</Text>
              </Pressable>
              <Pressable onPress={() => toggleFavorite(item)} style={styles.star}>
                <Text style={styles.starText}>{favorite ? '★' : '☆'}</Text>
              </Pressable>
            </View>
          );
        })}

        <Pressable onPress={() => router.push('/favorites')} style={styles.profileButton}>
          <Text style={styles.profileText}>Favorites / Profile ({favorites.length})</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 20, paddingBottom: 40 },
  heading: { fontSize: 26, fontWeight: '800', color: '#111827' },
  description: { color: '#64748B', marginTop: 5, marginBottom: 16 },
  item: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12, flexDirection: 'row', borderWidth: 1, borderColor: '#E5E7EB' },
  itemTitle: { fontSize: 17, fontWeight: '800', color: '#1D4ED8', textTransform: 'capitalize' },
  itemBody: { color: '#4B5563', marginTop: 7, lineHeight: 20 },
  star: { width: 42, alignItems: 'center', justifyContent: 'center' },
  starText: { fontSize: 28, color: '#F59E0B' },
  profileButton: { backgroundColor: '#DBEAFE', padding: 16, borderRadius: 12, marginTop: 8 },
  profileText: { textAlign: 'center', color: '#1D4ED8', fontWeight: '800' },
  error: { color: '#B91C1C', backgroundColor: '#FEE2E2', padding: 12, borderRadius: 10, marginBottom: 15 },
});
