import { createSlice } from '@reduxjs/toolkit'

const saved = localStorage.getItem('subscription')

const initialState = saved ? JSON.parse(saved) : {
  status: 'inactive', // 'active'
  plan: null,
  expiresAt: null,
}

const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setSubscription: (state, { payload }) => {
      const next = { ...state, ...payload }
      localStorage.setItem('subscription', JSON.stringify(next))
      return next
    },
    clearSubscription: () => {
      localStorage.removeItem('subscription')
      return { status: 'inactive', plan: null, expiresAt: null }
    }
  }
})

export const { setSubscription, clearSubscription } = subscriptionSlice.actions
export default subscriptionSlice.reducer

