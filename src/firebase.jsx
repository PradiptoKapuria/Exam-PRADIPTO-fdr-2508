
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyCPLRzg-tnqUoF7GzrMIOkEdBQMhZstZTk",
  authDomain: "exam-project-e0d99.firebaseapp.com",
  projectId: "exam-project-e0d99",
  storageBucket: "exam-project-e0d99.firebasestorage.app",
  messagingSenderId: "540852017662",
  appId: "1:540852017662:web:8baef0625eb1919e0508af"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)