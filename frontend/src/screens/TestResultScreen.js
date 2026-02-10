// frontend/src/screens/TestResultScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, TouchableOpacity } from "react-native";
import { api } from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TestResultScreen({ route, navigation }) {
  const { attemptId, attempt: attemptProp } = route.params || {};
  const [loading, setLoading] = useState(false);
  const [attempt, setAttempt] = useState(attemptProp || null);

  useEffect(() => {
    if (!attempt) fetchAttempt();
  }, []);

  const fetchAttempt = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await api.get(`/attempt/${attemptId}`, { headers });
      if (res.data?.success) setAttempt(res.data.attempt);
    } catch (err) {
      console.log("FETCH ATTEMPT ERR", err?.response?.data || err.message || err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !attempt) return <View style={{flex:1,justifyContent:"center",alignItems:"center"}}><ActivityIndicator /></View>;

  return (
    <ScrollView style={{ padding: 18 }}>
      <Text style={{ fontSize: 22, fontWeight: "800" }}>{attempt.test?.title || "Test Result"}</Text>
      <Text style={{ marginTop: 6 }}>Student: {attempt.student?.name || ""} • Score: {attempt.score}/{attempt.totalMarks}</Text>

      {attempt.answers.map((a, i) => (
        <View key={i} style={{ marginTop: 14, padding: 12, backgroundColor: "#fff", borderRadius: 8, borderWidth: 1, borderColor: "#eee" }}>
          <Text style={{ fontWeight: "700" }}>Q{i+1} ({a.type})</Text>
          <Text style={{ marginTop: 6 }}>Your answer: {String(a.response)}</Text>
          <Text style={{ marginTop: 6 }}>Marks obtained: {a.marksObtained}</Text>
          <Text style={{ marginTop: 6, color: a.isCorrect ? "green" : (a.type === "subjective" ? "orange" : "red") }}>
            {a.type === "subjective" ? (a.isCorrect ? "Manually marked" : "Pending manual review") : (a.isCorrect ? "Correct" : "Wrong")}
          </Text>
        </View>
      ))}

      <TouchableOpacity onPress={() => navigation.navigate("Home")} style={{ marginTop: 20, backgroundColor: "#6A4DFF", paddingVertical: 12, borderRadius: 8, alignItems: "center" }}>
        <Text style={{ color: "#fff", fontWeight: "700" }}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
