import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9SOSoizD2HrNUSr-ugsAFj9b6Ut4kGIs",
  authDomain: "task-29d3d.firebaseapp.com",
  projectId: "task-29d3d",
  storageBucket: "task-29d3d.firebasestorage.app",
  messagingSenderId: "688790133498",
  appId: "1:688790133498:web:d92db6867c2d95f54b0743",
  measurementId: "G-XFGM2RC0HY",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
