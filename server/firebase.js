import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyALz0rxVYhbsmv0hZKUmHmEPnwgKmXbUyY",
  authDomain: "collectiondata-aeedb.firebaseapp.com",
  projectId: "collectiondata-aeedb",
  storageBucket: "collectiondata-aeedb.firebasestorage.app",
  messagingSenderId: "647686014939",
  appId: "1:647686014939:web:9a9a290dc778d1b0c6c9fe",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
