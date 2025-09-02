import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";          
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyAJMZTKFe4JMsSdD5tKheO_usFvjFnXDAU",
  authDomain: "tiny-tracker-f6770.firebaseapp.com",
  projectId: "tiny-tracker-f6770",
  storageBucket: "tiny-tracker-f6770.firebasestorage.app",
  messagingSenderId: "925570228554",
  appId: "1:925570228554:web:540725dbf86c1abee261b3",
  measurementId: "G-JTZLHXQK3C"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);      
const db = getFirestore(app);    

export { app, analytics, auth, db };
