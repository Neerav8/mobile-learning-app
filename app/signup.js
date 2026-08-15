import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import FormField from '../components/FormField';
import PrimaryButton from '../components/PrimaryButton';
import { saveUser } from '../services/storage';

export default function SignupScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSignup() {
    setError('');
    setSuccess('');

    if (!username.trim() || !email.trim() || !password.trim()) {
      setError('Signup error: username, email, and password are required.');
      return;
    }

    if (!email.includes('@')) {
      setError('Signup error: please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Signup error: password must contain at least 6 characters.');
      return;
    }

    await saveUser({ username: username.trim(), email: email.trim(), password });
    setSuccess('Account created successfully. You can now log in.');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <Text style={styles.subtitle}>Register for the Learning App</Text>

      <View style={styles.card}>
        <FormField label="Username" value={username} onChangeText={setUsername} placeholder="Choose a username" />
        <FormField label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" />
        <FormField label="Password" value={password} onChangeText={setPassword} secureTextEntry placeholder="At least 6 characters" />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        {success ? <Text style={styles.success}>{success}</Text> : null}

        <PrimaryButton title="Sign Up" onPress={handleSignup} />
        <Text style={styles.link} onPress={() => router.push('/login')}>
          Already have an account? Login
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: '#EFF6FF' },
  title: { textAlign: 'center', fontSize: 30, fontWeight: '800', color: '#111827' },
  subtitle: { textAlign: 'center', color: '#6B7280', marginTop: 6 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 18, marginTop: 24, shadowOpacity: 0.08, shadowRadius: 12, elevation: 2 },
  error: { color: '#B91C1C', backgroundColor: '#FEE2E2', padding: 12, borderRadius: 10, marginTop: 14, fontWeight: '600' },
  success: { color: '#166534', backgroundColor: '#DCFCE7', padding: 12, borderRadius: 10, marginTop: 14, fontWeight: '600' },
  link: { textAlign: 'center', color: '#2563EB', fontWeight: '700', marginTop: 18 },
});
