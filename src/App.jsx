import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ResetPassword from './pages/auth/ResetPassword'
import AppLayout from './layouts/AppLayout'
import DashboardHome from './pages/dashboard/DashboardHome'
import Practice from './pages/practice/Practice'
import QuestionViewer from './pages/practice/QuestionViewer'
import PastQuestions from './pages/past/PastQuestions'
import ExamSimulator from './pages/exam/ExamSimulator'
import ProfileSettings from './pages/profile/ProfileSettings'
import SubscriptionPlans from './pages/subscription/SubscriptionPlans'
import Payment from './pages/subscription/Payment'
import PaymentSuccess from './pages/subscription/PaymentSuccess'
import ProtectedRoute from './components/ProtectedRoute'
import SubscriptionStatus from './pages/subscription/SubscriptionStatus'
import { useSelector } from 'react-redux'

export default function App() {
  const { token } = useSelector(s => s.auth)

  return (
    <Routes>
      <Route path="/" element={<Navigate to={token ? '/app' : '/login'} replace />} />

      {/* Auth - Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/reset" element={<ResetPassword />} />

      {/* Public subscription plans - can view but need login to subscribe */}
      <Route path="/plans" element={<SubscriptionPlans />} />

      {/* Protected app */}
      <Route element={<ProtectedRoute />}> 
        <Route path="/app" element={<AppLayout />}> 
          <Route index element={<DashboardHome />} />
          <Route path="practice" element={<Practice />} />
          <Route path="practice/view" element={<QuestionViewer />} />
          <Route path="past-questions" element={<PastQuestions />} />
          <Route path="exam-simulator" element={<ExamSimulator />} />
          <Route path="profile" element={<ProfileSettings />} />
          <Route path="subscription" element={<SubscriptionStatus />} />
        </Route>
      </Route>

      {/* Payment */}
      <Route element={<ProtectedRoute />}> 
        <Route path="/payment" element={<Payment />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<div className='container-app py-20'><h1 className='text-2xl font-semibold'>Page not found</h1></div>} />
    </Routes>
  )
}

