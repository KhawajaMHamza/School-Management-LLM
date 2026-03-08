import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAOmHEUHlzXpWkfy13dAuI5Nq-Uu6fZ1Qw",
  authDomain: "llmm-d04fc.firebaseapp.com",
  projectId: "llmm-d04fc",
  storageBucket: "llmm-d04fc.firebasestorage.app",
  messagingSenderId: "202752410487",
  appId: "1:202752410487:web:51245ac9d3b392a0851772",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export { firebaseConfig }

// Note: for a production app, consider moving these values to environment
// variables (e.g. using `.env` and `import.meta.env.VITE_...`) and not
// committing them to source control.
