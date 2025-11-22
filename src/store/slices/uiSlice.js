import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  loading: false,
  toasts: [], // { id, type, message }
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading: (state, { payload }) => { state.loading = payload },
    addToast: {
      reducer: (state, { payload }) => { state.toasts.push(payload) },
      prepare: (message, type = 'info') => ({ payload: { id: nanoid(), message, type } })
    },
    removeToast: (state, { payload }) => { state.toasts = state.toasts.filter(t => t.id !== payload) }
  }
})

export const { setLoading, addToast, removeToast } = uiSlice.actions
export default uiSlice.reducer

