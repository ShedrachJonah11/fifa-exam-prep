import { useEffect, useMemo, useRef, useState } from 'react'

export default function Timer({ seconds, onExpire, className = '' }) {
  const [left, setLeft] = useState(seconds)
  const ref = useRef()

  useEffect(() => {
    setLeft(seconds)
  }, [seconds])

  useEffect(() => {
    ref.current = setInterval(() => setLeft(l => l - 1), 1000)
    return () => clearInterval(ref.current)
  }, [])

  useEffect(() => {
    if (left <= 0) {
      clearInterval(ref.current)
      onExpire?.()
    }
  }, [left, onExpire])

  const mmss = useMemo(() => {
    const m = Math.max(0, Math.floor(left / 60))
    const s = Math.max(0, left % 60)
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }, [left])

  const isLow = left <= 60
  const isCritical = left <= 30

  return (
    <div className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-xl font-mono font-bold text-lg ${
      isCritical 
        ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg animate-pulse' 
        : isLow 
        ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md' 
        : 'bg-gradient-to-r from-primary-600 to-indigo-600 text-white shadow-md'
    } ${className}`}>
      <span className={`inline-block w-3 h-3 rounded-full ${
        isCritical ? 'bg-white' : isLow ? 'bg-white' : 'bg-white/80'
      } ${isCritical ? 'animate-pulse' : ''}`}/>
      <span>{mmss}</span>
      {isCritical && (
        <span className="text-xs font-normal ml-1">Time's running out!</span>
      )}
    </div>
  )
}

