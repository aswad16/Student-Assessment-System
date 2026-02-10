// src/screens/OtpVerifyScreen.js
import React, { useRef, useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert
} from "react-native";
import { api } from "../utils/api";

export default function OtpVerify({ route, navigation }) {
  const { email, flow, name, password, role } = route.params;

  const [otp, setOtp] = useState(["","","","","",""]);
  const [loading, setLoading] = useState(false);
  const refs = useRef([]);

  const update = (t, i) => {
    const copy=[...otp];
    copy[i]=t;
    setOtp(copy);
    if(t && i<5) refs.current[i+1].focus();
  };

  const verify = async () => {
    const final = otp.join("");

    try {
      setLoading(true);

     const res = await api.post("/otp/verify", {
  email: email.toLowerCase().trim(),
  otp: final,
  flow
});


      if (!res.data?.success)
        return Alert.alert("Error", "Invalid OTP");

      if (flow === "forgot") {
        return navigation.replace("ResetPassword", {
          email,
          tempToken: res.data.tempToken
        });
      }

      // signup → create account
      const s = await api.post("/auth/signup", {
  name,
  email: email.toLowerCase().trim(),
  password,
  role
});

      if (!s.data?.success)
        return Alert.alert("Error", "Signup failed");

      Alert.alert("Success", "Account created!");
      navigation.replace("Login");

    } catch (err) {
      Alert.alert("Error", "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.sub}>Sent to {email}</Text>

      <View style={styles.row}>
        {otp.map((v,i)=>(
          <TextInput key={i}
            ref={r=>refs.current[i]=r}
            maxLength={1}
            keyboardType="numeric"
            style={styles.box}
            value={otp[i]}
            onChangeText={t=>update(t,i)}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.btn} onPress={verify} disabled={loading}>
        {loading?
          <ActivityIndicator color="#fff"/> :
          <Text style={styles.btnTxt}>Verify</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap:{ flex:1,padding:24,justifyContent:"center" },
  title:{ fontSize:26,fontWeight:"800",textAlign:"center" },
  sub:{ textAlign:"center", color:"#516f8a", marginBottom:20 },
  row:{ flexDirection:"row",justifyContent:"space-between" },
  box:{ width:48,height:54,borderWidth:1,borderColor:"#dce3f0",
    backgroundColor:"#fff",borderRadius:10,textAlign:"center",fontSize:20 },
  btn:{ backgroundColor:"#0f69ff", padding:14, borderRadius:10, marginTop:20, alignItems:"center" },
  btnTxt:{ color:"#fff", fontSize:16,fontWeight:"700" }
});