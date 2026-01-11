/**
 * Firebase Configuration
 * Centralized Firebase setup for PharmAssist Professional
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBI3Ygc67-CRfLgYN-G-mwiNDBOUB8Yxts",
  authDomain: "scansmart-23e27.firebaseapp.com",
  projectId: "scansmart-23e27",
  storageBucket: "scansmart-23e27.firebasestorage.app",
  messagingSenderId: "124817656166",
  appId: "1:124817656166:web:ddb91a1ddd4e8230e6a0a7",
  measurementId: "G-PYTZYX442G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
