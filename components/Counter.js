import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
export default function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log(`Counter value changed: ${count}`);
  }, [count]);
  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => Math.max(0, prev - 1)); // never below 0
  const reset = () => setCount(0);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter</Text>
      <Text
        style={[
          styles.counter,
          count === 0 && styles.zero,
          count >= 1 && styles.positive,
          count > 10 && styles.warning,
        ]}
      >
        {count}
      </Text>
      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={decrement}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={reset}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={increment}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
  },
  counter: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  zero: { color: 'gray' },
  positive: { color: 'green' },
  warning: { color: 'red' },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  button: {
    backgroundColor: '#bb3bf6',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 18,
    minWidth: 60,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});