// src/screens/HistoryScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const BASE = "http://10.194.94.62:5000"; // Your backend

export default function HistoryScreen() {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      const res = await axios.get(`${BASE}/api/attempts/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAttempts(res.data.attempts);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch history");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Test History</Text>
      {attempts.length === 0 ? (
        <Text>No attempts yet.</Text>
      ) : (
        <FlatList
          data={attempts}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.testTitle}>{item.test.title}</Text>
              <Text>Subject: {item.test.subject}</Text>
              <Text>Score: {item.score} / {item.test.totalMarks}</Text>
              <Text>Attempted At: {new Date(item.createdAt).toLocaleString()}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  card: { padding: 15, backgroundColor: "#f2f2f2", borderRadius: 8, marginBottom: 15 },
  testTitle: { fontSize: 18, fontWeight: "bold" },
});
