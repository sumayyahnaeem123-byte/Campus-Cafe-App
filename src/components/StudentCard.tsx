import { View, Text, StyleSheet } from "react-native";

// 1. Define the "Props" 
type StudentCardProps = {
  name: string;
  rollNumber: string;
  department: string;
};

// 2. Create the component and pass the props
export default function StudentCard({ name, rollNumber, department }: StudentCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.text}>Roll Number: {rollNumber}</Text>
      <Text style={styles.text}>Department: {department}</Text>
    </View>
  );
}

// 3. Style the card
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 3,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  text: {
    fontSize: 16,
    color: "#666",
    marginBottom: 2,
  },
});