// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// Replace these with your actual Firebase config values
const firebaseConfig = {
  apiKey: "AIzaSyBpKZfoA3YSDK2ClRMhhjYCNu05FPRqX4M",
  authDomain: "shm-and-ea-system.firebaseapp.com",
  projectId: "shm-and-ea-system",
  storageBucket: "shm-and-ea-system.firebasestorage.app",
  messagingSenderId: "679847062431",
  appId: "1:679847062431:web:b2d6576da58cc256a2ebaa",
  measurementId: "G-ZBZW6R6N2M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
