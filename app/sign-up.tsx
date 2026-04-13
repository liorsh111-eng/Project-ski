import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignUpScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = async () => {
  if (!fullName || !email || !password || !confirmPassword) {
    Alert.alert('Missing fields', 'Please fill in all the fields.');
    return;
  }

  if (password !== confirmPassword) {
    Alert.alert('Password mismatch', 'Passwords do not match.');
    return;
  }

  try {
    const userData = {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password: password.trim(),
    };

    await AsyncStorage.setItem('registeredUser', JSON.stringify(userData));

    const checkUser = await AsyncStorage.getItem('registeredUser');

    Alert.alert('Saved user', checkUser ?? 'Nothing was saved', [
      {
        text: 'OK',
        onPress: () => router.push('/sign-in' as any),
      },
    ]);
  } catch (error) {
    Alert.alert('Error', 'Could not save user data.');
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.content}>
        <Text style={styles.title}>Sign Up</Text>
        <Text style={styles.subtitle}>Create your SkiNav account</Text>

        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#8FA8BC"
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
        />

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

        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor="#8FA8BC"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace('/sign-in')}>
          <Text style={styles.linkText}>Already have an account? Sign In</Text>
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