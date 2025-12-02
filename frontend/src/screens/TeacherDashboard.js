// src/screens/TeacherDashboard.js
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../utils/api";

export default function TeacherDashboard({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [counts, setCounts] = useState({ tests: 0, activeStudents: 0, attempts: 0 });

  useEffect(() => {
    loadCounts();
  }, []);

  const loadCounts = async () => {
    setLoading(true);
    try {
      const [testsRes, usersRes, attemptsRes] = await Promise.allSettled([
        api.get("/tests"),
        api.get("/users"),      // backend may or may not have this; handle gracefully
        api.get("/attempts"),
      ]);
      const tests = testsRes.status === "fulfilled" ? testsRes.value.data?.length || 0 : 0;
      const activeStudents = usersRes.status === "fulfilled" ? (usersRes.value.data?.filter(u => u.role === "student").length || 0) : 0;
      const attempts = attemptsRes.status === "fulfilled" ? attemptsRes.value.data?.length || 0 : 0;
      setCounts({ tests, activeStudents, attempts });
    } catch (err) {
      console.log("Teacher stats err", err);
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
      <View style={styles.headerRow}>
        <Text style={styles.h1}>Teacher Panel</Text>
        <TouchableOpacity onPress={loadCounts} style={styles.refresh}>
          <Ionicons name="refresh" size={20} color="#0f2461" />
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 18 }} /> : null}

      <View style={styles.cards}>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>{counts.tests}</Text>
          <Text style={styles.statLabel}>Tests Created</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNum}>{counts.activeStudents}</Text>
          <Text style={styles.statLabel}>Active Students</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNum}>{counts.attempts}</Text>
          <Text style={styles.statLabel}>Total Attempts</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.action} onPress={() => navigation.navigate("CreateTest")}>
        <Ionicons name="add-circle" size={20} color="#fff" />
        <Text style={styles.actionText}>Create New Test</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionOutline} onPress={() => navigation.navigate("TestList")}>
        <Ionicons name="list" size={20} color="#0f2461" />
        <Text style={styles.actionTextOutline}>View All Tests</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionOutline} onPress={() => navigation.navigate("AttemptHistory")}>
        <Ionicons name="time" size={20} color="#0f2461" />
        <Text style={styles.actionTextOutline}>View Attempts</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={{ color: "#fff", fontWeight: "700" }}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: "#f3f6fb" },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 8, paddingBottom: 12, paddingHorizontal: 0 },
  h1: { fontSize: 22, fontWeight: "800", color: "#0f2461" },
  refresh: { padding: 8, backgroundColor: "#eef5ff", borderRadius: 8 },

  cards: { flexDirection: "row", justifyContent: "space-between", marginTop: 8, marginBottom: 18 },
  statCard: { backgroundColor: "#fff", padding: 18, borderRadius: 12, width: "32%", alignItems: "center" },
  statNum: { fontSize: 20, fontWeight: "900", color: "#0f69ff" },
  statLabel: { color: "#6f89a6", marginTop: 6, textAlign: "center" },

  action: { flexDirection: "row", alignItems: "center", backgroundColor: "#0f69ff", padding: 14, borderRadius: 12, marginTop: 8 },
  actionText: { color: "#fff", marginLeft: 10, fontWeight: "800" },

  actionOutline: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#dce6f7", padding: 12, borderRadius: 12, marginTop: 12, backgroundColor: "#fff" },
  actionTextOutline: { marginLeft: 10, color: "#0f2461", fontWeight: "700" },

  logout: { backgroundColor: "#ff4444", padding: 14, borderRadius: 12, alignItems: "center", marginTop: 20 },
});
