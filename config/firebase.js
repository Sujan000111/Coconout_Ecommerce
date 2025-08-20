// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { Platform } from 'react-native';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCuZBnBWOs8jw4Q2jJaZVvxRfgJ5rZtMRI",
  authDomain: "coconut-7f988.firebaseapp.com",
  projectId: "coconut-7f988",
  storageBucket: "coconut-7f988.firebasestorage.app",
  messagingSenderId: "476095281820",
  appId: "1:476095281820:web:0cb4f19468b43247eb0b59",
  measurementId: "G-66BXWFC3QZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with platform-specific persistence
let auth;

if (Platform.OS === 'web') {
  // Use default web persistence for web platform
  auth = getAuth(app);
} else {
  // Use React Native persistence for mobile platforms
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
}

export { auth };
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
