// Firebase configuration and initialization
// This file sets up Firebase with the provided credentials
// and exports auth instance for use throughout the application

import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  setPersistence, 
  browserLocalPersistence,
  Auth 
} from 'firebase/auth';

// Firebase configuration from user credentials
// These are the credentials provided for the ksvk-c1a90 project
const firebaseConfig = {
  apiKey: "AIzaSyDQdY",
  authDomain: "ksvk-c1a90.firebaseapp.com",
  projectId: "ksvk-c1a90",
  storageBucket: "ksvk-c1a90.firebasestorage.app",
  messagingSenderId: "1001035597377",
  appId: "1:1001035597377:web:badda2f05751f7461968c0",
  measurementId: "G-7G39BKTE5X"
};

// Initialize Firebase app instance
// This creates a single Firebase app that can be used throughout the application
let app;
let auth: Auth;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  
  // Enable persistent authentication
  // This keeps users logged in even after page refresh
  setPersistence(auth, browserLocalPersistence).catch((error) => {
    console.error('Error setting persistence:', error);
  });
} catch (error) {
  console.error('Firebase initialization error:', error);
}

export { auth, app };
