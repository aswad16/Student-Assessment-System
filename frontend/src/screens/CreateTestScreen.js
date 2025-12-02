// src/screens/CreateTestScreen.js
import React, { useState } from "react";
import { View, TextInput, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from "react-native";
import AppHeader from "../components/AppHeader";
import Card from "../components/Card";
import PrimaryButton from "../components/PrimaryButton";
import theme from "../theme";
import { api } from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CreateTestScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("30");
  const [questions, setQuestions] = useState([]);
  const [qText, setQText] = useState("");
  const [opts, setOpts] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);

  const addQuestion = () => {
    if (!qText || opts.some(o=>!o)) return Alert.alert("Fill question and all options");
    setQuestions(prev => [...prev, { question: qText, options: opts, correct }]);
    setQText(""); setOpts(["","","",""]); setCorrect(0);
  };

  const saveTest = async () => {
    if (!title || questions.length === 0) return Alert.alert("Fill title and add questions");
    try {
      const token = await AsyncStorage.getItem("token");
      const res = await api.post("/test", { title, duration: Number(duration), questions }, { headers: { Authorization: `Bearer ${token}` }});
      if (!res.data.success) return Alert.alert("Error", res.data.message || "Failed to save");
      Alert.alert("Saved", "Test created");
      navigation.goBack();
    } catch (err) { Alert.alert("Error", "Server error"); }
  };

  return (
    <View style={{ flex:1, backgroundColor: theme.COLORS.bg }}>
      <AppHeader title="Create Test" onBack={() => navigation.goBack()} />
      <View style={{ padding: 16 }}>
        <Card>
          <TextInput placeholder="Test title" value={title} onChangeText={setTitle} style={styles.input} />
          <TextInput placeholder="Duration (mins)" keyboardType="numeric" value={duration} onChangeText={setDuration} style={styles.input} />
          <Text style={{ fontWeight: "700", marginBottom: 8 }}>Add Question</Text>
          <TextInput placeholder="Question" value={qText} onChangeText={setQText} style={styles.input} />
          {opts.map((o,i)=> <TextInput key={i} placeholder={`Option ${i+1}`} value={opts[i]} onChangeText={txt => { const a=[...opts]; a[i]=txt; setOpts(a); }} style={styles.input} />)}
          <PrimaryButton title="Add Question" onPress={addQuestion} />
        </Card>

        <FlatList data={questions} keyExtractor={(it, idx)=>String(idx)} renderItem={({ item, index }) => (
          <Card><Text style={{ fontWeight: "700" }}>{index+1}. {item.question}</Text></Card>
        )} />

        <PrimaryButton title="Save Test" onPress={saveTest} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ input: { height: 48, backgroundColor: "#fff", borderRadius: 10, paddingHorizontal: 12, marginBottom: 10 } });
