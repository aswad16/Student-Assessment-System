// HomeScreen.js — Gemini-Style Role Selection
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={{ backgroundColor: "#f3f5fb" }}>
      <View style={styles.container}>

        {/* Teacher Card */}
        <View style={styles.card}>
          <View style={[styles.ribbon, { backgroundColor: "#2f6bff" }]} />

          <View style={styles.iconRow}>
            <Ionicons name="school" size={28} color="#2f6bff" />
            <Text style={styles.title}>Teacher</Text>
          </View>

          <Text style={styles.desc}>
            Create, assign, and grade assessments. Manage cohorts and analytics.
          </Text>

          <TouchableOpacity
            style={[styles.loginBtn, { backgroundColor: "#2f6bff" }]}
            onPress={() => navigation.navigate("Login", { loginRole: "teacher" })}
          >
            <Ionicons name="log-in-outline" size={18} color="#fff" />
            <Text style={styles.loginText}>Teacher Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.regBtn}
            onPress={() => navigation.navigate("Signup", { signupRole: "teacher" })}
          >
            <Ionicons name="person-add-outline" size={18} color="#fff" />
            <Text style={styles.regText}>Teacher Registration</Text>
          </TouchableOpacity>
        </View>

        {/* Student Card */}
        <View style={styles.card}>
          <View style={[styles.ribbon, { backgroundColor: "#2fb36b" }]} />

          <View style={styles.iconRow}>
            <Ionicons name="book" size={28} color="#2fb36b" />
            <Text style={styles.title}>Student</Text>
          </View>

          <Text style={styles.desc}>
            Access courses, take exams, and view personalized performance reports.
          </Text>

          <TouchableOpacity
            style={[styles.loginBtn, { backgroundColor: "#2fb36b" }]}
            onPress={() => navigation.navigate("Login", { loginRole: "student" })}
          >
            <Ionicons name="log-in-outline" size={18} color="#fff" />
            <Text style={styles.loginText}>Student Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.regBtn}
            onPress={() => navigation.navigate("Signup", { signupRole: "student" })}
          >
            <Ionicons name="person-add-outline" size={18} color="#fff" />
            <Text style={styles.regText}>Student Registration</Text>
          </TouchableOpacity>
        </View>

        {/* Admin Card */}
        <View style={styles.card}>
          <View style={[styles.ribbon, { backgroundColor: "#d94b4b" }]} />

          <View style={styles.iconRow}>
            <Ionicons name="shield-checkmark" size={28} color="#d94b4b" />
            <Text style={styles.title}>Administrator</Text>
          </View>

          <Text style={styles.desc}>
            Oversee all assessments, manage teachers, and system analytics.
          </Text>

          <TouchableOpacity
            style={[styles.loginBtn, { backgroundColor: "#d94b4b" }]}
            onPress={() => navigation.navigate("Login", { loginRole: "admin" })}
          >
            <Ionicons name="log-in-outline" size={18} color="#fff" />
            <Text style={styles.loginText}>Admin Login</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 30,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    shadowColor: "#0003",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  ribbon: {
    height: 6,
    width: "100%",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    marginBottom: 16,
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    marginLeft: 10,
    color: "#0b1a3a",
  },
  desc: {
    color: "#6b7280",
    marginBottom: 14,
    lineHeight: 18,
  },
  loginBtn: {
    height: 50,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  regBtn: {
    height: 50,
    borderRadius: 12,
    backgroundColor: "#2c2f36",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  regText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
});
