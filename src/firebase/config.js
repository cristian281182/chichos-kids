
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Configuración del proyecto Chicho's Kids
const firebaseConfig = {
  apiKey: "AIzaSyCUdmkBBldCe_yjTHCLFTr011aS53T0Kdw",
  authDomain: "chichos-kids.firebaseapp.com",
  projectId: "chichos-kids",
  storageBucket: "chichos-kids.firebasestorage.app",
  messagingSenderId: "487260828275",
  appId: "1:487260828275:web:da9820e01d32da5f1bb006"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Servicios que utilizaremos
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
