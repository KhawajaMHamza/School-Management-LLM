import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const CSS = `
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-48px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(48px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes floatUp {
    0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 0.3; }
    100% { transform: translateY(-110vh) rotate(720deg); opacity: 0; }
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .l-left  { animation: slideInLeft  0.6s cubic-bezier(.22,1,.36,1) both; }
  .l-right { animation: slideInRight 0.6s cubic-bezier(.22,1,.36,1) 0.1s both; }
  .l-fade  { animation: fadeIn 0.45s ease both; }

  .l-input {
    width: 100%; padding: 11px 14px;
    border: 1.5px solid #e0e7ff; border-radius: 10px;
    font-size: 14px; color: #1e1b4b; background: #fafafe;
    outline: none; box-sizing: border-box;
    transition: border-color .2s, box-shadow .2s, background .2s;
  }
  .l-input:focus {
    border-color: #6366f1; background: #fff;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.13);
  }
  .l-btn-main {
    width: 100%; padding: 12px 0;
    background: linear-gradient(135deg,#6366f1,#8b5cf6);
    color: #fff; border: none; border-radius: 10px;
    font-size: 14px; font-weight: 600; cursor: pointer;
    box-shadow: 0 4px 14px rgba(99,102,241,0.38);
    transition: opacity .2s, transform .18s, box-shadow .2s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .l-btn-main:hover:not(:disabled) {
    opacity: .88; transform: translateY(-1px);
    box-shadow: 0 7px 22px rgba(99,102,241,0.44);
  }
  .l-btn-main:disabled { opacity: .6; cursor: not-allowed; }
  .l-btn-google {
    width: 100%; padding: 11px 0; background: #fff; color: #374151;
    border: 1.5px solid #e5e7eb; border-radius: 10px;
    font-size: 14px; font-weight: 600; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 9px;
    transition: background .2s, border-color .2s, box-shadow .18s;
  }
  .l-btn-google:hover { background: #f5f3ff; border-color: #c7d2fe; box-shadow: 0 2px 10px rgba(99,102,241,0.1); }
  .l-divider { display:flex; align-items:center; gap:12px; margin:16px 0; }
  .l-divider hr { flex:1; border:none; border-top:1px solid #e5e7eb; }
  .l-divider span { font-size:12px; color:#9ca3af; white-space:nowrap; }
  @media (max-width: 620px) {
    .l-panel-left  { display: none !important; }
    .l-panel-right { padding: 36px 24px !important; }
  }
`

const DOTS = Array.from({ length: 11 }, (_, i) => ({
  id: i, size: Math.random() * 11 + 5,
  x: Math.random() * 100, delay: Math.random() * 7,
  dur: Math.random() * 9 + 13,
  op: (Math.random() * 0.1 + 0.05).toFixed(2),
}))

function Particles() {
  return (
    <div style={{ position:'fixed', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:0 }}>
      {DOTS.map(p => (
        <div key={p.id} style={{
          position:'absolute', borderRadius:'50%',
          width:p.size, height:p.size, left:`${p.x}%`, bottom:-20,
          background:'#818cf8', opacity:p.op,
          animation:`floatUp ${p.dur}s ${p.delay}s infinite linear`,
        }} />
      ))}
    </div>
  )
}

