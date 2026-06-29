// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBzYIXH1YrkQ31PBC_ikAx2BT2KIa70x8g",
  authDomain: "auth-17-12-2006.firebaseapp.com",
  projectId: "auth-17-12-2006",
  storageBucket: "auth-17-12-2006.firebasestorage.app",
  messagingSenderId: "981055099013",
  appId: "1:981055099013:web:ec8e1cfb3f2af1f35c19ec",
  measurementId: "G-42EK4MRNNW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;
