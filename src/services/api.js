import axios from 'axios'
import mockAdapter from './mockAdapter'

// Axios instance using a custom adapter to return mock responses
const api = axios.create({
  baseURL: '/api',
  timeout: 1000,
  adapter: mockAdapter,
})

// Attach token from localStorage when present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api

