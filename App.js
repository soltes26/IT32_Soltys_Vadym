import { StatusBar } from 'expo-status-bar';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const sayHello = () => {
    Alert.alert('Вітаю!', 'Ви створили свій перший застосунок!');
  };

  const showAbout = () => {
    Alert.alert(
      'Про застосунок',
      'Навчальний застосунок на React Native та Expo. Практична робота з основ мобільної розробки.'
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мій перший мобільний застосунок</Text>

      <Image source={require('./assets/icon.png')} style={styles.image} />

      <Text style={styles.name}>Солтис Вадим</Text>
      <Text style={styles.group}>Група: ІТ-32</Text>
      <Text style={styles.description}>
        Це мій перший застосунок, створений за допомогою React Native та Expo.
      </Text>

      <Pressable style={styles.button} onPress={sayHello}>
        <Text style={styles.buttonText}>Привітатися</Text>
      </Pressable>

      <Pressable style={[styles.button, styles.secondButton]} onPress={showAbout}>
        <Text style={styles.buttonText}>Про застосунок</Text>
      </Pressable>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'center',
    marginBottom: 24,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 24,
    marginBottom: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#222222',
    marginBottom: 6,
  },
  group: {
    fontSize: 18,
    color: '#166534',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginBottom: 12,
    minWidth: 220,
    alignItems: 'center',
  },
  secondButton: {
    backgroundColor: '#16a34a',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});