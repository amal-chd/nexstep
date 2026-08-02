import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Firebase is only usable when the essential config is present. When it is
// missing (e.g. no .env.local), degrade gracefully instead of throwing at
// import time — otherwise a single missing env var takes down every page,
// because this module is imported (via AuthContext) into the root layout.
const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

if (process.env.NODE_ENV === 'development' && !isFirebaseConfigured) {
  const missingVars = Object.entries(firebaseConfig).filter(([, v]) => !v).map(([k]) => k);
  console.warn(
    `[Firebase] Missing configuration for: ${missingVars.join(', ')}. ` +
    `Add them to .env.local (see .env.local.example) to enable the contact form, ` +
    `blog CMS, chatbot leads and the admin panel. The site still renders without them.`
  );
}

let app = null;
let db = null;
let auth = null;
let storage = null;

if (isFirebaseConfigured) {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  db = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);
}

export { app, db, auth, storage, isFirebaseConfigured };
