// frontend/src/screens/TeacherAssignmentsScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../utils/api";

export default function TeacherAssignmentsScreen({ navigation }) {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = navigation.addListener("focus", fetchList);
    fetchList();
    return unsub;
  }, []);

  async function fetchList() {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("token");
      const res = await api.get("/assignments/created", { headers: { Authorization: `Bearer ${token}` }});
      if (res.data?.success) setList(res.data.assignments || []);
      else Alert.alert("Error", res.data?.message || "Could not fetch");
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Server error");
    } finally { setLoading(false); }
  }

  return loading ? <ActivityIndicator/> : (
    <View style={{flex:1,padding:14}}>
      <FlatList data={list} keyExtractor={i=>i._id} renderItem={({item}) => (
        <TouchableOpacity style={{padding:12,backgroundColor:"#fff",borderRadius:10,marginBottom:10}} onPress={()=>navigation.navigate("AssignmentDetail",{id:item._id})}>
          <Text style={{fontWeight:"800"}}>{item.title}</Text>
          <Text numberOfLines={2} style={{color:"#666"}}>{item.description}</Text>
        </TouchableOpacity>
      )} />
    </View>
  );
}
