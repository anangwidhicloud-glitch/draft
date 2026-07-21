import { Navigate, Route, Routes } from 'react-router-dom'
import PublicSite from './components/PublicSite'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import { isAdminAuthenticated } from './lib/contentStore'

function ProtectedAdmin() {
  return isAdminAuthenticated() ? <AdminDashboard /> : <Navigate to="/admin/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<ProtectedAdmin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
