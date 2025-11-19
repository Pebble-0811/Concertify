import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDaI2pdv5ZPFHxb1VRYyTDk1030WKR3qL8",
  authDomain: "concertify-9771d.firebaseapp.com",
  projectId: "concertify-9771d",
  storageBucket: "concertify-9771d.appspot.com",
  messagingSenderId: "890338639518",
  appId: "1:890338639518:web:5f23e67445fab09cc58f",
  measurementId: "G-74AZ4E5HE8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
