// src/screens/LoginScreen.js
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Alert,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../utils/api";

export default function LoginScreen({ navigation }) {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState("");

  // shake animation
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const triggerShake = () => {
    shakeAnim.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const roles = ["admin", "teacher", "student"];

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorText("Please fill all fields");
      triggerShake();
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/login", { email, password });

      if (!res.data.success) {
        setErrorText("Invalid credentials");
        triggerShake();
        return;
      }

      const user = res.data.user;

      if (user.role !== role) {
        setErrorText(`This email belongs to ${user.role}. Choose correct role.`);
        triggerShake();
        return;
      }

      // save token & role
      await AsyncStorage.setItem("token", res.data.token);
      await AsyncStorage.setItem("userRole", user.role);

      // redirect based on role
      if (user.role === "admin") navigation.replace("AdminDashboard");
      else if (user.role === "teacher") navigation.replace("TeacherDashboard");
      else navigation.replace("StudentDashboard");

    } catch (err) {
      console.log(err);
      setErrorText("Login failed");
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f3f6fb" }}>
      <View style={{ padding: 24 }}>

        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        {/* Role Tabs */}
        <View style={styles.roleRow}>
          {roles.map((r) => (
            <TouchableOpacity
              key={r}
              onPress={() => {
                setRole(r);
                setErrorText("");
              }}
              style={[styles.roleBtn, role === r && styles.roleBtnActive]}
            >
              <Text style={[styles.roleText, role === r && styles.roleTextActive]}>
                {r.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Animated.View style={[styles.form, { transform: [{ translateX: shakeAnim }] }]}>
          <TextInput
            placeholder="Email Address"
            value={email}
            onChangeText={(t) => { setEmail(t); setErrorText(""); }}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          {/* Password */}
          <View style={{ width: "100%", position: "relative" }}>
            <TextInput
              placeholder="Password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={(t) => { setPassword(t); setErrorText(""); }}
              style={[styles.input, errorText ? styles.inputError : null]}
            />

            <TouchableOpacity
              style={styles.eye}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={20}
                color="#526b84"
              />
            </TouchableOpacity>
          </View>

          {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginText}>Login</Text>}
          </TouchableOpacity>

          {/* Forgot */}
          <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
            <Text style={styles.forgot}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* SIGNUP → only if NOT admin */}
          {role !== "admin" && (
            <TouchableOpacity
              onPress={() => navigation.navigate("Signup", { role })}
              style={{ marginTop: 14 }}
            >
              <Text style={styles.bottomText}>
                Don’t have an account?
                <Text style={styles.link}> Sign Up</Text>
              </Text>
            </TouchableOpacity>
          )}
        </Animated.View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: "900", color: "#0f2461", textAlign: "center" },
  subtitle: { color: "#5c6a85", textAlign: "center", marginBottom: 20 },

  roleRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: 18 },
  roleBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#cdd9f5",
    borderRadius: 8,
  },
  roleBtnActive: { backgroundColor: "#0f69ff", borderColor: "#0f69ff" },
  roleText: { fontWeight: "700", color: "#0f2461" },
  roleTextActive: { color: "#fff" },

  form: {
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 14,
    elevation: 4,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#e3eaf5",
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: "#fbfdff",
    marginBottom: 12,
    fontSize: 16,
  },
  inputError: { borderColor: "#ff5e5e" },

  eye: { position: "absolute", right: 12, top: 16 },

  loginBtn: {
    backgroundColor: "#0f69ff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  loginText: { color: "#fff", fontSize: 17, fontWeight: "800" },

  forgot: { color: "#0f69ff", marginTop: 10, textAlign: "center", fontWeight: "700" },

  bottomText: { color: "#5c6a85", textAlign: "center" },
  link: { color: "#0f69ff", fontWeight: "800" },

  errorText: { color: "#e3342f", textAlign: "center", marginBottom: 8, fontWeight: "700" },
});
