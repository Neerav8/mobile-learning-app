import { Text, TextInput, StyleSheet } from 'react-native';

export default function FormField({ label, ...props }) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        {...props}
      />
    </>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: 12, marginBottom: 6, color: '#374151', fontWeight: '700' },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
});
