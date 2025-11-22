import { Link, useLocation } from 'react-router-dom'

export default function PaymentSuccess() {
  const { state } = useLocation()
  const plan = state?.plan
  return (
    <div className="container-app py-20 min-h-[calc(100vh-200px)] flex items-center justify-center">
      <div className="max-w-md w-full card animate-scale-in">
        <div className="card-body p-12 text-center">
          <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 text-white grid place-items-center shadow-lg">
            <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-3">Payment Successful!</h1>
          {plan && (
            <p className="text-lg text-gray-700 mb-6">
              You are now subscribed to the <span className="font-bold text-primary-600">{plan.name}</span> plan.
            </p>
          )}
          <p className="text-sm text-gray-600 mb-8">Thank you for your subscription. You now have full access to all features.</p>
          <Link to="/app" className="btn btn-primary !px-8 !py-3 text-base inline-flex items-center gap-2">
            Go to Dashboard
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}

