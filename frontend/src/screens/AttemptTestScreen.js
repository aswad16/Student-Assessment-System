// src/screens/AttemptTestScreen.js
import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from "react-native";
import AppHeader from "../components/AppHeader";
import theme from "../theme";
import { api } from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AttemptTestScreen({ route, navigation }) {
  const { testId } = route.params;
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});

  useEffect(() => { (async ()=>{ try{ const token = await AsyncStorage.getItem("token"); const res = await api.get(`/test/${testId}`, { headers: { Authorization: `Bearer ${token}` }}); setTest(res.data.test || res.data); }catch(e){console.log(e); Alert.alert("Error","Failed to load"); navigation.goBack(); } finally{setLoading(false);} })(); }, []);

  const select = (qIndex, optIndex) => setAnswers(prev=>({...prev, [qIndex]: optIndex}));

  const submit = async ()=> {
    try {
      const token = await AsyncStorage.getItem("token");
      const answersArr = [];
      Object.keys(answers).forEach(k => answersArr[Number(k)] = answers[k]);
      const res = await api.post(`/attempts/submit/${testId}`, { answers: answersArr }, { headers: { Authorization: `Bearer ${token}` }});
      navigation.reset({ index: 0, routes: [{ name: "Result", params: { score: res.data.score, total: res.data.total || (test?test.questions.length:0) } }]});
    } catch (err) { console.log(err); Alert.alert("Error","Submit failed"); }
  };

  if (loading) return <View style={{flex:1,justifyContent:"center"}}><ActivityIndicator /></View>;
  if (!test) return <View style={{flex:1,justifyContent:"center",padding:20}}><Text>No test</Text></View>;

  return (
    <View style={{ flex:1, backgroundColor: theme.COLORS.bg }}>
      <AppHeader title={test.title || "Test"} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {test.questions.map((q, idx) => (
          <View key={idx} style={{ backgroundColor: "#fff", padding: 14, borderRadius: 12, marginBottom: 12 }}>
            <Text style={{ fontWeight: "700", marginBottom: 8 }}>{idx+1}. {q.question}</Text>
            {q.options.map((o, i) => (
              <TouchableOpacity key={i} style={[styles.opt, answers[idx] === i && { backgroundColor: theme.COLORS.soft }]} onPress={() => select(idx, i)}>
                <Text>{o}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <TouchableOpacity style={{ backgroundColor: theme.COLORS.primary, padding: 14, borderRadius: 12 }} onPress={submit}><Text style={{ color: "#fff", textAlign: "center", fontWeight: "700" }}>Submit Test</Text></TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ opt: { padding: 10, borderRadius: 10, backgroundColor: "#f6f6f6", marginBottom: 8 } });
