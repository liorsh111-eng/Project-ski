import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = async () => {
    try {
      if (!email.trim() || !password.trim()) {
        Alert.alert('Missing fields', 'Please enter email and password.');
        return;
      }

      const storedUser = await AsyncStorage.getItem('registeredUser');

      if (!storedUser) {
        Alert.alert('No account found', 'Please create an account first.');
        return;
      }

      const parsedUser = JSON.parse(storedUser);

      const normalizedEmail = email.trim().toLowerCase();
      const normalizedPassword = password.trim();

      if (
        parsedUser.email === normalizedEmail &&
        parsedUser.password === normalizedPassword
      ) {
        router.replace('/resorts' as any);
      } else {
        Alert.alert('Invalid credentials', 'Email or password is incorrect.');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not sign in.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.content}>
        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>Login to continue to SkiNav</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#8FA8BC"
          style={styles.input}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#8FA8BC"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleSignIn}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/sign-up' as any)}>
          <Text style={styles.linkText}>Create a new account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1E2D',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#C7D6E5',
    marginBottom: 32,
  },
  input: {
    backgroundColor: '#163246',
    color: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#4DA8FF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: '#062033',
    fontSize: 18,
    fontWeight: '700',
  },
  linkText: {
    color: '#9DCAFF',
    textAlign: 'center',
    fontSize: 15,
  },
});