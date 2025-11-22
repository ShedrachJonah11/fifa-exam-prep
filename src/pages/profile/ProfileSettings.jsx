import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Input from '../../components/Input'
import Button from '../../components/Button'
import { changePassword, updateProfile } from '../../services/authService'
import { updateUser } from '../../store/slices/authSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function ProfileSettings() {
  const user = useSelector(s => s.auth.user)
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', country: user?.country || '', phone: user?.phone || '' })
  const [pwd, setPwd] = useState({ currentPassword: '', newPassword: '' })
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()

  const set = (k, v) => setForm(s => ({ ...s, [k]: v }))

  const saveProfile = async () => {
    setLoading(true)
    try {
      const { user: updated } = await updateProfile(form)
      dispatch(updateUser(updated))
      dispatch(addToast('Profile updated', 'success'))
    } catch {
      dispatch(addToast('Update failed', 'error'))
    } finally { setLoading(false) }
  }

  const changePwd = async () => {
    if (!pwd.currentPassword || !pwd.newPassword) return dispatch(addToast('Fill both password fields', 'error'))
    setLoading(true)
    try {
      await changePassword(pwd.currentPassword, pwd.newPassword)
      dispatch(addToast('Password changed', 'success'))
      setPwd({ currentPassword: '', newPassword: '' })
    } catch (e) {
      dispatch(addToast(e?.data?.message || 'Password change failed', 'error'))
    } finally { setLoading(false) }
  }

  return (
    <div className="grid gap-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Profile Settings</h1>
        <p className="text-gray-600">Manage your account information and security</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-body p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">User Information</h3>
                <p className="text-sm text-gray-600">Update your personal details</p>
              </div>
            </div>
            <div className="grid gap-5">
              <Input label="Name" value={form.name} onChange={e => set('name', e.target.value)} />
              <Input label="Email" type="email" value={form.email} onChange={e => set('email', e.target.value)} />
              <Input label="Country" value={form.country} onChange={e => set('country', e.target.value)} />
              <Input label="Phone" value={form.phone} onChange={e => set('phone', e.target.value)} />
              <div>
                <Button onClick={saveProfile} disabled={loading} className="w-full !py-3">
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-body p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-md">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">Change Password</h3>
                <p className="text-sm text-gray-600">Update your account password</p>
              </div>
            </div>
            <div className="grid gap-5">
              <Input label="Current Password" type="password" value={pwd.currentPassword} onChange={e => setPwd(s => ({ ...s, currentPassword: e.target.value }))} />
              <Input label="New Password" type="password" value={pwd.newPassword} onChange={e => setPwd(s => ({ ...s, newPassword: e.target.value }))} />
              <div>
                <Button onClick={changePwd} disabled={loading} className="w-full !py-3">
                  {loading ? 'Updating...' : 'Update Password'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

