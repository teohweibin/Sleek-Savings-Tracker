import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQNaywN_TI0CidffQED6m1tFeSVrYGork",
  authDomain: "sleek-savings-tracker.firebaseapp.com",
  projectId: "sleek-savings-tracker",
  storageBucket: "sleek-savings-tracker.firebasestorage.app",
  messagingSenderId: "329608700710",
  appId: "1:329608700710:web:4969ec1a29c292e26157e7",
  measurementId: "G-2DJL209G57"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
