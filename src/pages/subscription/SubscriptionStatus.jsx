import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getPlans, getSubscriptionStatus } from '../../services/subscriptionService'
import Button from '../../components/Button'
import { Link, useNavigate } from 'react-router-dom'
import { setSubscription } from '../../store/slices/subscriptionSlice'

export default function SubscriptionStatus() {
  const subscription = useSelector(s => s.subscription)
  const [plans, setPlans] = useState([])
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => { (async () => { const { subscription } = await getSubscriptionStatus(); dispatch(setSubscription(subscription)) })() }, [dispatch])
  useEffect(() => { (async () => { const { plans } = await getPlans(); setPlans(plans) })() }, [])

  const activePlan = plans.find(p => p.id === subscription.plan)

  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-semibold">Subscription Status</h1>
      <div className="card">
        <div className="card-body">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Status: {subscription.status}</div>
              <div className="text-sm text-gray-600">{activePlan ? `Plan: ${activePlan.name}` : 'No active plan'}</div>
              {subscription.expiresAt && <div className="text-sm text-gray-600">Valid until: {new Date(subscription.expiresAt).toLocaleDateString()}</div>}
            </div>
            <div>
              {subscription.status !== 'active' ? (
                <Link to="/plans" className="btn btn-primary">Choose Plan</Link>
              ) : (
                <Button variant="outline" onClick={() => navigate('/plans')}>Change Plan</Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

