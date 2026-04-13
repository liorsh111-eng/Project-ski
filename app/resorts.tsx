import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ResortsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.content}>
        <Text style={styles.title}>Search Resort</Text>
        <Text style={styles.subtitle}>Choose a ski resort to download its map</Text>

        <TextInput
          placeholder="Search resort..."
          placeholderTextColor="#8FA8BC"
          style={styles.input}
          defaultValue="Val Thorens"
        />

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Available resort</Text>
          <Text style={styles.cardTitle}>Val Thorens</Text>
          <Text style={styles.cardText}>France</Text>
          <Text style={styles.cardText}>First map is free</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/map' as any)}
        >
          <Text style={styles.buttonText}>Download Map</Text>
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
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#C7D6E5',
    marginBottom: 28,
  },
  input: {
    backgroundColor: '#163246',
    color: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 20,
    fontSize: 16,
  },
  card: {
    backgroundColor: '#163246',
    borderRadius: 20,
    padding: 20,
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
    marginBottom: 4,
  },
  button: {
    backgroundColor: '#4DA8FF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#062033',
    fontSize: 18,
    fontWeight: '700',
  },
});