// src/screens/AdminDashboard.js
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../utils/api";

export default function AdminDashboard({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [overview, setOverview] = useState({ users: "-", tests: "-", attempts: "-" });

  useEffect(() => {
    loadOverview();
  }, []);

  const loadOverview = async () => {
    setLoading(true);
    try {
      // try fetching some endpoints if available
      const [usersRes, testsRes, attemptsRes] = await Promise.allSettled([
        api.get("/users"),
        api.get("/tests"),
        api.get("/attempts"),
      ]);
      const users = usersRes.status === "fulfilled" ? usersRes.value.data?.length || 0 : "-";
      const tests = testsRes.status === "fulfilled" ? testsRes.value.data?.length || 0 : "-";
      const attempts = attemptsRes.status === "fulfilled" ? attemptsRes.value.data?.length || 0 : "-";
      setOverview({ users, tests, attempts });
    } catch (err) {
      console.log("Admin overview error", err);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await AsyncStorage.clear();
    navigation.replace("Login");
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={{ padding: 18 }}>
      <View style={styles.header}>
        <Text style={styles.h1}>Admin Console</Text>
        <TouchableOpacity onPress={loadOverview} style={styles.refresh}>
          <Ionicons name="refresh" size={20} color="#0f2461" />
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 12 }} /> : null}

      <View style={styles.cards}>
        <View style={styles.bigCard}>
          <Text style={styles.bigNum}>{overview.users}</Text>
          <Text style={styles.bigLabel}>Total Users</Text>
        </View>
        <View style={styles.bigCard}>
          <Text style={styles.bigNum}>{overview.tests}</Text>
          <Text style={styles.bigLabel}>Total Tests</Text>
        </View>
        <View style={styles.bigCard}>
          <Text style={styles.bigNum}>{overview.attempts}</Text>
          <Text style={styles.bigLabel}>Total Attempts</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.rowBtn} onPress={() => navigation.navigate("TestList")}>
        <Ionicons name="list" size={20} color="#0f2461" />
        <Text style={styles.rowText}>Manage Tests</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.rowBtn} onPress={() => navigation.navigate("AdminUsers")}>
        <Ionicons name="people" size={20} color="#0f2461" />
        <Text style={styles.rowText}>Manage Users</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.rowBtn} onPress={() => navigation.navigate("AttemptHistory")}>
        <Ionicons name="analytics" size={20} color="#0f2461" />
        <Text style={styles.rowText}>View Attempts / Analytics</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={{ color: "#fff", fontWeight: "700" }}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: "#f3f6fb" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12, paddingTop: 6 },
  h1: { fontSize: 22, fontWeight: "800", color: "#0f2461" },
  refresh: { padding: 8, backgroundColor: "#eef5ff", borderRadius: 8 },

  cards: { flexDirection: "row", justifyContent: "space-between", marginTop: 8, marginBottom: 16 },
  bigCard: { width: "32%", backgroundColor: "#fff", padding: 18, borderRadius: 12, alignItems: "center" },
  bigNum: { fontSize: 22, fontWeight: "900", color: "#0f69ff" },
  bigLabel: { color: "#6f89a6", marginTop: 6 },

  rowBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", padding: 14, borderRadius: 12, marginTop: 12, borderWidth: 1, borderColor: "#e6eefc" },
  rowText: { marginLeft: 12, color: "#0f2461", fontWeight: "700" },

  logout: { backgroundColor: "#ff4444", padding: 14, borderRadius: 12, alignItems: "center", marginTop: 18 },
});
