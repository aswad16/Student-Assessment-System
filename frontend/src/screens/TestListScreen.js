// src/screens/TestListScreen.js
import React, { useEffect, useState } from "react";
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";
import AppHeader from "../components/AppHeader";
import Card from "../components/Card";
import theme from "../theme";
import { api } from "../utils/api";

export default function TestListScreen({ navigation }) {
  const [tests, setTests] = useState([]);

  useEffect(() => { (async ()=>{ try{ const res = await api.get("/test"); setTests(res.data.tests || res.data || []);}catch(e){console.log(e);} })(); }, []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.COLORS.bg }}>
      <AppHeader title="Tests" onBack={() => navigation.goBack()} />
      <FlatList data={tests} keyExtractor={i=>i._id} contentContainerStyle={{ padding: 16 }} renderItem={({ item }) => (
        <Card>
          <Text style={{ fontWeight: "700" }}>{item.title}</Text>
          <Text style={{ color: theme.COLORS.muted }}>{item.subject || "Subject"}</Text>
          <TouchableOpacity style={{ marginTop: 8 }} onPress={() => navigation.navigate("AttemptTest", { testId: item._id })}><Text style={{ color: theme.COLORS.primary }}>Attempt</Text></TouchableOpacity>
        </Card>
      )} ListEmptyComponent={<View style={{ padding: 16 }}><Text style={{ color: theme.COLORS.muted }}>No tests available</Text></View>} />
    </View>
  );
}
