import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, View, Image, Text, TouchableOpacity } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.card}>
        <Image
          style={styles.avatar}
          source={{
            uri: "https://i.pinimg.com/736x/6e/ae/cf/6eaecfd831aa75bbe8ad34ae9d6eaabf.jpg",
          }}
        />
        <View style={styles.textContainer}>
          <Text style={styles.name}>Ходяшева Кристина</Text>
          <Text style={styles.title}>Web-designer</Text>
          <Text style={styles.bio}>
            Люблю читать и путешествовать. Создаю дизайны для сайтов уже 3 года.
          </Text>
        </View>
        <View style={styles.skillsContainer}>
          <Text style={styles.skill}>HTML</Text>
          <Text style={styles.skill}>CSS</Text>
          <Text style={styles.skill}>UI/UX</Text>
          <Text style={styles.skill}>Figma</Text>
          <Text style={styles.skill}>Adobe Photoshop</Text>
        </View>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Подписаться</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: "#636363",
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  skill: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    backgroundColor: "#f3e7b7ff",
    borderRadius: 15,
    marginHorizontal: 5,
    marginVertical: 5,
  },
  button: {
    backgroundColor: "#5a3e36", 
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 15,
    marginTop: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});