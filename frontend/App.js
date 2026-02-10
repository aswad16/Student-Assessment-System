// frontend/App.js
import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Screens
import RoleSelectionScreen from "./src/screens/RoleSelectionScreen";
import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import OtpVerifyScreen from "./src/screens/OtpVerifyScreen";
import ForgotPasswordScreen from "./src/screens/ForgotPasswordScreen";
import ResetPasswordScreen from "./src/screens/ResetPasswordScreen";
import AdminDashboard from "./src/screens/AdminDashboard";
import TeacherDashboard from "./src/screens/TeacherDashboard";
import StudentDashboard from "./src/screens/StudentDashboard";
import CreateTestScreen from "./src/screens/CreateTestScreen";
import TestListScreen from "./src/screens/TestListScreen";
import AttemptTestScreen from "./src/screens/AttemptTestScreen";
import AttemptResultScreen from "./src/screens/AttemptResultScreen";
import UnauthorizedScreen from "./src/screens/UnauthorizedScreen";

const Stack = createNativeStackNavigator();

const Protected = ({ children, allowed, navigation }) => {
  const [role, setRole] = useState(null);
  useEffect(()=> { AsyncStorage.getItem("userRole").then(r => setRole(r)); }, []);
  if (!role) return null;
  if (!allowed.includes(role)) {
    return <UnauthorizedScreen navigation={navigation} />;
  }
  return children;
};

export default function App() {
  const [initialRoute, setInitialRoute] = useState("RoleSelection");
  const [loading, setLoading] = useState(true);

  useEffect(()=> {
    const check = async () => {
      const token = await AsyncStorage.getItem("token");
      const role = await AsyncStorage.getItem("userRole");
      if (token && role) {
        if (role === "admin") setInitialRoute("AdminDashboard");
        else if (role === "teacher") setInitialRoute("TeacherDashboard");
        else setInitialRoute("StudentDashboard");
      } else setInitialRoute("RoleSelection");
      setLoading(false);
    };
    check();
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown:false }} initialRouteName={initialRoute}>
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="OtpVerify" component={OtpVerifyScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />

        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="TeacherDashboard" component={TeacherDashboard} />
        <Stack.Screen name="StudentDashboard" component={StudentDashboard} />

        <Stack.Screen name="CreateTest">
          {props => (
            <Protected allowed={["teacher","admin"]} navigation={props.navigation}>
              <CreateTestScreen {...props} />
            </Protected>
          )}
        </Stack.Screen>

        <Stack.Screen name="TestList">
          {props => (
            <Protected allowed={["teacher","admin","student"]} navigation={props.navigation}>
              <TestListScreen {...props} />
            </Protected>
          )}
        </Stack.Screen>

        <Stack.Screen name="AttemptTest" component={AttemptTestScreen} />
        <Stack.Screen name="AttemptResult" component={AttemptResultScreen} />

        <Stack.Screen name="Unauthorized" component={UnauthorizedScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
