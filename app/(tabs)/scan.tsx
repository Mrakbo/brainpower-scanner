import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const RESULTS = [
  "🌟 Creativity Level: MEGA HIGH!",
  "⚡ Brain Speed: SUPER FAST!",
  "🎯 Focus Power: INCREDIBLE!",
  "💡 Big Ideas Detected: YES!",
  "🚀 Imagination: OFF THE CHARTS!",
  "🦸 Problem Solver: ACTIVATED!",
];

export default function ScanScreen() {
  const [phase, setPhase] = useState<'scanning' | 'result'>('scanning');
  const [result, setResult] = useState('');
  const pulse = useRef(new Animated.Value(1)).current;

  const startScan = () => {
    setPhase('scanning');
    setResult('');
    pulse.setValue(1);

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.3, duration: 600, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    ).start();

    setTimeout(() => {
      const random = RESULTS[Math.floor(Math.random() * RESULTS.length)];
      setResult(random);
      setPhase('result');
    }, 3000);
  };

  useEffect(() => {
    startScan();
  }, []);

  return (
    <View style={styles.container}>
      {phase === 'scanning' ? (
        <>
          <Animated.Text style={[styles.brain, { transform: [{ scale: pulse }] }]}>🧠</Animated.Text>
          <Text style={styles.title}>Scanning your brain...</Text>
          <Text style={styles.sub}>Hold still! 😄</Text>
        </>
      ) : (
        <>
          <Text style={styles.resultEmoji}>🏆</Text>
          <Text style={styles.title}>Scan Complete!</Text>
          <Text style={styles.result}>{result}</Text>
          <Text style={styles.fun}>⚗️ Just for fun — not real science!</Text>
          <TouchableOpacity style={styles.button} onPress={startScan}>
            <Text style={styles.buttonText}>Scan Again! 🔄</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1E1B4B', alignItems: 'center', justifyContent: 'center', padding: 24 },
  brain: { fontSize: 100, marginBottom: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 12 },
  sub: { fontSize: 18, color: '#A5B4FC', textAlign: 'center' },
  resultEmoji: { fontSize: 80, marginBottom: 16 },
  result: { fontSize: 22, fontWeight: 'bold', color: '#F59E0B', textAlign: 'center', marginBottom: 24 },
  fun: { fontSize: 13, color: '#6366F1', textAlign: 'center', marginBottom: 32 },
  button: { backgroundColor: '#7C3AED', borderRadius: 32, paddingVertical: 16, paddingHorizontal: 40 },
  buttonText: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
});