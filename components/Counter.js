import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Значення лічильника змінилося:', count);
  }, [count]);

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Лічильник</Text>

      <Text
        style={[
          styles.counter,
          count > 0 && styles.positive,
          count > 10 && styles.warning,
        ]}
      >
        {count}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={() => setCount((prev) => Math.max(0, prev - 1))}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={() => setCount((prev) => prev + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.resetButton,
            pressed && styles.pressed,
          ]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
      </View>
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
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  counter: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#888888', 
  },
  positive: {
    color: '#16a34a', 
  },
  warning: {
    color: '#dc2626', 
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  resetButton: {
    backgroundColor: '#64748b',
  },
  pressed: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});