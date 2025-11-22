import { useEffect, useState } from 'react'
import { getQuestions, getSubjects } from '../../services/questionsService'
import { useDispatch, useSelector } from 'react-redux'
import { setList, setSubjects } from '../../store/slices/questionsSlice'
import Button from '../../components/Button'

export default function PastQuestions() {
  const dispatch = useDispatch()
  const { items, total, page, pageSize, subjects } = useSelector(s => s.questions)
  const subscription = useSelector(s => s.subscription)
  const [filters, setFilters] = useState({ subject: '', year: '', topic: '', search: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    ;(async () => {
      const { subjects } = await getSubjects()
      dispatch(setSubjects(subjects))
    })()
  }, [dispatch])

  const fetchList = async (p = 1) => {
    setLoading(true)
    const data = await getQuestions({ ...filters, page: p, pageSize })
    dispatch(setList(data))
    setLoading(false)
  }

  useEffect(() => { fetchList(1) }, [])

  const locked = subscription.status !== 'active'

  return (
    <div className="grid gap-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Past Question Library</h1>
        <p className="text-gray-600">Browse and filter past exam questions</p>
      </div>

      <div className="card">
        <div className="card-body p-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <select className="input font-medium" value={filters.subject} onChange={e => setFilters(s => ({ ...s, subject: e.target.value }))}>
              <option value="">All subjects</option>
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <input className="input" placeholder="Topic" value={filters.topic} onChange={e => setFilters(s => ({ ...s, topic: e.target.value }))} />
            <input className="input" placeholder="Year" value={filters.year} onChange={e => setFilters(s => ({ ...s, year: e.target.value }))} />
            <input className="input" placeholder="Search questions..." value={filters.search} onChange={e => setFilters(s => ({ ...s, search: e.target.value }))} />
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => { setFilters({ subject: '', year: '', topic: '', search: '' }); fetchList(1) }} className="flex-1">
                Reset
              </Button>
              <Button onClick={() => fetchList(1)} className="flex-1">Apply</Button>
            </div>
          </div>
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
              <div className="font-bold text-xl text-gray-900 mb-2">Library locked</div>
              <p className="text-gray-600 mb-6">Subscribe to view past questions and access the full library.</p>
              <Button onClick={() => window.location.href = '/plans'}>View Plans</Button>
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
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div className="text-lg font-semibold text-gray-700 mb-1">No questions found</div>
                <p className="text-sm text-gray-600">Try adjusting your filters</p>
              </div>
            )}
            {!loading && items.length > 0 && (
              <>
                <div className="grid gap-3 mb-6">
                  {items.map(q => (
                    <div key={q.id} className="p-4 rounded-xl border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50/30 transition-all duration-200 cursor-pointer">
                      <div className="font-semibold text-gray-900 line-clamp-2 mb-2">{q.text}</div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="px-2 py-1 rounded-full bg-primary-100 text-primary-700 font-medium">{q.subject}</span>
                        <span className="px-2 py-1 rounded-full bg-purple-100 text-purple-700 font-medium">{q.topic}</span>
                        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">{q.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200">
                  <div className="text-sm font-medium text-gray-600">
                    Page <span className="text-primary-600 font-bold">{page}</span> of <span className="font-bold">{Math.max(1, Math.ceil(total / pageSize))}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" onClick={() => fetchList(Math.max(1, page - 1))} disabled={page <= 1} className="!px-5">
                      ← Prev
                    </Button>
                    <Button variant="outline" onClick={() => fetchList(page + 1)} disabled={page >= Math.ceil(total / pageSize)} className="!px-5">
                      Next →
                    </Button>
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

