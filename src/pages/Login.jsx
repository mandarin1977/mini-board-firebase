import { useState } from 'react'
import { auth, googleProvider } from '../firebase'
import { signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password)
      } else {
        await signInWithEmailAndPassword(auth, email, password)
      }
      navigate('/board')
    } catch (err) {
      setError(err.message)
    }
  }

  const signInWithGoogle = async () => {
    setError(null)
    try {
      await signInWithPopup(auth, googleProvider)
      navigate('/board')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>로그인</h1>
        <p className="badge">이메일/비밀번호 또는 Google 로그인</p>
        <form onSubmit={onSubmit} className="row" style={{marginTop: 12}}>
          <input placeholder="이메일" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input placeholder="비밀번호" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          <div className="row">
            <button type="submit">{mode === 'signup' ? '회원가입' : '로그인'}</button>
            <button type="button" className="secondary" onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
              {mode === 'signup' ? '로그인으로' : '회원가입으로'}
            </button>
          </div>
        </form>
        <hr style={{margin:'16px 0'}}/>
        <button onClick={signInWithGoogle}>Google로 계속하기</button>
        {error && <p style={{color:'crimson'}}>{error}</p>}
      </div>
    </div>
  )
}
