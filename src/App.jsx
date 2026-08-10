import { useState } from 'react'
import SignUp from './SignUp.jsx'
import SignIn from './SignIn.jsx'
import Success from './Success.jsx'
import { Toaster } from 'react-hot-toast'

export default function App() {
  const [screen, setScreen] = useState('signup')

  return (
    <div>
      {screen === 'signup' && <SignUp setScreen={setScreen} />}
      {screen === 'signin' && <SignIn setScreen={setScreen} />}
      {screen === 'success' && <Success setScreen={setScreen} />}
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  )
}
