import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  if (loading) return <div className="container"><p>로딩중...</p></div>
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}