export default function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState(null)
  const [loading, setLoading]   = useState(false)
  const navigate = useNavigate()
  const auth = useAuth()

  const submit = async (e) => {
    e.preventDefault(); setError(null); setLoading(true)
    try { await auth.login(email, password); navigate('/dashboard') }
    catch(err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleGoogle = async () => {
    setError(null); setLoading(true)
    try { await auth.signInWithGoogle(); navigate('/dashboard') }
    catch(err) { setError(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div style={{
      minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
      background:'linear-gradient(155deg,#f5f3ff 0%,#fff 55%,#eef2ff 100%)',
      padding:20, position:'relative', fontFamily:'system-ui,sans-serif',
    }}>
      <style>{CSS}</style>
      <Particles />
      <div style={{
        display:'flex', width:'100%', maxWidth:880,
        background:'#fff', borderRadius:24,
        boxShadow:'0 20px 60px rgba(99,102,241,0.11), 0 4px 18px rgba(0,0,0,0.06)',
        overflow:'hidden', position:'relative', zIndex:1, minHeight:510,
      }}>
        {/* Left panel */}
        <div className="l-left l-panel-left" style={{
          flex:'0 0 41%',
          background:'linear-gradient(148deg,#6366f1 0%,#8b5cf6 60%,#7c3aed 100%)',
          padding:'52px 38px', display:'flex', flexDirection:'column',
          alignItems:'flex-start', justifyContent:'center',
          position:'relative', overflow:'hidden',
        }}>
          <div style={{ position:'absolute', width:230, height:230, borderRadius:'50%', background:'rgba(255,255,255,0.07)', top:-70, right:-70 }} />
          <div style={{ position:'absolute', width:170, height:170, borderRadius:'50%', background:'rgba(255,255,255,0.05)', bottom:-50, left:-50 }} />
          <div style={{
            width:60, height:60, borderRadius:16,
            background:'rgba(255,255,255,0.18)',
            display:'flex', alignItems:'center', justifyContent:'center',
            marginBottom:20, boxShadow:'0 8px 24px rgba(0,0,0,0.14)',
          }}>
            <svg width="30" height="30" fill="white" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z"/>
              <path d="M3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z"/>
              <path d="M14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
            </svg>
          </div>
          <h1 style={{ color:'#fff', fontSize:24, fontWeight:800, margin:'0 0 8px' }}>SchoolOS</h1>
          <p style={{ color:'rgba(255,255,255,0.72)', fontSize:13, lineHeight:1.75, margin:'0 0 28px' }}>
            Your all-in-one school management platform. Simple, fast, and powerful.
          </p>
          {['Student Management','Fee Tracking','Exam Results','Teacher Allocation'].map((f, i) => (
            <div key={f} style={{
              display:'flex', alignItems:'center', gap:10, marginBottom:11,
              animation:`slideUp 0.5s ${0.25 + i * 0.1}s ease both`,
            }}>
              <div style={{ width:22, height:22, borderRadius:'50%', background:'rgba(255,255,255,0.22)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <svg width="11" height="11" fill="white" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
              </div>
              <span style={{ color:'rgba(255,255,255,0.88)', fontSize:13 }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Right panel */}
        <div className="l-right l-panel-right" style={{ flex:1, padding:'52px 46px', display:'flex', flexDirection:'column', justifyContent:'center' }}>
          <div style={{ marginBottom:26 }}>
            <h2 style={{ fontSize:24, fontWeight:800, color:'#1e1b4b', margin:'0 0 6px' }}>Welcome back 👋</h2>
            <p style={{ fontSize:13.5, color:'#6b7280', margin:0 }}>Sign in to continue to your dashboard</p>
          </div>
          {error && (
            <div className="l-fade" style={{ marginBottom:14, padding:'10px 14px', background:'#fef2f2', border:'1px solid #fecaca', borderRadius:10, fontSize:13, color:'#dc2626' }}>
              {error}
            </div>
          )}
          <form onSubmit={submit}>
            <div style={{ marginBottom:14 }}>
              <label style={{ display:'block', fontSize:13, fontWeight:600, color:'#374151', marginBottom:6 }}>Email address</label>
              <input required type="email" className="l-input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div style={{ marginBottom:6 }}>
              <label style={{ display:'block', fontSize:13, fontWeight:600, color:'#374151', marginBottom:6 }}>Password</label>
              <input required type="password" className="l-input" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <div style={{ textAlign:'right', marginBottom:18 }}>
              <a href="#" style={{ fontSize:12.5, color:'#6366f1', textDecoration:'none', fontWeight:500 }}>Forgot password?</a>
            </div>
            <button type="submit" disabled={loading} className="l-btn-main">
              {loading
                ? <><svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" style={{ animation:'spin 0.9s linear infinite' }}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>Signing in...</>
                : 'Sign In'
              }
            </button>
          </form>
          <div className="l-divider"><hr /><span>or continue with</span><hr /></div>
          <button type="button" onClick={handleGoogle} className="l-btn-google">
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.14 0 5.95 1.08 8.17 2.84l6.1-6.1C34.46 3.19 29.5 1 24 1 14.82 1 7.07 6.48 3.64 14.21l7.1 5.52C12.5 13.59 17.8 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.52 24.5c0-1.64-.15-3.22-.42-4.74H24v8.98h12.67c-.55 2.93-2.2 5.42-4.67 7.09l7.18 5.58C43.44 37.36 46.52 31.38 46.52 24.5z"/>
              <path fill="#FBBC05" d="M10.74 28.27A14.56 14.56 0 019.5 24c0-1.49.26-2.93.72-4.27l-7.1-5.52A23.93 23.93 0 001 24c0 3.86.92 7.5 2.55 10.72l7.19-6.45z"/>
              <path fill="#34A853" d="M24 47c5.47 0 10.06-1.81 13.41-4.9l-7.18-5.58c-1.87 1.25-4.26 2-6.23 2-6.2 0-11.5-4.09-13.26-9.73l-7.19 6.45C7.07 41.52 14.82 47 24 47z"/>
            </svg>
            Sign in with Google
          </button>
          <p style={{ textAlign:'center', marginTop:20, fontSize:13, color:'#6b7280' }}>
            Don't have an account?{' '}
            <Link to="/signup" style={{ color:'#6366f1', fontWeight:600, textDecoration:'none' }}>Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  )
}