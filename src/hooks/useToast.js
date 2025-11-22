import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { addToast } from '../store/slices/uiSlice'

export default function useToast() {
  const dispatch = useDispatch()
  return useCallback((message, type = 'info') => dispatch(addToast(message, type)), [dispatch])
}

