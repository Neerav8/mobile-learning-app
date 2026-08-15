import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import FormField from '../components/FormField';
import PrimaryButton from '../components/PrimaryButton';
import { getUser } from '../services/storage';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Login error: email and password are required.');
      return;
    }

    const user = await getUser();

    if (!user || user.email.toLowerCase() !== email.trim().toLowerCase() || user.password !== password) {
      setError('Login error: invalid email or password.');
      return;
    }

    router.replace('/home');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logo}><Text style={styles.logoText}>L</Text></View>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Log in to continue learning</Text>

      <View style={styles.card}>
        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="you@example.com"
        />
        <FormField
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Enter your password"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <PrimaryButton title="Login" onPress={handleLogin} />
        <PrimaryButton title="Sign Up" secondary onPress={() => router.push('/signup')} />
        <Text style={styles.link} onPress={() => router.push('/signup')}>
          Don't have an account? Sign up
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: '#EFF6FF' },
  logo: { alignSelf: 'center', width: 72, height: 72, borderRadius: 22, backgroundColor: '#2563EB', alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#FFFFFF', fontSize: 40, fontWeight: '900' },
  title: { textAlign: 'center', fontSize: 30, fontWeight: '800', color: '#111827', marginTop: 18 },
  subtitle: { textAlign: 'center', color: '#6B7280', marginTop: 6 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 18, marginTop: 24, shadowOpacity: 0.08, shadowRadius: 12, elevation: 2 },
  error: { color: '#B91C1C', backgroundColor: '#FEE2E2', padding: 12, borderRadius: 10, marginTop: 14, fontWeight: '600' },
  link: { textAlign: 'center', color: '#2563EB', fontWeight: '700', marginTop: 18 },
});
