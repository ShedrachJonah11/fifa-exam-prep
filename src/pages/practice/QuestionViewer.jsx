import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getQuestions } from '../../services/questionsService'
import QuestionCard from '../../components/QuestionCard'
import Button from '../../components/Button'
import Timer from '../../components/Timer'
import { markForReview, setExamMode, setList, unmarkForReview } from '../../store/slices/questionsSlice'

export default function QuestionViewer() {
  const dispatch = useDispatch()
  const { currentSubject, items, pageSize, examMode, marked } = useSelector(s => s.questions)
  const subscription = useSelector(s => s.subscription)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!items.length && currentSubject) {
      ;(async () => {
        setLoading(true)
        const data = await getQuestions({ subject: currentSubject, page: 1, pageSize })
        dispatch(setList(data))
        setLoading(false)
      })()
    }
  }, [items.length, currentSubject, dispatch, pageSize])

  const q = items[index]
  const isLocked = subscription.status !== 'active'
  const showExplanation = !examMode && !isLocked

  const answeredCount = useMemo(() => Object.keys(selected).length, [selected])

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold">Question Viewer</h1>
          <span className="text-xs px-2 py-1 rounded bg-gray-100">{currentSubject || 'Subject'}</span>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={examMode} onChange={e => dispatch(setExamMode(e.target.checked))} /> Exam Mode
          </label>
          <Timer seconds={60 * 5} className="hidden sm:flex" />
        </div>
      </div>

      <div className="relative">
        {isLocked && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-white/70 backdrop-blur">
            <div className="text-center">
              <div className="font-semibold">Viewer locked</div>
              <p className="text-sm text-gray-600">Subscribe to practice with the viewer.</p>
            </div>
          </div>
        )}
        <div className={`grid gap-4 ${isLocked ? 'pointer-events-none opacity-60' : ''}`}>
          {loading && <div>Loading...</div>}
          {q && (
            <QuestionCard
              q={q}
              selected={selected[q.id]}
              onSelect={(c) => setSelected(s => ({ ...s, [q.id]: c }))}
              showExplanation={showExplanation}
              marked={!!marked[q.id]}
              onMark={() => marked[q.id] ? dispatch(unmarkForReview(q.id)) : dispatch(markForReview(q.id))}
            />
          )}

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Answered: {answeredCount} / {items.length}</div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0}>Prev</Button>
              <Button variant="outline" onClick={() => setIndex(i => Math.min(items.length - 1, i + 1))} disabled={index >= items.length - 1}>Next</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

