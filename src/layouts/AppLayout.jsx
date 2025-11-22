import { Outlet } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useState, useEffect } from 'react'
import { getSubscriptionStatus } from '../services/subscriptionService'
import { setSubscription } from '../store/slices/subscriptionSlice'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'

export default function AppLayout() {
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    (async () => {
      try {
        const { subscription } = await getSubscriptionStatus()
        dispatch(setSubscription(subscription))
      } catch {
        // ignore
      }
    })()
  }, [dispatch])

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenNav={() => setOpen(true)} />

      <div className="flex flex-1">
        {/* Fixed Left Sidebar */}
        <aside className="hidden lg:flex fixed left-0 top-16 bottom-0 w-64 z-30">
          <Sidebar />
        </aside>

        {/* Drawer for mobile */}
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden animate-fade-in">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-64 glass shadow-large animate-slide-down">
              <Sidebar onNavigate={() => setOpen(false)} />
            </div>
          </div>
        )}

        {/* Main Content Area - with left margin for sidebar */}
        <main className="flex-1 lg:ml-64 w-full flex flex-col min-h-[calc(100vh-4rem)]">
          <div className="flex-1 container-app py-8">
            <Outlet />
          </div>
          <div className="mt-auto">
            <Footer />
          </div>
        </main>
      </div>
    </div>
  )
}
 
