import { NavLink } from 'react-router-dom'

export default function Sidebar({ onNavigate }) {
  const link = ({ isActive }) => 
    `flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
      isActive 
        ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-md' 
        : 'text-gray-700 hover:bg-primary-50 hover:text-primary-700'
    }`
  
  return (
    <nav className="h-full w-full bg-white/95 backdrop-blur-xl border-r border-gray-200/60 shadow-[2px_0_8px_0_rgba(0,0,0,0.04)]">
      <div className="p-6 h-full flex flex-col">
        {/* Header section in sidebar */}
        <div className="mb-8 pt-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
              F
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">FIFA Exam</div>
              <div className="text-xs text-gray-500">Prep Platform</div>
            </div>
          </div>
        </div>
        
        <div className="flex-1">
          <div className="text-xs uppercase text-gray-500 font-bold mb-4 tracking-wider px-4">Menu</div>
          <div className="space-y-1">
            <NavLink to="/app" end className={link} onClick={onNavigate}>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/app/practice" className={link} onClick={onNavigate}>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>Practice Questions</span>
            </NavLink>
            <NavLink to="/app/past-questions" className={link} onClick={onNavigate}>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>Past Questions</span>
            </NavLink>
            <NavLink to="/app/exam-simulator" className={link} onClick={onNavigate}>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Exam Simulator</span>
            </NavLink>
            <NavLink to="/app/profile" className={link} onClick={onNavigate}>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Profile Settings</span>
            </NavLink>
            <NavLink to="/app/subscription" className={link} onClick={onNavigate}>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              <span>Subscription</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

