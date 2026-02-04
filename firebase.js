import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {getDatabase, ref} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";


const firebaseConfig = {
  apiKey: "AIzaSyAO9m3GGoDA87xI6sqgyZE9_br2o0yoF4k",
  authDomain: "bok-lista.firebaseapp.com",
  databaseURL: "https://bok-lista-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "bok-lista",
  storageBucket: "bok-lista.firebasestorage.app",
  messagingSenderId: "801461368270",
  appId: "1:801461368270:web:fc51f377fad228e0a9a79f",
  measurementId: "G-7Z5LBMTM9Z"
};


const app = initializeApp(firebaseConfig);


export const db = getDatabase(app);
export const booksRef = ref(db, '/books');
