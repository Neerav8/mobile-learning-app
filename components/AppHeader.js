import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AppHeader({ title, onMenu }) {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.logo}><Text style={styles.logoText}>L</Text></View>
        <View>
          <Text style={styles.brandName}>Learning App</Text>
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>

      {onMenu && (
        <Pressable
          accessibilityLabel="Settings menu"
          onPress={onMenu}
          style={styles.menuButton}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: { flexDirection: 'row', alignItems: 'center' },
  logo: {
    width: 42, height: 42, borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  logoText: { fontSize: 24, fontWeight: '800', color: '#2563EB' },
  brandName: { color: '#FFFFFF', fontWeight: '800', fontSize: 17 },
  title: { color: '#DBEAFE', marginTop: 2, fontSize: 13 },
  menuButton: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center',
  },
  menuIcon: { color: '#FFFFFF', fontSize: 25 },
});
