import { useSelector } from 'react-redux'

export default function useAuth() {
  const auth = useSelector(s => s.auth)
  return auth
}

