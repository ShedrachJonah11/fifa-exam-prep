import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

export default function ProtectedRoute({ requireSubscription = false }) {
  const { token } = useSelector(s => s.auth)
  const subscription = useSelector(s => s.subscription)
  const location = useLocation()

  if (!token) return <Navigate to="/login" replace state={{ from: location }} />

  if (requireSubscription) {
    const active = subscription?.status === 'active'
    if (!active) return <Navigate to="/app/subscription" replace />
  }

  return <Outlet />
}

