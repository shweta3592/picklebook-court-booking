// Firebase configuration
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  signInWithRedirect,
} from "firebase/auth";

// Firebase config - Replace with your actual config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCMB1ddPnLyB-O6FbxNJgyH0aCCLL1Gm5o",
  authDomain: "pickleball-court-booking.firebaseapp.com",
  projectId: "pickleball-court-booking",
  storageBucket: "pickleball-court-booking.firebasestorage.app",
  messagingSenderId: "887635925154",
  appId: "1:887635925154:web:f0506de91ce5273db95ffb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth and get a reference to the service
export const auth = getAuth(app);

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Auth functions
export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);
export const logOut = () => signOut(auth);
export { onAuthStateChanged };
