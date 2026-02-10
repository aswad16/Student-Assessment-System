// src/components/TopBar.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TopBar({ title, onLogout }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>

      <TouchableOpacity onPress={onLogout}>
        <Ionicons name="log-out-outline" size={26} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: "#6A4DFF",
    paddingVertical: 18,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    elevation: 8,
  },
  title: { color: "#fff", fontSize: 22, fontWeight: "900" },
});
