// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDxx1vXNDGofH8cWcV6olJ6TnjB53B_f7E",
  authDomain: "netflixgpt-15447.firebaseapp.com",
  projectId: "netflixgpt-15447",
  storageBucket: "netflixgpt-15447.firebasestorage.app",
  messagingSenderId: "518937818702",
  appId: "1:518937818702:web:d968aa7b90916e1f69751f",
  measurementId: "G-DHHV8N2K7X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();