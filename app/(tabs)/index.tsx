import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧠 BrainPower Scanner</Text>
      <Text style={styles.subtitle}>Discover your amazing brain!</Text>
      <Text style={styles.fun}>⚗️ Just for fun — not real science!</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/(tabs)/scan')}
      >
        <Text style={styles.buttonText}>START SCAN ⚡</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#7C3AED', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 12 },
  subtitle: { fontSize: 20, color: '#E9D5FF', textAlign: 'center', marginBottom: 16 },
  fun: { fontSize: 14, color: '#C4B5FD', textAlign: 'center', marginBottom: 48 },
  button: { backgroundColor: '#F59E0B', borderRadius: 32, paddingVertical: 20, paddingHorizontal: 48 },
  buttonText: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
});