// src/screens/SignupScreen.js
import React, { useState, useRef } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Animated, ActivityIndicator, Alert
} from "react-native";
import { api } from "../utils/api";
import { Ionicons } from "@expo/vector-icons";

export default function SignupScreen({ navigation, route }) {
  const role = route?.params?.role || "student";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const shake = useRef(new Animated.Value(0)).current;

  const shakeNow = () => {
    shake.setValue(0);
    Animated.sequence([
      Animated.timing(shake, { toValue: 6, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -6, duration: 50, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 50, useNativeDriver: true })
    ]).start();
  };

  const sendOtp = async () => {
    if (!name || !email || !phone || !pass || !confirm) {
      setError("Fill all fields");
      shakeNow();
      return;
    }

    if (pass !== confirm) {
      setError("Passwords do not match");
      shakeNow();
      return;
    }

    try {
      setLoading(true);

      await api.post("/otp/send", {
        email,
        flow: "signup"
      });

      navigation.navigate("OtpVerify", {
        flow: "signup",
        email,
        name,
        password: pass,
        role
      });

    } catch (e) {
      Alert.alert("Error", "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f3f6fb" }}>
      <View style={styles.container}>

        <Text style={styles.title}>Create Account</Text>

        <Animated.View style={{ transform: [{ translateX: shake }] }}>
          <TextInput style={styles.input} placeholder="Full Name"
            value={name} onChangeText={setName} />

          <TextInput style={styles.input} placeholder="Email"
            value={email} onChangeText={setEmail} />

          <TextInput style={styles.input} placeholder="Phone"
            value={phone} onChangeText={(t)=>setPhone(t.replace(/[^0-9]/g,""))} />

          <View style={styles.passWrap}>
            <TextInput
              placeholder="Password"
              secureTextEntry={!show}
              style={styles.input}
              value={pass}
              onChangeText={setPass}
            />
            <TouchableOpacity style={styles.eye} onPress={() => setShow(!show)}>
              <Ionicons name={show ? "eye-off" : "eye"} size={20} />
            </TouchableOpacity>
          </View>

          <TextInput
            placeholder="Confirm Password"
            secureTextEntry
            style={styles.input}
            value={confirm}
            onChangeText={setConfirm}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}
        </Animated.View>

        <TouchableOpacity style={styles.btn} onPress={sendOtp}>
          {loading ? <ActivityIndicator color="#fff" /> :
            <Text style={styles.btnText}>Send OTP</Text>}
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ padding:24 },
  title:{ fontSize:26, fontWeight:"800", textAlign:"center", marginBottom:18 },
  input:{ height:52, backgroundColor:"#fff", borderRadius:10, paddingHorizontal:14,
    marginBottom:12, borderWidth:1, borderColor:"#dce3f0" },
  error:{ textAlign:"center", color:"#ff3b30", marginBottom:12 },
  btn:{ backgroundColor:"#0f69ff", padding:14, borderRadius:10, alignItems:"center" },
  btnText:{ color:"#fff", fontWeight:"700", fontSize:16 },
  passWrap:{ position:"relative" },
  eye:{ position:"absolute", right:12, top:14 }
});
