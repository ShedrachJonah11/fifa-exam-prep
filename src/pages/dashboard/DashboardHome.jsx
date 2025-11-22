import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export default function DashboardHome() {
  const user = useSelector(s => s.auth.user)
  const subscription = useSelector(s => s.subscription)
  return (
    <div className="grid gap-6 animate-fade-in">
      <div className="card bg-gradient-to-br from-white to-primary-50/30 border-primary-200/50">
        <div className="card-body">
          <h2 className="text-2xl font-bold gradient-text mb-2">Welcome back, {user?.name}! 👋</h2>
          <p className="text-gray-600 text-base">Get started with practice questions or try the exam simulator to ace your FIFA exam.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Tile 
          title="Practice Questions" 
          desc="Drill by subject and topic" 
          to="/app/practice"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
          color="from-blue-500 to-cyan-500"
        />
        <Tile 
          title="Past Questions" 
          desc="Filter by year and topic" 
          to="/app/past-questions"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          }
          color="from-purple-500 to-pink-500"
        />
        <Tile 
          title="Exam Simulator" 
          desc="Timed exam mode" 
          to="/app/exam-simulator"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          color="from-orange-500 to-red-500"
        />
      </div>
      {subscription.status !== 'active' && (
        <div className="card bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-200/50 animate-slide-up">
          <div className="card-body">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 mb-1">Upgrade to unlock all questions</h3>
                <p className="text-sm text-gray-700 mb-3">Access is limited until you subscribe. Get full access to thousands of practice questions and exam simulations.</p>
                <Link to="/plans" className="btn btn-primary inline-flex items-center gap-2">
                  View subscription plans
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Tile({ title, desc, to, icon, color }) {
  return (
    <Link to={to} className="card group hover:shadow-large transition-all duration-300 hover:-translate-y-1">
      <div className="card-body">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
        <div className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{title}</div>
        <div className="text-sm text-gray-600">{desc}</div>
        <div className="mt-4 flex items-center text-primary-600 font-medium text-sm group-hover:gap-2 transition-all">
          Get started
          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}

