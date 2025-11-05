import { getAuth } from "firebase/auth";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDtjej3b1iTFjZUquzkEJWNu70naxqiXtM",
  authDomain: "smart-deals-30c85.firebaseapp.com",
  projectId: "smart-deals-30c85",
  storageBucket: "smart-deals-30c85.firebasestorage.app",
  messagingSenderId: "876168117905",
  appId: "1:876168117905:web:3628e7f5919ca78d6d4930",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
