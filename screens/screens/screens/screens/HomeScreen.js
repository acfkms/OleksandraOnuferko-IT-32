import { Button, StyleSheet, Text, View } from 'react-native';
const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 25000 },
  { id: 2, name: 'Smartphone', price: 15000 },
  { id: 3, name: 'Headphones', price: 2000 },
];
export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <View style={styles.section}>
        <Button title="Go to Profile" onPress={() => navigation.navigate('Profile')} />
        <Button title="Go to Settings" onPress={() => navigation.navigate('Settings')} />
      </View>
      <Text style={styles.subtitle}>Products</Text>
      <View style={styles.section}>
        {PRODUCTS.map((product) => (
          <Button
            key={product.id}
            title={`${product.name} (${product.price} UAH)`}
            onPress={() =>
              navigation.navigate('Details', {
                name: product.name,
                price: product.price,
              })
            }
          />
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  section: {
    gap: 10,
    width: '100%',
  },
});