// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {

    apiKey: "AIzaSyDOEsNZiBCRLpspY1-C1x80KxtA9kpOLdk",
    authDomain: "anas-83173.firebaseapp.com",
    projectId: "anas-83173",
    storageBucket: "anas-83173.firebasestorage.app",
    messagingSenderId: "349760069573",
    appId: "1:349760069573:web:f874f562bf2ae115ed35ac",
    measurementId: "G-281DXN2BMG"

    // apiKey: process.env.REACT_APP_FIREBASE_apiKey,
    // authDomain: process.env.REACT_APP_FIREBASE_authDomain,
    // projectId: process.env.REACT_APP_FIREBASE_projectId,
    // storageBucket: process.env.REACT_APP_FIREBASE_storageBucket,
    // messagingSenderId: process.env.REACT_APP_FIREBASE_messagingSenderId,
    // appId: process.env.REACT_APP_FIREBASE_appId,
    // measurementId: process.env.REACT_APP_FIREBASE_measurementId


};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const fireStore = getFirestore(app)

export { analytics, auth, fireStore }