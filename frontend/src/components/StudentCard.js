import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function StudentCard({ student }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{student.name}</Text>
      <Text>Roll: {student.roll}</Text>
      <Text>Marks: {student.marks}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    backgroundColor: "#f9f9f9",
  },
  name: { fontSize: 18, fontWeight: "bold" },
});
