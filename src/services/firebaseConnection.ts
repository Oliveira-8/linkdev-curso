import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAGAudsBEgW8CAJ_CeGehyvWkmucTwLTf4",
  authDomain: "reactlinks-cfaa7.firebaseapp.com",
  projectId: "reactlinks-cfaa7",
  storageBucket: "reactlinks-cfaa7.firebasestorage.app",
  messagingSenderId: "595884308467",
  appId: "1:595884308467:web:f06d13c10733942d790486"
};

const app = initializeApp(firebaseConfig)
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };