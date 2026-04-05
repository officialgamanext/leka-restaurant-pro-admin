import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBWykjWpRYfqxOWRqWdr7WEm_tnSM_e_u0",
  authDomain: "leka-restaurant.firebaseapp.com",
  projectId: "leka-restaurant",
  storageBucket: "leka-restaurant.firebasestorage.app",
  messagingSenderId: "676065435614",
  appId: "1:676065435614:web:138a4ad1b79de41c3dc74f",
  measurementId: "G-FVL5TMMS10"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage };
