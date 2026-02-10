// frontend/src/screens/AssignedTestsScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../utils/api";

export default function AssignedTestsScreen({ navigation }) {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = navigation.addListener("focus", fetchAssignments);
    fetchAssignments();
    return unsub;
  }, []);

  async function fetchAssignments() {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("token");
      const res = await api.get("/assignments", { headers: { Authorization: `Bearer ${token}` } });
      if (res.data?.success) setAssignments(res.data.assignments || []);
      else Alert.alert("Error", res.data?.message || "Could not fetch assignments");
    } catch (err) {
      console.log("FETCH ASSIGN ERR", err?.response?.data || err.message || err);
      Alert.alert("Error", "Server error");
    } finally {
      setLoading(false);
    }
  }

  const renderItem = ({ item }) => {
    const test = item.test || {};
    const now = new Date();
    const startAt = item.startAt ? new Date(item.startAt) : null;
    const endAt = item.endAt ? new Date(item.endAt) : null;
    const active = (!startAt || startAt <= now) && (!endAt || endAt >= now);

    return (
      <View style={styles.card}>
        <Text style={styles.title}>{item.title || test.title}</Text>
        <Text style={styles.meta}>{test.description || item.description}</Text>
        <Text style={styles.meta}>Duration: {test.duration || item.timeLimit || "N/A"} minutes</Text>
        <Text style={styles.meta}>Active: {active ? "Yes" : "No"}</Text>

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.btn, !active && { backgroundColor: "#ccc" }]}
            disabled={!active}
            onPress={() => navigation.navigate("AttemptTest", { testId: test._id, assignmentId: item._id })}
          >
            <Text style={styles.btnText}>Attempt</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkBtn} onPress={() => navigation.navigate("TestInfo", { testId: test._id })}>
            <Text style={styles.linkText}>View Test</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (loading) return <View style={{flex:1,justifyContent:"center",alignItems:"center"}}><ActivityIndicator /></View>;

  return (
    <View style={{flex:1,padding:16,backgroundColor:"#F6F8FF"}}>
      <FlatList
        data={assignments}
        keyExtractor={(i) => i._id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={{textAlign:"center",marginTop:20}}>No assigned tests found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card:{backgroundColor:"#fff",padding:14,borderRadius:12,marginBottom:12,elevation:3},
  title:{fontSize:18,fontWeight:"800",marginBottom:6},
  meta:{color:"#53637b",marginBottom:4},
  row:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:8},
  btn:{backgroundColor:"#6A4DFF",paddingVertical:10,paddingHorizontal:16,borderRadius:10},
  btnText:{color:"#fff",fontWeight:"700"},
  linkBtn:{paddingVertical:8,paddingHorizontal:12},
  linkText:{color:"#6A4DFF",fontWeight:"700"},
});
