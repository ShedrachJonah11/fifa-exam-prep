import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSubjects } from '../../services/questionsService'
import { setExamMode } from '../../store/slices/questionsSlice'
import Button from '../../components/Button'
import Timer from '../../components/Timer'
import QuestionCard from '../../components/QuestionCard'
import { startExam, submitExam } from '../../services/examService'

export default function ExamSimulator() {
  const [subjects, setSubjects] = useState([])
  const [subject, setSubject] = useState('')
  const [session, setSession] = useState(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const subscription = useSelector(s => s.subscription)
  const dispatch = useDispatch()

  const locked = subscription.status !== 'active'

  useEffect(() => { dispatch(setExamMode(true)); return () => dispatch(setExamMode(false)) }, [dispatch])

  useEffect(() => {
    ;(async () => {
      const { subjects } = await getSubjects()
      setSubjects(subjects)
      setSubject(subjects[0] || '')
    })()
  }, [])

  const begin = async () => {
    const data = await startExam(subject, 8)
    setSession(data)
    setIndex(0)
    setAnswers({})
    setResult(null)
  }

  const submit = async () => {
    const list = Object.entries(answers).map(([id, choice]) => ({ id, choice }))
    const r = await submitExam(list)
    setResult(r)
  }

  const onExpire = () => { if (session && !result) submit() }

  if (locked) {
    return (
      <div className="card bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200/50 animate-fade-in">
        <div className="card-body text-center p-12">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center mb-6 mx-auto shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Exam Simulator locked</h3>
          <p className="text-gray-600 mb-6">Subscribe to access the full exam simulator with timed practice tests.</p>
          <Button onClick={() => window.location.href = '/plans'}>View Plans</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-1">Exam Simulator</h1>
          <p className="text-gray-600">Practice with timed exams</p>
        </div>
        {session && <Timer seconds={session.durationSeconds} onExpire={onExpire} />}
      </div>

      {!session && (
        <div className="card">
          <div className="card-body p-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-600 to-indigo-600 text-white mb-4 shadow-lg">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to start your exam?</h2>
                <p className="text-gray-600">Select a subject and begin your timed practice exam</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-[1fr,180px]">
                <select className="input font-medium" value={subject} onChange={e => setSubject(e.target.value)}>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <Button onClick={begin} className="!py-3">
                  Start Exam
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {session && (
        <div className="grid gap-6">
          <div className="card bg-gradient-to-br from-primary-50 to-indigo-50 border-primary-200/50">
            <div className="card-body p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-gray-700">
                  Question <span className="text-primary-600 text-lg">{index + 1}</span> of <span className="text-primary-600 text-lg">{session.questions.length}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  Progress: <span className="text-primary-600">{Math.round(((index + 1) / session.questions.length) * 100)}%</span>
                </div>
              </div>
              <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-600 to-indigo-600 rounded-full transition-all duration-300"
                  style={{ width: `${((index + 1) / session.questions.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          <QuestionCard
            q={session.questions[index]}
            selected={answers[session.questions[index].id]}
            onSelect={c => setAnswers(a => ({ ...a, [session.questions[index].id]: c }))}
            showExplanation={false}
          />
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm font-medium text-gray-600">
              {Object.keys(answers).length} of {session.questions.length} answered
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                onClick={() => setIndex(i => Math.max(0, i - 1))} 
                disabled={index === 0}
                className="!px-5"
              >
                ← Prev
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setIndex(i => Math.min(session.questions.length - 1, i + 1))} 
                disabled={index >= session.questions.length - 1}
                className="!px-5"
              >
                Next →
              </Button>
              <Button onClick={submit} className="!px-6">
                Submit Exam
              </Button>
            </div>
          </div>
        </div>
      )}

      {result && (
        <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200/50 animate-scale-in">
          <div className="card-body p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-6 mx-auto shadow-lg">
              {result.score >= 70 ? (
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              ) : result.score >= 50 ? (
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              ) : (
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              )}
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">Exam Complete!</h3>
            <div className="text-5xl font-bold gradient-text mb-4">{result.score}%</div>
            <p className="text-lg text-gray-700 mb-2">
              You got <span className="font-bold text-green-600">{result.correct}</span> out of <span className="font-bold">{result.total}</span> questions correct
            </p>
            <div className="mt-6">
              <Button onClick={() => { setSession(null); setResult(null); setIndex(0); setAnswers({}); }}>
                Try Again
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

