import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const ProtectedRoute = ({ children, requireConfig = false }) => {
  const { isAuthenticated, hasConfigKey } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  if (requireConfig && !hasConfigKey) {
    return <Navigate to="/configuration" replace />
  }

  return children
}

export default ProtectedRoute