// frontend/src/screens/TestListScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { api } from "../utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TestListScreen({ navigation }) {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem("token");
      const res = await api.get("/test/list", { headers: { Authorization: `Bearer ${token}` }});
      setTests(res.data.tests || []);
    } catch (err) {
      console.log("Fetch tests err", err);
      Alert.alert("Error","Could not load tests");
    } finally { setLoading(false); }
  };

  useEffect(()=> { fetch(); }, []);

  if (loading) return <View style={{flex:1,justifyContent:"center",alignItems:"center"}}><ActivityIndicator /></View>;

  return (
    <View style={{flex:1,padding:16}}>
      <FlatList
        data={tests}
        keyExtractor={i => i._id}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.card} onPress={()=> navigation.navigate("AttemptTest",{ testId: item._id })}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={{color:"#666"}}>{item.description}</Text>
            <Text style={{color:"#999", marginTop:6}}>Marks: {item.totalMarks || 0} • Questions: {item.questions?.length || 0}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text>No tests</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card:{ padding:12, backgroundColor:"#fff", borderRadius:10, marginBottom:10, borderWidth:1, borderColor:"#eee" },
  title:{ fontSize:16, fontWeight:"700" }
});
