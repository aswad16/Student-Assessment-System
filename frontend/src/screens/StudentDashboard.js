// src/screens/StudentDashboard.js
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../utils/api";

export default function StudentDashboard({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ assigned: 0, attempts: 0, scoreAvg: "-" });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      // try to fetch counts (if your backend has endpoints)
      const [testsRes, attemptsRes] = await Promise.allSettled([
        api.get("/tests"), // expects /tests list
        api.get("/attempts/me"), // expects student's attempts endpoint
      ]);
      const assigned = testsRes.status === "fulfilled" ? testsRes.value.data?.length || 0 : 0;
      const attempts = attemptsRes.status === "fulfilled" ? attemptsRes.value.data?.length || 0 : 0;
      setStats({ assigned, attempts, scoreAvg: attempts ? "—" : "-" });
    } catch (err) {
      console.log("Student stats err", err);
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
        <Text style={styles.h1}>Welcome, Student</Text>
        <TouchableOpacity onPress={fetchStats} style={styles.refreshBtn}>
          <Ionicons name="refresh" size={20} color="#0f2461" />
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 30 }} /> : null}

      <View style={styles.grid}>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("TestList")}>
          <Ionicons name="list-circle" size={34} color="#0f69ff" />
          <Text style={styles.cardTitle}>Available Tests</Text>
          <Text style={styles.cardSub}>{stats.assigned} tests</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("AttemptHistory")}>
          <Ionicons name="time" size={34} color="#ff8a00" />
          <Text style={styles.cardTitle}>Attempt History</Text>
          <Text style={styles.cardSub}>{stats.attempts} attempts</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Profile")}>
          <Ionicons name="person-circle" size={34} color="#6a4cff" />
          <Text style={styles.cardTitle}>Profile</Text>
          <Text style={styles.cardSub}>View & edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => Alert.alert("Feature", "Scores coming soon")}>
          <Ionicons name="trophy" size={34} color="#00c853" />
          <Text style={styles.cardTitle}>Scores</Text>
          <Text style={styles.cardSub}>Avg: {stats.scoreAvg}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={{ color: "#fff", fontWeight: "700" }}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: "#f3f6fb" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16, paddingTop: 10 },
  h1: { fontSize: 22, fontWeight: "800", color: "#0f2461" },
  refreshBtn: { padding: 8, backgroundColor: "#eef5ff", borderRadius: 8 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: { width: "48%", backgroundColor: "#fff", padding: 16, borderRadius: 12, marginBottom: 12, alignItems: "flex-start" },
  cardTitle: { fontWeight: "700", marginTop: 10, color: "#0f2461" },
  cardSub: { color: "#7f95ab", marginTop: 6 },
  logout: { backgroundColor: "#ff4444", padding: 14, borderRadius: 12, alignItems: "center", marginTop: 16, marginBottom: 36, marginHorizontal: 18 },
});
