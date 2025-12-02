// ✅ src/screens/ProfileScreen.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Name: Aswad Raza</Text>
        <Text style={styles.label}>Email: aswad@example.com</Text>
        <Text style={styles.label}>Roll No: 101</Text>
        <Text style={styles.label}>Course: B.Tech (CSE)</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f7f7f7" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    elevation: 4,
    width: "80%",
  },
  label: { fontSize: 18, marginBottom: 10 },
});
