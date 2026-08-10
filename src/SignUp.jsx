import { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile, sendEmailVerification, signOut } from 'firebase/auth'
import { auth } from './firebase.jsx'
import { toast } from 'react-hot-toast'

export default function SignUp({ setScreen }) {
  const [name, setName] = useState('')
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')

  const signup = async (e) => {
    e.preventDefault()
    try {
      const res = await createUserWithEmailAndPassword(auth, user, pass)
      await updateProfile(res.user, { displayName: name })
      await sendEmailVerification(res.user)
      await signOut(auth)
      toast.success('Verification email sent! Check your inbox.')
      setScreen('signin')
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="p-10 rounded-2xl shadow-xl w-full max-w-md border transition-all" style={{ backgroundColor: '#FFFFFF', borderColor: '#F1F5F9' }}>
        <div className="flex flex-col items-center mb-8">
          
          <h2 className="text-3xl font-extrabold tracking-tight" style={{ color: '#1E293B' }}>Create Account</h2>
          
        </div>

        <form onSubmit={signup} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#475569' }}>FUll Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="w-full border p-3 rounded-xl outline-none transition-all text-sm"
              style={{ borderColor: '#E2E8F0', backgroundColor: '#F8FAFC', color: '#1E293B' }}
              required 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#475569' }}>email address</label>
            <input 
              type="email" 
              value={user} 
              onChange={(e) => setUser(e.target.value)} 
              className="w-full border p-3 rounded-xl outline-none transition-all text-sm"
              style={{ borderColor: '#E2E8F0', backgroundColor: '#F8FAFC', color: '#1E293B' }}
              required 
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#475569' }}>Password</label>
            <input 
              type="password" 
              value={pass} 
              onChange={(e) => setPass(e.target.value)} 
              className="w-full border p-3 rounded-xl outline-none transition-all text-sm"
              style={{ borderColor: '#E2E8F0', backgroundColor: '#F8FAFC', color: '#1E293B' }}
              required 
            />
          </div>

          <button type="submit" className="w-full active:scale-98 text-white p-3.5 rounded-xl font-bold text-sm tracking-wide shadow-lg cursor-pointer transition-all mt-2" style={{ backgroundColor: '#2563EB' }}>
            Create Account
          </button>
          
          <p className="text-sm text-center mt-2" style={{ color: '#64748B' }}>
            Already have an account?{' '}
            <button type="button" onClick={() => setScreen('signin')} className="underline font-semibold cursor-pointer outline-none transition-all" style={{ color: '#2563EB' }}>Sign In</button>
          </p>
        </form>
      </div>
    </div>
  )
}
