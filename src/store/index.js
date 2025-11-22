import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import subscriptionReducer from './slices/subscriptionSlice'
import questionsReducer from './slices/questionsSlice'
import uiReducer from './slices/uiSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    subscription: subscriptionReducer,
    questions: questionsReducer,
    ui: uiReducer,
  }
})

export default store

