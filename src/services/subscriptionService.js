import api from './api'

export const getPlans = async () => {
  const { data } = await api.get('/subscription/plans')
  return data
}

export const subscribePlan = async (planId) => {
  const { data } = await api.post('/subscription/subscribe', { planId })
  return data
}

export const getSubscriptionStatus = async () => {
  const { data } = await api.get('/subscription/status')
  return data
}

