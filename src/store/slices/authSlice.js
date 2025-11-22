import { createSlice } from '@reduxjs/toolkit'

const savedUser = localStorage.getItem('auth_user')
const savedToken = localStorage.getItem('auth_token')

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: savedToken || null,
  status: 'idle',
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, { payload }) => {
      state.user = payload.user
      state.token = payload.token
      localStorage.setItem('auth_user', JSON.stringify(payload.user))
      localStorage.setItem('auth_token', payload.token)
    },
    updateUser: (state, { payload }) => {
      state.user = { ...state.user, ...payload }
      localStorage.setItem('auth_user', JSON.stringify(state.user))
    },
    logout: (state) => {
      state.user = null
      state.token = null
      localStorage.removeItem('auth_user')
      localStorage.removeItem('auth_token')
    }
  }
})

export const { setCredentials, updateUser, logout } = authSlice.actions
export default authSlice.reducer

