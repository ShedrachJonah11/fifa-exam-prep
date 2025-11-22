import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { removeToast } from '../store/slices/uiSlice'

export default function Toast() {
  const toasts = useSelector(s => s.ui.toasts)
  const dispatch = useDispatch()

  useEffect(() => {
    const timers = toasts.map(t => setTimeout(() => dispatch(removeToast(t.id)), 3500))
    return () => timers.forEach(clearTimeout)
  }, [toasts, dispatch])

  return (
    <div className="fixed z-[60] bottom-6 right-6 flex flex-col gap-3">
      {toasts.map(t => (
        <div key={t.id} className={`px-4 py-3 rounded-md shadow bg-white border ${
          t.type === 'success' ? 'border-green-200' : t.type === 'error' ? 'border-red-200' : 'border-gray-200'
        }`}>
          <p className="text-sm">{t.message}</p>
        </div>
      ))}
    </div>
  )
}

