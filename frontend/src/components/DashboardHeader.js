// src/components/DashboardHeader.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function DashboardHeader({ title, openSidebar }) {
  return (
    <LinearGradient colors={["#6A4DFF", "#4B8CFF"]} style={styles.header}>
      <TouchableOpacity onPress={openSidebar}>
        <Ionicons name="menu-outline" size={28} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      <View style={{ width: 28 }} /> 
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 45,
    paddingHorizontal: 20,
    paddingBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 8
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800"
  }
});
