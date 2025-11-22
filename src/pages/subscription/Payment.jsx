import { useLocation, useNavigate } from 'react-router-dom'
import Input from '../../components/Input'
import Button from '../../components/Button'
import { useEffect, useState } from 'react'
import { subscribePlan } from '../../services/subscriptionService'
import { useDispatch } from 'react-redux'
import { setSubscription } from '../../store/slices/subscriptionSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function Payment() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [plan, setPlan] = useState(state?.plan || null)
  const [form, setForm] = useState({ name: '', card: '', expiry: '', cvc: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => { if (!state?.plan) navigate('/plans') }, [state, navigate])

  const set = (k, v) => setForm(s => ({ ...s, [k]: v }))

  const pay = async () => {
    setLoading(true)
    try {
      const { subscription } = await subscribePlan(plan.id)
      dispatch(setSubscription(subscription))
      navigate('/payment/success', { state: { plan } })
    } catch (e) {
      const msg = e?.response?.data?.message || 'Payment failed (mock)'
      dispatch(addToast(msg, 'error'))
    } finally { setLoading(false) }
  }

  if (!plan) return null

  return (
    <div className="container-app py-10 min-h-[calc(100vh-200px)]">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold gradient-text mb-2">Complete Your Payment</h1>
          <p className="text-gray-600">Secure payment processing</p>
        </div>
        <div className="card animate-scale-in">
          <div className="card-body p-8">
            <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-primary-50 to-indigo-50 border border-primary-200/50">
              <p className="text-sm text-gray-600 mb-1">Selected Plan</p>
              <p className="text-xl font-bold text-gray-900">{plan.name}</p>
              <p className="text-lg text-primary-600 font-semibold">${plan.price}<span className="text-sm font-normal text-gray-600">/{plan.cycle}</span></p>
            </div>
            <div className="grid gap-5">
              <Input label="Name on Card" value={form.name} onChange={e => set('name', e.target.value)} />
              <Input label="Card Number" value={form.card} onChange={e => set('card', e.target.value)} placeholder="1234 5678 9012 3456" />
              <div className="grid grid-cols-2 gap-5">
                <Input label="Expiry" value={form.expiry} onChange={e => set('expiry', e.target.value)} placeholder="MM/YY" />
                <Input label="CVC" value={form.cvc} onChange={e => set('cvc', e.target.value)} placeholder="123" />
              </div>
              <div className="mt-2 p-4 rounded-xl bg-amber-50 border border-amber-200">
                <p className="text-xs text-amber-800 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  This is a demo. No real payment will be processed.
                </p>
              </div>
              <Button onClick={pay} disabled={loading} className="w-full !py-3 text-base">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : 'Complete Payment'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
