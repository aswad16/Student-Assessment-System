// firebaseConfig.js

import { initializeApp } from "firebase/app";
import { 
  getAuth,
  initializeAuth,
  getReactNativePersistence 
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyAOF7dyCqPgyBA9wcaH9vAI2M5TU943i2o",
  authDomain: "student-assessment-93c4c.firebaseapp.com",
  projectId: "student-assessment-93c4c",
  storageBucket: "student-assessment-93c4c.appspot.com",
  messagingSenderId: "234482745788",
  appId: "1:234482745788:web:b65b6168634b47de9f6bb9",
  measurementId: "G-G1172RFL57",
};

const app = initializeApp(firebaseConfig);

// For React Native
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export { app, auth };
