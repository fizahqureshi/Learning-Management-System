import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCRSX8YxEvV2r8TDUxdvOPs47XYW9iPP5E",
  authDomain: "learn-mate-b05bb.firebaseapp.com",
  databaseURL: "https://learn-mate-b05bb-default-rtdb.firebaseio.com",
  projectId: "learn-mate-b05bb",
  storageBucket: "learn-mate-b05bb.appspot.com", 
  messagingSenderId: "402446858356",
  appId: "1:402446858356:web:4966e5c1ca3d5e331b7921",
};

const app = initializeApp(firebaseConfig);

// Auth
export const auth = getAuth(app);

// Realtime Database
export const db = getDatabase(app);
