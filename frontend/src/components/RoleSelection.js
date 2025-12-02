// src/components/RoleSelection.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import CardPanel from "./CardPanel";
import { Ionicons } from "@expo/vector-icons";
import theme from "../theme";

export default function RoleSelection({ onSelect }) {
  return (
    <View>
      <CardPanel>
        <Text style={styles.sectionTitle}>Teacher</Text>
        <Text style={styles.sectionSubtitle}>Create, assign and grade assessments.</Text>

        <TouchableOpacity style={[styles.roleBtn, { backgroundColor: theme.COLORS.primary }]} onPress={() => onSelect("teacher")}>
          <Ionicons name="school" size={18} color="#fff" />
          <Text style={styles.roleBtnText}> Teacher Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.roleBtn, { backgroundColor: "#2c2f36" }]} onPress={() => onSelect("teacher-register")}>
          <Ionicons name="person-add" size={18} color="#fff" />
          <Text style={styles.roleBtnText}> Teacher Registration</Text>
        </TouchableOpacity>
      </CardPanel>

      <CardPanel>
        <Text style={styles.sectionTitle}>Student</Text>
        <Text style={styles.sectionSubtitle}>Access courses, take exams and view results.</Text>

        <TouchableOpacity style={[styles.roleBtn, { backgroundColor: theme.COLORS.accent }]} onPress={() => onSelect("student")}>
          <Ionicons name="school-outline" size={18} color="#fff" />
          <Text style={styles.roleBtnText}> Student Login</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.roleBtn, { backgroundColor: "#2c2f36" }]} onPress={() => onSelect("student-register")}>
          <Ionicons name="person-add-outline" size={18} color="#fff" />
          <Text style={styles.roleBtnText}> Student Registration</Text>
        </TouchableOpacity>
      </CardPanel>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 20, fontWeight: "800", marginBottom: 4, color: "#0b1a3a" },
  sectionSubtitle: { color: theme.COLORS.muted, marginBottom: 12 },
  roleBtn: {
    height: 52,
    borderRadius: 10,
    marginVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  roleBtnText: { color: "#fff", fontWeight: "700", marginLeft: 10 },
});
