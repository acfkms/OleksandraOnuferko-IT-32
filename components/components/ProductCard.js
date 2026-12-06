import { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text } from 'react-native';
export default function ProductCard({ title, price, image }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };
  const showInfo = () => {
    Alert.alert(title, `Price: $${price}\nFavorite: ${isFavorite ? 'yes' : 'no'}`);
  };
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onLongPress={showInfo}
    >
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>${price}</Text>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          isFavorite && styles.buttonFavorite,
          pressed && styles.buttonPressed,
        ]}
        onPress={toggleFavorite}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        </Text>
      </Pressable>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    width: 160,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 12,
    padding: 10,
    gap: 6,
  },
  cardPressed: {
    opacity: 0.85,
  },
  image: {
    width: '100%',
    height: 110,
    borderRadius: 8,
    backgroundColor: '#eeeeee',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222222',
  },
  price: {
    fontSize: 14,
    color: '#555555',
  },
  button: {
    backgroundColor: '#bb3bf6',
    borderRadius: 8,
    paddingVertical: 8,
    marginTop: 4,
    alignItems: 'center',
  },
  buttonFavorite: {
    backgroundColor: '#ef6c44',
  },
  buttonPressed: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
});