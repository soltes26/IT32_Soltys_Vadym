import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ navigation, route }) {
  const { name, price } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Деталі товару</Text>
      <Text style={styles.text}>Назва: {name}</Text>
      <Text style={styles.text}>Ціна: {price} грн</Text>
      <View style={styles.button}>
        <Button title="Назад" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  text: { fontSize: 18, marginVertical: 4 },
  button: { marginTop: 20, width: 150 },
});