import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBEUl0_C2EQGA9W7OQlfCoGEAMRqJ-AbO8",
  authDomain: "studora-8b1db.firebaseapp.com",
  projectId: "studora-8b1db",
  storageBucket: "studora-8b1db.firebasestorage.app",
  messagingSenderId: "430734914284",
  appId: "1:430734914284:web:b279797cfde2adbbcfabc9",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
