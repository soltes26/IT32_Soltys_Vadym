import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Counter from './components/Counter';
import ProductCard from './components/ProductCard';
import Timer from './components/Timer';

export default function App() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.header}>Практична робота 5</Text>

      <Counter />

      <View style={styles.products}>
        <ProductCard
          title="Ноутбук"
          price={25000}
          image={require('./assets/icon.png')}
        />
        <ProductCard
          title="Мишка"
          price={500}
          image={require('./assets/splash-icon.png')}
        />
        <ProductCard
          title="Клавіатура"
          price={800}
          image={require('./assets/favicon.png')}
        />
      </View>

      <Timer />

      <StatusBar style="dark" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#eef2ff',
  },
  container: {
    padding: 16,
    paddingTop: 56,
    gap: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'center',
  },
  products: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 12,
  },
});