import { initializeApp } from 'firebase/app'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { firebaseConfig } from '../firebaseConfig'

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

export function signup(email, password) {
  return createUserWithEmailAndPassword(auth, email, password)
}

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function logout() {
  return signOut(auth)
}

export function onAuthChange(cb){
  return onAuthStateChanged(auth, cb)
}

// Google sign-in
const googleProvider = new GoogleAuthProvider()
export function signInWithGoogle(){
  return signInWithPopup(auth, googleProvider)
}

// Initialize listener that keeps localStorage in sync with Firebase auth
export function initAuthListener(){
  return onAuthStateChanged(auth, (user) => {
    if (user) {
      localStorage.setItem('llm_user', JSON.stringify({ uid: user.uid, email: user.email }))
    } else {
      localStorage.removeItem('llm_user')
    }
  })
}

export default auth
