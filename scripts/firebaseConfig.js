import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBRiDMLqyzrmHmvez6h6MTFBW2AyAEYgeY",
    authDomain: "vet-page-e12d8.firebaseapp.com",
    projectId: "vet-page-e12d8",
    storageBucket: "vet-page-e12d8.firebasestorage.app",
    messagingSenderId: "1045525481709",
    appId: "1:1045525481709:web:44999296a1b7b0ed9b24e4",
    measurementId: "G-NRQN5P2JQG"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);