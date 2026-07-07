import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAcYsF0FDcw1mvhqG09qil3PG7pyKJ9f9E",

  authDomain: "mundo-celular-ce201.firebaseapp.com",

  projectId: "mundo-celular-ce201",

  storageBucket: "mundo-celular-ce201.firebasestorage.app",

  messagingSenderId: "493125138456",

  appId: "1:493125138456:web:2662c7f6c842fdf4ebab6d"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);