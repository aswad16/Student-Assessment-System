// src/screens/AssignedTestsScreen.js
import React, { useEffect, useState } from "react";
import { View, FlatList, TouchableOpacity, Text, ActivityIndicator, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../utils/api";

export default function AssignedTestsScreen({ navigation }) {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAssigned(); }, []);

  async function fetchAssigned() {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem("token");
      const res = await api.get("/exams/assigned", { headers: { Authorization: `Bearer ${token}` } });
      setTests(res.data.tests || res.data);
    } catch (err) {
      console.log("assigned fetch err", err);
    } finally { setLoading(false); }
  }

  if (loading) return <ActivityIndicator style={{flex:1}} size="large" />;

  if (!tests.length) return <View style={styles.center}><Text>No assigned tests</Text></View>;

  return (
    <View style={{flex:1,padding:12}}>
      <FlatList data={tests} keyExtractor={i => i._id} renderItem={({item}) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("AttemptTest", { testId: item._id })}>
          <Text style={{fontWeight:'700'}}>{item.title}</Text>
          <Text>{item.subject}</Text>
        </TouchableOpacity>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({
  card:{padding:12,backgroundColor:'#f7f7f7',marginBottom:8,borderRadius:8},
  center:{flex:1,justifyContent:'center',alignItems:'center'}
});
