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

  .s-left  { animation: slideInLeft  0.6s cubic-bezier(.22,1,.36,1) both; }
  .s-right { animation: slideInRight 0.6s cubic-bezier(.22,1,.36,1) 0.1s both; }
  .s-fade  { animation: fadeIn 0.45s ease both; }

  .s-input {
    width: 100%; padding: 11px 14px;
    border: 1.5px solid #d1fae5; border-radius: 10px;
    font-size: 14px; color: #1e1b4b; background: #f9fffe;
    outline: none; box-sizing: border-box;
    transition: border-color .2s, box-shadow .2s, background .2s;
  }
  .s-input:focus {
    border-color: #059669; background: #fff;
    box-shadow: 0 0 0 3px rgba(5,150,105,0.12);
  }
  .s-btn-main {
    width: 100%; padding: 12px 0;
    background: linear-gradient(135deg,#059669,#10b981);
    color: #fff; border: none; border-radius: 10px;
    font-size: 14px; font-weight: 600; cursor: pointer;
    box-shadow: 0 4px 14px rgba(5,150,105,0.35);
    transition: opacity .2s, transform .18s, box-shadow .2s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .s-btn-main:hover:not(:disabled) {
    opacity: .88; transform: translateY(-1px);
    box-shadow: 0 7px 22px rgba(5,150,105,0.4);
  }
  .s-btn-main:disabled { opacity: .6; cursor: not-allowed; }
  @media (max-width: 620px) {
    .s-panel-left  { display: none !important; }
    .s-panel-right { padding: 36px 24px !important; }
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
          background:'#6ee7b7', opacity:p.op,
          animation:`floatUp ${p.dur}s ${p.delay}s infinite linear`,
        }} />
      ))}
    </div>
  )
}

export default function Signup() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState(null)
  const [loading, setLoading]   = useState(false)
  const navigate = useNavigate()
  const auth = useAuth()

  const submit = async (e) => {
    e.preventDefault(); setError(null); setLoading(true)
    try { await auth.signup(email, password); navigate('/dashboard') }
    catch(err) { setError(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div style={{
      minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center',
      background:'linear-gradient(155deg,#f0fdf4 0%,#fff 55%,#ecfdf5 100%)',
      padding:20, position:'relative', fontFamily:'system-ui,sans-serif',
    }}>
      <style>{CSS}</style>
      <Particles />
      <div style={{
        display:'flex', width:'100%', maxWidth:880,
        background:'#fff', borderRadius:24,
        boxShadow:'0 20px 60px rgba(5,150,105,0.09), 0 4px 18px rgba(0,0,0,0.06)',
        overflow:'hidden', position:'relative', zIndex:1, minHeight:480,
      }}>
        {/* Left panel */}
        <div className="s-left s-panel-left" style={{
          flex:'0 0 41%',
          background:'linear-gradient(148deg,#059669 0%,#10b981 60%,#047857 100%)',
          padding:'52px 38px', display:'flex', flexDirection:'column',
          alignItems:'flex-start', justifyContent:'center',
          position:'relative', overflow:'hidden',
        }}>
          <div style={{ position:'absolute', width:230, height:230, borderRadius:'50%', background:'rgba(255,255,255,0.07)', top:-70, right:-70 }} />
          <div style={{ position:'absolute', width:170, height:170, borderRadius:'50%', background:'rgba(255,255,255,0.05)', bottom:-50, left:-50 }} />
          <div style={{
            width:60, height:60, borderRadius:16,
            background:'rgba(255,255,255,0.2)',
            display:'flex', alignItems:'center', justifyContent:'center',
            marginBottom:20, boxShadow:'0 8px 24px rgba(0,0,0,0.14)',
          }}>
            <svg width="30" height="30" fill="white" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z"/>
              <path d="M3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z"/>
              <path d="M14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
            </svg>
          </div>
          <h1 style={{ color:'#fff', fontSize:24, fontWeight:800, margin:'0 0 8px' }}>Join SchoolOS</h1>
          <p style={{ color:'rgba(255,255,255,0.75)', fontSize:13, lineHeight:1.75, margin:'0 0 28px' }}>
            Get started in minutes. Manage your entire school from one dashboard.
          </p>
          {['Free to get started','Secure & reliable','Real-time updates','Cloud-based access'].map((f, i) => (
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
        <div className="s-right s-panel-right" style={{ flex:1, padding:'52px 46px', display:'flex', flexDirection:'column', justifyContent:'center' }}>
          <div style={{ marginBottom:26 }}>
            <h2 style={{ fontSize:24, fontWeight:800, color:'#1e1b4b', margin:'0 0 6px' }}>Create your account ✨</h2>
            <p style={{ fontSize:13.5, color:'#6b7280', margin:0 }}>Start managing your school today — it's free</p>
          </div>
          {error && (
            <div className="s-fade" style={{ marginBottom:14, padding:'10px 14px', background:'#fef2f2', border:'1px solid #fecaca', borderRadius:10, fontSize:13, color:'#dc2626' }}>
              {error}
            </div>
          )}
          <form onSubmit={submit}>
            <div style={{ marginBottom:14 }}>
              <label style={{ display:'block', fontSize:13, fontWeight:600, color:'#374151', marginBottom:6 }}>Email address</label>
              <input required type="email" className="s-input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div style={{ marginBottom:22 }}>
              <label style={{ display:'block', fontSize:13, fontWeight:600, color:'#374151', marginBottom:6 }}>Password</label>
              <input required type="password" className="s-input" placeholder="Min. 6 characters" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <button type="submit" disabled={loading} className="s-btn-main">
              {loading
                ? <><svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" style={{ animation:'spin 0.9s linear infinite' }}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>Creating account...</>
                : 'Create Account'
              }
            </button>
          </form>
          <p style={{ textAlign:'center', marginTop:22, fontSize:13, color:'#6b7280' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color:'#059669', fontWeight:600, textDecoration:'none' }}>Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  )
}