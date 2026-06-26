// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDB2BpuFj3FT05HDUu0dXEGqZ4b-RsgBhM",
  authDomain: "auth-3105.firebaseapp.com",
  projectId: "auth-3105",
  storageBucket: "auth-3105.firebasestorage.app",
  messagingSenderId: "56153109346",
  appId: "1:56153109346:web:0fe35fa75cabcbc840723b",
  measurementId: "G-20S9YXRKQH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;