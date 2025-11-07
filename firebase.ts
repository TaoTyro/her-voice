// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { setPersistence, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCX0G9OKEaNVzbfT_khJxsvfr3QFjjq4e4",
  authDomain: "react-42cb1.firebaseapp.com",
  projectId: "react-42cb1",
  storageBucket: "react-42cb1.firebasestorage.app",
  messagingSenderId: "637161476004",
  appId: "1:637161476004:web:2c9761ece5d6e6f2ee7b31",
  measurementId: "G-8BK8ZYW18D"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
setPersistence(auth, browserLocalPersistence);
