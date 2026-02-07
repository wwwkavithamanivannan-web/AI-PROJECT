// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: "ai-course-generator-2f76f.firebaseapp.com",
    projectId: "ai-course-generator-2f76f",
    storageBucket: "ai-course-generator-2f76f.firebasestorage.app",
    messagingSenderId: "858401438603",
    appId: "1:858401438603:web:b416ff88af3f25e5ee0d8e",
    measurementId: "G-E2DGRGGLF9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
// const analytics = getAnalytics(app);