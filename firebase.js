
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import {
  getDatabase,
  ref,
  set,
  get,
  onValue,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAIK4y-0QTABJITZhakxM3sd-CGFA28I4E",
  authDomain: "kr-khan-41774.firebaseapp.com",
  databaseURL: "https://kr-khan-41774-default-rtdb.firebaseio.com",
  projectId: "kr-khan-41774",
  storageBucket: "kr-khan-41774.firebasestorage.app",
  messagingSenderId: "332104255137",
  appId: "1:332104255137:web:c57ff7505db9674e6352e0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export {
  app,
  auth,
  db,
  ref,
  set,
  get,
  onValue,
  serverTimestamp,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};
