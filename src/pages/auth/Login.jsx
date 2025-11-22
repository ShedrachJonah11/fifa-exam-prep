import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Input from '../../components/Input'
import Button from '../../components/Button'
import { login as loginApi } from '../../services/authService'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../../store/slices/authSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function Login() {
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('password123')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/app'

  const validate = () => {
    const e = {}
    if (!email) e.email = 'Email is required'
    if (!password) e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (evt) => {
    evt.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const { token, user } = await loginApi(email, password)
      dispatch(setCredentials({ token, user }))
      dispatch(addToast('Welcome back!', 'success'))
      navigate(from, { replace: true })
    } catch (e) {
      const msg = e?.response?.data?.message || e?.data?.message || 'Login failed'
      dispatch(addToast(msg, 'error'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="card w-full max-w-md relative z-10 animate-scale-in">
        <div className="card-body p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-indigo-600 text-white text-2xl font-bold mb-4 shadow-lg">
              F
            </div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Welcome back</h1>
            <p className="text-gray-600 mb-4">Sign in to access your FIFA Exam Prep dashboard</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-50 border border-primary-200 text-sm text-primary-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Demo: test@example.com / password123</span>
            </div>
          </div>
          <form onSubmit={onSubmit} className="grid gap-5">
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} error={errors.email} />
            <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} error={errors.password} />
            <Button type="submit" className="w-full !py-3 text-base" disabled={loading}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </span>
              ) : 'Sign in'}
            </Button>
          </form>
          <div className="mt-6 flex items-center justify-between text-sm">
            <Link to="/reset" className="link text-sm">Forgot password?</Link>
            <Link to="/register" className="link text-sm">Create account</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
