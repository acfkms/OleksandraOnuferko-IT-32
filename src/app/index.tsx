import { Alert, Pressable, ScrollView, StyleSheet, Text } from "react-native";

export default function Index() {
  const showAbout = () => {
    Alert.alert("Про застосунок", "Мій перший застосунок на Expo.");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Мій перший застосунок</Text>

      <Pressable style={styles.button} onPress={showAbout}>
        <Text style={styles.buttonText}>Про застосунок</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});