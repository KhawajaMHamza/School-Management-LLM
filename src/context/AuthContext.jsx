import React, { createContext, useContext, useEffect, useState } from 'react'
import { login as fbLogin, signup as fbSignup, logout as fbLogout, signInWithGoogle as fbGoogle, onAuthChange } from '../services/firebaseAuth'

const AuthContext = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  useEffect(()=>{
    const unsub = onAuthChange((u)=>{
      setUser(u)
      setLoading(false)
    })
    return ()=>unsub()
  },[])

  const login = async (email,password)=>{
    const res = await fbLogin(email,password)
    setUser(res.user)
    setToast({ type: 'success', message: 'Signed in' })
    return res
  }

  const signup = async (email,password)=>{
    const res = await fbSignup(email,password)
    setUser(res.user)
    setToast({ type: 'success', message: 'Account created' })
    return res
  }

  const logout = async ()=>{
    await fbLogout()
    setUser(null)
    setToast({ type: 'info', message: 'Signed out' })
  }

  const signInWithGoogle = async ()=>{
    const res = await fbGoogle()
    setUser(res.user)
    setToast({ type: 'success', message: `Signed in as ${res.user.email}` })
    return res
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, signInWithGoogle, toast, setToast }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}
