// src/screens/ResultScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import GradientButton from "../components/GradientButton";
import TopBar from "../components/TopBar";

export default function ResultScreen({ route, navigation }) {
  const { correct, total } = route.params || {};

  return (
    <View style={{ flex: 1, backgroundColor: "#EFF2FF" }}>
      <TopBar title="Your Result" />

      <View style={styles.card}>
        <Text style={styles.score}>{correct}/{total}</Text>
        <Text style={styles.label}>Correct Answers</Text>

        <Text style={styles.percent}>
          {((correct / total) * 100).toFixed(0)}%
        </Text>
      </View>

      <View style={{ padding: 20 }}>
        <GradientButton
          label="Back to Dashboard"
          onPress={() => navigation.replace("StudentDashboard")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    margin: 20,
    paddingVertical: 40,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
  },
  score: {
    fontSize: 54,
    fontWeight: "900",
    color: "#6A4DFF",
  },
  label: { fontSize: 18, marginTop: 10, color: "#1d3557" },
  percent: {
    marginTop: 20,
    fontSize: 26,
    fontWeight: "900",
    color: "#00A8FF",
  },
});
