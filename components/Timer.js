import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // очищення таймера при розмонтуванні компонента
    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Таймер</Text>
      <Text style={styles.seconds}>{seconds} с</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={() => setSeconds(0)}
      >
        <Text style={styles.buttonText}>Скинути таймер</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    padding: 16,
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  seconds: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#222222',
  },
  button: {
    backgroundColor: '#64748b',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  pressed: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});