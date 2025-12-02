// src/screens/ResultScreen.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import AppHeader from "../components/AppHeader";
import theme from "../theme";

export default function ResultScreen({ route, navigation }) {
  const { score, total } = route.params || {};
  const pct = total ? Math.round((score/total)*100) : 0;

  return (
    <View style={{ flex:1, backgroundColor: theme.COLORS.bg }}>
      <AppHeader title="Result" onBack={() => navigation.reset({ index: 0, routes: [{ name: "StudentDashboard" }] })} />
      <View style={{ padding: 20, alignItems: "center", justifyContent: "center", flex: 1 }}>
        <View style={{ backgroundColor: "#fff", padding: 30, borderRadius: 20, alignItems: "center", width: "100%" }}>
          <Text style={{ fontSize: 36, fontWeight: "800", color: theme.COLORS.primary }}>{pct}%</Text>
          <Text style={{ marginTop: 8, color: theme.COLORS.muted }}>Score: {score}/{total}</Text>
          <TouchableOpacity style={{ marginTop: 20, backgroundColor: theme.COLORS.primary, padding: 12, borderRadius: 12 }} onPress={() => navigation.reset({ index: 0, routes: [{ name: "StudentDashboard" }] })}><Text style={{ color: "#fff", fontWeight: "700" }}>Back to dashboard</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
