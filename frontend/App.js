// App.js
import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

// AUTH SCREENS
import RoleSelectionScreen from "./src/screens/RoleSelectionScreen";
import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import OtpVerifyScreen from "./src/screens/OtpVerifyScreen";
import ForgotPasswordScreen from "./src/screens/ForgotPasswordScreen";
import ResetPasswordScreen from "./src/screens/ResetPasswordScreen";

// DASHBOARDS
import AdminDashboard from "./src/screens/AdminDashboard";
import TeacherDashboard from "./src/screens/TeacherDashboard";
import StudentDashboard from "./src/screens/StudentDashboard";

// OTHER SCREENS
import CreateTestScreen from "./src/screens/CreateTestScreen";
import TestListScreen from "./src/screens/TestListScreen";
import AttemptTestScreen from "./src/screens/AttemptTestScreen";

const Stack = createNativeStackNavigator();

// ------------- ROLE GUARD COMPONENT -------------
const Protected = ({ children, allowed }) => {
  const [role, setRole] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem("userRole").then((r) => setRole(r));
  }, []);

  if (!role) return null; // splash state

  if (!allowed.includes(role)) return null; // unauthorized -> hide

  return children;
};

export default function App() {
  const [initialRoute, setInitialRoute] = useState("RoleSelection");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLogin = async () => {
      const token = await AsyncStorage.getItem("token");
      const role = await AsyncStorage.getItem("userRole");

      if (token && role) {
        if (role === "admin") setInitialRoute("AdminDashboard");
        else if (role === "teacher") setInitialRoute("TeacherDashboard");
        else setInitialRoute("StudentDashboard");
      } else {
        setInitialRoute("RoleSelection");
      }

      setLoading(false);
    };
    checkLogin();
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
        
        {/* ROLE SELECTOR */}
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />

        {/* AUTH */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="OtpVerify" component={OtpVerifyScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />

        {/* DASHBOARDS */}
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="TeacherDashboard" component={TeacherDashboard} />
        <Stack.Screen name="StudentDashboard" component={StudentDashboard} />

        {/* TEACHER-ONLY ROUTES */}
        <Stack.Screen
          name="CreateTest"
          children={() => (
            <Protected allowed={["teacher"]}>
              <CreateTestScreen />
            </Protected>
          )}
        />
        <Stack.Screen
          name="TestList"
          children={() => (
            <Protected allowed={["teacher"]}>
              <TestListScreen />
            </Protected>
          )}
        />

        {/* STUDENT ROUTES */}
        <Stack.Screen name="AttemptTest" component={AttemptTestScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
