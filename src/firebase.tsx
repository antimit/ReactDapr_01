import {initializeApp} from "firebase/app";

import {
    getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithRedirect,
  createUserWithEmailAndPassword, 
  sendEmailVerification, 
  signInWithEmailAndPassword,
  onAuthStateChanged,
  updatePassword,
  sendPasswordResetEmail,
  type User,
  signOut,
  fetchSignInMethodsForEmail,
  linkWithCredential,
  EmailAuthProvider
} from "firebase/auth";


import {getAnalytics} from "firebase/analytics"
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions, httpsCallable } from "firebase/functions";

//Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAuc7PP1Jj5wK0XEJETVeqIsvIe45GyXg8",
    authDomain: "project-task-51b08.firebaseapp.com",
    projectId: "project-task-51b08",
    storageBucket: "project-task-51b08.firebasestorage.app",
    messagingSenderId: "817643549305",
    appId: "1:817643549305:web:72e9ebdd6ff4abe2565aa8",
    measurementId: "G-J6ZNBNE4XH"
  };

  const app = initializeApp(firebaseConfig);


  const auth = getAuth(app);

  auth.useDeviceLanguage();

  const db = getFirestore(app);


  const storage = getStorage(app);


  const functions = (app);


  const provider = new GoogleAuthProvider();

  provider.setCustomParameters({
    prompt: 'select_account'
  });

  // Add scopes for Google Sign-In
provider.addScope('https://www.googleapis.com/auth/userinfo.email');
provider.addScope('https://www.googleapis.com/auth/userinfo.profile');

// Initialize Analytics (only in production)
let analytics = null;
if (process.env.NODE_ENV === 'production') {
  analytics = getAnalytics(app);
}


// Export everything
export { 
    auth,
    db,
    analytics,
    provider,
    functions,
    httpsCallable,
    createUserWithEmailAndPassword, 
    sendEmailVerification, 
    signInWithEmailAndPassword, 
    signInWithPopup,
    signInWithRedirect,
    onAuthStateChanged,
    updatePassword,
    sendPasswordResetEmail,
    signOut,
    storage,
    fetchSignInMethodsForEmail,
    linkWithCredential,
    EmailAuthProvider
  };



  export type {User}


  // Export auth functions with error handling
export const signInWithGoogle = async () => {
    try {
      console.log('Starting Google sign-in...');
      const result = await signInWithPopup(auth, provider);
      console.log('Google sign-in successful');
      return result;
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      if (error.code === 'auth/popup-blocked') {
        console.log('Popup blocked, trying redirect...');
        return await signInWithRedirect(auth, provider);
      }
      throw error;
    }
  };


  export const signInWithEmail = async (email: string, password: string) => {
    try {
      console.log('Starting email sign-in...');
      const result = await signInWithEmailAndPassword(auth, email, password);
      console.log('Email sign-in successful');
      return result;
    } catch (error: any) {
      console.error('Email sign-in error:', error);
      throw error;
    }
  };



  export const createUser = async (email: string, password: string) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      return result;
    } catch (error: any) {
      console.error('User creation error:', error);
      throw error;
    }
  };
  































//   // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyAuc7PP1Jj5wK0XEJETVeqIsvIe45GyXg8",
//   authDomain: "project-task-51b08.firebaseapp.com",
//   projectId: "project-task-51b08",
//   storageBucket: "project-task-51b08.firebasestorage.app",
//   messagingSenderId: "817643549305",
//   appId: "1:817643549305:web:72e9ebdd6ff4abe2565aa8",
//   measurementId: "G-J6ZNBNE4XH"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);



