import api from './api'

export const login = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password })
  return data
}

export const register = async (payload) => {
  const { data } = await api.post('/auth/register', payload)
  return data
}

export const requestPasswordReset = async (email) => {
  const { data } = await api.post('/auth/reset', { email })
  return data
}

export const getMe = async () => {
  const { data } = await api.get('/user/me')
  return data
}

export const updateProfile = async (updates) => {
  const { data } = await api.post('/user/update', updates)
  return data
}

export const changePassword = async (currentPassword, newPassword) => {
  const { data } = await api.post('/user/change-password', { currentPassword, newPassword })
  return data
}

