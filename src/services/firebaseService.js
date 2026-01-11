/**
 * Firebase Service
 * Handles authentication, database, and storage operations
 */

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
} from 'firebase/storage';
import { auth, db, storage } from '../config/firebase';

// ==================== Authentication ====================

/**
 * Sign in with email and password
 */
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error('Sign in error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Create new user account
 */
export const signUp = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error('Sign up error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Sign out current user
 */
export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
    return { success: true };
  } catch (error) {
    console.error('Sign out error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Listen to auth state changes
 */
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// ==================== Firestore Database ====================

/**
 * Save prescription to Firestore
 */
export const savePrescription = async (userId, prescriptionData) => {
  try {
    const prescriptionsRef = collection(db, 'prescriptions');
    const docRef = await addDoc(prescriptionsRef, {
      userId,
      ...prescriptionData,
      createdAt: new Date().toISOString(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Save prescription error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get all prescriptions for a user
 */
export const getUserPrescriptions = async (userId) => {
  try {
    const prescriptionsRef = collection(db, 'prescriptions');
    const q = query(
      prescriptionsRef,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const prescriptions = [];
    querySnapshot.forEach((doc) => {
      prescriptions.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, prescriptions };
  } catch (error) {
    console.error('Get prescriptions error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Save medication reminder
 */
export const saveReminder = async (userId, reminderData) => {
  try {
    const remindersRef = collection(db, 'reminders');
    const docRef = await addDoc(remindersRef, {
      userId,
      ...reminderData,
      createdAt: new Date().toISOString(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Save reminder error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get all reminders for a user
 */
export const getUserReminders = async (userId) => {
  try {
    const remindersRef = collection(db, 'reminders');
    const q = query(remindersRef, where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    const reminders = [];
    querySnapshot.forEach((doc) => {
      reminders.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, reminders };
  } catch (error) {
    console.error('Get reminders error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Update reminder
 */
export const updateReminder = async (reminderId, updates) => {
  try {
    const reminderRef = doc(db, 'reminders', reminderId);
    await updateDoc(reminderRef, updates);
    return { success: true };
  } catch (error) {
    console.error('Update reminder error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Delete reminder
 */
export const deleteReminder = async (reminderId) => {
  try {
    await deleteDoc(doc(db, 'reminders', reminderId));
    return { success: true };
  } catch (error) {
    console.error('Delete reminder error:', error);
    return { success: false, error: error.message };
  }
};

// ==================== Firebase Storage ====================

/**
 * Upload prescription image to Firebase Storage
 */
export const uploadPrescriptionImage = async (userId, imageUri, prescriptionId) => {
  try {
    // Convert image to blob
    const response = await fetch(imageUri);
    const blob = await response.blob();

    // Create storage reference
    const fileName = `${prescriptionId}_${Date.now()}.jpg`;
    const storageRef = ref(storage, `prescriptions/${userId}/${fileName}`);

    // Upload file
    await uploadBytes(storageRef, blob);

    // Get download URL
    const downloadURL = await getDownloadURL(storageRef);

    return { success: true, url: downloadURL };
  } catch (error) {
    console.error('Upload image error:', error);
    return { success: false, error: error.message };
  }
};
