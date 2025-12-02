// src/screens/ResetPasswordScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert } from "react-native";
import { api } from "../utils/api";

export default function ResetPassword({ route, navigation }) {
  const { email, tempToken } = route.params;

  const [pass,setPass]=useState("");
  const [confirm,setConfirm]=useState("");
  const [loading,setLoading]=useState(false);

  const submit = async () => {
    if(pass !== confirm){
      return Alert.alert("Error","Passwords do not match");
    }

    try{
      setLoading(true);

      const res = await api.post("/auth/reset-password",{
        tempToken,
        newPassword: pass
      });

      if(!res.data?.success)
        return Alert.alert("Error","Reset failed");

      Alert.alert("Success","Password updated");
      navigation.replace("Login");

    } catch(err){
      Alert.alert("Error","Server error");
    } finally { setLoading(false); }
  };

  return(
    <View style={styles.box}>
      <Text style={styles.title}>Reset Password</Text>
      <Text style={styles.sub}>{email}</Text>

      <TextInput
        placeholder="New password"
        secureTextEntry
        value={pass}
        onChangeText={setPass}
        style={styles.input}
      />

      <TextInput
        placeholder="Confirm password"
        secureTextEntry
        value={confirm}
        onChangeText={setConfirm}
        style={styles.input}
      />

      <TouchableOpacity style={styles.btn} onPress={submit}>
        {loading? <ActivityIndicator color="#fff"/> :
          <Text style={styles.btnTxt}>Update</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles=StyleSheet.create({
  box:{ flex:1,padding:24,justifyContent:"center" },
  title:{ fontSize:26,fontWeight:"800",textAlign:"center" },
  sub:{ textAlign:"center",color:"#516f8a",marginBottom:20 },
  input:{ height:52,backgroundColor:"#fff",borderWidth:1,borderColor:"#dce3f0",
    paddingHorizontal:14,borderRadius:10,marginBottom:12 },
  btn:{ backgroundColor:"#0f69ff",padding:14,borderRadius:10,alignItems:"center" },
  btnTxt:{ color:"#fff",fontWeight:"700" }
});
