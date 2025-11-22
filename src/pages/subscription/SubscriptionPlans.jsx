import { useEffect, useState } from 'react'
import { getPlans } from '../../services/subscriptionService'
import Button from '../../components/Button'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function SubscriptionPlans() {
  const [plans, setPlans] = useState([])
  const navigate = useNavigate()
  const { token } = useSelector(s => s.auth)
  
  useEffect(() => { (async () => { const { plans } = await getPlans(); setPlans(plans) })() }, [])
  
  const handleSelectPlan = (plan) => {
    if (!token) {
      navigate('/login', { state: { from: { pathname: '/plans' } } })
    } else {
      navigate('/payment', { state: { plan } })
    }
  }

  return (
    <div className="container-app py-12 min-h-screen">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl font-bold gradient-text mb-3">Choose your plan</h1>
        <p className="text-lg text-gray-600">Upgrade to unlock the full question bank and simulator</p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((p, idx) => (
          <div 
            key={p.id} 
            className={`card relative overflow-hidden transition-all duration-300 hover:shadow-large hover:-translate-y-2 animate-slide-up ${
              idx === 1 ? 'ring-2 ring-primary-500 scale-105' : ''
            }`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            {idx === 1 && (
              <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-600 to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl">
                POPULAR
              </div>
            )}
            <div className="card-body text-center p-8">
              <div className="text-2xl font-bold text-gray-900 mb-2">{p.name}</div>
              <div className="my-6">
                <span className="text-5xl font-bold gradient-text">${p.price}</span>
                <span className="text-lg font-medium text-gray-600">/{p.cycle}</span>
              </div>
              <p className="text-sm text-gray-600 min-h-[3rem] mb-6 leading-relaxed">{p.description}</p>
              <Button 
                className={`w-full !py-3 ${idx === 1 ? '' : 'btn-outline'}`} 
                onClick={() => handleSelectPlan(p)}
              >
                {token ? 'Select Plan' : 'Sign in to Subscribe'}
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link to="/login" className="link text-base">← Back to login</Link>
      </div>
    </div>
  )
}

