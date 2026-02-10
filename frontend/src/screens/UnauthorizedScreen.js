// frontend/src/screens/UnauthorizedScreen.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function UnauthorizedScreen({ navigation }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>🚫 Access Denied</Text>
      <Text style={styles.sub}>You don't have permission to view this screen.</Text>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("RoleSelection")}>
        <Text style={{color:"#fff", fontWeight:"700"}}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap:{flex:1,justifyContent:"center",alignItems:"center", padding:18},
  title:{fontSize:22,fontWeight:"900", marginBottom:8},
  sub:{color:"#556", marginBottom:20},
  btn:{backgroundColor:"#6a4dff", padding:12, borderRadius:10}
});
