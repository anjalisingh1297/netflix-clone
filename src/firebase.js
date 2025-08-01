// import { initializeApp } from "firebase/app";
// import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut    } from 'firebase/auth';
// import { addDoc, collection, getFirestore } from "firebase/firestore";
// import { toast } from "react-toastify";


// const firebaseConfig = {
//   apiKey: "AIzaSyAsF_BBRXldljOyVcUACKyj67dC4yiClek",
//   authDomain: "netflix-clone-7ce08.firebaseapp.com",
//   projectId: "netflix-clone-7ce08",
//   storageBucket: "netflix-clone-7ce08.firebasestorage.app",
//   messagingSenderId: "645073938798",
//   appId: "1:645073938798:web:43624d220f03a40c13797f",
//   measurementId: "G-1XVHL9H8YC"
// };


// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getFirestore(app);

// const signup = async (name, email, password)=>{
//     try{
//         const res = await createUserWithEmailAndPassword(auth, email, password);
//         const user = res.user;
//         await addDoc(collection(db, "user"), {
//             uid: user.uid,
//             name, 
//             authProvider: "local",
//             email,
//         });
//     }catch (error) {
// console.log(error);
// toast.error(error.code);
//     }
// }

// const login = async (email, password)=>{
//     try{
//         signInWithEmailAndPassword(auth, email, password);
//     }catch (error) {
// console.log(error);
// toast.error(error.code);
//     }
// }

// const logout = ()=>{
//     signOut(auth);
// }

// export {auth, db, login, signup, logout};

import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  addDoc,
  collection,
  getFirestore,
} from "firebase/firestore";
import { toast } from "react-toastify";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAsF_BBRXldljOyVcUACKyj67dC4yiClek",
  authDomain: "netflix-clone-7ce08.firebaseapp.com",
  projectId: "netflix-clone-7ce08",
  storageBucket: "netflix-clone-7ce08.appspot.com", // fixed typo here: should be `.appspot.com`
  messagingSenderId: "645073938798",
  appId: "1:645073938798:web:43624d220f03a40c13797f",
  measurementId: "G-1XVHL9H8YC",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Signup function
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    // Add user to Firestore
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });

    toast.success("Signup successful!");
  } catch (error) {
    console.error(error);
    toast.error(`Signup failed: ${error.message}`);
  }
};

// Login function
const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    toast.success("Login successful!");
  } catch (error) {
    console.error(error);
    toast.error(`Login failed: ${error.message}`);
  }
};

// Logout function
const logout = async () => {
  try {
    await signOut(auth);
    toast.success("Logged out successfully!");
  } catch (error) {
    console.error(error);
    toast.error(`Logout failed: ${error.message}`);
  }
};

export { auth, db, login, signup, logout };
