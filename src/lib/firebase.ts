import { initializeApp } from "firebase/app";
import { GoogleAuthProvider, getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBZvTImz5xJ1Shp2kR3mF-enHZIt_GSff4",
  authDomain: "myelect-io.firebaseapp.com",
  projectId: "myelect-io",
  storageBucket: "myelect-io.firebasestorage.app",
  messagingSenderId: "666261504510",
  appId: "1:666261504510:web:882d22eed3d7d9a00980af"
};

const app = initializeApp(firebaseConfig);

export const provider = new GoogleAuthProvider();

export const auth = getAuth();
