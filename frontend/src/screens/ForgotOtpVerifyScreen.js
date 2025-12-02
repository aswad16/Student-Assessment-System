// src/screens/ForgotOtpVerifyScreen.js
import React, { useState, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { api } from "../utils/api";
import { Ionicons } from "@expo/vector-icons";

export default function ForgotOtpVerifyScreen({ route, navigation }) {
  const { email } = route.params;
  const [otp, setOtp] = useState(["","","","","",""]);
  const [loading,setLoading] = useState(false);
  const inputs=[useRef(),useRef(),useRef(),useRef(),useRef(),useRef()];

  const handleChange=(t,i)=>{
    if(!/^[0-9]?$/.test(t))return;
    const arr=[...otp]; arr[i]=t; setOtp(arr);
    if(t && i<5) inputs[i+1].current.focus();
  };

  const verify=async()=>{
    const code=otp.join("");
    if(code.length!==6) return Alert.alert("Error","Enter full OTP");

    try{
      setLoading(true);
      const r = await api.post("/auth/verify-otp",{ email, otp: code });

      if(!r.data.success){
        Alert.alert("Error",r.data.message||"Invalid OTP");
        return;
      }

      navigation.replace("ResetPassword",{
        email,
        tempToken:r.data.tempToken
      });

    }catch(e){
      console.log(e);
      Alert.alert("Error","Server error");
    }finally{ setLoading(false); }
  };

  return(
    <View style={styles.wrap}>
      <TouchableOpacity style={styles.back} onPress={()=>navigation.goBack()}>
        <Ionicons name="arrow-back" size={22} color="#0f2461"/>
      </TouchableOpacity>

      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.desc}>OTP sent to {email}</Text>

      <View style={styles.row}>
        {otp.map((d,i)=>(
          <TextInput
            key={i}
            ref={inputs[i]}
            maxLength={1}
            keyboardType="number-pad"
            value={d}
            onChangeText={(t)=>handleChange(t,i)}
            style={styles.otpBox}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.btn} onPress={verify} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff"/> : <Text style={styles.btnText}>Verify OTP</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap:{flex:1,justifyContent:"center",padding:22,backgroundColor:"#f3f6fb"},
  title:{fontSize:26,fontWeight:"800",textAlign:"center",color:"#0f2461"},
  desc:{color:"#516f8a",textAlign:"center",marginBottom:20},
  row:{flexDirection:"row",justifyContent:"space-between",marginHorizontal:10},
  otpBox:{width:50,height:50,fontSize:20,textAlign:"center",backgroundColor:"#fff",borderRadius:10,borderWidth:1,borderColor:"#e3eaf5"},
  btn:{backgroundColor:"#0f69ff",paddingVertical:12,borderRadius:10,alignItems:"center",marginTop:20},
  btnText:{color:"#fff",fontWeight:"700"},
  back:{position:"absolute",top:44,left:18}
});
