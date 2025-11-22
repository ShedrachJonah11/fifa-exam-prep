import Button from './Button'

export default function QuestionCard({ q, selected, onSelect, showExplanation = true, onMark, marked }) {
  return (
    <div className="card animate-fade-in">
      <div className="card-body">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="text-lg font-bold text-gray-900 leading-relaxed">{q.text}</h3>
          {onMark && (
            <Button 
              variant={marked ? 'secondary' : 'outline'} 
              onClick={onMark} 
              className="!py-1.5 !px-3 flex-shrink-0"
            >
              {marked ? (
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Marked
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  Mark
                </span>
              )}
            </Button>
          )}
        </div>
        <div className="mt-4 grid gap-3">
          {q.options.map((opt, idx) => (
            <label 
              key={idx} 
              className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                selected === idx 
                  ? 'border-primary-500 bg-gradient-to-r from-primary-50 to-indigo-50 shadow-md' 
                  : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50/30 hover:shadow-sm'
              }`}
            >
              <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                selected === idx 
                  ? 'border-primary-600 bg-primary-600' 
                  : 'border-gray-300'
              }`}>
                {selected === idx && (
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                )}
              </div>
              <input 
                type="radio" 
                name={`q_${q.id}`} 
                checked={selected === idx} 
                onChange={() => onSelect?.(idx)}
                className="sr-only"
              />
              <span className="text-gray-700 font-medium flex-1">{opt}</span>
            </label>
          ))}
        </div>
        {showExplanation && q.explanation && (
          <details className="mt-5 group">
            <summary className="cursor-pointer text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-2 list-none">
              <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              Show Explanation
            </summary>
            <div className="mt-3 p-4 rounded-xl bg-gradient-to-br from-primary-50 to-indigo-50 border border-primary-100">
              <p className="text-sm text-gray-700 leading-relaxed">{q.explanation}</p>
            </div>
          </details>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-gray-100">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary-100 text-primary-700">
            {q.subject}
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-purple-100 text-purple-700">
            {q.topic}
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-700">
            {q.year}
          </span>
        </div>
      </div>
    </div>
  )
}

