// frontend/src/screens/AttemptResultScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, StyleSheet } from "react-native";
import { api } from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AttemptResultScreen({ route }) {
  const { attemptId } = route.params;
  const [attempt, setAttempt] = useState(null);

  useEffect(()=> {
    const fetch = async () => {
      const token = await AsyncStorage.getItem("token");
      const res = await api.get(`/attempt/${attemptId}`, { headers: { Authorization: `Bearer ${token}` }});
      setAttempt(res.data.attempt);
    };
    fetch().catch(console.log);
  }, []);

  if (!attempt) return <View style={{flex:1,justifyContent:"center",alignItems:"center"}}><ActivityIndicator /></View>;

  return (
    <ScrollView style={{flex:1,padding:16}}>
      <Text style={{fontSize:20,fontWeight:"800"}}>{attempt.test.title}</Text>
      <Text style={{marginVertical:8}}>Score: {attempt.score}/{attempt.totalMarks}</Text>

      {attempt.answers.map((a, i) => (
        <View key={i} style={{padding:12,backgroundColor:"#fff",borderRadius:8, marginBottom:8}}>
          <Text style={{fontWeight:"700"}}>Q{i+1}</Text>
          <Text>Type: {a.type}</Text>
          <Text>Response: {JSON.stringify(a.response)}</Text>
          <Text>Marks: {a.marksObtained}</Text>
          <Text>Correct: {a.isCorrect ? "Yes":"No"}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
