// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import firebase from "firebase/app"
import 'firebase/auth'
import {createUserWithEmailAndPassword, 
        getAuth, 
        signInWithEmailAndPassword, 
        signOut } from "firebase/auth";
import {addDoc, 
        collection, 
        getFirestore} from 'firebase/firestore'
import { toast } from "react-toastify";



const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId:import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
})

const db = getFirestore(app)
const auth = getAuth(app)
const signup = async (name,email,password)=>{
    try{
      const res = await createUserWithEmailAndPassword(auth,email,password)
      const user = res.user
      await addDoc(collection(db,'user'),{
        uid:user.uid,
        name,
        authProvider:'local',
        email
    })
    }
    catch(e){
      alert(e)
    }
}

const signin = async (email,password)=>{
  try{
    await signInWithEmailAndPassword(auth,email,password)
  }
  catch(e){
    toast.error(`${e}`)
  }
}
const logout=()=>{
  signOut(auth)
}
export {auth, db, signup, signin, logout}
