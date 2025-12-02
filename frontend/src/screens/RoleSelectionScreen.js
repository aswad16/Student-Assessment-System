// src/screens/RoleSelectionScreen.js
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import * as Animatable from "react-native-animatable";
import { Ionicons } from "@expo/vector-icons";

export default function RoleSelectionScreen({ navigation }) {
  
  const RoleButton = ({ label, icon, role }) => (
    <Animatable.View animation="fadeInUp" duration={700} style={styles.roleWrapper}>
      <TouchableOpacity
        style={styles.roleBtn}
        onPress={() =>
          navigation.navigate("Login", {
            selectedRole: role, // pass role
          })
        }
      >
        <Ionicons name={icon} size={34} color="#1d3557" />
        <Text style={styles.roleText}>{label}</Text>
      </TouchableOpacity>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      
      <Animatable.Text animation="fadeInDown" style={styles.heading}>
        Select Your Role
      </Animatable.Text>

      <Animatable.Text animation="fadeInDown" delay={150} style={styles.subText}>
        Continue as Admin, Teacher, or Student
      </Animatable.Text>

      <View style={styles.card}>
        <RoleButton label="Admin" icon="shield-checkmark-outline" role="admin" />
        <RoleButton label="Teacher" icon="school-outline" role="teacher" />
        <RoleButton label="Student" icon="person-outline" role="student" />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1d3557",
    textAlign: "center",
    marginBottom: 4,
  },
  subText: {
    fontSize: 16,
    color: "#457b9d",
    textAlign: "center",
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#ffffff",
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 5,
    marginHorizontal: 10,
  },
  roleWrapper: {
    marginVertical: 12,
  },
  roleBtn: {
    backgroundColor: "#e9f1ff",
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 18,
    alignItems: "center",
    flexDirection: "row",
  },
  roleText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1d3557",
    marginLeft: 16,
  },
});
