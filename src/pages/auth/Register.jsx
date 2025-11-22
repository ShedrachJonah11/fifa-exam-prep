import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../../components/Input'
import Button from '../../components/Button'
import { register as registerApi } from '../../services/authService'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../../store/slices/authSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', country: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const set = (k, v) => setForm(s => ({ ...s, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.name) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    if (!form.password) e.password = 'Password is required'
    if (form.password && form.password.length < 6) e.password = 'Password must be at least 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (evt) => {
    evt.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const { token, user } = await registerApi(form)
      dispatch(setCredentials({ token, user }))
      dispatch(addToast('Account created!', 'success'))
      navigate('/app')
    } catch (e) {
      const msg = e?.response?.data?.message || e?.data?.message || 'Registration failed'
      dispatch(addToast(msg, 'error'))
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="card w-full max-w-lg relative z-10 animate-scale-in">
        <div className="card-body p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-indigo-600 text-white text-2xl font-bold mb-4 shadow-lg">
              F
            </div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Create your account</h1>
            <p className="text-gray-600">Join FIFA Exam Prep and start your journey</p>
          </div>
          <form onSubmit={onSubmit} className="grid gap-5">
            <Input label="Full Name" value={form.name} onChange={e => set('name', e.target.value)} error={errors.name} />
            <Input label="Email" type="email" value={form.email} onChange={e => set('email', e.target.value)} error={errors.email} />
            <Input label="Password" type="password" value={form.password} onChange={e => set('password', e.target.value)} error={errors.password} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Country" value={form.country} onChange={e => set('country', e.target.value)} />
              <Input label="Phone Number" value={form.phone} onChange={e => set('phone', e.target.value)} />
            </div>
            <Button type="submit" className="w-full !py-3 text-base" disabled={loading}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating account...
                </span>
              ) : 'Create account'}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="link">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
