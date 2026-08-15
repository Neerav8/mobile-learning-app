import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function DetailScreen() {
  const { id, title, body } = useLocalSearchParams();

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}><Text style={styles.back}>‹ Back</Text></Pressable>
        <Text style={styles.headerTitle}>Detail</Text>
        <View style={{ width: 55 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.badge}>ITEM #{id}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.label}>Item information</Text>
        <Text style={styles.body}>{body}</Text>
        <View style={styles.info}>
          <Text style={styles.infoTitle}>Detail screen implemented</Text>
          <Text style={styles.infoText}>This screen receives item data from the Home screen through Expo Router navigation parameters.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 18, backgroundColor: '#2563EB', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  back: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  headerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  content: { padding: 24 },
  badge: { color: '#2563EB', fontWeight: '800', letterSpacing: 1 },
  title: { fontSize: 30, lineHeight: 36, fontWeight: '800', color: '#111827', marginTop: 10, textTransform: 'capitalize' },
  label: { fontSize: 15, fontWeight: '800', color: '#374151', marginTop: 30 },
  body: { fontSize: 17, color: '#4B5563', lineHeight: 27, marginTop: 8 },
  info: { marginTop: 30, padding: 18, backgroundColor: '#DBEAFE', borderRadius: 14 },
  infoTitle: { color: '#1E40AF', fontWeight: '800', fontSize: 16 },
  infoText: { color: '#1E3A8A', marginTop: 6, lineHeight: 21 },
});
