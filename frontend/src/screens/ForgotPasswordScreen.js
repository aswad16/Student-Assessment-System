// src/screens/ForgotPasswordScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert } from "react-native";
import { api } from "../utils/api";

export default function ForgotPassword({ navigation }) {
  const [email,setEmail]=useState("");
  const [loading,setLoading]=useState(false);

  const send = async () => {
    try{
      setLoading(true);

      await api.post("/otp/send", {
        email,
        flow:"forgot"
      });

      navigation.navigate("OtpVerify", {
        flow:"forgot",
        email
      });

    } catch(err){
      Alert.alert("Error","Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return(
    <View style={styles.box}>
      <Text style={styles.title}>Forgot Password</Text>

      <TextInput
        placeholder="Enter email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TouchableOpacity style={styles.btn} onPress={send}>
        {loading? <ActivityIndicator color="#fff"/> :
          <Text style={styles.btnTxt}>Send OTP</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles=StyleSheet.create({
  box:{ flex:1,padding:24,justifyContent:"center" },
  title:{ fontSize:26,fontWeight:"800",textAlign:"center",marginBottom:20 },
  input:{ backgroundColor:"#fff",borderWidth:1,borderColor:"#dce3f0",
    height:52,borderRadius:10,paddingHorizontal:14,marginBottom:14 },
  btn:{ backgroundColor:"#0f69ff",padding:14,borderRadius:10,alignItems:"center" },
  btnTxt:{ color:"#fff",fontWeight:"700" }
});
