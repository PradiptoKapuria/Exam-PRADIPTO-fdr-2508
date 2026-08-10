import { signOut } from 'firebase/auth'
import { auth } from './firebase.jsx'
import { toast } from 'react-hot-toast'

export default function Success({ setScreen }) {
  const logout = async () => {
    try {
      await signOut(auth)
      toast.success('Logged out successfully!')
      setScreen('signin')
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="p-10 rounded-2xl shadow-xl w-full max-w-md border text-center transition-all" style={{ backgroundColor: '#FFFFFF', borderColor: '#F1F5F9' }}>
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 shadow-inner" style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
            ✓
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight" style={{ color: '#1E293B' }}>Authorized!</h2>
          <p className="text-sm mt-1" style={{ color: '#94A3B8' }}></p>
        </div>

        <div className="border p-4 rounded-xl mb-6 flex flex-col gap-1" style={{ backgroundColor: '#F8FAFC', borderColor: '#E2E8F0' }}>
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#94A3B8' }}></span>
          <p className="text-lg font-bold truncate" style={{ color: '#334155' }}>{auth.currentUser?.displayName || 'User profile'}</p>
          <p className="text-xs truncate" style={{ color: '#94A3B8' }}>{auth.currentUser?.email}</p>
        </div>

      
      </div>
    </div>
  )
}
