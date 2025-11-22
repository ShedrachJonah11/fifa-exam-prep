import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSubjects, getQuestions } from '../../services/questionsService'
import { setList, setSubjects } from '../../store/slices/questionsSlice'
import Button from '../../components/Button'
import { Link } from 'react-router-dom'

export default function Practice() {
  const dispatch = useDispatch()
  const { subjects, items, page, pageSize, total, currentSubject } = useSelector(s => s.questions)
  const subscription = useSelector(s => s.subscription)
  const [loading, setLoading] = useState(false)
  const [subject, setSubject] = useState(currentSubject || '')

  useEffect(() => {
    ;(async () => {
      const { subjects } = await getSubjects()
      dispatch(setSubjects(subjects))
      if (!subject && subjects[0]) setSubject(subjects[0])
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!subject) return
    ;(async () => {
      setLoading(true)
      const data = await getQuestions({ subject, page: 1, pageSize })
      dispatch(setList(data))
      setLoading(false)
    })()
  }, [subject, dispatch, pageSize])

  const changePage = async (p) => {
    setLoading(true)
    const data = await getQuestions({ subject, page: p, pageSize })
    dispatch(setList(data))
    setLoading(false)
  }

  const locked = subscription.status !== 'active'

  return (
    <div className="grid gap-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-1">Practice Questions</h1>
          <p className="text-gray-600">Select a subject to start practicing</p>
        </div>
        <div className="w-full sm:w-auto">
          <select 
            className="input !w-full sm:!w-64 font-medium" 
            value={subject} 
            onChange={e => setSubject(e.target.value)}
          >
            <option value="" disabled>Select subject</option>
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="relative">
        {locked && (
          <div className="absolute inset-0 z-10 grid place-items-center glass rounded-xl backdrop-blur-md">
            <div className="text-center p-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center mb-4 mx-auto shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div className="font-bold text-xl text-gray-900 mb-2">Content locked</div>
              <p className="text-gray-600 mb-6">Subscribe to unlock all practice questions and exam simulations.</p>
              <Link to="/plans" className="btn btn-primary inline-flex items-center gap-2">
                View Plans
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        )}
        <div className={`card ${locked ? 'pointer-events-none opacity-60' : ''}`}>
          <div className="card-body">
            {loading && (
              <div className="flex items-center justify-center py-12">
                <svg className="animate-spin h-8 w-8 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            )}
            {!loading && items.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="text-lg font-semibold text-gray-700 mb-1">No questions found</div>
                <p className="text-sm text-gray-600">Try selecting a different subject</p>
              </div>
            )}
            {!loading && items.length > 0 && (
              <>
                <div className="grid gap-3 mb-6">
                  {items.map(q => (
                    <div 
                      key={q.id} 
                      className="p-4 rounded-xl border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50/30 transition-all duration-200 cursor-pointer"
                    >
                      <div className="font-semibold text-gray-900 line-clamp-2">{q.text}</div>
                      <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                        <span className="px-2 py-1 rounded-full bg-gray-100">{q.subject}</span>
                        <span className="px-2 py-1 rounded-full bg-gray-100">{q.topic}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200">
                  <div className="text-sm font-medium text-gray-600">
                    Page <span className="text-primary-600 font-bold">{page}</span> of <span className="font-bold">{Math.max(1, Math.ceil(total / pageSize))}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => changePage(Math.max(1, page - 1))} 
                      disabled={page <= 1}
                      className="!px-4"
                    >
                      ← Prev
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => changePage(page + 1)} 
                      disabled={page >= Math.ceil(total / pageSize)}
                      className="!px-4"
                    >
                      Next →
                    </Button>
                    <Link to="/app/practice/view" className="btn btn-primary !px-6">
                      Open Viewer
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

