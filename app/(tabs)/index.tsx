import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.content}>
        <Text style={styles.title}>SkiNav</Text>
        <Text style={styles.subtitle}>Navigate Val Thorens in real time</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Demo resort</Text>
          <Text style={styles.cardTitle}>Val Thorens</Text>
          <Text style={styles.cardText}>First map is free</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/sign-in')}
        >
          <Text style={styles.buttonText}>Start</Text>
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
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#C7D6E5',
    marginBottom: 40,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#163246',
    padding: 24,
    borderRadius: 20,
    marginBottom: 24,
  },
  cardLabel: {
    fontSize: 14,
    color: '#8FB3CC',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 16,
    color: '#DDEAF5',
  },
  button: {
    backgroundColor: '#4DA8FF',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,
  },
  buttonText: {
    color: '#062033',
    fontSize: 18,
    fontWeight: '700',
  },
});
