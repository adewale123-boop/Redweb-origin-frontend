import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
export const firebaseConfig = {
  apiKey: "AIzaSyB0FlMqM7ZkfuxKWCbj25_fSxqJvW3ZpVM",
  authDomain: "redweb-ec00a.firebaseapp.com",
  projectId: "redweb-ec00a",
  storageBucket: "redweb-ec00a.firebasestorage.app",
  messagingSenderId: "1092404569501",
  appId: "1:1092404569501:web:bfaf974b151fe1db46fb74"
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);