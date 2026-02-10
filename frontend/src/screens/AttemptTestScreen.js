// frontend/src/screens/AttemptTestScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator, StyleSheet } from "react-native";
import { api } from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AttemptTestScreen({ route, navigation }) {
  const { testId } = route.params;
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState({}); // map questionId -> response

  const fetch = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem("token");
      const res = await api.get(`/test/${testId}`, { headers: { Authorization: `Bearer ${token}` }});
      setTest(res.data.test);
    } catch (err) { console.log(err); Alert.alert("Error","Cannot load test"); }
    finally { setLoading(false); }
  };

  useEffect(()=> { fetch(); }, []);

  const setAnswer = (qid, value) => { setAnswers(prev => ({...prev, [qid]: value})); };

  const submit = async () => {
    // build answers array
    const payload = { answers: (test.questions || []).map(q => ({ questionId: q._id, type: q.type, response: answers[q._id] })) };
    try {
      const token = await AsyncStorage.getItem("token");
      const res = await api.post(`/attempt/submit/${testId}`, payload, { headers: { Authorization: `Bearer ${token}` }});
      if (res.data?.success) {
        Alert.alert("Submitted", `Score: ${res.data.score}/${res.data.totalMarks}`);
        navigation.replace("AttemptResult", { attemptId: res.data.attempt._id });
      } else {
        Alert.alert("Error", res.data?.message || "Failed to submit");
      }
    } catch (err) {
      console.log("Submit err", err?.response?.data || err.message || err);
      Alert.alert("Error","Server error");
    }
  };

  if (loading || !test) return <View style={{flex:1,justifyContent:"center",alignItems:"center"}}><ActivityIndicator /></View>;

  return (
    <ScrollView style={{flex:1, padding:16}}>
      <Text style={{fontSize:22,fontWeight:"800"}}>{test.title}</Text>
      <Text style={{color:"#666", marginBottom:12}}>{test.description}</Text>

      {(test.questions||[]).map((q, idx) => (
        <View key={q._id} style={{marginBottom:16, padding:12, backgroundColor:"#fff", borderRadius:10}}>
          <Text style={{fontWeight:"700"}}>Q{idx+1}. {q.text}</Text>

          {q.type === "mcq" && (q.options||[]).map((opt, i) => (
            <TouchableOpacity key={i} style={{marginTop:8, padding:8, borderRadius:8, borderWidth:1, borderColor: (answers[q._id] === i ? "#6a4dff":"#eee"), backgroundColor: answers[q._id] === i ? "#eef" : "#fff"}} onPress={() => setAnswer(q._id, i)}>
              <Text>{opt.text}</Text>
            </TouchableOpacity>
          ))}

          {q.type === "truefalse" && ["True","False"].map((v,i) => (
            <TouchableOpacity key={i} onPress={() => setAnswer(q._id, i===0)} style={{marginTop:8, padding:8, borderRadius:8, borderWidth:1, borderColor:(answers[q._id] === (i===0) ? "#6a4dff":"#eee")}}>
              <Text>{v}</Text>
            </TouchableOpacity>
          ))}

          {q.type === "fill" && <TextInput placeholder="Type answer" value={answers[q._id] || ""} onChangeText={(t)=> setAnswer(q._id, t)} style={{marginTop:8, borderWidth:1, borderColor:"#eee", padding:8, borderRadius:8}} />}

          {q.type === "subjective" && <TextInput placeholder="Write answer" value={answers[q._id] || ""} onChangeText={(t)=> setAnswer(q._id, t)} multiline numberOfLines={4} style={{marginTop:8, borderWidth:1, borderColor:"#eee", padding:8, borderRadius:8, minHeight:100}} />}
        </View>
      ))}

      <TouchableOpacity onPress={submit} style={{backgroundColor:"#6a4dff", padding:14, borderRadius:10, marginTop:8}}>
        <Text style={{textAlign:"center", color:"#fff", fontWeight:"700"}}>Submit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
