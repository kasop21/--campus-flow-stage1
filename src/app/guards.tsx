import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthProvider'

const Loading = () => <p className="p-6 text-sm">불러오는 중…</p>

/** 로그인해야 볼 수 있는 화면. 로그인 후 원래 가려던 곳으로 돌아간다 */
export function RequireAuth() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <Loading />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  return <Outlet />
}

/** 로그인·회원가입 화면: 이미 로그인했으면 원래 가려던 곳(없으면 홈)으로 보낸다 */
export function GuestOnly() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <Loading />
  if (user) {
    const from = (location.state as { from?: string } | null)?.from
    return <Navigate to={from && from.startsWith('/') ? from : '/'} replace />
  }
  return <Outlet />
}
