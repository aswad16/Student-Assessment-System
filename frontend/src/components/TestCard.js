// src/components/TestCard.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

/**
 * Props:
 *  - test: { _id, title, subject, totalMarks, duration, scheduledAt, status }
 *  - onOpen(test)
 */
export default function TestCard({ test, onOpen }) {
  return (
    <TouchableOpacity style={styles.wrap} onPress={() => onOpen && onOpen(test)}>
      <LinearGradient colors={["#6A4DFF", "#4B8CFF"]} style={styles.leftBadge}>
        <Ionicons name="clipboard-outline" size={22} color="#fff" />
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.title}>{test.title}</Text>
        <Text style={styles.meta}>
          {test.subject} • {test.totalMarks} marks • {test.duration} mins
        </Text>
        <Text style={styles.time}>
          {test.scheduledAt ? new Date(test.scheduledAt).toLocaleString() : "Not scheduled"}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={[styles.status, test.status === "published" ? styles.published : styles.draft]}>
          {test.status || "draft"}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 12,
    elevation: 3
  },
  leftBadge: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12
  },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: "800", color: "#11263b" },
  meta: { marginTop: 4, color: "#57708a", fontWeight: "600" },
  time: { marginTop: 6, color: "#8d9fb3", fontSize: 12 },

  right: { alignItems: "flex-end" },
  status: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    fontWeight: "800",
    color: "#fff",
    textTransform: "capitalize"
  },
  published: { backgroundColor: "#27ae60" },
  draft: { backgroundColor: "#d0d0d0", color: "#2b2b2b" }
});
