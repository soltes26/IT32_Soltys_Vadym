import { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ title, price, image }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onLongPress={() =>
        Alert.alert(
          title,
          `Ціна: ${price} грн\n${isFavorite ? 'В обраному' : 'Не в обраному'}`
        )
      }
    >
      <Image source={image} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>{price} грн</Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          isFavorite && styles.buttonActive,
          pressed && styles.pressed,
        ]}
        onPress={toggleFavorite}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? '♥ В обраному' : '♡ В обране'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    padding: 10,
    alignItems: 'center',
    gap: 6,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
    textAlign: 'center',
  },
  price: {
    fontSize: 15,
    color: '#166534',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    margin: 4,
  },
  buttonActive: {
    backgroundColor: '#dc2626',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.5,
  },
});