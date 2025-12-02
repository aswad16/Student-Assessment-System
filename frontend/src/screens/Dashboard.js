import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@react-navigation/native";

const BASE = "http://10.194.94.62:5000"; // backend URL

export default function Dashboard({ navigation, route }) {
  const { colors } = useTheme();
  const [tests, setTests] = useState([]);
  const [user, setUser] = useState({ role: "student", username: "Aswad" }); // demo, replace with login state

  useEffect(() => {
    fetchTests();
  }, []);

  async function fetchTests() {
    try {
      const res = await fetch(`${BASE}/api/tests`);
      const data = await res.json();
      setTests(data);
    } catch (e) {
      console.log("Fetch error: ", e);
    }
  }

  return (
    <ScrollView
      style={[styles.dashboardContainer, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.dashboardHeader, { color: colors.text }]}>
        Welcome, {user.username} 👋
      </Text>

      <View style={styles.cardContainer}>
        {user.role === "teacher" && (
          <>
            {/* Teacher: Create & Manage Tests */}
            <TouchableOpacity
              style={[styles.card, { backgroundColor: colors.card }]}
              onPress={() => navigation.navigate("CreateTest")}
            >
              <Ionicons name="create-outline" size={30} color="#e67e22" />
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                Create & Manage Test
              </Text>
            </TouchableOpacity>

            {/* Teacher: View All Results */}
            <TouchableOpacity
              style={[styles.card, { backgroundColor: colors.card }]}
              onPress={() => navigation.navigate("AllResultsScreen")}
            >
              <Ionicons name="stats-chart-outline" size={30} color="#28a745" />
              <Text style={[styles.cardTitle, { color: colors.text }]}>
                View All Student Results
              </Text>
            </TouchableOpacity>
          </>
        )}

        {user.role === "student" && (
          <>
            {/* Student: Available Tests */}
            <TouchableOpacity
              style={[styles.examCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() =>
                navigation.navigate("TestListScreen", { mode: "student", studentId: user._id })
              }
            >
              <Ionicons name="book-outline" size={28} color={colors.primary} />
              <View style={styles.examInfo}>
                <Text style={[styles.examSubject, { color: colors.text }]}>
                  Available Tests
                </Text>
                <Text style={{ color: colors.text }}>Attempt MCQ Tests</Text>
              </View>
            </TouchableOpacity>

            {/* Student: View Own Results */}
            <TouchableOpacity
              style={[styles.examCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => navigation.navigate("ResultScreen", { studentId: user._id })}
            >
              <Ionicons name="stats-chart-outline" size={28} color="#28a745" />
              <View style={styles.examInfo}>
                <Text style={[styles.examSubject, { color: colors.text }]}>
                  My Results
                </Text>
                <Text style={{ color: colors.text }}>Check your scores</Text>
              </View>
            </TouchableOpacity>
          </>
        )}

        {/* Common: Exam Schedule */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate("ExamSchedule")}
        >
          <Ionicons name="calendar-outline" size={30} color="#ff9800" />
          <Text style={[styles.cardTitle, { color: colors.text }]}>Exam Schedule</Text>
        </TouchableOpacity>

        {/* Common: Profile */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: colors.card }]}
          onPress={() => navigation.navigate("Profile")}
        >
          <Ionicons name="person-circle-outline" size={30} color="#6f42c1" />
          <Text style={[styles.cardTitle, { color: colors.text }]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  dashboardContainer: {
    flex: 1,
    padding: 20,
  },
  dashboardHeader: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    marginTop: 10,
    fontWeight: "600",
    textAlign: "center",
  },
  examCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  examInfo: {
    marginLeft: 15,
  },
  examSubject: {
    fontSize: 18,
    fontWeight: "700",
  },
});
