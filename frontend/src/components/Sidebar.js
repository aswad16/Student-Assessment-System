// src/components/Sidebar.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "../theme";

const items = [
  { key: "home", label: "Home", icon: "home-outline" },
  { key: "trainings", label: "Trainings", icon: "book-outline" },
  { key: "placements", label: "Placements", icon: "briefcase-outline" },
  { key: "events", label: "Events", icon: "calendar-outline" },
  { key: "network", label: "My Network", icon: "people-outline" },
  { key: "messages", label: "Messages", icon: "chatbubble-outline" },
  { key: "assessments", label: "Assessments", icon: "document-text-outline" },
  { key: "profile", label: "Profile", icon: "person-circle-outline" },
];

export default function Sidebar({ onNavigate }) {
  return (
    <View style={styles.container}>
      <ScrollView>
        {items.map((it) => (
          <TouchableOpacity key={it.key} style={styles.row} onPress={() => onNavigate(it.key)}>
            <Ionicons name={it.icon} size={20} color={theme.COLORS.muted} />
            <Text style={styles.label}>{it.label}</Text>
            <View style={styles.countCircle}><Text style={styles.countText}></Text></View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 220,
    backgroundColor: "#fff",
    borderRightWidth: 1,
    borderRightColor: theme.COLORS.subtleBorder,
    paddingVertical: 12,
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  label: { marginLeft: 12, color: theme.COLORS.muted, fontSize: 15 },
  countCircle: { marginLeft: "auto" },
  countText: { fontSize: 12, color: theme.COLORS.muted },
});
