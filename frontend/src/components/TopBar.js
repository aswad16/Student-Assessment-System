// frontend/src/components/TopBar.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TopBar({ title, onLogout }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity onPress={onLogout} style={styles.btn}>
        <Ionicons name="log-out-outline" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  title: { fontSize: 22, fontWeight: "800", color: "#222" },
  btn: { backgroundColor: "#e53935", padding: 8, borderRadius: 8 },
});
