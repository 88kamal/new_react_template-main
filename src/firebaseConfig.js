// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCk-8KpSZKYJj_Z352GiRcdsQv0hYcNVsA",
  authDomain: "myecomassignment.firebaseapp.com",
  projectId: "myecomassignment",
  storageBucket: "myecomassignment.firebasestorage.app",
  messagingSenderId: "922743247113",
  appId: "1:922743247113:web:5a9a41fa1cbe0f582383d8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);  
const fireDB=getFirestore(app);
const auth=getAuth(app);
export {auth,fireDB};