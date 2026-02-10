// frontend/src/screens/RoleSelectionScreen.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import * as Animatable from "react-native-animatable";
import { Ionicons } from "@expo/vector-icons";

export default function RoleSelectionScreen({ navigation }) {
  const RoleButton = ({ label, icon, role, allowSignup = true }) => (
    <Animatable.View animation="fadeInUp" duration={600} style={styles.roleWrapper}>
      <TouchableOpacity
        style={styles.roleBtn}
        onPress={() => {
          // For login: always pass role to Login so Login knows which role is intended
          navigation.navigate("Login", { selectedRole: role });
        }}
      >
        <Ionicons name={icon} size={30} color="#1d3557" />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.roleText}>{label}</Text>
          <Text style={styles.roleSub}>{allowSignup ? "Signup & Login" : "Login only"}</Text>
        </View>
      </TouchableOpacity>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <Animatable.Text animation="fadeInDown" style={styles.heading}>
        Choose Role
      </Animatable.Text>
      <Text style={styles.sub}>Select which role you want to sign in as</Text>

      <View style={styles.card}>
        <RoleButton label="Student" icon="person-outline" role="student" allowSignup={true} />
        <RoleButton label="Teacher" icon="school-outline" role="teacher" allowSignup={true} />
        <RoleButton label="Admin" icon="shield-checkmark-outline" role="admin" allowSignup={false} />
      </View>

      <View style={{ marginTop: 18, alignItems: "center" }}>
        <TouchableOpacity onPress={() => navigation.navigate("Landing")}>
          <Text style={{ color: "#6A4DFF", fontWeight: "700" }}>Back to landing</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F8FF", padding: 20, justifyContent: "center" },
  heading: { fontSize: 28, fontWeight: "900", color: "#1d3557", textAlign: "center" },
  sub: { textAlign: "center", color: "#5a6b84", marginBottom: 16 },
  card: { backgroundColor: "#fff", padding: 18, borderRadius: 12, elevation: 6 },
  roleWrapper: { marginVertical: 8 },
  roleBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: "#F3F6FF",
  },
  roleText: { fontSize: 18, fontWeight: "800", color: "#1d3557" },
  roleSub: { fontSize: 12, color: "#6a7f99" },
});
