// frontend/src/screens/CreateTestScreen.js
import React, { useState } from "react";
import {
  View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Switch, Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

const emptyQuestion = {
  text: "",
  type: "mcq",
  options: [{ text: "" }, { text: "" }],
  correctAnswer: null,
  marks: 1,
  negative: 0,
};

export default function CreateTestScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("10");
  const [autoScore, setAutoScore] = useState(true);
  const [randomize, setRandomize] = useState(false);
  const [showResultInstantly, setShowResultInstantly] = useState(true);
  const [questions, setQuestions] = useState([JSON.parse(JSON.stringify(emptyQuestion))]);

  const addQuestion = () => setQuestions([...questions, JSON.parse(JSON.stringify(emptyQuestion))]);
  const deleteQuestion = (index) => {
    if (questions.length === 1) return Alert.alert("Error", "At least one question is required.");
    const q = [...questions]; q.splice(index,1); setQuestions(q);
  };
  const updateQuestionText = (text, index) => { let q = [...questions]; q[index].text = text; setQuestions(q); };
  const changeType = (index, type) => {
    let q = [...questions]; q[index].type = type;
    if (type === "mcq") { q[index].options = [{text:""},{text:""}]; q[index].correctAnswer = null; }
    else if (type === "truefalse") { q[index].options = [{text:"True"},{text:"False"}]; q[index].correctAnswer = 0; }
    else if (type === "fill") { q[index].correctAnswer = ""; q[index].options = []; }
    else { q[index].correctAnswer = null; q[index].options = []; }
    setQuestions(q);
  };
  const addOption = (qIndex) => { let q=[...questions]; if (q[qIndex].options.length>=6) return Alert.alert("Limit","Max 6 options"); q[qIndex].options.push({text:""}); setQuestions(q); };
  const updateOptionText = (text,qIndex,optIndex) => { let q=[...questions]; q[qIndex].options[optIndex].text = text; setQuestions(q); };
  const setCorrect = (qIndex,optIndex) => { let q=[...questions]; q[qIndex].correctAnswer = optIndex; setQuestions(q); };

  const saveTest = async () => {
    if (!title.trim()) return Alert.alert("Error","Test title required");
    if (questions.some(q => !q.text.trim())) return Alert.alert("Error","Each question must have text");

    const totalMarks = questions.reduce((s,q) => s + (Number(q.marks)||0), 0);
    const payload = {
      title, description, duration: parseInt(duration)||0,
      autoScore, randomize, showResultInstantly,
      questions, totalMarks,
    };

    try {
      const token = await AsyncStorage.getItem("token");
      const res = await api.post("/test/create", payload, { headers: { Authorization: `Bearer ${token}` }});
      console.log("Test Save Response:", res.data);
      if (res.data?.success) {
        Alert.alert("Success","Test created");
        navigation.goBack();
      } else {
        Alert.alert("Error", res.data?.message || "Failed");
      }
    } catch (err) {
      console.log("Test Save Error:", err?.response?.data || err.message || err);
      if (err?.response?.status === 401) {
        Alert.alert("Unauthorized","You are not allowed to create tests.");
      } else {
        Alert.alert("Error","Server error");
      }
    }
  };

  return (
    <ScrollView style={{flex:1, backgroundColor:"#eef1ff"}}>
      <View style={styles.header}><Text style={styles.headerText}>Create Test</Text></View>
      <View style={styles.container}>
        <Text style={styles.label}>Title</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} />
        <Text style={styles.label}>Description</Text>
        <TextInput style={[styles.input,{height:70}]} value={description} onChangeText={setDescription} multiline />
        <Text style={styles.label}>Time limit (minutes)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={duration} onChangeText={setDuration} />

        <View style={styles.switchRow}><Text>Randomize options</Text><Switch value={randomize} onValueChange={setRandomize} /></View>
        <View style={styles.switchRow}><Text>Auto scoring</Text><Switch value={autoScore} onValueChange={setAutoScore} /></View>
        <View style={styles.switchRow}><Text>Show result instantly</Text><Switch value={showResultInstantly} onValueChange={setShowResultInstantly} /></View>

        {questions.map((q,index) => (
          <View key={index} style={styles.qCard}>
            <View style={styles.qHeader}><Text style={styles.qTitle}>Q{index+1}</Text>
              <TouchableOpacity onPress={() => deleteQuestion(index)}><Text style={{color:"red"}}>Delete</Text></TouchableOpacity>
            </View>
            <TextInput placeholder="Question text" style={styles.input} value={q.text} onChangeText={t => updateQuestionText(t,index)} />

            <View style={styles.typeRow}>
              {["mcq","truefalse","fill","subjective"].map(t => (
                <TouchableOpacity key={t} style={[styles.typeBtn, q.type===t && styles.typeBtnActive]} onPress={()=>changeType(index,t)}>
                  <Text style={q.type===t ? styles.typeTextActive:styles.typeText }>{t.toUpperCase()}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {q.type==="mcq" && <>
              <Text style={styles.optionLabel}>Options (tap to set correct)</Text>
              {q.options.map((opt,optIndex) => (
                <TouchableOpacity key={optIndex} onPress={() => setCorrect(index,optIndex)} style={[styles.optionBox, q.correctAnswer===optIndex && styles.correctOption]}>
                  <TextInput style={{flex:1}} value={opt.text} placeholder={`Option ${optIndex+1}`} onChangeText={t=> updateOptionText(t,index,optIndex)} />
                  {q.correctAnswer===optIndex && <Ionicons name="checkmark-circle" size={22} color="#6a4dff" />}
                </TouchableOpacity>
              ))}
              <TouchableOpacity onPress={()=>addOption(index)}><Text style={styles.addOption}>+ Add option</Text></TouchableOpacity>
            </>}

            {q.type==="truefalse" && <View style={{marginTop:10}}>
              {["True","False"].map((v,i) => (
                <TouchableOpacity key={i} onPress={() => setCorrect(index,i)} style={[styles.optionBox,q.correctAnswer===i && styles.correctOption]}>
                  <Text>{v}</Text>{q.correctAnswer===i && <Ionicons name="checkmark-circle" size={22} color="#6a4dff" />}
                </TouchableOpacity>
              ))}
            </View>}

            {q.type==="fill" && <>
              <Text style={styles.optionLabel}>Correct Answer</Text>
              <TextInput style={styles.input} value={String(q.correctAnswer||"")} onChangeText={t => { let qq=[...questions]; qq[index].correctAnswer=t; setQuestions(qq); }} />
            </>}

            <Text style={styles.optionLabel}>Marks</Text>
            <TextInput keyboardType="numeric" style={styles.input} value={String(q.marks||0)} onChangeText={t => { let qq=[...questions]; qq[index].marks = parseInt(t)||0; setQuestions(qq); }} />

            {autoScore && <>
              <Text style={styles.optionLabel}>Negative Marks</Text>
              <TextInput keyboardType="numeric" style={styles.input} value={String(q.negative||0)} onChangeText={t => { let qq=[...questions]; qq[index].negative = parseFloat(t)||0; setQuestions(qq); }} />
            </>}
          </View>
        ))}

        <TouchableOpacity onPress={addQuestion}><Text style={styles.addQuestion}>+ Add Question</Text></TouchableOpacity>

        <TouchableOpacity style={styles.saveBtn} onPress={saveTest}><Text style={styles.saveBtnText}>Save Test</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header:{ padding:20, paddingTop:50, backgroundColor:"#6a4dff" },
  headerText:{ fontSize:28, fontWeight:"900", color:"#fff" },
  container:{ padding:18 },
  label:{ marginTop:10, color:"#333", fontWeight:"600" },
  input:{ backgroundColor:"#f1f3ff", marginTop:6, padding:12, borderRadius:10, borderWidth:1, borderColor:"#dcdcff" },
  switchRow:{ flexDirection:"row", justifyContent:"space-between", paddingVertical:8 },
  qCard:{ marginTop:20, padding:15, backgroundColor:"#fff", borderRadius:12, borderWidth:1, borderColor:"#ececff" },
  qHeader:{ flexDirection:"row", justifyContent:"space-between" },
  qTitle:{ fontSize:18, fontWeight:"700" },
  typeRow:{ flexDirection:"row", marginTop:10 },
  typeBtn:{ paddingHorizontal:10, paddingVertical:6, borderWidth:1, borderRadius:8, borderColor:"#c5c5ff", marginRight:8 },
  typeBtnActive:{ backgroundColor:"#6a4dff", borderColor:"#6a4dff" },
  typeText:{ color:"#333" },
  typeTextActive:{ color:"#fff" },
  optionBox:{ marginTop:6, backgroundColor:"#f1f1ff", padding:10, borderRadius:10, borderWidth:1, borderColor:"#d0ccff", flexDirection:"row", alignItems:"center" },
  correctOption:{ backgroundColor:"#e5ddff", borderColor:"#6a4dff" },
  optionLabel:{ marginTop:10, fontWeight:"600", color:"#333" },
  addOption:{ color:"#6a4dff", marginTop:8, fontWeight:"700" },
  addQuestion:{ marginTop:25, textAlign:"center", color:"#6a4dff", fontWeight:"700", fontSize:16 },
  saveBtn:{ marginTop:35, backgroundColor:"#6a4dff", padding:15, borderRadius:12 },
  saveBtnText:{ color:"#fff", textAlign:"center", fontSize:17, fontWeight:"800" }
});
