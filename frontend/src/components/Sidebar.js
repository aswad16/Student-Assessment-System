// src/components/Sidebar.js
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Sidebar({ navigation, close }) {
  const logout = async () => {
    await AsyncStorage.clear();
    navigation.replace("Landing");
  };

  const menu = [
    { label: "Dashboard", icon: "grid-outline", route: "Dashboard" },
    { label: "Profile", icon: "person-circle-outline", route: "ProfileScreen" },
    { label: "Attempt History", icon: "time-outline", route: "AttemptHistoryScreen" },
    { label: "Tests", icon: "clipboard-outline", route: "TestList" }
  ];

  return (
    <View style={styles.drawer}>
      <Text style={styles.title}>Student Assess</Text>

      <ScrollView style={{ marginTop: 20 }}>
        {menu.map((m, i) => (
          <TouchableOpacity
            key={i}
            style={styles.item}
            onPress={() => {
              navigation.navigate(m.route);
              close();
            }}
          >
            <Ionicons name={m.icon} size={24} color="#6A4DFF" />
            <Text style={styles.label}>{m.label}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.logout} onPress={logout}>
          <Ionicons name="log-out-outline" size={24} color="#FF5252" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  drawer: {
    width: 260,
    backgroundColor: "#fff",
    height: "100%",
    padding: 20,
    elevation: 8
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1d3557"
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 10
  },
  label: {
    marginLeft: 14,
    fontSize: 16,
    fontWeight: "700",
    color: "#1d3557"
  },
  logout: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    marginTop: 20,
    borderTopWidth: 1,
    borderColor: "#eee"
  },
  logoutText: {
    marginLeft: 14,
    fontSize: 16,
    fontWeight: "700",
    color: "#FF5252"
  }
});
